// スライド本体と投影用の余白で、横方向の一本指操作だけを受け付ける。
(() => {
  const surface = document.querySelector('[data-slide-swipe]');
  const prev = document.querySelector('#prevButton, #prevBtn, #prev');
  const next = document.querySelector('#nextButton, #nextBtn, #next');
  if (!surface || !prev || !next) return;

  const counter = document.querySelector('#page-count, #pageCount, #counter');
  const controls = 'a, button, input, select, textarea, label, summary, video, audio, iframe, canvas, [data-no-swipe], [contenteditable], [role="button"], [role="slider"], [draggable="true"]';
  const overlay = 'dialog[open], #overview.open, #helpPanel.open, #panel:not([hidden])';
  const zoomed = () => window.visualViewport && window.visualViewport.scale > 1.01;
  let start;

  // 別の領域に2本目の指が触れた場合も、先の操作を破棄する。
  document.addEventListener('touchstart', event => {
    start = null;
    if (event.touches.length !== 1 || zoomed()) return;
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    if (!surface.contains(target) || target.closest(controls) || document.querySelector(overlay)) return;
    const touch = event.touches[0];
    // ブラウザの「戻る」「進む」が始まる画面端は使わない。
    if (touch.clientX < 24 || touch.clientX > window.innerWidth - 24) return;
    start = { x: touch.clientX, y: touch.clientY, id: touch.identifier };
  }, { capture: true, passive: true });

  surface.addEventListener('touchcancel', () => { start = null; }, { passive: true });
  surface.addEventListener('touchend', event => {
    const from = start;
    start = null;
    if (!from || event.touches.length || zoomed() || document.querySelector(overlay)) return;
    const touch = Array.from(event.changedTouches).find(t => t.identifier === from.id);
    if (!touch || window.getSelection()?.isCollapsed === false) return;
    const dx = touch.clientX - from.x;
    const dy = touch.clientY - from.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
    if (event.cancelable) event.preventDefault();
    // 先頭・末尾の制御やURL・ノートの更新は既存のボタンと共通。
    const button = dx < 0 ? next : prev;
    if (button.disabled) return;
    button.click();
    // 図解の再生を妨げず、移動したページ番号だけを短く強調する。
    if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      counter?.animate?.([{ color: '#72f2da', transform: 'scale(1.1)' }, { transform: 'scale(1)' }],
        { duration: 320, easing: 'ease-out' });
    }
  }, { passive: false });
})();
