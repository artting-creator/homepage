// Both pages share the existing language and theme preferences.
const language = document.querySelector('#language');
const theme = document.querySelector('#theme');
const translations = Array.from(document.querySelectorAll('[data-en]'), element => ({
  element, 'zh-TW': element.textContent, 'zh-CN': element.dataset.cn, en: element.dataset.en
}));

function setLanguage() {
  document.documentElement.lang = language.value;
  for (const entry of translations) entry.element.textContent = entry[language.value];
  document.querySelectorAll('img[aria-labelledby]').forEach(image => {
    image.alt = document.getElementById(image.getAttribute('aria-labelledby')).textContent;
  });
}

function setTheme() {
  document.documentElement.dataset.theme = theme.value;
}

function bindPreference(select, key, apply) {
  // Local files and private browsing can have storage disabled.
  try {
    const saved = localStorage.getItem(key);
    if (Array.from(select.options).some(option => option.value === saved)) select.value = saved;
  } catch {}
  apply();
  select.addEventListener('change', () => {
    apply();
    try { localStorage.setItem(key, select.value); } catch {}
  });
}

bindPreference(language, 'lang', setLanguage);
bindPreference(theme, 'theme', setTheme);

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});
