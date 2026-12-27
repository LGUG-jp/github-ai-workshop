for (const button of document.querySelectorAll('.checks button')) {
  button.addEventListener('click', () => {
    button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') !== 'true');
  });
}

// 操作模型。変わるのは復元用の控えだけで、配布先は更新しない。
const backup = document.querySelector('.backup');
const [save, reset] = backup.querySelectorAll('button');
const archive = backup.querySelector('.routes span');
function showBackup(saved) {
  save.setAttribute('aria-pressed', saved);
  reset.setAttribute('aria-pressed', !saved);
  archive.textContent = saved ? 'v1 と v2' : 'v1 のみ';
  archive.classList.toggle('saved', saved);
}
save.addEventListener('click', () => showBackup(true));
reset.addEventListener('click', () => showBackup(false));
