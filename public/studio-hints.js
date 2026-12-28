// Helps visitors discover that the studio folders can be dragged:
// a "+N" badge and idle peek on More projects, a one-time cursor demo,
// and a toast after the visitor's first drag. Desktop only.
(() => {
  const stage = document.querySelector('#stage.studio');
  if (!stage) return;
  const more = stage.querySelector('[data-item="more"]');
  const drawer = stage.querySelector('.studio-drawer');
  const files = drawer?.querySelector('.studio-files');
  if (!more || !files) return;

  const root = document.documentElement;
  const fa = root.lang === 'fa';
  const desktop = matchMedia('(min-width:1025px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const calm = () => reduced.matches || root.dataset.motion === 'paused';
  const onDesk = () => !location.hash || location.hash === '#desk';
  const store = {
    get: key => { try { return localStorage.getItem(key); } catch { return null; } },
    set: (key, value) => { try { localStorage.setItem(key, value); } catch {} }
  };
  const keys = {demo:'studio-hint-demo-v1', dragged:'studio-hint-dragged-v1', opened:'studio-hint-opened-v1'};
  // Add ?demo to the URL to replay the cursor demo.
  const forced = new URLSearchParams(location.search).has('demo');
  let discovered = !forced && store.get(keys.dragged) === 'true';

  // "+N" badge on More projects, kept in sync with the drawer contents.
  const badge = document.createElement('span');
  badge.className = 'studio-count';
  badge.setAttribute('aria-hidden', 'true');
  more.querySelector('.studio-stack')?.append(badge);
  const updateBadge = () => {
    const count = files.querySelectorAll('[data-item]').length;
    badge.textContent = '+' + count.toLocaleString(fa ? 'fa-IR' : 'en-US');
    badge.hidden = count === 0;
  };
  updateBadge();
  new MutationObserver(updateBadge).observe(files, {childList:true});

  // Idle peek: the stacked folders fan out every few seconds until the drawer has been opened once.
  let opened = store.get(keys.opened) === 'true';
  more.addEventListener('click', () => { if (!demo) { opened = true; store.set(keys.opened, 'true'); } });
  setInterval(() => {
    if (opened || demo || document.hidden || calm() || !desktop.matches || !onDesk() || !drawer.hidden) return;
    if (more.matches(':hover') || more.classList.contains('is-dragging')) return;
    more.classList.remove('is-peeking');
    void more.offsetWidth;
    more.classList.add('is-peeking');
  }, 6500);
  more.addEventListener('animationend', () => more.classList.remove('is-peeking'));

  // Toast after the first real drag, pointing at the right-click menu.
  const toast = document.createElement('div');
  toast.className = 'studio-toast';
  toast.setAttribute('role', 'status');
  toast.hidden = true;
  toast.innerHTML = fa
    ? '<span><b>عالی!</b> چیدمان میز شما ذخیره شد. برای مرتب‌کردن پوشه‌ها روی میز راست‌کلیک کنید.</span>'
    : '<span><b>Nice!</b> Your desk layout is saved. Right-click the desk to tidy folders into stacks.</span>';
  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.setAttribute('aria-label', fa ? 'بستن' : 'Dismiss');
  dismiss.textContent = '×';
  dismiss.addEventListener('click', () => { toast.hidden = true; });
  toast.append(dismiss);
  document.body.append(toast);
  let toastTimer;
  function showToast() {
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 7000);
  }

  let press = null;
  stage.addEventListener('pointerdown', event => {
    const item = event.target.closest('[data-item]');
    if (item && event.isTrusted && event.button === 0) press = {x:event.clientX, y:event.clientY, id:event.pointerId};
  });
  document.addEventListener('pointerup', event => {
    if (!press || event.pointerId !== press.id) return;
    const moved = Math.hypot(event.clientX - press.x, event.clientY - press.y) >= 5;
    press = null;
    if (!moved || !desktop.matches) return;
    if (store.get(keys.dragged) !== 'true') {
      store.set(keys.dragged, 'true');
      setTimeout(showToast, 350);
    }
    discovered = true;
    opened = true;
  });

  let lastPointer = null;
  addEventListener('pointermove', event => { if (!demo) lastPointer = {x:event.clientX, y:event.clientY}; }, {passive:true});

  // One-time demo: a cursor opens More projects, drags a folder onto the desk and puts it back.
  let demo = null;
  const wait = (ms, signal) => new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener('abort', () => { clearTimeout(timer); reject(signal.reason); }, {once:true});
  });
  const play = (el, frames, options, signal) => {
    const animation = el.animate(frames, {fill:'forwards', easing:'cubic-bezier(.45,0,.2,1)', ...options});
    signal.addEventListener('abort', () => animation.cancel(), {once:true});
    return animation.finished;
  };
  const centre = el => {
    const r = el.getBoundingClientRect();
    return {x:r.left + r.width / 2, y:r.top + r.height / 2, r};
  };

  async function runDemo() {
    const controller = new AbortController();
    const {signal} = controller;
    const layer = [];
    let openedDrawer = false;
    demo = controller;
    const stop = () => controller.abort();
    const real = event => {
      if (!event.isTrusted) return;
      // Browsers send pointermove when content moves under a still mouse; only real movement counts.
      // Someone moving the mouse while they read shouldn't cut the demo short; a click, scroll or key does.
      if (event.type === 'pointermove' && lastPointer && Math.hypot(event.clientX - lastPointer.x, event.clientY - lastPointer.y) < 240) return;
      stop();
    };
    const listeners = ['pointermove','pointerdown','wheel','keydown','touchstart'];
    for (const type of listeners) addEventListener(type, real, {passive:true, capture:true});
    addEventListener('hashchange', stop);
    const attempts = Number(store.get(keys.demo + '-tries')) || 0;
    store.set(keys.demo + '-tries', String(attempts + 1));

    try {
      const cursor = document.createElement('div');
      cursor.className = 'studio-ghost-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      cursor.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.6L10 19z" fill="#151515" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      document.body.append(cursor);
      layer.push(cursor);
      const at = (x, y) => `translate(${x - 4}px,${y - 3}px)`;

      const target = centre(more.querySelector('.studio-stack') || more);
      const start = {x:target.x - 160 * (fa ? -1 : 1), y:target.y + 210};
      await play(cursor, [{transform:at(start.x, start.y), opacity:0}, {transform:at(start.x, start.y), opacity:1}], {duration:180}, signal);
      await play(cursor, [{transform:at(start.x, start.y)}, {transform:at(target.x, target.y)}], {duration:520}, signal);
      cursor.classList.add('is-pressed');
      await wait(100, signal);
      cursor.classList.remove('is-pressed');
      if (drawer.hidden) { more.click(); openedDrawer = true; }
      await wait(280, signal);

      const file = files.querySelector('[data-item]');
      if (!file) return;
      const from = centre(file);
      await play(cursor, [{transform:at(target.x, target.y)}, {transform:at(from.x, from.y)}], {duration:400}, signal);
      cursor.classList.add('is-pressed');
      await wait(110, signal);

      // A visual copy of the folder follows the cursor; the real layout is never touched.
      const ghost = document.createElement('div');
      ghost.className = 'studio-item studio-ghost-file';
      ghost.setAttribute('aria-hidden', 'true');
      ghost.style.cssText = file.style.cssText + `;left:${from.r.left}px;top:${from.r.top}px;width:${from.r.width}px;position:fixed`;
      ghost.style.fontSize = '12px';
      ghost.append(file.querySelector('.studio-project-link')?.cloneNode(true) || file.cloneNode(true));
      const art = ghost.querySelector('.folder-art');
      const artWidth = file.querySelector('.folder-art')?.getBoundingClientRect().width || 72;
      if (art) art.style.width = artWidth + 'px';
      // Grow to desk-icon size on the way out, as a real drag does.
      const grow = Math.min(1.7, Math.max(1, 72 / artWidth));
      document.body.append(ghost);
      layer.push(ghost);
      file.style.opacity = '.35';
      layer.push({remove:() => file.style.removeProperty('opacity')});

      const area = stage.getBoundingClientRect();
      // Land clearly on the desk, beside the open drawer.
      const box = drawer.getBoundingClientRect();
      const drop = {
        x:Math.max(area.left + 140, Math.min(area.right - 140, fa ? box.right + 150 : box.left - 150)),
        y:Math.max(area.top + 90, from.y - 30)
      };
      const dx = drop.x - from.x, dy = drop.y - from.y;
      const tip = document.createElement('div');
      tip.className = 'studio-ghost-tip';
      tip.setAttribute('aria-hidden', 'true');
      tip.textContent = fa ? 'پروژه‌ها را روی میز بکشید' : 'Drag projects onto your desk';
      document.body.append(tip);
      layer.push(tip);
      const tipAt = (x, y) => `translate(${x + 22}px,${y + 58}px)`;
      const tipFrom = fa ? (x, y) => `translate(calc(${x - 22}px - 100%),${y + 58}px)` : tipAt;

      await Promise.all([
        play(ghost, [{transform:'none'}, {transform:`translate(${dx}px,${dy}px) rotate(-5deg) scale(${grow * 1.06})`}], {duration:720}, signal),
        play(cursor, [{transform:at(from.x, from.y)}, {transform:at(drop.x, drop.y)}], {duration:720}, signal),
        play(tip, [{transform:tipFrom(from.x, from.y), opacity:0}, {transform:tipFrom(drop.x, drop.y), opacity:1}], {duration:720}, signal)
      ]);
      cursor.classList.remove('is-pressed');
      await play(ghost, [{transform:`translate(${dx}px,${dy}px) rotate(-5deg) scale(${grow * 1.06})`}, {transform:`translate(${dx}px,${dy}px) scale(${grow})`}], {duration:200}, signal);
      await wait(900, signal);

      // Tidy up: the copy flies back into the drawer.
      await Promise.all([
        play(ghost, [{transform:`translate(${dx}px,${dy}px) scale(${grow})`, opacity:1}, {transform:'scale(.4)', opacity:0}], {duration:420}, signal),
        play(tip, [{opacity:1}, {opacity:0}], {duration:250}, signal),
        play(cursor, [{opacity:1}, {opacity:0}], {duration:420}, signal)
      ]);
      store.set(keys.demo, 'done');
    } catch {
      // Cancelled by the visitor; try again on a later visit, at most twice.
      if (attempts + 1 >= 2) store.set(keys.demo, 'done');
    } finally {
      for (const type of listeners) removeEventListener(type, real, {capture:true});
      removeEventListener('hashchange', stop);
      for (const el of layer) el.remove();
      // If the visitor interrupted, leave the drawer open so they can explore it.
      if (openedDrawer && !drawer.hidden && !signal.aborted) more.click();
      demo = null;
    }
  }

  // Start right after the court's entrance. A moving mouse can hold it back for a moment, not for long.
  const pending = () => forced || store.get(keys.demo) !== 'done';
  if (pending() && !discovered) {
    let idle, shown = 0;
    const start = () => {
      if (demo || discovered || !pending()) return;
      if (!desktop.matches || calm() || document.hidden || !onDesk() || !drawer.hidden) { arm(); return; }
      removeEventListener('pointermove', arm);
      runDemo();
    };
    const arm = () => {
      const late = performance.now() - shown > 600;
      if (late && idle) return;
      clearTimeout(idle);
      idle = setTimeout(() => { idle = null; start(); }, 150);
    };
    const begin = () => {
      if (root.classList.contains('nr-loading') && !root.classList.contains('nr-leaving')) { setTimeout(begin, 80); return; }
      setTimeout(() => {
        shown = performance.now();
        addEventListener('pointermove', arm, {passive:true});
        arm();
      }, 800);
    };
    begin();
  }
})();
