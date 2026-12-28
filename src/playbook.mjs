// The playbook: five core skills as a starting line-up, passing the ball towards a finished product.
const players = [
  { x: 150, y: 352, tint: '#ffd98a', note: [-10, 30, -4], name: ['User research', 'پژوهش کاربر'], role: ['Point guard', 'گارد رأس'],
    copy: ['Reads the game first. Interviews and usability tests decide where the play goes.', 'اول بازی را می‌خواند. مصاحبه و تست کاربردپذیری مشخص می‌کنند حرکت بعدی کجاست.'] },
  { x: 262, y: 268, tint: '#b9d7ff', note: [10, 30, 3], name: ['Product design', 'طراحی محصول'], role: ['Shooting guard', 'گارد شوت‌زن'],
    copy: ['Turns business rules into flows and screens people can follow.', 'قوانین کسب‌وکار را به مسیرها و صفحه‌هایی قابل‌فهم تبدیل می‌کند.'] },
  { x: 40, y: 232, tint: '#c9ebc4', note: [-22, 30, -3], name: ['Design systems', 'دیزاین سیستم'], role: ['Small forward', 'فوروارد کوچک'],
    copy: ['Keeps every screen consistent with shared components and tokens.', 'با کامپوننت‌ها و توکن‌های مشترک، همه صفحه‌ها را هماهنگ نگه می‌دارد.'] },
  { x: 250, y: 128, tint: '#e2ccff', note: [14, 30, 4], name: ['Front-end code', 'کد فرانت‌اند'], role: ['Power forward', 'فوروارد قدرتی'],
    copy: ['HTML, CSS, JavaScript and React. I know what a design costs to build.', 'HTML، CSS، JavaScript و React. می‌دانم ساختن هر طرح چقدر کار می‌برد.'] },
  { x: 88, y: 108, tint: '#ffc2a1', note: [-14, 30, -4], name: ['AI', 'هوش مصنوعی'], role: ['Center', 'سنتر'],
    copy: ['Claude Code and Codex, in both design and code. One project is fully built with AI and two more are under way.', 'Claude Code و Codex، هم در طراحی و هم در کد. یک پروژه کامل با AI ساخته‌ام و دو پروژه دیگر در راه است.'] }
];
const bench = ['Figma', 'Framer', 'Rive', 'Next.js', 'Git & GitHub'];

// The court is drawn from floor coordinates (x across, y towards the camera, z up) with a small
// perspective camera, so the picture stays sharp at any size and needs no 3D library.
const size = { width: 300, length: 385, slab: 16 };
const rim = { x: 150, y: 50, z: 104 };
const view = { turn: .66, pitch: .84, distance: 1150, zoom: 1.42, x: 385, y: 318 };
const digits = '۱۲۳۴۵';
const round = value => +value.toFixed(1);

function camera(mirror) {
  const [cos, sin, tilt, lift] = [Math.cos(view.turn), Math.sin(view.turn), Math.sin(view.pitch), Math.cos(view.pitch)];
  return (x, y, z = 0) => {
    const [dx, dy] = [x - size.width / 2, y - size.length / 2];
    const across = dx * cos - dy * sin, deep = dx * sin + dy * cos;
    const scale = view.zoom * view.distance / (view.distance - deep * lift - z * tilt);
    return [round(view.x + (mirror ? -1 : 1) * across * scale), round(view.y + (deep * tilt - z * lift) * scale), scale];
  };
}

// `where` keeps gradient ids unique, because the desk and the window both hold a court.
function court(lang, where) {
  const fa = lang === 'fa' ? 1 : 0;
  const at = camera(fa);
  const point = (...floor) => at(...floor).slice(0, 2).join(' ');
  const line = points => 'M' + points.map(floor => point(...floor)).join('L');
  const shape = points => line(points) + 'Z';
  const arc = (cx, cy, r, from, to, z = 0) => Array.from({ length: 33 }, (_, i) => {
    const angle = (from + (to - from) * i / 32) * Math.PI / 180;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle), z];
  });
  const box = (x1, y1, x2, y2, z = 0) => [[x1, y1, z], [x2, y1, z], [x2, y2, z], [x1, y2, z]];
  const { width: w, length: l, slab } = size;

  const planks = Array.from({ length: 19 }, (_, i) => line([[(i + 1) * 15, 0], [(i + 1) * 15, l]])).join('');
  const floor = `<path class="pb-side" d="${shape([[0, l], [w, l], [w, l, -slab], [0, l, -slab]])}"/><path class="pb-side pb-side-dark" d="${shape([[w, 0], [w, l], [w, l, -slab], [w, 0, -slab]])}"/><path class="pb-side pb-side-dark" d="${shape([[0, 0], [0, l], [0, l, -slab], [0, 0, -slab]])}"/>
    <path class="pb-edge" pathLength="1" d="${shape(box(0, 0, w, l))}"/><path fill="url(#pb-wood-${where})" d="${shape(box(9, 9, w - 9, l - 9))}"/><path class="pb-planks" d="${planks}"/>
    <path class="pb-paint" d="${shape(box(104, 9, 196, 142))}"/><path class="pb-paint" d="${shape(arc(150, l - 9, 46, 180, 360))}"/>
    <path class="pb-lines" pathLength="1" d="${shape(box(9, 9, w - 9, l - 9))}${line([[104, 9], [104, 142], [196, 142], [196, 9]])}${line(arc(150, 142, 46, 0, 180))}${line([[28, 9], [28, 86], ...arc(150, 86, 122, 180, 0), [272, 86], [272, 9]])}${line(arc(150, l - 9, 46, 180, 360))}"/>`;

  // Backboard, post and net stand behind every player.
  const net = Array.from({ length: 9 }, (_, i) => {
    const angle = i * 40 * Math.PI / 180, low = angle + .5;
    return line([[rim.x + 15 * Math.cos(angle), rim.y + 15 * Math.sin(angle), rim.z], [rim.x + 8 * Math.cos(low), rim.y + 8 * Math.sin(low), rim.z - 27]]);
  }).join('');
  const hoop = `<path class="pb-post" d="${line([[150, 6, 0], [150, 6, 112], [150, 28, 122]])}"/><path class="pb-board-face" d="${shape([[106, 30, 96], [194, 30, 96], [194, 30, 160], [106, 30, 160]])}"/><path class="pb-board-box" d="${shape([[134, 30, 104], [166, 30, 104], [166, 30, 130], [134, 30, 130]])}"/><path class="pb-net" d="${net}${line(arc(rim.x, rim.y, 8, 0, 360, rim.z - 27))}"/><path class="pb-rim" d="${line(arc(rim.x, rim.y, 15, 0, 360, rim.z))}"/>`;

  const stops = [...players, rim];
  const passes = players.map((from, i) => {
    const to = stops[i + 1], length = Math.hypot(to.x - from.x, to.y - from.y);
    const part = share => [from.x + (to.x - from.x) * share, from.y + (to.y - from.y) * share];
    const end = part(1 - 24 / length), angle = Math.atan2(to.y - from.y, to.x - from.x);
    const wing = side => [end[0] - 11 * Math.cos(angle + side), end[1] - 11 * Math.sin(angle + side)];
    return `<path class="pb-pass" d="${line([part(20 / length), end])}"/><path class="pb-tip" d="${line([wing(.5), end, wing(-.5)])}"/>`;
  }).join('');

  const figures = players.map((player, i) => {
    const [x, y, scale] = at(player.x, player.y);
    const s = round(scale / 1.42 * 100) / 100, number = fa ? digits[i] : i + 1;
    return { depth: y, svg: `<g class="pb-player pb-p${i + 1}" style="--turn:${i}"><ellipse class="pb-shade" cx="${x}" cy="${y}" rx="${round(27 * s)}" ry="${round(15 * s)}"/><g transform="translate(${x} ${y}) scale(${s})"><path class="pb-shirt" d="M-13-66C-9-57 9-57 13-66L21-63C20-52 23-47 29-44L27-4C12 1-12 1-27-4L-29-44C-23-47-20-52-21-63Z"/><path class="pb-trim" d="M-13-66C-9-57 9-57 13-66M21-63C20-52 23-47 29-44M-21-63C-20-52-23-47-29-44M-27-9C-12-4 12-4 27-9"/><text class="pb-number" y="-20">${number}</text></g></g>` };
  }).sort((a, b) => a.depth - b.depth).map(figure => figure.svg).join('');

  const notes = players.map((player, i) => {
    const [x, y] = at(player.x, player.y), [dx, dy, lean] = player.note, name = player.name[fa];
    const width = round(name.length * (fa ? 8.2 : 8.6) + 26), flip = fa ? -1 : 1;
    return `<g class="pb-pop" style="--turn:${i}"><g class="pb-note" transform="translate(${round(x + dx * flip)} ${round(y + dy)}) rotate(${lean * flip})"><rect class="pb-note-shade" x="${-width / 2 + 2}" y="-12" width="${width}" height="30" rx="3"/><rect x="${-width / 2}" y="-15" width="${width}" height="30" rx="3" fill="${player.tint}"/><rect class="pb-tape" x="-15" y="-20" width="30" height="9" rx="1"/><text y="6">${name}</text></g></g>`;
  }).join('');

  // The ball: one arc per pass, then a drop through the net. A shadow follows it on the floor.
  const chest = 30, side = [27 * Math.cos(view.turn), -27 * Math.sin(view.turn)];
  const hand = player => ({ x: player.x + side[0], y: player.y + side[1] }); // held beside the shirt, so the number stays readable
  const legs = players.map((player, i) => {
    const last = i === players.length - 1, from = hand(player), to = last ? rim : hand(players[i + 1]);
    const rise = last ? rim.z - chest + 6 : 0, peak = last ? 46 : 40;
    const leg = Array.from({ length: 25 }, (_, step) => {
      const share = step / 24;
      return [from.x + (to.x - from.x) * share, from.y + (to.y - from.y) * share, chest + rise * share + 4 * peak * share * (1 - share)];
    });
    return last ? [...leg, [rim.x, rim.y, rim.z - 34]] : leg;
  });
  const route = (trail, name) => {
    const drawn = trail.map(leg => leg.map(floor => at(...floor)));
    const lengths = drawn.map(leg => leg.slice(1).reduce((sum, spot, i) => sum + Math.hypot(spot[0] - leg[i][0], spot[1] - leg[i][1]), 0));
    const total = lengths.reduce((sum, length) => sum + length, 0);
    let done = 0;
    const frames = lengths.map((length, i) => {
      const start = round(done / total * 100); done += length;
      return `${4 + i * 17}%,${8 + i * 17}%{offset-distance:${start}%;opacity:1}`;
    }).join('');
    const path = 'M' + drawn.flat().map(spot => spot[0] + ' ' + spot[1]).join('L');
    return { path, css: `@keyframes ${name}{0%{offset-distance:0%;opacity:1}${frames}91%{offset-distance:100%;opacity:1}95%,100%{offset-distance:100%;opacity:0}}` };
  };
  const air = route(legs, 'pb-air'), ground = route(legs.map(leg => leg.map(([x, y]) => [x, y, 0])), 'pb-ground');
  const [bx, by] = at(rim.x, rim.y), [rx, ry] = at(rim.x, rim.y, rim.z);

  // The ball has its own layer, so its motion never repaints the glowing court under it.
  return `<span class="pb-court" aria-hidden="true"><svg viewBox="0 0 770 610"><defs>
    <linearGradient id="pb-wood-${where}" x1="0" y1="0" x2=".3" y2="1"><stop class="pb-wood-far" offset="0"/><stop class="pb-wood-near" offset="1"/></linearGradient>
    <radialGradient id="pb-glow-${where}"><stop class="pb-glow-in" offset="0"/><stop class="pb-glow-out" offset="1"/></radialGradient></defs>
    <ellipse cx="385" cy="398" rx="375" ry="205" fill="url(#pb-glow-${where})"/>${floor}${passes}<ellipse class="pb-shade" cx="${bx}" cy="${by}" rx="18" ry="10"/>${hoop}${figures}${notes}</svg>
    <svg class="pb-air" viewBox="0 0 770 610" data-rim="${rx} ${ry}"><style>${air.css}${ground.css}</style><defs><radialGradient id="pb-ball-${where}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffab6b"/><stop offset=".55" stop-color="#ec7430"/><stop offset="1" stop-color="#a94212"/></radialGradient></defs><ellipse class="pb-ball-shade" rx="10" ry="6" style="offset-path:path('${ground.path}')"/><ellipse class="pb-score" cx="${rx}" cy="${ry}" rx="24" ry="15"/><g class="pb-ball" style="offset-path:path('${air.path}')"><circle class="pb-ring" r="13"/><g class="pb-drop"><circle r="12.5" fill="url(#pb-ball-${where})"/><path d="M-12.5 0H12.5M0-12.5V12.5M-8.8-8.8C-3.5-4-3.5 4-8.8 8.8M8.8-8.8C3.5-4 3.5 4 8.8 8.8"/></g></g></svg></span>`;
}

export function playbookCard(lang) {
  const t = (en, fa) => lang === 'fa' ? fa : en;
  return `<a class="studio-playbook" href="#playbook" aria-label="${t('My starting five: see how I work', 'پنج بازیکن اصلی من: ببینید چطور کار می‌کنم')}">${court(lang, 'desk')}</a>`;
}

export function renderPlaybook(lang) {
  const t = (en, fa) => lang === 'fa' ? fa : en;
  const fa = lang === 'fa' ? 1 : 0;
  return `<div class="playbook"><header><h2>${t('My starting five', 'پنج بازیکن اصلی من')}</h2><p>${t('I play basketball, and I work the same way. The ball starts with research and moves until there is a real product.', 'من بسکتبال بازی می‌کنم و کارم هم همین‌طور پیش می‌رود. توپ از پژوهش شروع می‌شود و تا رسیدن به یک محصول واقعی دست‌به‌دست می‌شود.')}</p></header>
  <div class="pb-board">${court(lang, 'window')}</div>
  <ol class="pb-roster">${players.map((player, i) => `<li data-player="${i + 1}"><span aria-hidden="true">${fa ? '۱۲۳۴۵'[i] : i + 1}</span><div><h3>${player.name[fa]} <small>${player.role[fa]}</small></h3><p>${player.copy[fa]}</p></div></li>`).join('')}</ol>
  <footer><h3>${t('On the bench, ready to come in', 'روی نیمکت، آماده ورود به بازی')}</h3><ul>${bench.map(name => `<li dir="ltr">${name}</li>`).join('')}</ul></footer></div>`;
}
