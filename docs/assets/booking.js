// R05の説明模型。両一覧を同じ操作・版から描画する。
(() => {
  const race = document.querySelector('.race');
  if (!race) return;
  const [steps, versions] = race.querySelectorAll('.race-tools');
  if (!steps || !versions) return;
  function render() {
    const step = [...steps.children].findIndex(button => button.matches('[aria-pressed=true]'));
    const double = step === 2 && versions.firstElementChild.matches('[aria-pressed=true]');
    const labels = [double ? '予約確定' : '申請中', step ? '予約確定' : '申請中'];
    race.querySelectorAll('output').forEach((cell, index) => {
      cell.textContent = labels[Math.floor(index / 2)];
      cell.classList.toggle('fixed', cell.textContent === '予約確定');
    });
    race.querySelector('[role=status]').textContent = [
      '申請中の2件は、まだどちらも部屋を使えません。',
      '043が先に確定しました。042の時間帯と重なります。',
      double ? 'B｜再確認が抜け、同じ30分間が二重に確定しました。'
        : 'C｜043と重なるため042は申請中。別の時間なら取消後に再申請します。'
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
