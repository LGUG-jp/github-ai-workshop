document.querySelectorAll('section[data-lesson]').forEach(slide => {
  const body = slide.querySelector('.w-body,.glossary,.workflow,.roles');
  const note = slide.querySelector('.w-note,.legend,.roles-note');
  const title = slide.querySelector('.title');
  const subtitle = slide.querySelector('.subtitle');
  const find = selector => body.querySelector(selector);
  const all = selector => [...body.querySelectorAll(selector)];
  const button = label => `<button type="button">${label}</button>`;
  body.className = 'lesson';
  body.addEventListener('click', event => event.stopPropagation());

  function choose(selector, render) {
    const buttons = all(selector);
    function select(index) {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index));
      render(index);
    }
    buttons.forEach((b, i) => b.onclick = () => select(i));
    select(0);
  }

  function draw() {
    title.textContent = '「できました」を、自分の目で確かめる';
    const checks = find('.checks');
    body.innerHTML = `<div class="experiment"><div class="lottery">
      <label class="bar">操作模型　<select><option value="pass">正常例</option><option value="fail">失敗例</option></select></label>
      <div class="result" aria-live="polite"><strong></strong><div></div><small></small></div>
      <div class="tools">${button('抽選する')}${button('最初に戻す')}</div></div></div>
      <div class="paper">再抽選の例：09:00:00 から 09:00:05 に変われば成功。09:00:00 のままなら失敗。</div>`;
    find('.experiment').append(checks);
    const [action, reset] = all('button');
    const mode = find('select');
    const rows = all('tbody tr');
    function record(row, observation, status) {
      row.cells[1].textContent = observation;
      row.cells[2].className = status;
      row.cells[2].textContent = {pass:'成功', fail:'失敗', unknown:'未確認'}[status];
    }
    function update(step) {
      const finished = step === 2;
      const failed = finished && mode.value === 'fail';
      const time = finished && !failed ? '09:00:05' : '09:00:00';
      find('.result strong').textContent = ['今日の運勢は？','大吉','吉'][step];
      find('.result div').textContent = step ? '抽選時刻　' + time : '';
      find('.result small').textContent = finished ? (failed ? '失敗：時刻が変わらない' : '成功：時刻が更新された') : '';
      record(rows[1], step ? '端末と同じ 09:00:00' : '抽選前', step ? 'pass' : 'unknown');
      record(rows[2], finished ? '09:00:00 → ' + time : '再抽選前', finished ? mode.value : 'unknown');
      rows.forEach((row,i) => row.classList.toggle('current', i === step));
      action.hidden = finished;
      action.textContent = step ? '5秒後に再抽選' : '抽選する';
      action.onclick = () => update(step + 1);
      if (finished) reset.focus();
    }
    mode.onchange = reset.onclick = () => update(0);
    update(0);
  }

  function branch() {
    title.textContent = '元のアプリを守りながら、改善する';
    subtitle.textContent = '作業ブランチに追加した時刻表示は、どの工程で main に入るでしょうか？';
    const phases = ['分ける','コミット・Push','PRで確認','マージ'];
    body.innerHTML = `<div class="branch">
      <div class="tools">${phases.map((label,i)=>button(`${i+1} ${label}`)).join('')}</div>
      <svg viewBox="0 0 1100 225" role="img" aria-label="mainから作業ブランチを分け、変更を記録してPRで確認し、承認後にmainに取り込む模式図">
      <text x="18" y="44">main</text><path d="M125 38H1060" stroke="#244b75" stroke-width="6"/>
      <path id="track" pathLength="100" d="M184 38C260 38 224 160 314 160H796C886 160 864 38 938 38" fill="none" stroke-width="7" stroke-linecap="round"/>
      <use id="route" href="#track"/>
      <text x="376" y="88">マージするまで main は変わらない</text>
      <text x="18" y="169">作業ブランチ</text><text x="18" y="202" font-size="20">feature/issue-1</text>
      ${[[184,38],[454,160],[745,160],[938,38]].map(([x,y],i)=>`<g><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y+48}" text-anchor="middle">${i+1} ${phases[i]}</text></g>`).join('')}</svg>
      <div class="states" aria-live="polite"><span></span><span></span></div>
    </div>`;
    playSteps(slide, all('.tools button'), i => {
      find('#route').style.strokeDashoffset = [78,59,27,0][i];
      all('g').forEach((g,j) => {
        g.classList.toggle('done',j<=i);
        g.classList.toggle('at-step',j===i);
      });
      const [main,work] = all('.states span');
      main.textContent='main　'+(i===3?'抽選時刻あり':'抽選時刻なし');
      work.textContent=['作業側　抽選時刻なし','作業側　抽選時刻あり','PR　時刻表示を確認','Merge　確認した変更を反映'][i];
    });
  }

  function map() {
    const rows=all('.w-card').map((item,i)=>`<div><small>0${i+1}</small><b>${item.querySelector('h3').textContent.replace('エンジニアリング','')}</b><span>${item.querySelector('p').textContent}</span></div>`);
    body.innerHTML=`<div class="atlas"><div><h3>今回の中心</h3>${rows.slice(0,2).join('')}</div><div><h3>これからの学び</h3>${rows.slice(2).join('')}</div></div>`;
  }

  function compare() {
    subtitle.textContent='A はアプリの作成、B は仕様案まで。AIに任せる範囲にも注目してください。';
    const prompts=all('.w-prompt');
    const pre=prompts[1].querySelector('pre');
    const lines=pre.textContent.split('\n');
    const labels=['利用者','技術の制約','機能','作業範囲'];
    pre.replaceChildren();
    lines.forEach((line,i)=>{
      const span=document.createElement('span');span.textContent=line;span.dataset.label=labels[i];
      if(i)pre.append('\n');pre.append(span);
    });
    body.innerHTML='<div class="writing"></div>';
    find('.writing').append(...prompts);
  }

  function skills() {
    const tasks=[['画面を改善','画面設計','配置を比較し、操作を確かめる','配色・操作性の資料'],['文章を直す','文章の推敲','読者に合わせ、用語をそろえる','用語集'],['不具合を直す','不具合の調査','再現条件と期待結果を比べる','再現用のスクリプト']];
    body.innerHTML=`<div class="tools">依頼例を選択　${tasks.map(t=>button(t[0])).join('')}</div>
      <div class="paths"><div><h3>① 候補を見る</h3><small>名前・説明から ② 選ぶ</small>${tasks.map(t=>`<div>${t[1]}</div>`).join('')}</div>
      <div aria-live="polite"><h3>③ 本文を読む</h3><small>SKILL.md</small><b></b><p></p></div>
      <div><h3>④ 必要なときだけ</h3><small>追加で参照する例</small><b></b></div></div>
      <div class="paper">${tasks.map(t=>t.join(' → ')).join('<br>')}</div>`;
    choose('button', i=>{
      all('.paths>div:first-child div').forEach((el,j)=>el.classList.toggle('current',i===j));
      const [name,ref]=all('.paths b');name.textContent=tasks[i][1];find('.paths p').textContent=tasks[i][2];ref.textContent=tasks[i][3];
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        all('.paths>div').forEach((part,j) => part.animate(
          [{opacity:.35,transform:'translateX(-12px)'},{opacity:1,transform:'none'}],
          {duration:320,delay:j*260,fill:'backwards'}
        ));
      }
    });
  }

  function terms() {
    const examples=['抽選した時刻も見たい、と書く','時刻表示を試す場所を分ける','時刻を追加した変更を記録する','記録した変更をGitHubに送る','時刻の表示を確認してもらう','確認した変更を本流に取り込む'];
    const terms=all('.term-card').map(c=>['.tag','.term','.desc'].map(s=>c.querySelector(s).textContent));
    subtitle.textContent='例：「おみくじを引いた時刻も見たい」。動詞を選ぶと、作業の例が分かります。';
    body.innerHTML=`<div class="timeline">${terms.map(([verb,name,desc],i)=>button(`<b>${verb}</b><span>0${i+1}</span>${name}<small>${desc}</small>`)).join('')}</div><div class="story" aria-live="polite"></div>`;
    choose('button', i=>{find('.story').innerHTML=`<b>${terms[i][1]}</b><div>${examples[i]}<small>${terms[i][2]}</small></div>`;});
  }
  function workflow() {
    subtitle.textContent = '例：抽選した時刻を表示したい。元のアプリが変わるのはいつ？';
    const stages = all('.flow-card').map((card,i) => button(
      `<span>0${i+1}</span><b>${card.querySelector('h3').textContent}</b><small>${card.querySelector('p').textContent}</small>`
    ));
    const messages = [
      '「いつ引いたか分からない」と記録する',
      '元の版から、作業用の版を分ける',
      'AIと一緒に作業用の版に時刻を追加する',
      '人が引き直し、時刻が更新されるか試す',
      'マージすると、元の版にも時刻が出る'
    ];
    body.innerHTML = `<div class="journey"><div class="steps">${stages.join('')}</div>
      <div class="versions"><b>おみくじの表示例</b>
      <div aria-live="polite"><h3></h3>
        <div class="version"><b>元の版</b><span></span></div>
        <div class="version"><b>作業用の版</b><span></span></div>
      </div><p>取り込みと、利用者への公開は別の操作です。</p></div></div>
      <div class="paper">実装で作業用の版に時刻を追加。人が確認してマージすると元の版に反映されます。公開は別の操作です。</div>`;
    playSteps(slide, all('.steps button'), i => {
      const [main,work] = all('.version span');
      const result = timed => timed ? '大吉　抽選時刻 09:00:00' : '大吉　時刻なし';
      find('h3').textContent = messages[i];
      main.textContent = result(i === 4);
      work.textContent = i === 0 ? 'まだ分けていません' : result(i >= 2);
      main.classList.toggle('current', i === 4);
      work.classList.toggle('current', i === 2 || i === 3);
    });
  }

  function handoff() {
    subtitle.textContent = '例：おみくじの改善を相談してから、変更を確認するまで。役割を選んでみましょう。';
    const roles = all('.role-card');
    const duties = all('.role-copy');
    const examples = [
      ['相談から、Issue の案へ','「いつ引いたか知りたい」','抽選したときの時刻を表示する。引き直したら更新する。'],
      ['合意した条件から、変更案へ','「この条件で直して、試して」','抽選の直後と、もう一度引いたときの表示を確かめる。'],
      ['変更案から、人の判断へ','「この変更を取り込んでよい？」','Issue の条件と、PR に残した変更内容や確認結果を見比べる。']
    ];
    body.innerHTML = `<div class="exchange">${roles.map(role=>button(
      `<b>${role.querySelector('h3').textContent}</b>${role.querySelector('.role-name').textContent}`
    )).join('<span aria-hidden="true">→</span>')}</div>
      <div class="transfer" aria-live="polite"><div><small></small><h3></h3><p></p></div><div class="duties"></div></div>
      <div class="paper">${roles.map(role=>`<b>${role.querySelector('h3').textContent}</b>　${role.querySelector('.role-copy').innerHTML.replaceAll('<br>','、')}`).join('<br>')}</div>`;
    choose('.exchange button', i => {
      const [label,request,answer] = examples[i];
      find('small').textContent = label;
      find('h3').textContent = request;
      find('p').textContent = answer;
      find('.duties').replaceChildren(duties[i]);
    });
  }

  const lessons = {draw, branch, map, compare, skills, terms, workflow, handoff};
  lessons[slide.dataset.lesson]();
  if(note)body.append(note);
});

// 会話のどの言葉が実習カードのどの条件に対応するかを示す。
document.querySelectorAll('.request-card').forEach(card => {
  const rows = card.querySelectorAll('[data-condition]');
  playSteps(card.closest('.slide'), [...card.querySelectorAll('.bubble')], index => {
    rows.forEach((row, i) => {
      const matched = i === index;
      row.classList.toggle('matched', matched);
      if (matched) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    });
  });
});

// 再生と直接選択で同じ表示処理を使う。ページを離れたら勝手に先へ進めない。
function playSteps(slide, steps, render) {
  const controls = document.createElement('div');
  controls.className = 'lesson-playback';
  controls.innerHTML = '<button type="button"></button><button type="button">最初へ</button>';
  slide.querySelector('.title').after(controls);
  const [play, reset] = controls.children;
  let current = 0;
  let timer;
  function pause() {
    clearInterval(timer);
    timer = null;
    play.textContent = current === steps.length - 1 ? 'もう一度' : current ? '再開' : '順に再生';
  }
  function select(index) {
    current = index;
    steps.forEach((step, i) => step.setAttribute('aria-pressed', String(i === index)));
    render(index);
    if (!timer || index === steps.length - 1) pause();
  }
  steps.forEach((step, i) => step.addEventListener('click', () => {
    pause();
    select(i);
  }));
  reset.onclick = () => { pause(); select(0); };
  play.onclick = () => {
    if (timer) return pause();
    if (current === steps.length - 1) select(0);
    play.textContent = '一時停止';
    timer = setInterval(() => select(current + 1), 2800);
  };
  new MutationObserver(() => {
    if (!slide.classList.contains('active')) pause();
  }).observe(slide, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  window.addEventListener('beforeprint', pause);
  select(0);
}
