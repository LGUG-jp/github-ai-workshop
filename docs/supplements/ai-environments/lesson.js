// 回答と表示元の切り替えだけを行う操作模型。実際のファイルには触れない。
for (const choices of document.querySelectorAll('.choices')) {
  const buttons = choices.querySelectorAll('button');
  const example = choices.closest('.explore');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      if (example) {
        example.querySelector('[role=status]').textContent = button.dataset.answer;
      } else {
        const screen = document.querySelector('#copies .screen');
        const edited = button === buttons[1];
        screen.querySelector('strong').textContent = edited ? '今日のおみくじ' : 'おみくじアプリ';
        screen.querySelector('p').textContent = edited ? '表示した場所：練習用' : '表示した場所：元のコピー';
      }
    });
  }
}
