const modeToggle = document.querySelector('#serious-mode');
const storageKey = 'github-ai-workshop-portal-mode';

function applyMode(serious) {
  document.documentElement.classList.toggle('serious', serious);
  modeToggle.setAttribute('aria-pressed', String(serious));
}

try {
  applyMode(localStorage.getItem(storageKey) === 'serious');
} catch {
  // The toggle remains available when the browser blocks site storage.
}

modeToggle.addEventListener('click', () => {
  const serious = modeToggle.getAttribute('aria-pressed') !== 'true';
  applyMode(serious);
  try {
    localStorage.setItem(storageKey, serious ? 'serious' : 'pop');
  } catch {
    // The current page still uses the selected mode.
  }
});

modeToggle.hidden = false;
