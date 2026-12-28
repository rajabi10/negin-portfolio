const story = document.querySelector('[data-story-scroll]');
if (story) {
  const rail = story.querySelector('.story-rail');
  const scenes = [...rail.children];
  const count = story.querySelector('.story-count');
  const wide = matchMedia('(min-width: 1000px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let linked = false;
  let pending = false;
  function update() {
    pending = false;
    linked = wide.matches && !reduced.matches && document.documentElement.dataset.motion !== 'paused';
    story.classList.toggle('is-scroll-linked', linked);
    if (linked) {
      const bounds = story.getBoundingClientRect();
      const travel = Math.max(1, bounds.height - story.querySelector('.story-stage').offsetHeight - innerHeight * .08);
      const progress = Math.max(0, Math.min(1, (innerHeight * .08 - bounds.top) / travel));
      rail.scrollLeft = progress * (rail.scrollWidth - rail.clientWidth);
    }
    count.textContent = `${rail.scrollLeft > (rail.scrollWidth - rail.clientWidth) / 2 ? 2 : 1} / ${scenes.length}`;
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(update); } }
  function move(direction) {
    if (linked) {
      const bounds = story.getBoundingClientRect();
      const travel = Math.max(1, bounds.height - story.querySelector('.story-stage').offsetHeight - innerHeight * .08);
      window.scrollTo({ top: scrollY + bounds.top - innerHeight * .08 + (direction > 0 ? travel : 0), behavior: reduced.matches ? 'instant' : 'smooth' });
    } else rail.scrollBy({ left: direction * (scenes[0].offsetWidth + 32), behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  story.querySelector('[data-story-prev]').addEventListener('click', () => move(-1));
  story.querySelector('[data-story-next]').addEventListener('click', () => move(1));
  story.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move((event.key === 'ArrowRight') === (document.dir !== 'rtl') ? 1 : -1); }
  });
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  rail.addEventListener('scroll', () => { if (!linked) count.textContent = `${rail.scrollLeft > (rail.scrollWidth - rail.clientWidth) / 2 ? 2 : 1} / ${scenes.length}`; }, {passive:true});
  new MutationObserver(schedule).observe(document.documentElement, {attributes:true,attributeFilter:['data-motion']});
  reduced.addEventListener('change', schedule);
  update();
}
