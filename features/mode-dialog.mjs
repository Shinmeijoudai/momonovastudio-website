const mobileModes = matchMedia('(max-width: 760px)');
const closeLabels = { en: 'Close', th: 'ปิด', ja: '閉じる', ko: '닫기', 'zh-CN': '关闭', 'zh-TW': '關閉', es: 'Cerrar', 'pt-BR': 'Fechar', id: 'Tutup', vi: 'Đóng', fil: 'Isara' };

document.addEventListener('click', event => {
  const dialog = document.querySelector('.mode-dialog');
  if (!dialog) return;
  if (event.target === dialog) {
    dialog.close();
    return;
  }
  const summary = event.target.closest('.mode-card > summary');
  if (!summary || !mobileModes.matches || typeof dialog.showModal !== 'function') return;

  event.preventDefault();
  const info = summary.parentElement.querySelector('.mode-info').cloneNode(true);
  dialog.querySelector('.mode-dialog-content').replaceChildren(info);
  dialog.querySelector('#mode-dialog-title').textContent = summary.querySelector('.mode-name').textContent;
  dialog.querySelector('.mode-dialog-close').setAttribute('aria-label', closeLabels[document.documentElement.lang] ?? closeLabels.en);
  summary.focus({ preventScroll: true });
  dialog.showModal();
});

mobileModes.addEventListener('change', event => {
  if (!event.matches) document.querySelector('.mode-dialog[open]')?.close();
});
