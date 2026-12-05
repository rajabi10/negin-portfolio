try {
  const theme = localStorage.getItem('portfolio-theme');
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
} catch { /* Storage is optional in private browsing. */ }
// The desk plays its entrance once, when someone lands on it with motion allowed.
try {
  if (!location.hash && localStorage.getItem('portfolio-motion') !== 'paused') document.documentElement.classList.add('intro-play');
} catch { document.documentElement.classList.add('intro-play'); }
