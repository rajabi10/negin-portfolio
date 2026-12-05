(() => {
  const stage = document.querySelector('#stage.studio');
  const more = stage.querySelector('[data-item="more"]');
  const drawer = stage.querySelector('.studio-drawer');
  const files = drawer.querySelector('.studio-files');
  const items = [...stage.querySelectorAll('[data-item]')];
  const desktop = matchMedia('(min-width:1025px)');
  const coordinates = stage.querySelector('.studio-coordinates');
  const key = 'studio-folder-layout-v1';
  let ordered = items.slice();
  try {
    const saved = JSON.parse(localStorage.getItem('studio-stack-order'));
    if (Array.isArray(saved)) {
      const known = saved.map(id => items.find(item => item.dataset.item === id)).filter(Boolean);
      ordered = [...new Set([...known, ...items])];
    }
  } catch {}
  let stacked = false;
  try { stacked = localStorage.getItem('studio-use-stacks') === 'true'; } catch {}
  let layout = {};
  try { layout = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const clamp = (value, max) => Math.max(0, Math.min(value, max));
  let drag;
  let blockClick = false;

  function place(item, x, y) {
    item.style.insetInlineStart = 'auto';
    item.style.insetInlineEnd = 'auto';
    item.style.left = clamp(x, stage.clientWidth - item.offsetWidth) + 'px';
    item.style.top = clamp(y, stage.clientHeight - item.offsetHeight) + 'px';
  }
  function restore() {
    if (!desktop.matches) { closeDrawer(); return; }
    for (const item of items) {
      const pos = layout[item.dataset.item];
      if (!pos && item.parentElement === stage) {
        for (const prop of ['left','top','inset-inline-start','inset-inline-end']) item.style.removeProperty(prop);
      }
      if (!Array.isArray(pos) || !pos.every(Number.isFinite) || pos.length !== 2) continue;
      stage.append(item);
      place(item, pos[0] * (stage.clientWidth-item.offsetWidth), pos[1] * (stage.clientHeight-item.offsetHeight));
    }
    arrangeStacks();
    if (!drawer.hidden) alignDrawer();
  }
  function stackSlots() {
    const visible = ordered.filter(item => item.parentElement === stage);
    const rowHeight = Math.max(...visible.map(item => item.offsetHeight)) + 12;
    const rows = Math.max(1, Math.floor((Math.min(stage.clientHeight, innerHeight) - 150) / rowHeight));
    // Match the edge margin of the default folder column on large screens.
    const edge = stage.clientWidth >= 1600 ? Math.min(56, Math.max(28, stage.clientWidth * .024)) : 12;
    const top = stage.clientWidth >= 1600 ? Math.min(150, Math.max(96, innerHeight * .11)) : 64;
    return visible.map((item, index) => ({
      item,
      // Stacks sit on the far side from the intro: right in English, left in Persian.
      x: document.documentElement.dir === 'rtl'
        ? edge + Math.floor(index / rows) * 106
        : stage.clientWidth - item.offsetWidth - edge - Math.floor(index / rows) * 106,
      y: top + index % rows * rowHeight
    }));
  }
  function arrangeStacks() {
    if (!stacked || !desktop.matches) return;
    for (const slot of stackSlots()) place(slot.item, slot.x, slot.y);
  }
  function nearestSlot(item) {
    const distance = slot => Math.hypot(slot.x - item.offsetLeft, slot.y - item.offsetTop);
    return stackSlots().reduce((best, slot) => distance(slot) < distance(best) ? slot : best);
  }
  function alignDrawer() {
    const maxY = stage.clientHeight - drawer.offsetHeight - 85;
    drawer.style.left = clamp(more.offsetLeft + more.offsetWidth / 2 - drawer.offsetWidth / 2, stage.clientWidth-drawer.offsetWidth) + 'px';
    const below = more.offsetTop + more.offsetHeight + 8;
    drawer.style.top = clamp(below <= maxY ? below : more.offsetTop-drawer.offsetHeight-8, maxY) + 'px';
  }
  function closeDrawer() {
    drawer.hidden = true;
    more.setAttribute('aria-expanded','false');
  }
  more.addEventListener('click', () => {
    drawer.hidden = !drawer.hidden;
    more.setAttribute('aria-expanded',String(!drawer.hidden));
    if (!drawer.hidden) alignDrawer();
  });
  drawer.querySelector('button').onclick = () => { closeDrawer(); more.focus(); };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !drawer.hidden) { closeDrawer(); more.focus(); }
  });
  window.addEventListener('hashchange',closeDrawer);
  stage.addEventListener('pointerdown', e => {
    if (menu.contains(e.target) || e.target.closest('.folder-options')) return;
    const item = e.target.closest('[data-item]');
    if (!item && !drawer.contains(e.target)) closeDrawer();
    if (!item || !desktop.matches || e.button !== 0 || !e.isPrimary) return;
    const rect = item.getBoundingClientRect();
    drag = {item,id:e.pointerId,x:e.clientX,y:e.clientY,dx:e.clientX-rect.left,dy:e.clientY-rect.top,moved:false,fromDrawer:files.contains(item)};
  });
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const {item} = drag;
    if (!drag.moved) {
      if (Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5) return;
      drag.moved = true;
      const origin = document.createElement('span');
      origin.className = 'studio-item studio-origin';
      origin.style.cssText = item.style.cssText;
      origin.inert = true;
      origin.setAttribute('aria-hidden', 'true');
      for (const child of item.children) origin.append(child.cloneNode(true));
      item.before(origin);
      drag.origin = origin;
      if (drag.fromDrawer) stage.append(item);
      item.classList.add('is-dragging');
      coordinates.hidden = false;
      item.setPointerCapture(e.pointerId);
    }
    const area = stage.getBoundingClientRect();
    place(item,e.clientX-area.left-drag.dx,e.clientY-area.top-drag.dy);
    if (stacked) {
      const slot = nearestSlot(item);
      if (!drag.marker) {
        drag.marker = document.createElement('span');
        drag.marker.className = 'studio-slot';
        drag.marker.setAttribute('aria-hidden','true');
        stage.append(drag.marker);
      }
      place(drag.marker, slot.x, slot.y);
    }
    const x = item.offsetLeft;
    const y = item.offsetTop;
    coordinates.textContent = `X ${x}   Y ${y} px`;
    const above = y - coordinates.offsetHeight - 5;
    place(coordinates, x + (item.offsetWidth - coordinates.offsetWidth) / 2,
      above >= 0 ? above : y + item.offsetHeight + 5);
    if (item === more && !drawer.hidden) alignDrawer();
  });
  function returnToDrawer(item) {
    const start = item.getBoundingClientRect();
    const target = more.getBoundingClientRect();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const ghost = document.createElement('span');
      ghost.className = 'studio-item is-dragging';
      ghost.inert = true;
      ghost.style.cssText = item.style.cssText;
      ghost.style.pointerEvents = 'none';
      ghost.append(item.querySelector('.studio-project-link').cloneNode(true));
      stage.append(ghost);
      const dx = target.left - start.left + (target.width - start.width) / 2;
      const dy = target.top - start.top + (target.height - start.height) / 2;
      const animation = ghost.animate([
        {transform:'translate(0,0) scale(1)',opacity:1},
        {transform:'translate('+dx+'px,'+dy+'px) scale(.22)',opacity:0}
      ], {duration:330,easing:'ease-in-out',fill:'forwards'});
      animation.finished.finally(() => ghost.remove());
    }
    files.append(item);
    delete layout[item.dataset.item];
    arrangeStacks();
    if (!drawer.hidden) alignDrawer();
    try { localStorage.setItem(key, JSON.stringify(layout)); } catch {}
  }
  const menu = stage.querySelector('.studio-menu');
  const view = menu.querySelector('[data-view]');
  const remove = menu.querySelector('[data-remove]');
  const stackButton = menu.querySelector('[data-stack]');
  const canvas = stage.closest('#desk');
  let selected;
  function closeMenu() {
    selected?.querySelector('.folder-options').setAttribute('aria-expanded','false');
    menu.hidden = true;
    selected = null;
  }
  function openMenu(e) {
    const folder = e.target.closest('[data-extra]');
    const background = !e.target.closest('[data-item], a, button, .studio-drawer, .studio-menu, .studio-widgets, .intro, header');
    if (!desktop.matches || (!background && folder?.parentElement !== stage)) return;
    e.preventDefault();
    closeMenu();
    selected = folder;
    folder?.querySelector('.folder-options').setAttribute('aria-expanded','true');
    stackButton.hidden = !background;
    stackButton.setAttribute('aria-checked', String(stacked));
    view.hidden = remove.hidden = background;
    menu.setAttribute('aria-label', background ? stage.getAttribute('aria-label') : folder.querySelector('a').textContent.trim());
    menu.hidden = false;
    const rect = (e.target.closest('.folder-options') || folder || stage).getBoundingClientRect();
    const pointer = e.type === 'contextmenu' && (e.clientX || e.clientY);
    menu.style.left = clamp(pointer ? e.clientX : rect.left, innerWidth - menu.offsetWidth) + 'px';
    menu.style.top = clamp(pointer ? e.clientY : rect.bottom, innerHeight - menu.offsetHeight) + 'px';
    (background ? stackButton : view).focus({preventScroll:true});
  }
  stage.addEventListener('click', e => {
    if (e.target.closest('.folder-options')) openMenu(e);
  });
  canvas.addEventListener('contextmenu', openMenu);
  stage.addEventListener('keydown', e => {
    if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) openMenu(e);
  });
  menu.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      (selected?.querySelector('.folder-options') || stage).focus({preventScroll:true});
      closeMenu();
    } else if (['ArrowUp','ArrowDown','Home','End'].includes(e.key)) {
      e.preventDefault();
      const next = e.key === 'Home' ? view : e.key === 'End' ? remove : document.activeElement === view ? remove : view;
      (stackButton.hidden ? next : stackButton).focus();
    }
  });
  stackButton.onclick = () => {
    stacked = !stacked;
    try { localStorage.setItem('studio-use-stacks', String(stacked)); } catch {}
    closeMenu();
    closeDrawer();
    restore();
    stage.focus({preventScroll:true});
  };
  view.onclick = () => {
    const link = selected.querySelector('a');
    closeMenu();
    link.click();
  };
  remove.onclick = () => {
    const folder = selected;
    closeMenu();
    returnToDrawer(folder);
    more.focus({preventScroll:true});
  };
  document.addEventListener('pointerdown', e => {
    if (!menu.contains(e.target)) closeMenu();
  }, true);
  menu.addEventListener('focusout', e => {
    if (!menu.contains(e.relatedTarget)) closeMenu();
  });
  window.addEventListener('hashchange', closeMenu);
  window.addEventListener('resize', closeMenu);
  function finish(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const {item,moved,fromDrawer,origin} = drag;
    drag.marker?.remove();
    drag = null;
    if (!moved) return;
    if (fromDrawer && e.type === 'pointercancel') origin.before(item);
    origin.remove();
    coordinates.hidden = true;
    item.classList.remove('is-dragging');
    blockClick = true;
    setTimeout(() => { blockClick = false; },0);
    const inside = el => {
      const r = el.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    };
    if (e.type === 'pointercancel') {
      item.style.removeProperty('left'); item.style.removeProperty('top');
      item.style.removeProperty('inset-inline-start'); item.style.removeProperty('inset-inline-end');
      restore(); return;
    }
    if (item.hasAttribute('data-extra') && (inside(more) || (!drawer.hidden && inside(drawer)))) {
      returnToDrawer(item);
      return;
    } else {
      if (stacked) {
        const target = nearestSlot(item).item;
        const index = ordered.indexOf(target);
        ordered.splice(ordered.indexOf(item), 1);
        ordered.splice(index, 0, item);
        try { localStorage.setItem('studio-stack-order', JSON.stringify(ordered.map(folder => folder.dataset.item))); } catch {}
      }
      if (!stacked || fromDrawer) layout[item.dataset.item] = [item.offsetLeft / Math.max(1, stage.clientWidth-item.offsetWidth), item.offsetTop / Math.max(1, stage.clientHeight-item.offsetHeight)];
      if (fromDrawer) closeDrawer();
      arrangeStacks();
      if (!drawer.hidden) alignDrawer();
    }
    try { localStorage.setItem(key, JSON.stringify(layout)); } catch {}
  }
  document.addEventListener('pointerup',finish);
  document.addEventListener('pointercancel',finish);
  stage.addEventListener('click',e => {
    if (blockClick) { e.preventDefault(); e.stopImmediatePropagation(); }
  },true);
  window.addEventListener('resize',restore);
  restore();
})();
