const root = document.documentElement;
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'portfolio-theme';

try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.dataset.theme = savedTheme;
  }
} catch {
  // Visitors can still change the theme when storage is unavailable.
}

function isDarkTheme() {
  return root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme-toggle');
  const icon = toggle.querySelector('span');

  function renderThemeControl() {
    const dark = isDarkTheme();
    toggle.setAttribute('aria-pressed', String(dark));
    icon.textContent = dark ? '☀' : '☽';
  }

  toggle.addEventListener('click', () => {
    root.dataset.theme = isDarkTheme() ? 'light' : 'dark';
    try {
      localStorage.setItem(themeKey, root.dataset.theme);
    } catch {
      // The selection still applies to the current page.
    }
    renderThemeControl();
  });

  systemTheme.addEventListener('change', renderThemeControl);
  renderThemeControl();
  toggle.hidden = false;
});
