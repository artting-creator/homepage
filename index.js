const filePanel = document.querySelector('#file-panel');
document.querySelector('.files').addEventListener('click', () => filePanel.showModal());

if (location.hostname === 'neocities.org' || location.hostname.endsWith('.neocities.org')) {
  document.querySelector('.board').remove();
  filePanel.querySelectorAll('a[href$=".zip" i]').forEach(link => link.closest('.file').remove());
}
