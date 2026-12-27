const modeToggle = document.querySelector('#serious-mode');
const storageKey = 'github-ai-workshop-portal-mode';

const repositories = document.querySelector('[aria-labelledby="links-heading"]');
const talks = document.querySelector('[aria-labelledby="lt-heading"]');
const workshops = document.querySelector('[aria-labelledby="workshop-heading"]');
const series = document.querySelector('[aria-labelledby="roadmap-heading"]');
const resources = document.querySelector('[aria-labelledby="supplements-heading"]');

function applyMode(serious) {
  // 見た目とキーボードの移動順を揃える。教材の本文は両モードで共用する。
  if (serious) {
    resources.after(workshops);
    talks.after(repositories);
  } else {
    series.before(workshops);
    document.querySelector('#main').append(repositories);
  }
  document.documentElement.classList.toggle('serious', serious);
  modeToggle.setAttribute('aria-pressed', String(serious));
}

try {
  if (localStorage.getItem(storageKey) === 'serious') applyMode(true);
} catch {
  // The toggle remains available when the browser blocks site storage.
}

modeToggle.addEventListener('click', () => {
  const serious = modeToggle.getAttribute('aria-pressed') !== 'true';
  applyMode(serious);
  // 固定ナビが外れた後も切替ボタンを見失わないようにする。
  if (!serious) modeToggle.scrollIntoView({ block: 'nearest' });
  try {
    localStorage.setItem(storageKey, serious ? 'serious' : 'pop');
  } catch {
    // The current page still uses the selected mode.
  }
});

modeToggle.hidden = false;
