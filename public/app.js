const toggle = document.querySelector('.theme-toggle');
function syncThemeButton() {
  toggle.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'light'));
}
syncThemeButton();
toggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('portfolio-theme', theme); } catch { /* The page still works without storage. */ }
  syncThemeButton();
});
