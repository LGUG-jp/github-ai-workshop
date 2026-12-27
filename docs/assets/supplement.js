// 2 本の補足教材で使う操作。スワイプは本編と同じボタンを経由する。
(() => {
  const get = id => document.getElementById(id);
  const slides = Array.from(document.querySelectorAll('.slide'));
  const list = get('list');
  let current = 0;

  function resize() {
    const stage = get('stage');
    const scale = Math.min(stage.clientWidth / 1280, stage.clientHeight / 720);
    get('deck').style.setProperty('--scale', scale);
  }

  function display(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
      if (i === current) list.children[i].setAttribute('aria-current', 'page');
      else list.children[i].removeAttribute('aria-current');
    });
    get('page-count').textContent = (current + 1) + ' / ' + slides.length;
    get('notesText').textContent = slides[current].dataset.note;
    get('prevButton').disabled = current === 0;
    get('nextButton').disabled = current === slides.length - 1;
    history.replaceState(null, '', '#slide-' + (current + 1));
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
    get('overview').showModal();
    list.children[current].focus();
  };
  get('notesButton').onclick = () => get('notesPanel').showModal();
  get('helpButton').onclick = () => get('helpPanel').showModal();
  get('printButton').onclick = () => window.print();
  get('fullButton').hidden = !document.fullscreenEnabled;
  get('fullButton').onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  };

  const shortcuts = {o:'overviewButton', n:'notesButton', f:'fullButton', p:'printButton', '?':'helpButton'};
  document.addEventListener('keydown', event => {
    if (event.metaKey || event.altKey || event.ctrlKey || document.querySelector('dialog[open]')) return;
    const key = event.key.toLowerCase();
    if (key === ' ' && event.target.closest('button,a')) return;
    if (['arrowright', 'pagedown', ' '].includes(key)) display(current + 1);
    else if (['arrowleft', 'pageup'].includes(key)) display(current - 1);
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
  window.addEventListener('resize', resize);
  fromHash();
  resize();
})();
