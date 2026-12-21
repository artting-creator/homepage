'use strict';

// Shared keyboard and positioning behavior for the theme, language and variant menus.
function bindChoiceMenu(picker, onSelect) {
  const button = picker.querySelector('[aria-haspopup="menu"]');
  const menu = picker.querySelector('[role="menu"]');
  const items = [...menu.children];
  let openedAtY;

  function close(restore = true) {
    if (menu.hidden) return;
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (restore) button.focus({preventScroll: true});
  }

  function open() {
    openedAtY = window.scrollY;
    button.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    const box = button.getBoundingClientRect();
    const above = box.top - 18;
    const below = innerHeight - box.bottom - 18;
    const up = below < menu.scrollHeight && above > below;
    menu.style.maxHeight = Math.max(60, up ? above : below) + 'px';
    menu.style.top = (up ? box.top - menu.offsetHeight - 6 : box.bottom + 6) + 'px';
    menu.style.left = Math.max(12, Math.min(box.left, innerWidth - menu.offsetWidth - 12)) + 'px';
    menu.querySelector('[aria-checked="true"]').focus({preventScroll: true});
  }

  button.addEventListener('click', () => menu.hidden ? open() : close());
  menu.addEventListener('click', event => {
    const item = event.target.closest('[data-value]');
    if (!item) return;
    close();
    onSelect(item.dataset.value);
  });
  picker.addEventListener('keydown', event => {
    const key = event.key;
    if (!menu.hidden && ['Escape', 'Tab'].includes(key)) {
      if (key === 'Escape') event.preventDefault();
      close();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return;
    event.preventDefault();
    if (menu.hidden) {
      open();
      if (key.startsWith('Arrow')) return;
    }
    const current = items.indexOf(document.activeElement);
    const index = {Home: 0, End: items.length - 1, ArrowUp: current - 1, ArrowDown: current + 1}[key];
    items[(index + items.length) % items.length].focus();
  });
  function dismiss(event) {
    if (!picker.contains(event.target)) close(false);
  }
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);
  window.addEventListener('resize', () => close());
  window.addEventListener('scroll', () => {
    // A scroll event from bringing the trigger into view may arrive after the click.
    if (window.scrollY !== openedAtY) close();
  }, {passive: true});
}

// All three pages use the same stored theme and cycle order.
const themeSwitch = (() => {
  const modes = ['light', 'light-transparent', 'dark', 'dark-transparent'];
  const labels = {
    'zh-TW': ['淺色', '淺色透明', '深色', '深色透明', '切換主題', '選擇主題'],
    'zh-CN': ['浅色', '浅色透明', '深色', '深色透明', '切换主题', '选择主题'],
    en: ['Light', 'Light glass', 'Dark', 'Dark glass', 'Cycle theme', 'Choose theme']
  };
  const group = document.querySelector('.theme-switch');
  group.innerHTML = `
    <div class="theme-buttons">
      <button id="themeToggle">
        <svg class="icon sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
        <svg class="icon moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/></svg>
        <span aria-live="polite"></span>
      </button>
      <button id="themeArrow" aria-expanded="false" aria-haspopup="menu" aria-controls="themeOptions">
        <svg class="icon down" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
    </div>
    <div id="themeOptions" role="menu" hidden></div>`;
  const cycle = group.querySelector('#themeToggle');
  const arrow = group.querySelector('#themeArrow');
  const menu = group.querySelector('#themeOptions');
  for (const mode of modes) {
    const option = document.createElement('button');
    option.setAttribute('role', 'menuitemradio');
    option.tabIndex = -1;
    option.dataset.value = mode;
    menu.append(option);
  }
  let index = 0;
  function readTheme() {
    try { index = Math.max(0, modes.indexOf(localStorage.getItem('theme'))); } catch {}
  }
  readTheme();

  // A cached page keeps its DOM, including edits, but its preferences may be stale.
  function onRestore(updateLanguage) {
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      readTheme();
      let language;
      try { language = localStorage.getItem('lang'); } catch { language = document.documentElement.lang; }
      updateLanguage(language);
    });
  }

  function render() {
    const names = labels[document.documentElement.lang] || labels['zh-TW'];
    document.documentElement.dataset.theme = modes[index];
    cycle.querySelector('span').textContent = names[index];
    cycle.title = names[4] + ' · ' + names[index];
    cycle.setAttribute('aria-label', cycle.title);
    arrow.title = names[5];
    arrow.setAttribute('aria-label', arrow.title);
    menu.setAttribute('aria-label', names[5]);
    [...menu.children].forEach((option, i) => {
      option.textContent = names[i];
      option.setAttribute('aria-checked', String(i === index));
    });
  }

  function apply(next) {
    index = next;
    render();
    try { localStorage.setItem('theme', modes[index]); } catch {}
  }
  cycle.addEventListener('click', () => {
    if (!menu.hidden) arrow.click();
    apply((index + 1) % modes.length);
    cycle.focus({preventScroll: true});
  });
  bindChoiceMenu(group, value => apply(modes.indexOf(value)));
  render();
  return {render, onRestore};
})();
