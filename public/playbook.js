// The court on the desk: plays its entrance when it first comes on screen, and shoots the ball when it is clicked.
(() => {
  const card = document.querySelector('.studio-playbook');
  if (!card) return;
  const root = document.documentElement;
  const calm = () => root.dataset.motion === 'paused' || matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Wait for the loader to leave, then for the court to be on screen.
  let onScreen = false;
  const enter = () => {
    if (!onScreen || root.classList.contains('nr-loading') && !root.classList.contains('nr-leaving')) return;
    card.classList.add('pb-enter');
    seen.disconnect();
    loader.disconnect();
  };
  const seen = new IntersectionObserver(entries => { onScreen = entries.some(entry => entry.isIntersecting); enter(); }, {threshold:.3});
  const loader = new MutationObserver(enter);
  if (root.classList.contains('intro-play') || root.classList.contains('nr-loading')) {
    loader.observe(root, {attributes:true, attributeFilter:['class']});
    seen.observe(card);
  }

  // A click sends the ball into the hoop, then the link opens as usual.
  let shot = false;
  card.addEventListener('click', event => {
    if (shot || calm() || event.detail === 0 || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const air = card.querySelector('.pb-air'), ball = air.querySelector('.pb-ball');
    const frame = air.getScreenCTM(), box = ball.querySelector('.pb-drop').getBoundingClientRect();
    if (!frame || !ball.animate) return;
    event.preventDefault();
    event.stopPropagation();
    shot = true;
    const from = new DOMPoint(box.x + box.width / 2, box.y + box.height / 2).matrixTransform(frame.inverse());
    const [x, y] = air.dataset.rim.split(' ').map(Number);
    const copy = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    copy.setAttribute('class', 'pb-shot');
    copy.append(...[...ball.querySelector('.pb-drop').children].map(part => part.cloneNode(true)));
    air.append(copy);
    card.classList.add('is-shooting');
    const peak = Math.min(from.y, y) - 90, steps = 16;
    const lift = 2 * (from.y + y - 2 * peak);
    const path = Array.from({length:steps + 1}, (_, i) => {
      const s = i / steps;
      return {transform:`translate(${from.x + (x - from.x) * s}px,${from.y + (y - from.y) * s - lift * s * (1 - s) / 2}px) rotate(${s * 400}deg)`};
    });
    const done = () => {
      card.click();
      copy.remove();
      card.classList.remove('is-shooting');
      shot = false;
    };
    copy.animate(path, {duration:480, easing:'cubic-bezier(.3,.2,.6,1)', fill:'forwards'}).finished.then(() => {
      air.querySelector('.pb-score').animate([{opacity:1, transform:'none'}, {opacity:0, transform:'scale(2.4)'}], {duration:320, easing:'ease-out'});
      return copy.animate([{transform:`translate(${x}px,${y}px)`}, {transform:`translate(${x}px,${y + 40}px)`, opacity:0}], {duration:170, fill:'forwards'}).finished;
    }).then(done, done);
  });
})();
