const html = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const motionToggle = document.querySelector('.motion-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function syncThemeButton() {
  themeToggle.setAttribute('aria-pressed', String(html.dataset.theme === 'light'));
  document.querySelector('meta[name="theme-color"]').content = html.dataset.theme === 'light' ? '#f5f7f8' : '#001b2c';
}
syncThemeButton();
themeToggle.addEventListener('click', () => {
  const theme = html.dataset.theme === 'light' ? 'dark' : 'light';
  html.dataset.theme = theme;
  try { localStorage.setItem('portfolio-theme', theme); } catch { /* Storage is optional. */ }
  syncThemeButton();
});

let motionPaused = false;
try { motionPaused = localStorage.getItem('portfolio-motion') === 'paused'; } catch { /* Storage is optional. */ }
function syncMotion() {
  const paused = motionPaused || reducedMotion.matches;
  html.dataset.motion = paused || document.hidden ? 'paused' : 'running';
  motionToggle.setAttribute('aria-pressed', String(paused));
  motionToggle.setAttribute('aria-label', paused ? motionToggle.dataset.resumeLabel : motionToggle.dataset.pauseLabel);
  const motionLabel = motionToggle.querySelector('.motion-label');
  if (motionLabel) motionLabel.textContent = paused ? motionToggle.dataset.resumeLabel : motionToggle.dataset.pauseLabel;
  motionToggle.disabled = reducedMotion.matches;
}
syncMotion();
motionToggle.addEventListener('click', () => {
  motionPaused = !motionPaused;
  try { localStorage.setItem('portfolio-motion', motionPaused ? 'paused' : 'running'); } catch { /* Storage is optional. */ }
  syncMotion();
});
document.addEventListener('visibilitychange', syncMotion);
reducedMotion.addEventListener('change', syncMotion);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('motion-offscreen', !entry.isIntersecting));
  });
  document.querySelectorAll('.motion-loop').forEach(element => observer.observe(element));
}

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (motionPaused || reducedMotion.matches) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
      card.style.setProperty('--spot-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--spot-x');
      card.style.removeProperty('--spot-y');
    });
  });
}

const navToggle = document.querySelector('.nav-toggle');
if (navToggle) {
  const header = document.querySelector('.site-header');
  const setNav = open => {
    header.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  };
  navToggle.addEventListener('click', () => setNav(!header.classList.contains('nav-open')));
  header.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('nav-open')) { setNav(false); navToggle.focus(); }
  });
}
