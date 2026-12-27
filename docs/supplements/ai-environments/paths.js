(() => {
  const original = 'おみくじアプリ';
  const revised = '今日のおみくじ';

  function comparison(page) {
    if (page === '11') return `
      <table aria-label="経路ごとの作業と読み取り">
        <thead><tr><th>経路</th><th>作業</th><th>新しい行</th></tr></thead>
        <tbody>
          <tr><th>遠隔操作</th><td></td><td></td></tr>
          <tr><th>クラウド</th><td>できる</td><td></td></tr>
        </tbody>
      </table>`;
    if (page === '12') return `
      <table aria-label="電源と手元だけの変更で比べる、読める見出し">
        <thead><tr><th>電源</th><th>変更</th><th>遠隔操作</th><th>クラウド</th></tr></thead>
        <tbody>
          <tr><th>オン</th><td>あり</td><td>新しい行</td><td>元の行</td></tr>
          <tr><th>オフ</th><td>あり</td><td>接続不可</td><td>元の行</td></tr>
          <tr><th>オン</th><td>なし</td><td>元の行</td><td>元の行</td></tr>
          <tr><th>オフ</th><td>なし</td><td>接続不可</td><td>元の行</td></tr>
        </tbody>
      </table>`;
    return page === '9'
      ? `<div class="path-key"><b>手元の PC に保存した行</b><strong></strong>遠隔操作で開くのは、このフォルダです。</div>`
      : `<div class="path-key"><b>GitHub から取得する行</b><strong>${original}</strong>クラウドでは、指定したブランチから毎回コピーを取ります。</div>`;
  }

  function setup(lab) {
    const page = lab.dataset.case;
    const state = { power: page !== '11', change: page !== '12', remote: page !== '10' };
    lab.innerHTML = `
      <div class="path-options">
        <b>操作模型（送信なし）</b>
        <div role="group" aria-label="PC の電源">
          PC の電源
          <button type="button" name="power" value="yes">オン</button>
          <button type="button" name="power" value="no">オフ</button>
        </div>
        <div role="group" aria-label="手元だけの変更">
          手元だけの変更
          <button type="button" name="change" value="yes">あり</button>
          <button type="button" name="change" value="no">なし</button>
        </div>
      </div>
      <div class="path-map" role="group" aria-label="スマホから指示する経路">
        <b class="path-phone">スマホ<br>で指示</b>
        <button type="button" name="remote" value="yes">遠隔操作</button>
        <div class="path-pc"><b>手元の PC</b><span></span></div>
        <button type="button" name="remote" value="no">クラウド</button>
        <div class="path-cloud"><b>クラウド</b>別のコピー</div>
        <span class="path-fetch">取得</span>
        <div class="path-source"><b>GitHub</b>${original}</div>
      </div>
      ${comparison(page)}
      <div class="path-result" role="status" aria-atomic="true">
        <b></b><b></b><span></span>
      </div>`;

    const buttons = lab.querySelectorAll('button');
    const rows = lab.querySelectorAll('tbody tr');
    const [heading, destination, reason] = lab.querySelector('.path-result').children;
    function render() {
      const { power, change, remote } = state;
      const local = change ? revised : original;
      const blocked = remote && !power;
      buttons.forEach(button => {
        button.setAttribute('aria-pressed', state[button.name] === (button.value === 'yes'));
      });
      lab.classList.toggle('path-off', !power);
      lab.querySelector('.path-pc span').textContent = power ? local : '電源オフ';
      if (page === '9') lab.querySelector('.path-key strong').textContent = local;
      if (page === '11') {
        rows[0].cells[1].textContent = power ? 'できる' : '接続不可';
        rows[0].cells[2].textContent = !power ? '接続不可' : change ? '読める' : '変更なし';
        rows[1].cells[2].textContent = change ? '読めない' : '変更なし';
      }
      const current = page === '11' ? (remote ? 0 : 1) : (change ? 0 : 2) + (power ? 0 : 1);
      rows.forEach((row, index) => row.setAttribute('aria-current', index === current));

      heading.textContent = blocked ? '見出し：読めません' : `読める見出し：${remote ? local : original}`;
      destination.textContent = `編集結果の保存先：${blocked ? 'なし' : remote ? 'PC の同じフォルダ' : 'クラウドの作業先'}`;
      if (blocked) reason.textContent = 'PC の電源がオフなので、スマホからその PC に接続できません。';
      else if (remote) reason.textContent = change
        ? '同じ PC のフォルダを開くので、GitHub に送っていない行も読めます。'
        : 'PC にだけ保存した変更がないので、見出しは GitHub と同じです。';
      else reason.textContent = change
        ? 'GitHub からコピーを取るので、PC にだけ保存した行は読めません。'
        : 'GitHub からコピーを取るので、PC の電源に関係なく元の行を読めます。';
    }
    buttons.forEach(button => button.addEventListener('click', () => {
      state[button.name] = button.value === 'yes';
      render();
    }));
    render();
  }
  document.querySelectorAll('.path-lab').forEach(setup);
})();
