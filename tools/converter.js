'use strict';

// Strings are ordered by interface language, independent of conversion direction.
const languages = ['zh-TW', 'zh-CN', 'en'];
const messages = {
  "title": ["繁簡轉換工具","繁简转换工具","Chinese Converter"],
  "home": ["回首頁","回首页","Home"],
  "homeText": ["首頁","首页","Home"],
  "customize": ["自訂","自定义","Customize"],
  "language": ["介面語言","界面语言","Language"],
  "decrease": ["縮小字體","缩小字体","Decrease font size"],
  "increase": ["放大字體","放大字体","Increase font size"],
  "font": ["字體大小","字体大小","Font size"],
  "resetFont": ["還原預設字體大小","恢复默认字号","Reset font size"],
  "source": ["輸入原文","输入原文","Input"],
  "result": ["轉換結果","转换结果","Output"],
  "inputHint": ["在這裡輸入、貼上文字或拖入文字檔…","在这里输入、粘贴文字或拖入文本文件…","Type, paste or drop a text file here…"],
  "outputHint": ["轉換結果會顯示在這裡…","转换结果会显示在这里…","Converted text appears here…"],
  "count": ["字","字","characters"],
  "import": ["匯入文字檔","导入文本文件","Import text file"],
  "save": ["下載 TXT","下载 TXT","Download TXT"],
  "undo": ["復原","撤销","Undo"],
  "t2s": ["轉為簡體","转为简体","To Simplified"],
  "s2t": ["轉為繁體","转为繁体","To Traditional"],
  "auto-t2s": ["繁/簡 → 簡體","繁/简 → 简体","CN/TW → Simplified"],
  "auto-s2t": ["繁/簡 → 繁體","繁/简 → 繁体","CN/TW → Traditional"],
  "variant": ["繁體版本","繁体版本","Traditional variant"],
  "t": ["官版繁體 (t)","标准繁体 (t)","Standard (t)"],
  "tw": ["台版繁體 (tw)","台湾繁体 (tw)","Taiwan (tw)"],
  "hk": ["港版繁體 (hk)","香港繁体 (hk)","Hong Kong (hk)"],
  "twp": ["台版＋詞語 (twp)","台湾＋词语 (twp)","Taiwan + phrases (twp)"],
  "paste": ["剪貼簿貼上","粘贴剪贴板","Paste"],
  "copy": ["複製結果","复制结果","Copy output"],
  "fixGbk": ["修復 GBK 亂碼","修复 GBK 乱码","Fix GBK"],
  "fixBig5": ["修復 Big5 亂碼","修复 Big5 乱码","Fix Big5"],
  "clearInput": ["清空輸入","清空输入","Clear input"],
  "clearOutput": ["清空輸出","清空输出","Clear output"],
  "swap": ["交換內容","交换内容","Swap"],
  "direction": ["轉換方向","转换方向","Conversion direction"],
  "auto": ["自動交替","自动交替","Alternate"],
  "simplified": ["固定轉簡體","固定转简体","Always Simplified"],
  "traditional": ["固定轉繁體","固定转繁体","Always Traditional"],
  "actions": ["功能調整","功能调整","Behavior"],
  "visibility": ["按鈕顯示","按钮显示","Visible controls"],
  "reset": ["重設","重置","Reset"],
  "convert": ["繁簡轉換","繁简转换","Convert"],
  "pasteAppend": ["附加貼上","追加粘贴","Append pasted text"],
  "appendOutput": ["附加輸出","追加输出","Append output"],
  "noBreak": ["不換行","不换行","No line break"],
  "customFix": ["套用自訂修復表","使用自定义修复表","Use custom repair table"],
  "flash": ["操作時閃爍提示","操作时闪烁提示","Flash on action"],
  "empty": ["請先輸入文字","请先输入文字","Enter some text first"],
  "noOutput": ["目前沒有輸出內容","目前没有输出内容","No output yet"],
  "convertedS": ["已轉為簡體","已转为简体","Converted to Simplified"],
  "convertedT": ["已轉為繁體","已转为繁体","Converted to Traditional"],
  "failed": ["轉換失敗，請確認轉換程式已載入。","转换失败，请确认转换程序已加载。","Conversion failed. Check that the converter loaded."],
  "copied": ["已複製結果","已复制结果","Output copied"],
  "copyError": ["請選取結果並手動複製。","请选择结果并手动复制。","Select the output and copy it manually."],
  "pasteError": ["請在輸入框中手動貼上。","请在输入框中手动粘贴。","Paste directly into the input field."],
  "emptyClip": ["剪貼簿沒有文字","剪贴板没有文字","The clipboard has no text"],
  "pasted": ["已貼上文字","已粘贴文字","Text pasted"],
  "repaired": ["已嘗試修復亂碼","已尝试修复乱码","Repair attempted"],
  "repairError": ["無法修復這段文字","无法修复这段文字","Could not repair this text"],
  "swapped": ["已交換內容","已交换内容","Text swapped"],
  "cleared": ["已清空，可按復原取回文字。","已清空，可按撤销恢复文字。","Cleared. Choose Undo to restore the text."],
  "restored": ["已復原","已恢复","Text restored"],
  "resetOk": ["已還原預設設定","已恢复默认设置","Defaults restored"],
  "imported": ["已匯入文字","已导入文字","Text imported"],
  "fileError": ["無法讀取文字檔，請確認檔案格式。","无法读取文本文件，请确认文件格式。","Unable to read the file. Check its format."],
  "fileEmpty": ["檔案沒有文字","文件没有文字","The file is empty"],
  "encoding": ["選擇文字編碼","选择文本编码","Choose the text encoding"],
  "importEncoding": ["匯入編碼","导入编码","Import encoding"],
  "detect": ["自動判斷","自动检测","Auto-detect"],
  "loading": ["轉換程式載入中，請稍後再試。","转换程序加载中，请稍后再试。","Converter is loading. Try again shortly."],
  "encodingHint": ["無法使用目前的編碼讀取檔案，請選擇原始編碼。","无法使用当前编码读取文件，请选择原始编码。","Unable to read this file with the current encoding. Choose its original encoding."],
  "cancel": ["取消","取消","Cancel"],
};

const byId = id => document.getElementById(id);
const input = byId('input');
const output = byId('output');
const settings = byId('customizePanel');
const statusBox = byId('status');
const pickers = [...document.querySelectorAll('.picker')];
const preferences = {language: 'lang', variant: 'convertMode'};
let nextDirection = 't2s';
let statusTimer;

function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Session only. */ }
}

const selected = {};
for (const picker of pickers) {
  const key = picker.querySelector('[role=menu]').dataset.label;
  const options = [...picker.querySelectorAll('[data-value]')];
  const saved = read(preferences[key]);
  selected[key] = options.some(option => option.dataset.value === saved) ? saved : options[0].dataset.value;
}
function t(key) {
  return messages[key][languages.indexOf(selected.language)];
}
function notify(key, error = false) {
  clearTimeout(statusTimer);
  statusBox.textContent = t(key);
  statusTimer = setTimeout(() => statusBox.textContent = '', error ? 5000 : 1900);
}
function setLabel(element, label) {
  element.title = label;
  element.setAttribute('aria-label', label);
}

function updateCount(area) {
  // Count Unicode code points, including whitespace, without allocating an array for large files.
  let length = 0;
  for (const char of area.value) length++;
  const unit = selected.language === 'en' && length === 1 ? 'character' : t('count');
  byId(area.id + 'Count').textContent = length.toLocaleString(selected.language) + ' ' + unit;
}

function renderDirection() {
  const label = byId('toggleConvertBtn').querySelector('span');
  label.dataset.text = directionMode() === 'auto' ? 'auto-' + nextDirection : nextDirection;
  label.textContent = t(label.dataset.text);
  byId('toggleConvertBtn').title = label.textContent + '  (Ctrl + Enter)';
}
const encodings = [...settings.querySelectorAll('[name=encoding]')];
const importEncoding = () => encodings.find(radio => radio.checked);
function renderImportLabel() {
  const choice = importEncoding();
  setLabel(byId('importBtn'), t('import') + ' · ' + choice.parentElement.textContent.trim());
}
for (const radio of encodings) {
  if (radio.value === read('importEncoding')) radio.checked = true;
  radio.onchange = () => {
    save('importEncoding', radio.value);
    renderImportLabel();
  };
}
function renderPreferences() {
  document.documentElement.lang = selected.language;
  themeSwitch.render();
  document.querySelectorAll('[data-text]').forEach(el => el.textContent = t(el.dataset.text));
  document.querySelectorAll('[data-hint]').forEach(el => el.placeholder = t(el.dataset.hint));
  document.querySelectorAll('[data-label]').forEach(el => setLabel(el, t(el.dataset.label)));
  for (const picker of pickers) {
    const menu = picker.querySelector('[role=menu]');
    const key = menu.dataset.label;
    const trigger = picker.querySelector('button');
    for (const item of menu.children) {
      const checked = selected[key] === item.dataset.value;
      item.setAttribute('aria-checked', String(checked));
      if (checked) {
        picker.querySelector('.choice').textContent = item.textContent;
        setLabel(trigger, t(key) + ' · ' + item.textContent);
      }
    }
  }
  renderDirection();
  renderImportLabel();
  updateCount(input);
  updateCount(output);
}

for (const picker of pickers) {
  const key = picker.querySelector('[role=menu]').dataset.label;
  bindChoiceMenu(picker, value => {
    selected[key] = value;
    save(preferences[key], value);
    renderPreferences();
  });
}

// Keep the saved keys and the original 62.5-based font scale compatible with older visits.
let scale = Number(read('customFontScale')) || 62.5;
function setScale(value) {
  scale = Math.min(112.5, Math.max(37.5, value));
  const percent = Math.round(scale / 62.5 * 100) + '%';
  document.body.style.fontSize = percent;
  byId('font-reset').textContent = percent;
  save('customFontScale', scale);
}
byId('font-minus').onclick = () => setScale(scale - 5);
byId('font-plus').onclick = () => setScale(scale + 5);
byId('font-reset').onclick = () => setScale(62.5);

const settingsButton = byId('customizeBtn');
const settingsWrapper = byId('customizeWrapper');
function placeSettings() {
  if (settings.hidden) return;
  const rect = settingsButton.getBoundingClientRect();
  const left = Math.max(10, Math.min(rect.left, innerWidth - settings.offsetWidth - 10));
  settings.style.left = (left - rect.left) + 'px';
  settings.style.maxHeight = Math.max(90, innerHeight - rect.bottom - 16) + 'px';
}
function showSettings(open) {
  settings.hidden = !open;
  settingsButton.setAttribute('aria-expanded', String(open));
  if (open) placeSettings();
}
settingsButton.onclick = () => showSettings(settings.hidden);
settingsWrapper.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !settings.hidden) {
    event.preventDefault();
    showSettings(false);
    settingsButton.focus();
  } else if (event.key === 'ArrowDown' && event.target === settingsButton) {
    event.preventDefault();
    showSettings(true);
    settings.querySelector('summary').focus();
  }
});
function dismissSettings(event) {
  if (!settings.hidden && !settingsWrapper.contains(event.target)) showSettings(false);
}
document.addEventListener('pointerdown', dismissSettings);
document.addEventListener('focusin', dismissSettings);
window.addEventListener('resize', placeSettings);

const directions = [...settings.querySelectorAll('[name=direction]')];
function directionMode() {
  return directions.find(radio => radio.checked).value;
}
function updateDirection() {
  const mode = directionMode();
  nextDirection = mode === 'traditional' ? 's2t' : 't2s';
  save('conversionDirection', mode);
  renderDirection();
}
for (const radio of directions) {
  if (radio.value === read('conversionDirection')) radio.checked = true;
  radio.addEventListener('change', updateDirection);
}

function bindSettings(group, key, reset) {
  const checks = [...group.querySelectorAll('input')];
  let saved;
  try { saved = JSON.parse(read(key)); } catch { /* Use markup defaults. */ }
  for (const check of checks) {
    if (typeof saved?.[check.id] === 'boolean') check.checked = saved[check.id];
  }
  function apply(changed) {
    if (group.id === 'functionSettings') {
      for (const id of ['pasteAppend', 'appendOutput']) {
        const base = byId(id);
        const inline = byId(id + 'NoNewline');
        if (changed === base && !base.checked) inline.checked = false;
        if (inline.checked) base.checked = true;
      }
    }
    for (const check of checks) {
      if (check.dataset.target) byId(check.dataset.target).hidden = !check.checked;
    }
    placeSettings();
    save(key, JSON.stringify(Object.fromEntries(checks.map(check => [check.id, check.checked]))));
  }
  group.onchange = event => apply(event.target);
  reset.onclick = () => {
    for (const check of checks) check.checked = check.defaultChecked;
    apply();
  };
  apply();
}
bindSettings(byId('displaySettings'), 'buttonDisplaySettings', byId('resetDisplayBtn'));
bindSettings(byId('functionSettings'), 'buttonFunctionSettings', byId('resetFunctionBtn'));
setScale(scale);
updateDirection();
renderPreferences();
themeSwitch.onRestore(lang => {
  selected.language = languages.includes(lang) ? lang : languages[0];
  renderPreferences();
  placeSettings();
});

function flash(area) {
  if (!byId('flashHighlight').checked) return;
  area.classList.remove('flash');
  void area.offsetWidth;
  area.classList.add('flash');
}

// Keep a short, in-memory history of button and drop actions. A swap is one action.
const undoButtons = new Map([[input, byId('undoInput')], [output, byId('undoOutput')]]);
let historyEntries = [];
function lastEdit(area) {
  const entry = historyEntries.findLast(batch => batch.some(item => item.area === area));
  // Undo a swap only when neither side has been changed since.
  if (entry?.length === 2 && entry !== historyEntries.at(-1)) return;
  return entry;
}
function updateUndoButtons() {
  for (const [area, button] of undoButtons) button.hidden = !lastEdit(area);
}
function applyEdit(changes) {
  if (changes.every(([area, value]) => area.value === value)) return;
  historyEntries.push(changes.map(([area]) => ({
    area, value: area.value, start: area.selectionStart, end: area.selectionEnd,
    direction: area.selectionDirection, scroll: area.scrollTop
  })));
  if (historyEntries.length > 10) historyEntries.shift();
  for (const [area, value] of changes) {
    area.value = value;
    updateCount(area);
    flash(area);
  }
  updateUndoButtons();
}
function write(area, text, appendKey) {
  if (appendKey && byId(appendKey).checked && area.value) {
    const separator = byId(appendKey + 'NoNewline').checked ? '' : '\n';
    text = area.value + separator + text;
  }
  applyEdit([[area, text]]);
}
function clearArea(area) {
  if (!area.value) return;
  write(area, '');
  notify('cleared');
}
function restore(area) {
  const entry = lastEdit(area);
  if (!entry) return;
  historyEntries.splice(historyEntries.indexOf(entry), 1);
  area.focus({preventScroll: true});
  for (const item of entry) {
    item.area.value = item.value;
    item.area.setSelectionRange(item.start, item.end, item.direction);
    item.area.scrollTop = item.scroll;
    updateCount(item.area);
    flash(item.area);
  }
  updateUndoButtons();
  notify('restored');
}
for (const [area, undo] of undoButtons) {
  undo.onclick = () => restore(area);
  area.oninput = () => {
    // Native editing owns Ctrl+Z from here. Discard dependent swaps and older states.
    const swap = historyEntries.findLastIndex(batch => batch.length === 2);
    historyEntries = historyEntries.slice(swap + 1).filter(batch => batch[0].area !== area);
    updateUndoButtons();
    updateCount(area);
  };
}
byId('clearInputBtn').onclick = () => clearArea(input);
byId('clearOutputBtn').onclick = () => clearArea(output);
byId('swapBtn').onclick = () => {
  applyEdit([[input, output.value], [output, input.value]]);
  notify('swapped');
};
for (const button of document.querySelectorAll('button[data-for]')) {
  const area = byId(button.dataset.for);
  button.onmouseenter = () => area.classList.add('highlight');
  button.onmouseleave = () => area.classList.remove('highlight');
}

// The lightweight UI runs before the deferred conversion libraries.
let loadingLibraries = true;
document.addEventListener('DOMContentLoaded', () => loadingLibraries = false);
function convert() {
  if (!input.value.trim()) return notify('empty', true);
  if (!window.OpenCC) return notify(loadingLibraries ? 'loading' : 'failed', true);
  const simplify = nextDirection === 't2s';
  const from = simplify ? (selected.variant === 'twp' ? 'twp' : 't') : 'cn';
  const to = simplify ? 'cn' : selected.variant;
  try {
    const converter = window.OpenCC.Converter({from, to});
    write(output, converter(input.value), 'appendOutput');
  } catch {
    return notify('failed', true);
  }
  notify(simplify ? 'convertedS' : 'convertedT');
  if (directionMode() === 'auto') {
    nextDirection = simplify ? 's2t' : 't2s';
    renderDirection();
  }
}
byId('toggleConvertBtn').onclick = convert;

// Ctrl+Enter can replace the output while keyboard focus stays in the input.
let undoConversion = false;
for (const type of ['pointerdown', 'focusin', 'input']) {
  document.addEventListener(type, () => undoConversion = false);
}
document.addEventListener('keydown', event => {
  const justConverted = undoConversion;
  if (!['Control', 'Meta'].includes(event.key)) undoConversion = false;
  if (event.isComposing || event.repeat || document.querySelector('[aria-expanded="true"]') || byId('fileEncoding').open) return;
  if (!event.ctrlKey && !event.metaKey) return;
  if (!event.shiftKey && !event.altKey && event.key.toLowerCase() === 'z') {
    const area = !justConverted && undoButtons.has(event.target)
      ? event.target : historyEntries.at(-1)?.[0].area;
    if (area && lastEdit(area)) {
      event.preventDefault();
      restore(area);
    }
  } else if (event.key === 'Enter') {
    event.preventDefault();
    const previous = historyEntries.at(-1);
    convert();
    undoConversion = historyEntries.at(-1) !== previous;
  }
});


// 修復表：PUA → 正確字（可自行擴充）
const puaFixMap = {
    "\uE000": "．",
    "\uE001": "、",
    "\uE002": "。",
    "\uE003": "．",
    "\uE004": "○",
    "\uE005": "●",
    "\uE006": "◎",
    "\uE007": "☆",
    "\uE008": "★",
    "\uE009": "◇",
    "\uE00A": "◆",
    "\uE00B": "□",
    "\uE00C": "■",
    "\uE00D": "△",
    "\uE00E": "▲",
    "\uE00F": "▽",
    "\uE010": "▼",
    "\uE011": "※",
    "\uE012": "→",
    "\uE013": "←",
    "\uE014": "↑",
    "\uE015": "↓",
    "\uE016": "↔",
    "\uE017": "‧",
    "\uE018": "—",
    "\uE019": "–",
    "\uE01A": "―",
    "\uE01B": "…",
    "\uE707": "器",
    "\uF707": "器",
    "\uE5D0": "龜",
    "\uE5D1": "龜",
    "\uE7C9": "臺",
    "\uE7CA": "台",
    "\uF761": "谴",
    "\uF849": "蔣",
    "\uF8A1": "，",
    "\uF8A2": "。",
    "\uF8A3": "、",
    "\uF8A4": "；",
    "\uF8A5": "：",
    "\uF8A6": "？",
    "\uF8A7": "！",
    "\uF8A8": "⋯",
    "\uF8A9": "……",
    "\uF8AA": "—",
    "\uF8AB": "–",
    "\uF8AC": "―",
    "\uF8AD": "…",
    // 更多可從 HKSCS-2008 PUA mapping 補
    // 來源是黑暗執行緒部落格 + PTT/巴哈姆特 等台灣社群常見補丁
};

// Preserve the original repair table's Big5 round-trip test for both repair directions.
function canEncodeInBig5(char) {
  try { return iconv.decode(iconv.encode(char, 'big5'), 'big5') === char; }
  catch { return false; }
}
function repair(wrongEncoding, originalEncoding) {
  const text = input.value;
  if (!text.trim()) return notify('empty', true);
  if (typeof iconv === 'undefined') return notify(loadingLibraries ? 'loading' : 'failed', true);
  const transcode = part => iconv.decode(iconv.encode(part, wrongEncoding), originalEncoding);
  try {
    let result = '';
    if (byId('CustomFixMap').checked) {
      let segment = '';
      for (const char of text) {
        if (canEncodeInBig5(char)) {
          segment += char;
        } else {
          if (segment) result += transcode(segment);
          segment = '';
          result += puaFixMap[char] || char;
        }
      }
      if (segment) result += transcode(segment);
    } else {
      result = transcode(text);
    }
    write(output, result, 'appendOutput');
    notify('repaired');
  } catch {
    notify('repairError', true);
  }
}
byId('fixGbkBtn').onclick = () => repair('big5', 'gbk');
byId('fixBig5Btn').onclick = () => repair('gbk', 'big5');

byId('copyOutputBtn').onclick = async () => {
  if (!output.value) return notify('noOutput', true);
  try {
    await navigator.clipboard.writeText(output.value);
  } catch {
    output.focus();
    output.select();
    try {
      if (!document.execCommand('copy')) return notify('copyError', true);
    } catch { return notify('copyError', true); }
  }
  flash(output);
  notify('copied');
};
function pasteText(text) {
  write(input, text, 'pasteAppend');
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
  input.scrollTop = input.scrollHeight;
}
byId('pasteBtn').onclick = async () => {
  try {
    const text = await navigator.clipboard.readText();
    if (!text) return notify('emptyClip', true);
    pasteText(text);
    notify('pasted');
  } catch {
    input.focus();
    notify('pasteError', true);
  }
};

const fileInput = byId('fileInput');
const encodingDialog = byId('fileEncoding');
function detectEncoding(bytes) {
  if (bytes[0] === 255 && bytes[1] === 254) return 'utf-16le';
  if (bytes[0] === 254 && bytes[1] === 255) return 'utf-16be';
  return 'utf-8';
}
function chooseEncoding() {
  encodingDialog.returnValue = '';
  return new Promise(resolve => {
    encodingDialog.addEventListener('close', () => resolve(encodingDialog.returnValue), {once: true});
    encodingDialog.showModal();
  });
}
let importing = false;
async function importFile(file) {
  if (!file || importing) return;
  importing = true;
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const choice = importEncoding().value;
    let encoding = choice === 'detect' ? detectEncoding(bytes) : choice;
    let text;
    try {
      text = new TextDecoder(encoding, {fatal: true}).decode(bytes);
    } catch {
      encoding = await chooseEncoding();
      if (!encoding) return;
      text = new TextDecoder(encoding, {fatal: true}).decode(bytes);
    }
    if (!text) return notify('fileEmpty', true);
    pasteText(text);
    notify('imported');
    statusBox.textContent += ' · ' + encoding.toUpperCase();
  } catch {
    notify('fileError', true);
  } finally {
    importing = false;
  }
}
byId('importBtn').onclick = () => fileInput.click();
fileInput.onchange = () => {
  const file = fileInput.files[0];
  fileInput.value = '';
  importFile(file);
};
input.ondragover = event => {
  event.preventDefault();
  input.classList.add('dragover');
};
input.ondragleave = () => input.classList.remove('dragover');
input.ondrop = event => {
  event.preventDefault();
  input.classList.remove('dragover');
  if (event.dataTransfer.files.length) return importFile(event.dataTransfer.files[0]);
  const text = event.dataTransfer.getData('text/plain');
  if (text) pasteText(text);
};
byId('downloadBtn').onclick = () => {
  if (!output.value) return notify('noOutput', true);
  const url = URL.createObjectURL(new Blob([output.value], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'converted.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
};
