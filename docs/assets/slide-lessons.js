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
    return select;
  }

  function draw() {
    title.textContent = '「できました」を、自分の目で確かめる';
    subtitle.textContent = '変更後の index.html を開き直し、抽選前と抽選後の表示を比べます。';
    const checks = all('.w-card').map(c => c.querySelector('p').textContent);
    body.innerHTML = `<div class="experiment"><div class="lottery"><div class="bar">おみくじ　 /　操作模型</div>
      <div class="result" aria-live="polite"><strong></strong><div></div></div>
      <div class="tools">${button('抽選する')}${button('最初に戻す')}</div></div>
      <div class="checks"><b>実際のアプリで確認すること</b><ol>${checks.map(c=>`<li>${c}</li>`).join('')}</ol></div></div>
      <div class="paper">表示例：抽選前は空欄 → 初回 09:00:00 → 5秒後に再抽選 09:00:05</div>`;
    const [action, reset] = all('button');
    function update(step) {
      find('.result strong').textContent = ['今日の運勢は？','大吉','吉'][step];
      find('.result div').textContent = ['', '抽選時刻　09:00:00', '抽選時刻　09:00:05'][step];
      action.textContent = ['抽選する','5秒後に再抽選','もう一度試す'][step];
      all('li').forEach((li,i) => li.classList.toggle('current', i === step));
      action.onclick = () => update((step+1)%3);
    }
    reset.onclick = () => update(0);
    update(0);
  }

  function branch() {
    title.textContent = '元のアプリを守りながら、改善する';
    const phases = ['分ける','変更を記録','PRで確認','取り込む'];
    body.innerHTML = `<div class="branch"><svg viewBox="0 0 1100 225" role="img" aria-label="mainから作業ブランチを分け、変更を記録してPRで確認し、承認後にmainに取り込む模式図">
      <text x="18" y="44">main</text><path d="M125 38H1060" stroke="#244b75" stroke-width="6"/>
      <path id="track" pathLength="100" d="M184 38C260 38 224 160 314 160H796C886 160 864 38 938 38" fill="none" stroke-width="7" stroke-linecap="round"/>
      <use id="route" href="#track"/>
      <text x="376" y="88">作業中、main の表示は変わらない</text>
      <text x="18" y="169">作業ブランチ</text><text x="18" y="202" font-size="20">feature/issue-1</text>
      ${[[184,38],[454,160],[745,160],[938,38]].map(([x,y],i)=>`<g><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y+48}" text-anchor="middle">${i+1} ${phases[i]}</text></g>`).join('')}</svg>
      <div class="states" aria-live="polite"><span></span><span></span></div>
      <div class="tools">${button('再生')}<div>${phases.map(button).join('')}</div>${button('最初に戻す')}</div></div>`;
    playback('.tools div button', i => {
      find('#route').style.strokeDashoffset = [78,59,27,0][i];
      all('g').forEach((g,j)=>g.classList.toggle('done',j<=i));
      const [main,work] = all('.states span');
      main.textContent='main　'+(i===3?'抽選時刻あり':'抽選時刻なし');
      work.textContent=['作業側　抽選時刻なし','作業側　抽選時刻あり','PR　時刻表示を確認','Merge　確認した変更を反映'][i];
    });
  }

  function playback(selector, render) {
    let timer, index;
    const [play, reset] = all('.tools > button');
    const steps = all(selector);
    const last = steps.length - 1;
    function stop() {
      clearInterval(timer);
      timer = null;
      play.textContent = index === last ? '再実行' : '再生';
    }
    const select = choose(selector, i => {
      index = i;
      render(i);
      if (i === last || !timer) stop();
    });
    play.onclick = () => {
      if (timer) return stop();
      if (index === last) select(0);
      play.textContent = '一時停止';
      timer = setInterval(() => select(index + 1), 2200);
    };
    steps.forEach(step => step.addEventListener('click', stop, true));
    reset.onclick = () => { stop(); select(0); };
    new MutationObserver(()=>{if(!slide.classList.contains('active'))stop();}).observe(slide,{attributes:true,attributeFilter:['class']});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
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
    body.innerHTML=`<div class="tools">${['全体',...labels].map(button).join('')}</div><div class="writing"></div>`;
    find('.writing').append(...prompts);
    choose('.tools button', index=>all('pre span').forEach((s,i)=>s.classList.toggle('current',i+1===index)));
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
      'AIが時刻を追加し、テストを支援する',
      '人が表示を試し、取り込んでよいか判断する',
      '確認した変更が、元の版にも入る'
    ];
    body.innerHTML = `<div class="journey"><div class="steps">${stages.join('')}</div>
      <div class="versions"><div class="tools">おみくじの表示例 ${button('再生')}${button('最初に戻す')}</div>
      <div aria-live="polite"><h3></h3>
        <div class="version"><b>元の版</b><span></span></div>
        <div class="version"><b>作業用の版</b><span></span></div>
      </div><p>取り込みと、利用者への公開は別の操作です。</p></div></div>
      <div class="paper">実装で作業用の版に時刻を追加。人が確認し、Merge で元の版に反映します。</div>`;
    playback('.steps button', i => {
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
