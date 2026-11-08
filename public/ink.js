/* Ink system: hero ridges, dot grid, dithered footer ridgeline, identity switcher.
   All motion is a single hero paint-in plus pointer-answering feedback; nothing loops at rest. */
(function () {
  'use strict';
  const html = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || html.dataset.motion === 'paused';

  /* ---------- shared helpers ---------- */
  const css = name => getComputedStyle(html).getPropertyValue(name).trim();
  function mix(a, b, t) {
    const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    const c = i => Math.round(((pa >> i) & 255) + (((pb >> i) & 255) - ((pa >> i) & 255)) * t);
    return `rgb(${c(16)},${c(8)},${c(0)})`;
  }
  function theme() {
    const light = html.dataset.theme === 'light';
    return {
      light,
      bg: light ? '#b6dfed' : '#002941',
      ink: light ? '#002941' : '#b6dfed',
      coral: '#fd6e6e',
    };
  }
  function hash(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function noise1(x, seed) {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return hash(i + seed * 57) * (1 - u) + hash(i + 1 + seed * 57) * u;
  }
  function ridgeY(x, seed, w) {
    const nx = x / w;
    return 0.55 * noise1(nx * 3, seed) + 0.3 * noise1(nx * 7, seed + 9) + 0.15 * noise1(nx * 16, seed + 23);
  }
  function fit(canvas) {
    const r = canvas.getBoundingClientRect();
    const d = Math.min(window.devicePixelRatio || 1, 2);
    if (!r.width || !r.height) return null;
    canvas.width = Math.round(r.width * d);
    canvas.height = Math.round(r.height * d);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(d, 0, 0, d, 0, 0);
    return { ctx, w: r.width, h: r.height };
  }

  /* ---------- hero: ink ridges, painted in once ---------- */
  const hero = document.querySelector('[data-ink-hero]');
  if (hero) {
    const SEED = 7, LAYERS = 4;
    let progress = still() ? 1 : 0, raf = 0, scrollShift = 0;
    function drawHero() {
      const s = fit(hero); if (!s) return;
      const { ctx, w, h } = s, t = theme();
      ctx.clearRect(0, 0, w, h);
      const horizon = h * 0.58;
      /* sun: sinks slightly as the page is scrolled */
      const sunX = w * 0.72, sunY = horizon - h * 0.18 + scrollShift * h * 0.22;
      const glow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, h * 0.2);
      glow.addColorStop(0, 'rgba(253,110,110,.5)'); glow.addColorStop(1, 'rgba(253,110,110,0)');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = t.coral;
      ctx.beginPath(); ctx.arc(sunX, sunY, Math.max(10, h * 0.03), 0, Math.PI * 2); ctx.fill();
      /* ridges, far to near; each paints left-to-right, far first */
      for (let L = 0; L < LAYERS; L++) {
        const depth = L / (LAYERS - 1);
        const phase = Math.min(1, Math.max(0, progress * (LAYERS + 1) - L));
        if (phase <= 0) continue;
        const reach = w * phase;
        const base = horizon + depth * (h - horizon) * 0.55 - (1 - depth) * h * 0.12;
        const amp = h * (0.10 + 0.13 * depth);
        const par = scrollShift * depth * h * 0.06;
        ctx.beginPath(); ctx.moveTo(0, h);
        for (let x = 0; x <= reach; x += 3) {
          ctx.lineTo(x, base - ridgeY(x + L * 180, SEED + L, w) * amp + par);
        }
        ctx.lineTo(reach, h); ctx.closePath();
        /* ink thins toward the foot of each ridge */
        const g = ctx.createLinearGradient(0, base - amp, 0, h);
        const inkCol = t.light ? mix('#002941', '#b6dfed', depth * 0.45) : mix('#001b2c', '#002941', 0.2 + depth * 0.5);
        g.addColorStop(0, inkCol);
        g.addColorStop(1, t.light ? 'rgba(182,223,237,0)' : 'rgba(0,27,44,0)');
        ctx.fillStyle = g; ctx.globalAlpha = 0.55 + depth * 0.45; ctx.fill(); ctx.globalAlpha = 1;
      }
      /* mist drifting between the ridges */
      const mist = ctx.createLinearGradient(0, horizon - h * 0.08, 0, horizon + h * 0.22);
      const mc = t.light ? '255,255,255' : '182,223,237';
      mist.addColorStop(0, `rgba(${mc},0)`); mist.addColorStop(0.5, `rgba(${mc},${t.light ? 0.35 : 0.08})`); mist.addColorStop(1, `rgba(${mc},0)`);
      ctx.fillStyle = mist; ctx.fillRect(0, horizon - h * 0.08, w, h * 0.3);
    }
    function paintIn(ts0) {
      function step(ts) {
        progress = Math.min(1, (ts - ts0) / 2400);
        drawHero();
        if (progress < 1 && !still()) raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
    }
    drawHero();
    if (!still()) requestAnimationFrame(ts => paintIn(ts));
    addEventListener('scroll', () => {
      const next = Math.min(1, scrollY / innerHeight);
      if (Math.abs(next - scrollShift) > 0.004 && progress >= 1) { scrollShift = next; if (!raf || progress >= 1) requestAnimationFrame(drawHero); }
      scrollShift = next;
    }, { passive: true });
    new ResizeObserver(() => drawHero()).observe(hero);
    new MutationObserver(() => drawHero()).observe(html, { attributes: true, attributeFilter: ['data-theme', 'data-motion'] });
  }

  /* ---------- work section: dot grid answering the pointer ---------- */
  const grid = document.querySelector('[data-dot-grid]');
  if (grid) {
    const GAP = 26; let px = -1e4, py = -1e4, fading = 0, raf2 = 0;
    function drawGrid() {
      const s = fit(grid); if (!s) return;
      const { ctx, w, h } = s, t = theme();
      ctx.clearRect(0, 0, w, h);
      for (let y = GAP; y < h; y += GAP) for (let x = GAP; x < w; x += GAP) {
        const d = Math.hypot(x - px, y - py);
        const near = Math.max(0, 1 - d / 130);
        ctx.fillStyle = near > 0.02 ? 'rgba(253,110,110,' + (0.12 + near * 0.6) + ')'
          : (t.light ? 'rgba(0,41,65,.14)' : 'rgba(182,223,237,.10)');
        ctx.beginPath(); ctx.arc(x, y, near > 0.02 ? 1.4 + near : 1.1, 0, Math.PI * 2); ctx.fill();
      }
    }
    const parent = grid.parentElement;
    parent.addEventListener('pointermove', e => {
      if (still() || !matchMedia('(hover:hover)').matches) return;
      const r = grid.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      if (!raf2) raf2 = requestAnimationFrame(() => { raf2 = 0; drawGrid(); });
    });
    parent.addEventListener('pointerleave', () => { px = py = -1e4; requestAnimationFrame(drawGrid); });
    drawGrid();
    new ResizeObserver(drawGrid).observe(grid);
    new MutationObserver(drawGrid).observe(html, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* ---------- footer: dithered mountain range, drawn once ---------- */
  const foot = document.querySelector('[data-ink-footer]');
  if (foot) {
    const B = [[0,32,8,40,2,34,10,42],[48,16,56,24,50,18,58,26],[12,44,4,36,14,46,6,38],[60,28,52,20,62,30,54,22],[3,35,11,43,1,33,9,41],[51,19,59,27,49,17,57,25],[15,47,7,39,13,45,5,37],[63,31,55,23,61,29,53,21]];
    const RIDGES = 7, SEED = 23;
    function drawFoot() {
      const s = fit(foot); if (!s) return;
      const { ctx, w, h } = s, t = theme();
      ctx.clearRect(0, 0, w, h);
      const W = Math.ceil(w), H = Math.ceil(h);
      const img = ctx.createImageData(W, H);
      const bgc = t.light ? [182,223,237] : [0,27,44];
      const inkc = t.light ? [0,41,65] : [182,223,237];
      /* precompute each ridge's skyline */
      const tops = [];
      for (let r = 0; r < RIDGES; r++) {
        const row = new Float32Array(W);
        const base = 0.18 + (r / (RIDGES - 1)) * 0.52;
        const amp = 0.14 + (r / (RIDGES - 1)) * 0.16;
        for (let x = 0; x < W; x++) row[x] = H * (base - ridgeY(x + r * 340, SEED + r * 7, w) * amp);
        tops.push(row);
      }
      for (let x = 0; x < W; x++) {
        for (let y = 0; y < H; y++) {
          /* nearest (front-most) ridge whose skyline is above this pixel */
          let shade = 0;
          for (let r = RIDGES - 1; r >= 0; r--) { if (y > tops[r][x]) { shade = (r + 1) / RIDGES; break; } }
          if (shade === 0) continue;
          /* light haze toward each peak */
          let rTop = 0; for (let r = 0; r < RIDGES; r++) if (y > tops[r][x]) rTop = tops[r][x];
          const local = Math.min(1, (y - rTop) / (H * 0.5));
          let v = shade * (0.45 + 0.55 * local);
          if (t.light) v = 0.08 + v * 0.8; else v = 0.05 + v * 0.55;
          const dith = (B[y % 8][x % 8] + 0.5) / 64;
          const lo = Math.floor(v * 6) / 6, hi = Math.min(1, lo + 1 / 6);
          const m = (v - lo) * 6 > dith ? hi : lo;
          const i = (y * W + x) * 4;
          img.data[i]     = bgc[0] + (inkc[0] - bgc[0]) * m;
          img.data[i + 1] = bgc[1] + (inkc[1] - bgc[1]) * m;
          img.data[i + 2] = bgc[2] + (inkc[2] - bgc[2]) * m;
          img.data[i + 3] = 255 * Math.min(1, m * 3);
        }
      }
      ctx.putImageData(img, 0, 0);
    }
    drawFoot();
    new ResizeObserver(drawFoot).observe(foot);
    new MutationObserver(drawFoot).observe(html, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* ---------- about: inline role cycling one visible biography ---------- */
  const roleBtn = document.querySelector('.role-inline');
  const swap = document.querySelector('[data-about-swap]');
  if (roleBtn && swap) {
    let roles = [];
    try { roles = JSON.parse(roleBtn.dataset.roles); } catch (e) { roles = []; }
    let idx = 0;
    const word = roleBtn.querySelector('.role-inline-word');
    const bio = swap.querySelector('.about-bio2');
    const support = swap.querySelector('.about-support');
    const visual = document.querySelector('[data-about-visual]');
    const live = document.createElement('span');
    live.setAttribute('aria-live', 'polite'); live.className = 'ink-live';
    swap.after(live);
    const hint = document.querySelector('[data-role-hint]');
    roleBtn.addEventListener('click', () => {
      if (roles.length < 2) return;
      if (hint) hint.classList.add('is-done');
      idx = (idx + 1) % roles.length;
      const r = roles[idx];
      const apply = () => {
        word.textContent = r.role;
        bio.textContent = r.bio;
        support.textContent = r.support;
        live.textContent = r.role + '. ' + r.bio;
        swap.classList.remove('is-swapping'); word.classList.remove('is-swapping');
        if (visual) visual.classList.remove('is-swapping');
      };
      if (still()) { apply(); return; }
      swap.classList.add('is-swapping'); word.classList.add('is-swapping');
      if (visual) visual.classList.add('is-swapping');
      setTimeout(apply, 150);
    });
  }
  /* one authored entrance for the about section */
  const about = document.querySelector('[data-about]');
  if (about && !still() && 'IntersectionObserver' in window) {
    about.classList.add('about-prep');
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { about.classList.add('about-in'); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(about);
  }
})();