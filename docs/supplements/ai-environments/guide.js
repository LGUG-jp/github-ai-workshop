for (const block of document.querySelectorAll('pre[data-copy]')) {
  const controls = document.createElement('div');
  controls.className = 'copy-controls';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `${block.dataset.copy}をコピー`;
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  controls.append(button, status);
  block.after(controls);

  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(block.textContent);
      status.textContent = 'コピーしました。';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(block);
      status.textContent = '自動コピーできません。上の枠の本文を手動でコピーしてください。';
    }
  });
}
