// The playbook: five core skills as a starting line-up, passing the ball towards a finished product.
const players = [
  { x: 150, y: 330, name: ['User research', 'پژوهش کاربر'], role: ['Point guard', 'گارد رأس'],
    copy: ['Reads the game first. Interviews and usability tests decide where the play goes.', 'اول بازی را می‌خواند. مصاحبه و تست کاربردپذیری مشخص می‌کنند حرکت بعدی کجاست.'] },
  { x: 238, y: 258, above: true, name: ['Product design', 'طراحی محصول'], role: ['Shooting guard', 'گارد شوت‌زن'],
    copy: ['Turns business rules into flows and screens people can follow.', 'قوانین کسب‌وکار را به مسیرها و صفحه‌هایی قابل‌فهم تبدیل می‌کند.'] },
  { x: 62, y: 226, name: ['Design systems', 'سیستم طراحی'], role: ['Small forward', 'فوروارد کوچک'],
    copy: ['Keeps every screen consistent with shared components and tokens.', 'با کامپوننت‌ها و توکن‌های مشترک، همه صفحه‌ها را هماهنگ نگه می‌دارد.'] },
  { x: 226, y: 158, above: true, name: ['Front-end code', 'کد فرانت‌اند'], role: ['Power forward', 'فوروارد قدرتی'],
    copy: ['HTML, CSS, JavaScript and React. I know what a design costs to build.', 'HTML، CSS، JavaScript و React. می‌دانم ساختن هر طرح چقدر کار می‌برد.'] },
  { x: 98, y: 122, name: ['AI', 'هوش مصنوعی'], role: ['Center', 'سنتر'],
    copy: ['Claude Code and Codex, in both design and code. One project is fully built with AI and two more are under way.', 'Claude Code و Codex، هم در طراحی و هم در کد. یک پروژه کامل با AI ساخته‌ام و دو پروژه دیگر در راه است.'] }
];
const bench = ['Figma', 'Framer', 'Rive', 'Next.js', 'Git & GitHub'];
const hoop = { x: 150, y: 46 };
const route = 'M' + [...players, hoop].map(point => point.x + ' ' + point.y).join(' L');

function court(lang, labelled) {
  const fa = lang === 'fa' ? 1 : 0;
  const passes = players.map((from, i) => {
    const to = players[i + 1] ?? hoop;
    const length = Math.hypot(to.x - from.x, to.y - from.y), trim = 21 / length;
    const end = players[i + 1] ? 1 - 25 / length : 1 - 18 / length;
    const at = part => (from.x + (to.x - from.x) * part).toFixed(1) + ' ' + (from.y + (to.y - from.y) * part).toFixed(1);
    return `<path class="pb-pass" d="M${at(trim)} L${at(end)}" marker-end="url(#pb-arrow${labelled ? '-l' : ''})"/>`;
  }).join('');
  const marks = players.map((player, i) => `<g class="pb-player pb-p${i + 1}"><circle cx="${player.x}" cy="${player.y}" r="16"/><text x="${player.x}" y="${player.y + 5}">${fa ? '۱۲۳۴۵'[i] : i + 1}</text>${labelled ? `<text class="pb-name" x="${player.x}" y="${player.y + (player.above ? -23 : 32)}">${player.name[fa]}</text>` : ''}</g>`).join('');
  return `<svg class="pb-court" viewBox="0 0 300 385" aria-hidden="true"><defs><marker id="pb-arrow${labelled ? '-l' : ''}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1 7 4 1 7" fill="none" stroke="context-stroke" stroke-width="1.5"/></marker></defs>
    <g class="pb-lines"><rect x="8" y="8" width="284" height="369" rx="4"/><path d="M104 8V142H196V8M104 142A46 46 0 0 0 196 142M28 8V92A128 128 0 0 0 272 92V8M104 377A46 46 0 0 1 196 377M128 32H172"/></g>
    <circle class="pb-rim" cx="150" cy="${hoop.y}" r="9"/>${passes}${marks}<circle class="pb-ball" r="7" style="offset-path:path('${route}')"/></svg>`;
}

export function playbookCard(lang) {
  const t = (en, fa) => lang === 'fa' ? fa : en;
  return `<a class="studio-playbook" href="#playbook"><small>${t('My starting five', 'پنج بازیکن اصلی من')}</small>${court(lang, false)}<b>${t('From research to AI', 'از پژوهش تا هوش مصنوعی')} <i aria-hidden="true">${t('→', '←')}</i></b></a>`;
}

export function renderPlaybook(lang) {
  const t = (en, fa) => lang === 'fa' ? fa : en;
  const fa = lang === 'fa' ? 1 : 0;
  return `<div class="playbook"><header><h2>${t('My starting five', 'پنج بازیکن اصلی من')}</h2><p>${t('I play basketball, and I work the same way. The ball starts with research and moves until there is a real product.', 'من بسکتبال بازی می‌کنم و کارم هم همین‌طور پیش می‌رود. توپ از پژوهش شروع می‌شود و تا رسیدن به یک محصول واقعی دست‌به‌دست می‌شود.')}</p></header>
  <div class="pb-board">${court(lang, true)}</div>
  <ol class="pb-roster">${players.map((player, i) => `<li data-player="${i + 1}"><span aria-hidden="true">${fa ? '۱۲۳۴۵'[i] : i + 1}</span><div><h3>${player.name[fa]} <small>${player.role[fa]}</small></h3><p>${player.copy[fa]}</p></div></li>`).join('')}</ol>
  <footer><h3>${t('On the bench, ready to come in', 'روی نیمکت، آماده ورود به بازی')}</h3><ul>${bench.map(name => `<li dir="ltr">${name}</li>`).join('')}</ul></footer></div>`;
}
