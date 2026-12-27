// 操作は図の中だけで完結し、AIへの送信やファイル操作は行わない。
document.querySelectorAll('.handoff').forEach(figure => {
  const paths = figure.querySelectorAll('.handoff-path');
  const detail = figure.querySelector('.handoff-detail');
  for (const path of paths) {
    path.addEventListener('click', () => {
      for (const item of paths) item.setAttribute('aria-pressed', String(item === path));
      detail.textContent = path.dataset.detail;
    });
  }
});
