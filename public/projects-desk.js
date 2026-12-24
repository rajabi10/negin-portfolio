(() => {
  const fa = document.documentElement.lang === 'fa';
  const number = value => value.toLocaleString(fa ? 'fa-IR' : 'en-US');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const states = new WeakMap();
  const dialog = document.createElement('dialog');
  dialog.className = 'pc-lightbox';
  dialog.innerHTML = '<header><span id="pc-image-title"></span><button type="button"></button></header><img alt="">';
  dialog.setAttribute('aria-labelledby', 'pc-image-title');
  dialog.querySelector('button').textContent = fa ? 'بستن ×' : 'Close ×';
  document.body.append(dialog);
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if(event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => { if(event.key === 'Escape') event.stopPropagation(); });
  dialog.addEventListener('close', () => dialog.querySelector('img').removeAttribute('src'));

  function slide(gallery, delta) {
    const state = states.get(gallery);
    state.index = (state.index + delta + state.slides.length) % state.slides.length;
    state.slides.forEach((item,i) => { item.hidden = i !== state.index; });
    gallery.querySelector('[data-slide-count]').textContent = number(state.index+1)+' / '+number(state.slides.length);
  }
  const visibleGalleries = new Set();
  const galleryObserver = new IntersectionObserver(entries => {
    for(const entry of entries) {
      if(entry.isIntersecting) visibleGalleries.add(entry.target);
      else visibleGalleries.delete(entry.target);
    }
  },{threshold:0.3});
  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const slides = [...gallery.querySelectorAll('.pc-slide')];
    if(slides.length < 2) return;
    states.set(gallery,{index:0,slides,paused:false});
    galleryObserver.observe(gallery);
  });
  setInterval(() => {
    if(document.hidden || reduced.matches || document.documentElement.dataset.motion==='paused' || dialog.open) return;
    for(const gallery of visibleGalleries) {
      if(gallery.closest('[hidden]') || gallery.matches(':hover,:focus-within') || states.get(gallery).paused) continue;
      slide(gallery,1);
    }
  },4500);

  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !entry.intersectionRect.height) continue;
      entry.target.classList.add('pc-revealed');
      revealObserver.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.pc-folder')
    .forEach(element => revealObserver.observe(element));

  for(const study of document.querySelectorAll('[data-project-study]')) {
    const viewport = study.closest('.window-body');
    if(!viewport) continue;
    // Each project scrolls inside its own window.
    const chapterObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('pc-content-revealed');
        chapterObserver.unobserve(entry.target);
      }
    }, {root: viewport, rootMargin: '0px 0px -24px 0px'});
    study.querySelectorAll('.pc-study-head dl > div, .pc-study-head > .pc-plate, [data-study-section] > *, .pc-next')
      .forEach(element => chapterObserver.observe(element));
    const track = study.querySelector('.pc-reading');
    const nav = [...study.querySelectorAll('[data-study-jump]')];
    const sections = [...study.querySelectorAll('[data-study-section]')];
    let scheduled = false;
    const update = () => {
      scheduled=false;
      if(!viewport.clientHeight) return;
      const range=viewport.scrollHeight-viewport.clientHeight;
      const percent=range>0?Math.round(100*viewport.scrollTop/range):100;
      track.style.setProperty('--progress',percent+'%');
      track.setAttribute('aria-valuenow',String(percent));
      const cutoff=viewport.getBoundingClientRect().top+Math.min(180,viewport.clientHeight*.28);
      const active=sections.filter(section=>section.getBoundingClientRect().top<=cutoff).at(-1)??sections[0];
      nav.forEach(button=>button.setAttribute('aria-current',String(button.dataset.studyJump===active.id)));
    };
    function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
    viewport.addEventListener('scroll',queue,{passive:true});
    new ResizeObserver(queue).observe(viewport);
  }

  document.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.hasAttribute('data-project-filter')){
      const catalog=button.closest('.pc-catalog');
      const filter=button.dataset.projectFilter;
      let count=0;
      for(const card of catalog.querySelectorAll('[data-project-cats]')){
        card.hidden=filter!=='all' && !card.dataset.projectCats.split(' ').includes(filter);
        if(!card.hidden) count++;
      }
      for(const tab of catalog.querySelectorAll('[data-project-filter]'))tab.setAttribute('aria-pressed',String(tab===button));
      catalog.querySelector('[data-project-count]').textContent=number(count)+(fa?' پروژه':' projects');
      // The matching cards settle in one after another.
      if(!reduced.matches && document.documentElement.dataset.motion!=='paused'){
        [...catalog.querySelectorAll('[data-project-cats]:not([hidden])')].slice(0,6).forEach((card,i)=>card.animate(
          [{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],
          {duration:420,delay:i*55,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
      }
    }else if(button.hasAttribute('data-study-jump')){
      const target=document.getElementById(button.dataset.studyJump);
      target?.scrollIntoView({block:'start',behavior:reduced.matches||document.documentElement.dataset.motion==='paused'?'instant':'smooth'});
    }else if(button.hasAttribute('data-slide-step')){
      slide(button.closest('[data-gallery]'),Number(button.dataset.slideStep));
    }else if(button.hasAttribute('data-slide-pause')){
      const state=states.get(button.closest('[data-gallery]'));
      state.paused=!state.paused;
      button.setAttribute('aria-pressed',String(state.paused));
      button.textContent=state.paused?(fa?'شروع نمایش خودکار':'Play slideshow'):(fa?'توقف نمایش خودکار':'Pause slideshow');
    }else if(button.hasAttribute('data-zoom')){
      const label=button.querySelector('img').alt;
      const image=dialog.querySelector('img');
      image.alt=label; image.src=button.dataset.zoom;
      dialog.querySelector('header span').textContent=label;
      dialog.showModal();
    }
  });
})();
