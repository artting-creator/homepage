// Android 直接喚起 Play 商店 App（非 Android 維持原本的網頁連結）
(function(){
  const link = document.getElementById("playstore-link");
  if (!link || !/android/i.test(navigator.userAgent)) return;
  const pkg = "com.dy.simpleaudioplayer";
  const web = "https://play.google.com/store/apps/details?id=" + pkg;
  link.href = "intent://details?id=" + pkg +
    "#Intent;scheme=market;package=com.android.vending;" +
    "S.browser_fallback_url=" + encodeURIComponent(web) + ";end";
  link.removeAttribute("target");
})();

// 自動取得最新版本的 Windows 免安裝版下載連結（不寫死版號；API 失敗時自動退回 releases/latest）
(function(){
  const winLink = document.getElementById("windows-download-link");
  if (!winLink) return;
  fetch("https://api.github.com/repos/artting-creator/homepage/releases?per_page=20", {
    headers: { "Accept": "application/vnd.github+json" }
  })
    .then(function(res){ return res.ok ? res.json() : null; })
    .then(function(releases){
      if (!Array.isArray(releases)) return;
      for (let i = 0; i < releases.length; i++) {
        const rel = releases[i];
        if (!rel || rel.draft || !Array.isArray(rel.assets)) continue;
        const asset = rel.assets.find(function(a){
          return a && typeof a.name === "string" && /SimpleAudioPlayer.*Windows.*Portable.*\.zip$/i.test(a.name);
        }) || rel.assets.find(function(a){
          return a && typeof a.name === "string" && /SimpleAudioPlayer.*\.zip$/i.test(a.name);
        });
        if (asset && asset.browser_download_url) {
          winLink.href = asset.browser_download_url;
          winLink.removeAttribute("target");
          return;
        }
      }
    })
    .catch(function(){});
})();

const gallery = document.querySelectorAll('.screenshots button');
const viewer = document.querySelector('#viewer');
let current = 0;

function showImage(index) {
  current = (index + gallery.length) % gallery.length;
  const source = gallery[current].querySelector('img');
  viewer.querySelector('img').src = source.src;
  viewer.querySelector('h2').textContent = source.alt;
  viewer.querySelector('.position').textContent = (current + 1) + ' / ' + gallery.length;
  if (!viewer.open) viewer.showModal();
}

gallery.forEach((button, index) => {
  button.addEventListener('click', () => showImage(index));
});
document.querySelector('.device').addEventListener('click', () => showImage(0));
document.querySelector('#previous').addEventListener('click', () => showImage(current - 1));
document.querySelector('#next').addEventListener('click', () => showImage(current + 1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showImage(current - 1);
  if (event.key === 'ArrowRight') showImage(current + 1);
});

const feedback = document.querySelector('.search-guide [role="status"]');
document.querySelector('#language').addEventListener('change', () => feedback.textContent = '');
document.querySelectorAll('.keyword button').forEach(button => {
  button.addEventListener('click', async () => {
    const phrase = button.previousElementSibling;
    let copied = false;
    try {
      await navigator.clipboard.writeText(phrase.textContent);
      copied = true;
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(phrase);
      try { copied = document.execCommand('copy'); } catch {}
      if (copied) selection.removeAllRanges();
    }
    const message = document.querySelector(copied ? '#copy-ok' : '#copy-error');
    feedback.textContent = message.textContent + ' · ' + phrase.textContent;
  });
});
