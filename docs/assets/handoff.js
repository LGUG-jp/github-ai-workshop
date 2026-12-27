// 操作は図の中だけで完結し、AIへの送信やファイル操作は行わない。
document.querySelectorAll('.handoff').forEach(figure => {
  const paths = figure.querySelectorAll('button[data-detail]');
  const detail = figure.querySelector('.handoff-detail');
  if (!detail) return;
  for (const path of paths) {
    path.addEventListener('click', () => {
      if (path.getAttribute('aria-pressed') === 'true') {
        // 講師が同じ場面や行を選ぶと、読み上げを繰り返さずに経路だけをたどり直せる。
        for (const animation of path.getAnimations({ subtree: true })) {
          animation.currentTime = 0;
          animation.play();
        }
        return;
      }
      for (const item of paths) item.setAttribute('aria-pressed', String(item === path));
      detail.textContent = path.dataset.detail;
    });
  }
});
