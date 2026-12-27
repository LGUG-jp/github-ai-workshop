// R05の説明模型。両一覧を同じ操作・版から描画する。
(() => {
  const race = document.querySelector('.race');
  if (!race) return;
  const [steps, versions] = race.querySelectorAll('.race-tools');
  const [first, second] = race.querySelectorAll('.slot');
  if (!steps || !versions || !first || !second) return;
  function render() {
    const step = [...steps.children].findIndex(button => button.matches('[aria-pressed=true]'));
    const double = step === 2 && versions.firstElementChild.matches('[aria-pressed=true]');
    first.classList.toggle('conflict', double);
    first.classList.toggle('blocked', step === 2 && !double);
    second.classList.toggle('confirmed', step >= 1);
    const labels = [double ? '予約確定' : '申請中', step ? '予約確定' : '申請中'];
    race.querySelectorAll('output').forEach((cell, index) => {
      cell.textContent = labels[Math.floor(index / 2)];
      cell.classList.toggle('fixed', cell.textContent === '予約確定');
    });
    race.querySelector('[role=status]').textContent = [
      '申請中の2件は、まだどちらも部屋を使えません。',
      '043が先に確定しました。042の時間帯と重なります。',
      double ? 'B｜承認時に重なりを見逃し、13:30〜14:00が二重に確定しました。'
        : 'C｜043と重なるため、042は承認できず、申請中のままです。'
    ][step];
  }
  for (const group of [steps, versions]) {
    for (const button of group.children) {
      button.addEventListener('click', () => {
        for (const item of group.children) item.setAttribute('aria-pressed', String(item === button));
        render();
      });
    }
  }
  render();
})();
