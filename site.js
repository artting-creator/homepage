// Both pages share the existing language and theme preferences.
const language = document.querySelector('#language');
const languageOptions = [...document.querySelectorAll('#langOptions [data-value]')];
const translations = Array.from(document.querySelectorAll('[data-en]'), element => ({
  element, 'zh-TW': element.textContent, 'zh-CN': element.dataset.cn, en: element.dataset.en
}));

function setLanguage(value) {
  const active = languageOptions.find(option => option.dataset.value === value) || languageOptions[0];
  const lang = active.dataset.value;
  document.documentElement.lang = lang;
  language.querySelector('.choice').textContent = active.textContent;
  for (const option of languageOptions) option.setAttribute('aria-checked', String(option === active));
  themeSwitch.render();
  for (const entry of translations) entry.element.textContent = entry[lang];
  language.title = language.querySelector('.sr-only').textContent + ' · ' + active.textContent;
  document.querySelectorAll('img[aria-labelledby]').forEach(image => {
    image.alt = document.getElementById(image.getAttribute('aria-labelledby')).textContent;
  });
}

let savedLanguage;
try { savedLanguage = localStorage.getItem('lang'); } catch {}
setLanguage(savedLanguage);
bindChoiceMenu(language.closest('.picker'), lang => {
  setLanguage(lang);
  try { localStorage.setItem('lang', lang); } catch {}
  language.dispatchEvent(new Event('change'));
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});
