(() => {
  'use strict';
  const desk = document.getElementById('desk');
  if (!desk) return;
  const stage = document.getElementById('stage');
  const portrait = document.getElementById('portrait');
  const curves = document.getElementById('curves');
  const peek = document.getElementById('peek');
  const dock = document.getElementById('dock');
  const menu = document.getElementById('social-menu');
  const shade = document.getElementById('shade');
  const root = document.documentElement;
  const desktop = matchMedia('(min-width: 1025px)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const windows = new Map(Array.from(document.querySelectorAll('[data-window]'), pane => [pane.dataset.window, pane]));
  const socialButtons = [...document.querySelectorAll('[data-social], [data-mobile-social]')];
  const dockLinks = [...dock.querySelectorAll('a[data-nav]')];
  const keyboardOrder = ['desk', 'work', 'about', 'experience', 'contact'];
  const dockOrder = dockLinks.map(link => link.hash.slice(1));
  const positions = new Map();
  const draggables = [...stage.querySelectorAll('[data-folder], [data-note], [data-draggable-project]')];
  const drawings = [];
  let route = 'desk';
  let folder = null;
  let menuButton = null;
  let returnFocus = null;
  let activeDrag = null;
  let suppressedClick = null;
  let minimising = null;
  let drawRequest = 0;
  let motionPaused = false;
  try { motionPaused = localStorage.getItem('portfolio-motion') === 'paused'; } catch {}
  const motionOK = () => !motionPaused && !reduced.matches && !document.hidden;
  const limit = (number, low, high) => Math.min(Math.max(low, high), Math.max(low, number));
  const underlying = value => value.startsWith('case-') ? 'work' : value;
  const dockKey = value => dockLinks.find(link => link.hash === '#' + underlying(value));
  const routeHash = () => {
    const value = location.hash.slice(1);
    if (windows.has(value)) return value;
    const study = /^\/(?:(?:en|fa)\/)?work\/([^/]+)\/?$/.exec(location.pathname);
    const direct = study && 'case-' + study[1];
    return !value && windows.has(direct) ? direct : 'desk';
  };

  function syncMotion() {
    root.dataset.motion = motionOK() ? 'running' : 'paused';
    for (const toggle of document.querySelectorAll('button[data-motion], .motion-toggle')) {
      toggle.setAttribute('aria-pressed', String(motionPaused || reduced.matches));
      toggle.disabled = reduced.matches;
    }
  }
  function syncTheme() {
    const dark = root.dataset.theme === 'dark';
    document.querySelectorAll('button[data-theme]').forEach(key => {
      const choice = key.dataset.theme;
      key.setAttribute('aria-pressed', String(choice === 'light' ? !dark : dark));
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#080808' : '#fafaf8';
  }
  function setTheme(button) {
    const choice = button.dataset.theme;
    const theme = ['light', 'dark'].includes(choice) ? choice : root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (root.dataset.theme === theme) return;
    function apply() {
      root.dataset.theme = theme;
      try { localStorage.setItem('portfolio-theme', theme); } catch {}
      syncTheme();
    }
    if (document.startViewTransition && motionOK()) document.startViewTransition(apply);
    else apply();
  }
  syncTheme();
  syncMotion();
  reduced.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);

  function placePeek() {
    if (!folder || peek.hidden) return;
    if (!desktop.matches) {
      peek.style.removeProperty('left');
      peek.style.removeProperty('top');
      return;
    }
    const item = folder.getBoundingClientRect();
    const panel = peek.getBoundingClientRect();
    const x = item.right + panel.width + 28 < innerWidth ? item.right + 12 : item.left - panel.width - 12;
    const y = item.top + (item.height - panel.height) / 2;
    const bottom = dock.getBoundingClientRect().top || innerHeight;
    peek.style.left = limit(x, 12, innerWidth - panel.width - 12) + 'px';
    peek.style.top = limit(y, 12, bottom - panel.height - 12) + 'px';
  }
  function closePeek(restore = false) {
    if (!folder) return;
    const source = folder;
    folder = null;
    source.classList.remove('is-selected');
    source.setAttribute('aria-expanded', 'false');
    peek.hidden = true;
    if (restore) source.focus({preventScroll: true});
  }
  function openPeek(source) {
    if (!peek) return;
    if (source === folder) { closePeek(true); return; }
    closeMenu();
    closePeek();
    folder = source;
    peek.querySelector('[data-peek-name]').textContent = source.dataset.name;
    peek.querySelector('[data-peek-summary]').textContent = source.dataset.summary || '';
    const link = peek.querySelector('[data-peek-link]');
    link.href = '#case-' + source.dataset.folder;
    source.setAttribute('aria-expanded', 'true');
    source.classList.add('is-selected');
    peek.hidden = false;
    placePeek();
    if (motionOK() && peek.animate) {
      peek.animate([{opacity: 0, transform: 'translateY(6px) scale(.95)'}, {opacity: 1, transform: 'none'}],
        {duration: 200, easing: 'cubic-bezier(.2,.8,.2,1)'});
    }
    link.focus({preventScroll: true});
  }
  function closeMenu(restore = false) {
    if (!menuButton) return;
    const source = menuButton;
    menuButton = null;
    menu.hidden = true;
    socialButtons.forEach(button => button.setAttribute('aria-expanded', 'false'));
    if (restore) source.focus({preventScroll: true});
  }
  function placeMenu() {
    if (!menuButton || !desktop.matches) {
      menu?.style.removeProperty('left');
      menu?.style.removeProperty('bottom');
      return;
    }
    const box = menuButton.getBoundingClientRect();
    const x = box.left + (box.width - menu.offsetWidth) / 2;
    menu.style.left = limit(x, 10, innerWidth - menu.offsetWidth - 10) + 'px';
    menu.style.bottom = innerHeight - box.top + 16 + 'px';
  }
  function openMenu(source) {
    if (!menu) return;
    if (menuButton === source) { closeMenu(true); return; }
    closeMenu();
    closePeek();
    menuButton = source;
    source.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    placeMenu();
    menu.querySelector('a,button')?.focus({preventScroll: true});
  }

  function fullscreen(active) {
    const pane = windows.get(route);
    if (!pane) return;
    document.body.classList.toggle('fullscreen', active);
    pane.classList.toggle('fullscreen', active);
    pane.querySelector('[data-max]')?.setAttribute('aria-pressed', String(active));
  }
  function animatePane(pane, direction, entering) {
    if (!motionOK() || !pane.animate) return null;
    const edge = {opacity: 0, transform: 'translate(' + direction * 40 + 'px, 14px)'};
    const centre = {opacity: 1, transform: 'translate(0, 0)'};
    return pane.animate(entering ? [edge, centre] : [centre, edge], {
      duration: entering ? 400 : 300, easing: 'cubic-bezier(.2,.8,.2,1)'
    });
  }
  function setRoute(next, initial = false) {
    if (!initial && route === next) return;
    const before = route;
    const old = windows.get(before);
    const pane = windows.get(next);
    let dir = dockOrder.indexOf(underlying(next)) >= dockOrder.indexOf(underlying(before)) ? 1 : -1;
    if (root.dir === 'rtl') dir *= -1;
    if (minimising) { minimising.cancel(); minimising = null; }
    fullscreen(false);
    closeMenu();
    closePeek();
    route = next;
    if (old) {
      old.inert = true;
      old.getAnimations?.().forEach(animation => animation.cancel());
      const exit = pane && animatePane(old, -dir, false);
      if (exit) exit.onfinish = () => { if (route !== before) old.hidden = true; };
      else old.hidden = true;
    }
    document.body.classList.toggle('window-open', Boolean(pane));
    document.body.classList.toggle('projects-open', underlying(next) === 'work');
    if (shade) shade.hidden = !pane;
    desk.inert = Boolean(pane);
    if (pane) {
      pane.getAnimations?.().forEach(animation => animation.cancel());
      pane.hidden = false;
      pane.inert = false;
      if (!initial) animatePane(pane, dir, true);
      const scroller = pane.querySelector('.window-body, [data-window-body]');
      if (scroller) scroller.scrollTop = 0;
      const heading = pane.querySelector('h1,h2,[role="heading"]') || pane;
      heading.tabIndex = -1;
      heading.focus({preventScroll: true});
    } else if (!initial && before !== 'desk') {
      const fallback = desktop.matches ? dockKey('desk') : desk.querySelector('a,button');
      const source = returnFocus?.isConnected && returnFocus.getClientRects().length ? returnFocus : fallback || desk;
      source.focus({preventScroll: true});
      returnFocus = null;
    }
    for (const link of dockLinks) {
      const active = link.hash === '#' + underlying(route);
      link.toggleAttribute('data-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    document.querySelectorAll('a[data-lang]').forEach(link => {
      const url = new URL(link.href);
      url.hash = next === 'desk' ? '' : next;
      link.href = url.href;
    });
    document.dispatchEvent(new CustomEvent('desk:route', {detail: {route: next, pane}}));
  }
  function go(next, source = null) {
    if (next !== 'desk' && !windows.has(next)) return;
    if (route === next) { closeMenu(); return; }
    if (route === 'desk') returnFocus = folder || source || document.activeElement;
    const url = new URL(location.href);
    if (/^\/(?:(?:en|fa)\/)?work\//.test(url.pathname)) url.pathname = '/' + root.lang + '/';
    url.searchParams.delete('project');
    url.hash = next === 'desk' ? '' : next;
    history.pushState(null, '', url);
    setRoute(next);
  }
  function minimise() {
    const pane = windows.get(route);
    if (!pane || minimising) return;
    const key = dockKey(route);
    if (!motionOK() || !desktop.matches || !key || !pane.animate) { go('desk'); return; }
    const from = pane.getBoundingClientRect();
    fullscreen(false);
    const target = key.getBoundingClientRect();
    const x = (target.left + target.right - from.left - from.right) / 2;
    const y = (target.top + target.bottom - from.top - from.bottom) / 2;
    const animation = pane.animate([{transform: 'none', opacity: 1}, {
      transform: 'translate(' + x + 'px, ' + y + 'px) scale(.04,.02)', borderRadius: '40px', opacity: 0
    }], {duration: 500, easing: 'cubic-bezier(.55,0,.75,.2)', fill: 'forwards'});
    minimising = animation;
    animation.onfinish = () => {
      go('desk');
      key.animate([{translate:'0 0'}, {translate:'0 -7px'}, {translate:'0 0'}], {duration: 650});
    };
  }
  window.addEventListener('hashchange', () => setRoute(routeHash()));
  window.addEventListener('popstate', () => setRoute(routeHash()));
  setRoute(routeHash(), true);

  if (curves && portrait) {
    const ns = 'http://www.w3.org/2000/svg';
    const defs = document.createElementNS(ns, 'defs');
    const arrow = document.createElementNS(ns, 'marker');
    arrow.id = 'desk-note-arrow';
    for (const [key, value] of Object.entries({
      viewBox:'0 0 8 8', refX:'7', refY:'4', markerWidth:'7', markerHeight:'7', orient:'auto'
    })) arrow.setAttribute(key, value);
    const tip = document.createElementNS(ns, 'path');
    tip.setAttribute('d', 'M1 1 L7 4 L1 7');
    tip.setAttribute('fill', 'none');
    tip.setAttribute('stroke', 'currentColor');
    arrow.append(tip);
    defs.append(arrow);
    curves.append(defs);
    for (const item of draggables) {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', '1.5');
      path.setAttribute('stroke-linecap', 'round');
      if (item.hasAttribute('data-note')) {
        path.setAttribute('stroke-dasharray', '4 5');
        path.setAttribute('marker-end','url(#desk-note-arrow)');
      }
      curves.append(path);
      drawings.push({item, path});
    }
  }
  function draw() {
    drawRequest = 0;
    if (!desktop.matches || !drawings.length) return;
    const bounds = curves.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    curves.setAttribute('viewBox', '0 0 ' + bounds.width + ' ' + bounds.height);
    const image = portrait.getBoundingClientRect();
    const anchor = document.querySelector('[data-curve-anchor]')?.getBoundingClientRect();
    const rtl = root.dir === 'rtl';
    const x = (anchor ? anchor.left + anchor.width / 2 : image.left + image.width * (rtl ? .36 : .64)) - bounds.left;
    const y = (anchor ? anchor.top + anchor.height / 2 : image.top + image.height * .6) - bounds.top;
    for (const {item, path} of drawings) {
      const symbol = item.querySelector('[data-folder-icon], .folder-art, .folder-icon, svg') || item;
      const box = symbol.getBoundingClientRect();
      const right = box.left + box.width / 2 - bounds.left >= x;
      const offset = item.hasAttribute('data-note') ? 4 : 0;
      const endX = (right ? box.left - offset : box.right + offset) - bounds.left;
      const endY = box.top + box.height * .52 - bounds.top;
      const dx = (endX - x) * .55;
      path.setAttribute('d', 'M' + x + ' ' + y + ' C' + (x + dx) + ' ' + y + ' ' + (endX - dx) + ' ' + endY + ' ' + endX + ' ' + endY);
    }
    placePeek();
  }
  function scheduleDraw() {
    if (!drawRequest) drawRequest = requestAnimationFrame(draw);
  }
  function dragStart(event) {
    if (event.button !== 0 || !desktop.matches || route !== 'desk') return;
    const item = event.target.closest('[data-folder], [data-note], [data-draggable-project]');
    if (!draggables.includes(item)) return;
    suppressedClick = null;
    const pos = positions.get(item) || {x: 0, y: 0};
    activeDrag = {item, id:event.pointerId, startX:event.clientX, startY:event.clientY,
      x:pos.x, y:pos.y, bounds:item.getBoundingClientRect(), area:stage.getBoundingClientRect(), moved:false};
  }
  function dragMove(event) {
    const d = activeDrag;
    if (!d || event.pointerId !== d.id) return;
    const dx = event.clientX - d.startX;
    const dy = event.clientY - d.startY;
    if (!d.moved && Math.hypot(dx,dy) < 5) return;
    if (!d.moved) {
      closePeek();
      closeMenu();
      d.item.classList.add('is-dragging');
      d.item.setPointerCapture(d.id);
      d.moved = true;
    }
    const x = d.x + limit(dx, d.area.left - d.bounds.left, d.area.right - d.bounds.right);
    const y = d.y + limit(dy, d.area.top - d.bounds.top, d.area.bottom - d.bounds.bottom);
    positions.set(d.item, {x,y});
    d.item.style.translate = x + 'px ' + y + 'px';
    scheduleDraw();
  }
  function dragEnd(event) {
    if (!activeDrag || event.pointerId !== activeDrag.id) return;
    const {item, moved} = activeDrag;
    activeDrag = null;
    item.classList.remove('is-dragging');
    if (moved) {
      suppressedClick = item;
      setTimeout(() => { if (suppressedClick === item) suppressedClick = null; }, 0);
    }
  }
  stage.addEventListener('pointerdown', dragStart);
  document.addEventListener('pointermove', dragMove);
  document.addEventListener('pointerup', dragEnd);
  document.addEventListener('pointercancel', dragEnd);
  stage.addEventListener('dragstart', event => event.preventDefault());
  const title = stage.querySelector('.intro h1');
  const words = title ? [...title.children] : [];
  for (const word of words) {
    const handles = document.createElement('i');
    handles.className = 'selection-frame';
    handles.setAttribute('aria-hidden', 'true');
    for (let index = 0; index < 4; index++) handles.append(document.createElement('i'));
    handles.append(document.createElement('small'));
    word.append(handles);
  }
  function measureTitle() {
    if (title) title.tabIndex = desktop.matches ? 0 : -1;
    for (const word of words) {
      const rect = word.getBoundingClientRect();
      word.querySelector('.selection-frame small').textContent =
        Math.round(rect.width) + ' × ' + Math.round(rect.height);
    }
  }
  if (window.ResizeObserver && title) {
    const titles = new ResizeObserver(measureTitle);
    for (const word of words) titles.observe(word);
  }
  measureTitle();

  function resize() {
    measureTitle();
    for (const item of positions.keys()) item.style.removeProperty('translate');
    positions.clear();
    scheduleDraw();
    placePeek();
    placeMenu();
    if (!desktop.matches) fullscreen(false);
  }
  window.addEventListener('resize', resize);
  if (window.ResizeObserver && portrait) {
    const observer = new ResizeObserver(scheduleDraw);
    observer.observe(stage);
    observer.observe(portrait);
  }
  document.fonts?.ready.then(scheduleDraw);
  scheduleDraw();
  stage.addEventListener('pointermove', event => {
    if (!desktop.matches || !pointer.matches || !motionOK() || activeDrag) return;
    const bounds = desk.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    desk.style.setProperty('--spot-x', x + 'px');
    desk.style.setProperty('--spot-y', y + 'px');
    portrait?.style.setProperty('--tilt-x', ((x / bounds.width - .5) * 3).toFixed(2) + 'deg');
    portrait?.style.setProperty('--tilt-y', ((.5 - y / bounds.height) * 3).toFixed(2) + 'deg');
  });
  stage.addEventListener('pointerleave', () => {
    desk.style.removeProperty('--spot-x');
    desk.style.removeProperty('--spot-y');
    portrait?.style.removeProperty('--tilt-x');
    portrait?.style.removeProperty('--tilt-y');
  });
  const keys = [...dock.querySelectorAll('a,button')];
  dock.addEventListener('pointermove', event => {
    if (!pointer.matches || !motionOK()) return;
    for (const key of keys) {
      const rect = key.getBoundingClientRect();
      const dx = Math.abs(event.clientX - rect.left - rect.width / 2);
      key.style.setProperty('--magnify', (1 + .14 * Math.max(0, 1 - dx / 95)).toFixed(3));
    }
  });
  dock.addEventListener('pointerleave', () => keys.forEach(key => key.style.removeProperty('--magnify')));
  document.addEventListener('click', event => {
    const el = event.target;
    if (!(el instanceof Element)) return;
    const button = el.closest('button,a,[data-note]');
    if (suppressedClick && suppressedClick.contains(el)) { event.preventDefault(); return; }
    if (button?.matches('[data-social],[data-mobile-social]')) { openMenu(button); return; }
    if (menuButton && (!menu.contains(el) || el.closest('a'))) closeMenu();
    if (button?.matches('[data-peek-close]')) { closePeek(true); return; }
    if (button?.matches('[data-folder]')) { event.preventDefault(); openPeek(button); return; }
    const routeLink = el.closest('a[href^="#"]');
    if (routeLink && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && !event.defaultPrevented) {
      const next = routeLink.hash.slice(1);
      if (next === 'desk' || windows.has(next)) {
        event.preventDefault();
        if (next === route && routeLink.closest('.path-nav')) {
          const body = windows.get(route)?.querySelector('.window-body');
          if (body) body.scrollTop = 0;
        } else go(next, routeLink);
        return;
      }
    }
    if (folder && !peek.contains(el)) closePeek();
    if (el === shade || el.closest('[data-close]')) { go('desk'); return; }
    if (el.closest('[data-max]')) { fullscreen(!document.body.classList.contains('fullscreen')); return; }
    if (el.closest('[data-min]')) { minimise(); return; }
    if (button?.matches('button[data-theme]')) setTheme(button);
    if (button?.matches('[data-motion],.motion-toggle')) {
      motionPaused = !motionPaused;
      try { localStorage.setItem('portfolio-motion', motionPaused ? 'paused' : 'running'); } catch {}
      syncMotion();
    }
  });
  document.addEventListener('dblclick', event => {
    if (event.target.closest('[data-titlebar],.titlebar') && !event.target.closest('a,button,input'))
      fullscreen(!document.body.classList.contains('fullscreen'));
  });
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]')) return;
    if (event.key === 'Escape') {
      if (menuButton) closeMenu(true);
      else if (folder) closePeek(true);
      else if (document.body.classList.contains('fullscreen')) fullscreen(false);
      else if (route !== 'desk') go('desk');
      else return;
      event.preventDefault();
      return;
    }
    if (menuButton && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      const links = [...menu.querySelectorAll('a[href]')];
      const current = links.indexOf(document.activeElement);
      if (!links.length) return;
      const index = event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1 :
        (current + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links[index].focus();
      event.preventDefault();
      return;
    }
    if (menuButton || folder || event.target.closest('input,textarea,select,[contenteditable="true"],[role="tablist"],[role="slider"]')) return;
    if (event.key >= '1' && event.key <= '4' && event.key.length === 1) {
      go(keyboardOrder[Number(event.key) - 1]); event.preventDefault();
    } else if (['ArrowLeft','ArrowRight'].includes(event.key) && !menuButton && !folder) {
      const index = keyboardOrder.indexOf(underlying(route));
      const step = (event.key === 'ArrowRight' ? 1 : -1) * (root.dir === 'rtl' ? -1 : 1);
      go(keyboardOrder[(index + step + keyboardOrder.length) % keyboardOrder.length]);
      event.preventDefault();
    }
  });
})();
