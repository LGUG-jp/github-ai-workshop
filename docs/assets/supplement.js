// 2 本の補足教材で使う操作。スワイプは本編と同じボタンを経由する。
(() => {
  const get = id => document.getElementById(id);
  const slides = Array.from(document.querySelectorAll('.slide'));
  const list = get('list');
  let current = 0;
  const notes = get('notesPanel');
  const notice = get('notice');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let playing = null;

  const icons = {
    overviewButton: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    notesButton: 'M4 3h16v18H4z M8 8h8 M8 12h8 M8 16h5',
    fullButton: 'M9 3H3v6 M15 3h6v6 M3 15v6h6 M21 15v6h-6',
    printButton: 'M6 9V3h12v6 M6 18H3V9h18v9h-3 M6 15h12v6H6z M17 12h1',
    helpButton: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 5 2l-2 2v1 M12 17h.01'
  };
  for (const [id, path] of Object.entries(icons)) {
    const button = get(id);
    if (id !== 'helpButton') button.setAttribute('aria-label', button.textContent);
    const label = id === 'helpButton' ? '' : `<span>${button.textContent}</span>`;
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${label}`;
  }

  function setNotes(open) {
    if (!open && notes.contains(document.activeElement)) get('notesButton').focus();
    notes.hidden = !open;
    get('notesButton').setAttribute('aria-expanded', String(open));
  }

  function pause() {
    if (!playing) return;
    clearInterval(playing.timer);
    playing.button.textContent = '再開';
    playing = null;
  }

  function highlight(element) {
    if (!motion.matches) return;
    element.animate([{ backgroundColor: '#ffe099', transform: 'translateY(-5px)' }, {}],
      { duration: 450, easing: 'ease-out' });
  }

  const versions = document.querySelectorAll('.diff button');
  for (const version of versions) {
    version.onclick = () => {
      for (const row of versions) row.setAttribute('aria-pressed', String(row === version));
      const heading = document.querySelector('.preview strong');
      heading.textContent = version.querySelector('b').textContent;
      highlight(heading);
    };
  }

  // 開始版 A の操作模型。二つの一覧には同じ申請の状態を表示する。
  const pending = '申請中（未確定）';
  const approved = '予約確定';
  const unsubmitted = '未申請';
  const overlap = '申請中（043 と重複）';
  const models = {
    application: {
      rows: ['午前　10:00〜11:00', '午後　13:00〜14:00'],
      numbers: ['041', '042'],
      steps: [
        ['初期状態', approved, unsubmitted],
        ['午後の利用を申請', approved, pending],
        ['職員が承認', approved, approved]
      ]
    },
    conflict: {
      rows: ['一組目　13:00〜14:00', '二組目　13:30〜14:30'],
      numbers: ['042', '043'],
      steps: [
        ['一組目が申請', pending, unsubmitted, '一組目は申請中です。まだ会議室は使えません。'],
        ['二組目が申請', pending, pending, '13:30〜14:00 の 30 分間が重なります。申請は両方とも受け付けます。'],
        ['二組目を承認', overlap, approved, '二組目の予約が確定しました。一組目も承認できるでしょうか。'],
        ['一組目の承認を試す', overlap, approved, '13:30〜14:00 が重なるため、一組目は承認できず、申請中のままです。']
      ]
    },
    distribution: {
      columns: ['配布先', '手順書の版', '新しい会話での確認項目'],
      rows: ['手元の PC', 'クラウド'],
      steps: [
        ['原本 v2 を承認', 'v1', 'v1'],
        ['手元に配布', 'v2', 'v1'],
        ['クラウドに配布', 'v2', 'v2']
      ]
    }
  };

  function setupModel(slide) {
    const { rows, steps, numbers, columns = ['希望時間', '利用者の一覧', '職員の一覧'] } = models[slide.dataset.model];
    const model = document.createElement('div');
    model.className = 'model';
    model.innerHTML = `
      <div class="actions">
        <div role="group" aria-label="工程を選ぶ">${steps.map(([name], i) =>
          `<button type="button">${i + 1} ${name}</button>`).join('')}</div>
        <button type="button" class="play">順に再生</button><button type="button" class="reset">最初へ</button>
      </div>
      <table aria-live="polite" aria-atomic="true">
        <thead><tr>${columns.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(label => `<tr><th scope="row">${label}</th><td></td><td></td></tr>`).join('')}</tbody>
      </table>`;
    const detail = slide.querySelector('.step-detail');
    if (detail) model.append(detail);
    slide.querySelector('.paper').before(model);
    const choices = model.querySelectorAll('[role="group"] button');
    const play = model.querySelector('.play');
    const cells = model.querySelectorAll('td');
    if (numbers) {
      for (const cell of cells) cell.append(document.createElement('strong'), document.createElement('span'));
    }
    let currentStep = 0;

    function select(index) {
      currentStep = index;
      choices.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
      cells.forEach((cell, i) => {
        const row = Math.floor(i / 2);
        const state = steps[index][1 + row];
        const label = numbers ? cell.lastElementChild : cell;
        const value = !numbers && i % 2 ? (state === 'v2' ? 'R01 と R05' : 'R01 だけ') : state;
        if (label.textContent === value) return;
        const changed = label.textContent !== '';
        if (numbers) {
          const number = cell.firstElementChild;
          const id = state === unsubmitted ? '' : numbers[row];
          if (number.textContent !== id) {
            number.textContent = id;
            if (changed && id) highlight(number);
          }
        }
        label.textContent = value;
        cell.classList.toggle('confirmed', state === approved || state === 'v2');
        cell.classList.toggle('warning', state === overlap || state === 'v1');
        if (changed) highlight(label);
      });
      if (detail) {
        detail.textContent = steps[index][3];
        if (index === 1) highlight(detail);
      }
      if (index === steps.length - 1) {
        pause();
        play.textContent = 'もう一度';
      } else if (!playing) play.textContent = index ? '再開' : '順に再生';
    }

    choices.forEach((button, i) => button.onclick = () => { pause(); select(i); });
    model.querySelector('.reset').onclick = () => { pause(); select(0); };
    play.onclick = () => {
      if (playing) return pause();
      if (currentStep === steps.length - 1) select(0);
      play.textContent = '一時停止';
      playing = { button: play, timer: setInterval(() => select(currentStep + 1), 3000) };
    };
    select(0);
  }
  document.querySelectorAll('[data-model]').forEach(setupModel);

  function resize() {
    const stage = get('stage');
    const scale = Math.min(stage.clientWidth / 1280, stage.clientHeight / 720);
    get('deck').style.setProperty('--scale', scale);
  }

  function display(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    pause();
    notice.textContent = '';
    get('deck').scrollTop = 0;
    notes.scrollTop = 0;
    get('progress').style.transform = `scaleX(${(current + 1) / slides.length})`;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
      if (i === current) list.children[i].setAttribute('aria-current', 'page');
      else list.children[i].removeAttribute('aria-current');
    });
    get('page-count').textContent = String(current + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    get('notesText').textContent = slides[current].dataset.note;
    get('prevButton').disabled = current === 0;
    get('nextButton').disabled = current === slides.length - 1;
    try { history.replaceState(null, '', '#slide-' + (current + 1)); } catch {}
  }

  slides.forEach((slide, i) => {
    const button = document.createElement('button');
    button.textContent = (i + 1) + '　' + slide.querySelector('h1,h2').textContent;
    button.onclick = () => {
      get('overview').close();
      display(i);
    };
    list.append(button);
  });

  get('prevButton').onclick = () => display(current - 1);
  get('nextButton').onclick = () => display(current + 1);
  get('overviewButton').onclick = () => {
    pause();
    get('overview').showModal();
    list.children[current].focus();
  };
  get('notesButton').onclick = () => setNotes(notes.hidden);
  get('notesClose').onclick = () => setNotes(false);
  get('helpButton').onclick = () => { pause(); get('helpPanel').showModal(); };
  get('printButton').onclick = () => window.print();
  get('fullButton').hidden = !document.fullscreenEnabled;
  get('fullButton').onclick = async () => {
    notice.textContent = '';
    const exiting = Boolean(document.fullscreenElement);
    try {
      if (exiting) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (error) {
      if (!(error instanceof TypeError || error instanceof DOMException)) throw error;
      notice.textContent = exiting ? '全画面を解除できません。Esc キーをお試しください。'
        : '全画面にできません。ブラウザの設定を確認するか、このまま続けてください。';
    }
  };

  const shortcuts = {o:'overviewButton', n:'notesButton', f:'fullButton', p:'printButton', '?':'helpButton'};
  document.addEventListener('keydown', event => {
    if (event.metaKey || event.altKey || event.ctrlKey || document.querySelector('dialog[open]')) return;
    const key = event.key.toLowerCase();
    if (key === ' ' && event.target.closest('button,a')) return;
    if (['arrowright', 'pagedown', ' '].includes(key)) display(current + 1);
    else if (['arrowleft', 'pageup'].includes(key)) display(current - 1);
    else if (key === 'escape' && !notes.hidden) setNotes(false);
    else if (key === 'home') display(0);
    else if (key === 'end') display(slides.length - 1);
    else if (Object.hasOwn(shortcuts, key) && !get(shortcuts[key]).hidden) get(shortcuts[key]).click();
    else return;
    event.preventDefault();
  });

  function fromHash() {
    const match = location.hash.match(/^#slide-(\d+)$/);
    display(match ? Number(match[1]) - 1 : 0);
  }
  window.addEventListener('hashchange', fromHash);
  window.addEventListener('beforeprint', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  new ResizeObserver(resize).observe(get('stage'));
  fromHash();
  resize();
})();
