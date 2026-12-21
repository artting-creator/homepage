#!/usr/bin/env python3
"""Update local CSS/JS cache versions for Artting's four HTML pages.

Place this file in the site root, next to index.html.
Preview: python update_asset_versions.py --dry-run
Apply:   python update_asset_versions.py
Git:     git config --local core.hooksPath .githooks
No third-party packages required.
"""
import argparse
import hashlib
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tempfile
from contextlib import contextmanager, nullcontext
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit


PAGES = (
    "index.html",
    "not_found.html",
    "tools/GBK_BIG5_UI.html",
    "SimpleAudioPlayer/SimpleAudioPlayer.html",
)
ATTRIBUTE = re.compile(r"""([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?""")
AMP = r"(?:&amp;|&#38;|&#x26;|&)"
VERSION = re.compile(rf"(^|{AMP})v=[^&]*", re.IGNORECASE)


class AssetVersions(HTMLParser):
    def __init__(self, source, rewrite):
        super().__init__(convert_charrefs=False)
        self.rewrite = rewrite
        self.source = source
        self.line_starts = [0, *(m.end() for m in re.finditer("\n", source))]
        self.edits = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "script":
            key, extension = "src", ".js"
        elif tag == "link" and "stylesheet" in (attrs.get("rel") or "").lower().split():
            key, extension = "href", ".css"
        else:
            return

        url = (attrs.get(key) or "").strip()
        if not url or "\\" in url:
            return
        parsed = urlsplit(url)
        if parsed.scheme or parsed.netloc or url.startswith("//"):
            return
        path = unquote(parsed.path)
        if not path.lower().endswith(extension):
            return

        raw_tag = self.get_starttag_text()
        tag_name = re.match(r"<[^\s/>]+", raw_tag)
        line, column = self.getpos()
        tag_start = self.line_starts[line - 1] + column
        for match in ATTRIBUTE.finditer(raw_tag, tag_name.end()):
            if match[1].lower() != key:
                continue
            group = next((i for i in (2, 3, 4) if match[i] is not None), None)
            if group is None:
                return
            raw_url = match[group]
            start, end = match.span(group)
            new_url = self.rewrite(raw_url, path)
            if new_url != raw_url:
                self.edits.append((tag_start + start, tag_start + end, new_url))
            return

    def apply(self):
        source = self.source
        self.feed(source)
        self.close()
        for start, end, replacement in reversed(self.edits):
            source = source[:start] + replacement + source[end:]
        return source


def version_url(raw_url, version):
    leading = raw_url[:len(raw_url) - len(raw_url.lstrip())]
    trailing = raw_url[len(raw_url.rstrip()):]
    fragment_at = re.search(r"(?<!&)#", raw_url.strip())
    head = raw_url.strip() if fragment_at is None else raw_url.strip()[:fragment_at.start()]
    fragment = "" if fragment_at is None else raw_url.strip()[fragment_at.start():]
    bare, _, query = head.partition("?")
    new_query, count = VERSION.subn(lambda m: m[1] + "v=" + version, query)
    if not count:
        new_query = (query + "&amp;" if query else "") + "v=" + version
    return leading + bare + "?" + new_query + fragment + trailing


def process_page(root, page, hashes, read_bytes):
    def rewrite(raw_url, path):
        base = root if path.startswith("/") else page.parent
        asset = Path(os.path.abspath(base / path.lstrip("/")))
        if not asset.is_relative_to(root):
            raise ValueError(f"{page.relative_to(root)}: asset outside site: {path}")
        if asset not in hashes:
            try:
                data = read_bytes(asset)
            except FileNotFoundError:
                raise FileNotFoundError(f"{page.relative_to(root)}: missing asset: {path}")
            hashes[asset] = hashlib.sha256(data).hexdigest()[:16]
        return version_url(raw_url, hashes[asset])

    html = AssetVersions(read_bytes(page).decode("utf-8"), rewrite)
    return html.source, html.apply(), html.edits


def local_changes(changes):
    # Mirror only exact URL edits from the index. Leave other unstaged changes alone.
    for page, source, updated, edits in changes:
        if not page.is_file() or page.is_symlink():
            continue
        local = page.read_bytes().decode("utf-8")
        if local != source:
            replacements = {source[a:b]: value for a, b, value in edits}
            updated = AssetVersions(local, lambda url, path: replacements.get(url, url)).apply()
        if local != updated:
            yield page, updated


def replace_file(path, content):
    fd, temp = tempfile.mkstemp(prefix=f".{path.name}.", dir=path.parent)
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(content.encode("utf-8"))
        os.chmod(temp, stat.S_IMODE(path.stat().st_mode))
        os.replace(temp, path)
    finally:
        Path(temp).unlink(missing_ok=True)


@contextmanager
def staged_reader(root, modes):
    # Read only the referenced blobs from Git's active index (including git commit -a).
    with subprocess.Popen(
        ["git", "cat-file", "--batch=%(objectmode) %(objectsize)"],
        cwd=root, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
    ) as git:
        def read_bytes(path):
            name = path.relative_to(root).as_posix()
            if "\n" in name or "\r" in name:
                raise ValueError(f"Invalid asset path: {name!r}")
            git.stdin.write(f":{name}\n".encode())
            git.stdin.flush()
            header = git.stdout.readline().rstrip()
            if header.endswith(b" missing"):
                raise FileNotFoundError(f"Not staged: {name}")
            mode, size = header.split()
            if mode not in (b"100644", b"100755"):
                raise ValueError(f"Expected a regular file in Git: {name}")
            modes[path] = mode
            data = git.stdout.read(int(size))
            if git.stdout.read(1) != b"\n":
                raise OSError(f"Could not read staged file: {name}")
            return data

        yield read_bytes
        git.stdin.close()
        if git.wait():
            raise OSError("git cat-file failed")


def stage_pages(root, changes, modes):
    # Explicit pathspec commits have a second index which Git restores after the hook.
    if re.fullmatch(r"next-index-\d+\.lock", Path(os.environ.get("GIT_INDEX_FILE", "")).name):
        raise ValueError("Asset versions need updating. Stage the selected changes with "
                         "git add, then run git commit without file arguments.")
    # Build the new blobs first, then update all index entries in one Git transaction.
    entries = []
    for page, _, updated, _ in changes:
        oid = subprocess.run(
            ["git", "hash-object", "-w", "--stdin"], cwd=root, check=True,
            input=updated.encode(), stdout=subprocess.PIPE,
        ).stdout.strip()
        name = page.relative_to(root).as_posix().encode()
        entries.append(modes[page] + b" " + oid + b"\t" + name + b"\0")
    subprocess.run(["git", "update-index", "-z", "--index-info"], cwd=root,
                   input=b"".join(entries), check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent,
                        help="site root (defaults to the directory containing this script)")
    parser.add_argument("--dry-run", action="store_true", help="preview without writing")
    parser.add_argument("--staged", action="store_true", help="update versions in the Git index")
    args = parser.parse_args()
    root = args.root.resolve()
    hashes = {}
    modes = {}
    changes = []
    try:
        # Validate every page and all targeted assets before writing anything.
        def read_local(path):
            if not path.resolve().is_relative_to(root):
                raise ValueError(f"File outside site: {path}")
            return path.read_bytes()

        reader = staged_reader(root, modes) if args.staged else nullcontext(read_local)
        with reader as read_bytes:
            for name in PAGES:
                page = root / name
                if not page.resolve().is_relative_to(root):
                    raise ValueError(f"page outside site: {name}")
                source, updated, edits = process_page(root, page, hashes, read_bytes)
                if edits:
                    changes.append((page, source, updated, edits))

        if changes and not args.dry_run:
            if args.staged:
                writes = list(local_changes(changes))
                stage_pages(root, changes, modes)
            else:
                writes = [(page, updated) for page, _, updated, _ in changes]
            for page, updated in writes:
                replace_file(page, updated)
        for page, _, _, edits in changes:
            label = "Would update" if args.dry_run else "Updated"
            print(f"{label}: {page.relative_to(root).as_posix()} ({len(edits)} reference(s))")
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    if not changes and (not args.staged or args.dry_run):
        print("Already up to date; no files changed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
