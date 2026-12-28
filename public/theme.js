// Dark is the default. Light applies only when a visitor has picked it.
document.documentElement.dataset.theme = 'dark';
try {
  if (localStorage.getItem('portfolio-theme') === 'light') document.documentElement.dataset.theme = 'light';
} catch { /* Storage is optional in private browsing. */ }
// The desk plays its entrance once, when someone lands on it with motion allowed.
try {
  if (!location.hash && localStorage.getItem('portfolio-motion') !== 'paused') document.documentElement.classList.add('intro-play');
} catch { document.documentElement.classList.add('intro-play'); }
