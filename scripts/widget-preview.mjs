import { mkdir, writeFile } from 'node:fs/promises';
import { renderDesk } from '../src/desk.mjs';
import { icon } from '../src/desk-icons.mjs';
import { cv } from '../src/content.mjs';
import { playbookCard, renderPlaybook } from '../src/playbook.mjs';

// NR monogram loader. theme.js has already decided whether the desk entrance plays; the loader rides on
// that decision, shows once per visit, and starts the entrance as it leaves. See public/nr-loader.css.
const MARK_OUTER = 'M0 100V0H18C18 22 28 36 46 40V0H64V30H84A21 21 0 0 1 89.57 71.25L106 100H88L72 72H64V100H46C46 78 36 64 18 60V100Z';
const MARK_COUNTER = 'M64 43H82A8 8 0 0 1 82 59H64Z';
const loaderGate = `<link rel="stylesheet" href="/nr-loader.css"><script>(()=>{const d=document.documentElement;try{if(!d.classList.contains('intro-play')||matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('nr-loaded'))return;sessionStorage.setItem('nr-loaded','1')}catch{return}d.classList.replace('intro-play','nr-loading')})()</script>`;
const loader = `<div id="nr-loader" aria-hidden="true"><svg viewBox="-8 -8 124 116"><defs><clipPath id="nr-rise"><rect class="nr-rise" x="-8" y="-6" width="124" height="112"/></clipPath></defs><g class="nr-mark"><g clip-path="url(#nr-rise)"><path class="nr-fill" fill-rule="evenodd" d="${MARK_OUTER}${MARK_COUNTER}"/></g><path class="nr-line" pathLength="1" d="${MARK_OUTER}"/><path class="nr-line nr-counter" pathLength="1" d="${MARK_COUNTER}"/></g></svg></div><script>(()=>{const d=document.documentElement,el=document.getElementById('nr-loader');if(!d.classList.contains('nr-loading')){el.remove();return}const t0=performance.now();let done=false;const finish=()=>{if(done)return;done=true;d.classList.add('nr-leaving','intro-play');setTimeout(()=>{d.classList.remove('nr-loading','nr-leaving');el.remove()},500)};const ready=()=>setTimeout(finish,Math.max(0,1950-(performance.now()-t0)));if(document.readyState==='complete')ready();else addEventListener('load',ready,{once:true});setTimeout(finish,5000)})()</script>`;

const head = `<meta name="robots" content="noindex">${loaderGate}<link rel="stylesheet" href="/studio-hints.css"><link rel="stylesheet" href="/motion.css"><link rel="stylesheet" href="/playbook.css"><style>
#desk:before{background-image:radial-gradient(circle,color-mix(in srgb,var(--accent) 60%,var(--ink)) 1.4px,transparent 2px);opacity:.85}
#stage.studio{width:min(94%,1700px);min-height:740px;height:100svh;padding:0;position:relative}
.studio .intro{inset-inline-start:12%;top:auto;bottom:100px;width:42%}
.studio .intro h1{font-size:clamp(60px,min(7vw,10vh),115px);margin:14px 0}
.studio .intro p{max-width:39ch}
.studio-widgets{position:absolute;inset-inline-start:3%;top:114px;display:flex;gap:10px}
.studio-widget{width:clamp(106px,10vw,150px);aspect-ratio:1;display:grid;align-content:space-between;padding:14px;border-radius:18px;border:1px solid var(--line);background:var(--surface);box-shadow:inset 0 1px #ffffff16}
.studio-widget small{font:600 11px/1.3 Lato,sans-serif;letter-spacing:.02em}
.studio-widget strong{font:600 clamp(26px,3vw,46px)/1 Manrope,sans-serif;letter-spacing:-.065em;font-variant-numeric:tabular-nums}
.studio-widget span{font-size:12px;line-height:1.2}.studio-avail{color:inherit;text-decoration:none}.studio-avail small{display:flex;align-items:center;gap:6px}.studio-avail strong{font-size:clamp(21px,2.3vw,34px);letter-spacing:-.04em}html[lang=fa] .studio-avail strong{letter-spacing:0}.studio-avail:is(:hover,:focus-visible){border-color:var(--accent)}.studio-date{background:var(--accent);color:#fff;border-color:color-mix(in srgb,var(--accent) 78%,#fff)}
/* Coordinates are relative to the desktop canvas. */
.studio-item{position:absolute;z-index:4;inset-inline-start:var(--start);top:var(--top);width:96px;display:grid;justify-items:center;gap:7px;padding:6px;text-align:center;line-height:1.2;font-family:inherit;font-size:14px;font-weight:700;color:var(--ink);touch-action:none;user-select:none;cursor:grab;border-radius:12px}
.studio-item .folder-art{width:72px}
.studio-stack{position:relative;display:block;width:72px;aspect-ratio:1.31;isolation:isolate}
.studio-stack>.folder-art{position:absolute;width:100%;bottom:0;left:0;transform-origin:top center}
.studio-stack>.folder-art:first-child{transform:translateY(-8px) scale(.88)}
.studio-stack>.folder-art:nth-child(2){transform:translateY(-4px) scale(.94)}
.studio-project-link{display:grid;justify-items:center;gap:7px;color:inherit;cursor:inherit}
.folder-options{display:none}
@media(min-width:1025px){
  #stage>[data-extra]:not(.is-dragging)>.folder-options{display:grid;place-items:center;position:absolute;right:0;top:0;width:28px;height:28px;padding:0;border-radius:50%;color:var(--ink);background:color-mix(in srgb,var(--surface) 80%,transparent);backdrop-filter:blur(10px);border:1px solid var(--line);box-shadow:inset 0 1px #ffffff45,0 2px 6px #0002;opacity:0;pointer-events:none}
  #stage>[data-extra]:is(:hover,:focus-within)>.folder-options,#stage>[data-extra]>.folder-options[aria-expanded=true]{opacity:1;pointer-events:auto}
  .folder-options svg{width:17px;height:17px}
}
@media(min-width:1025px) and (hover:none){#stage>[data-extra]:not(.is-dragging)>.folder-options{opacity:1;pointer-events:auto}}
.studio-menu{position:fixed;z-index:25;min-width:180px;padding:5px;border:1px solid var(--line);border-radius:12px;background:var(--surface);box-shadow:0 8px 24px #0003}
.studio-menu button{display:block;width:100%;padding:8px 12px;text-align:start;border-radius:7px}
.studio-menu [data-stack][aria-checked=true]::after{content:'✓';float:inline-end;color:var(--accent)}
.studio-menu button:is(:hover,:focus-visible){background:var(--soft)}
.studio-coordinates{position:absolute;z-index:11;pointer-events:none;white-space:pre;padding:4px 8px;border-radius:7px;color:var(--ink);background:var(--surface);border:1px solid var(--line);font:600 12px/1.4 ui-monospace,monospace;font-variant-numeric:tabular-nums}
.studio-slot{position:absolute;width:96px;height:3px;border-radius:2px;background:var(--accent);pointer-events:none;z-index:9}
.studio-origin{opacity:.38;outline:1px dashed currentColor;outline-offset:-1px;pointer-events:none}
.studio-item.is-dragging{z-index:10;cursor:grabbing}
.studio-drawer{position:absolute;z-index:6;width:min(390px,40%);border:1px solid var(--line);border-radius:18px;background:var(--surface);box-shadow:0 14px 44px #0003;overflow:hidden}
.studio-drawer header{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;border-bottom:1px solid var(--line)}
.studio-drawer header button{color:var(--ink);display:grid;place-items:center;width:32px;height:32px}
.studio-files{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:10px;max-height:36vh;overflow:auto}
.studio-files .studio-item{position:static;width:auto;font-size:12px}
.studio-files .folder-art{width:44px}
@media(max-width:1024px){.studio-item,.studio-drawer{display:none}}
.studio-tools{position:fixed;inset-block-start:14px;inset-inline-end:3vw;z-index:14;display:none;align-items:center;gap:6px;border:1px solid var(--line);background:var(--dock);border-radius:20px;padding:3px 7px}.studio-tools a,.studio-tools button{padding:5px;display:inline-flex;align-items:center;gap:5px;min-height:32px}.studio-tools b{font-size:12px}.studio-tools [aria-current=true]{color:var(--ink)}.studio-tools a{font-size:12px;color:var(--muted)}.studio-tools svg{width:16px;height:16px}
.mobile-top{display:none}
@media(max-width:767px){.studio-tools{display:flex}#dock .theme-pair,#dock [data-lang],#dock .divider{display:none}}
@media(max-width:1024px){
.studio-files{display:none}
#stage.studio{min-height:0;height:auto;display:flex;flex-direction:column;width:100%;padding:22px 6% 0}
.studio .intro{position:relative;inset:auto;width:100%;text-align:center;order:0}
.studio .intro h1{font-size:clamp(50px,11vw,84px)}.studio .intro p{margin-inline:auto}
.studio-widgets{position:relative;inset:auto;order:2;width:100%;max-width:470px;justify-content:center;margin:0 auto 10px;gap:8px}
.studio-widget{width:50%;aspect-ratio:auto;min-height:86px;padding:11px 14px;gap:4px}.studio-widget strong{font-size:26px}
.studio-projects{display:none}.studio+.scroll-cue{display:none}
.mobile-board{margin-bottom:100px}.studio-tools{inset-block-start:7px}.window,.window.fullscreen{inset-block:0 65px}
#dock{display:flex;bottom:max(6px,env(safe-area-inset-bottom));gap:3px;padding:4px;max-width:98vw;border-radius:16px}#dock>a,#dock>button{height:39px;padding:0 7px;font-size:12px}#dock .dock-key{width:33px}#dock .dock-talk{padding-inline:8px}#dock .dock-talk svg{display:none}
.window-open .titlebar samp{max-width:33%}
}
.portrait-wrap,.studio-contact,.studio-explore{display:none}
@media(max-width:767px){
  .desk-header{padding:14px 4%;height:64px}
  .studio-tools{position:fixed;top:16px;inset-inline-end:4%;padding:0;border:0;background:transparent}
  .studio-tools .available{background:var(--soft);color:var(--ink);padding:4px 9px;font-size:11px}
  #stage.studio{padding:clamp(12px,3svh,30px) 4% 0;align-items:stretch}
  .studio .intro{text-align:start;z-index:0}
  .studio .hello{justify-content:flex-start}
  .studio .intro :is(p,.available){display:none}
  .studio .intro,.studio .intro h1{position:static}
  .studio .intro{display:contents}
  .studio .intro .hello,.studio .intro h1{order:0}
  .studio .intro .chips{order:4;justify-content:center;margin:0 0 18px}
  .studio .intro h1{font-size:clamp(44px,15.8vw,108px);line-height:.94;letter-spacing:-.055em;margin:16px 0 0}
  .studio .intro h1 span{margin:0}
  .studio .intro h1 span:last-child{margin-inline-start:auto}
  html[lang=fa] .studio .intro h1{line-height:1.08;letter-spacing:normal}
  .portrait-wrap{position:relative;z-index:1;display:flex;justify-content:center;order:1;
    height:clamp(230px,calc(83svh - 31vw - 154px),650px);margin-top:-5vw;
    mask-image:linear-gradient(#000 57%,transparent 99%)}
  #desk > .scroll-cue{display:none}
  .portrait-wrap img{height:100%;width:100%;object-fit:cover;object-position:center top;transform-origin:50% 85%}
  .studio-contact{order:2;display:flex;align-items:center;justify-content:space-between;padding:10px 12px 10px 18px;
    background:var(--ink);color:var(--paper);border-radius:17px;font-size:21px;font-weight:700}
  .studio-contact span{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:var(--paper);color:var(--ink)}
  [dir=rtl] .studio-contact svg{transform:scaleX(-1)}
  .studio-explore{display:block;order:3;text-align:center;margin:18px auto 26px;color:var(--muted);font-size:12px}
  .studio-widgets{order:5}
}
@media(max-width:767px) and (prefers-reduced-motion:no-preference){
  html:not([data-motion=paused]) .portrait-wrap img{animation:portrait-sway 5s ease-in-out infinite alternate}
  html:not([data-motion=paused]) .portrait-wrap:active img{animation-play-state:paused;rotate:3deg}
  @keyframes portrait-sway{from{transform:rotate(-2deg) translateY(1px)}to{transform:rotate(2deg) translateY(-2px)}}
}
@media(max-width:390px){#dock .dock-long svg{display:none}}
/* Large desktops: use the whole screen like a real desktop. Folders line up along
   the edge, and the intro and portrait grow and sit centred in the remaining space. */
@media(min-width:1600px){
  #stage.studio{width:100%}
  #stage.studio>.studio-item:not(.studio-origin){inset-inline-start:auto;inset-inline-end:clamp(28px,2.4vw,56px);top:calc(clamp(96px,11vh,150px) + var(--row) * clamp(146px,15vh,176px))}
  .studio .intro{inset-inline-start:10%;top:55%;bottom:auto;translate:0 -50%;width:46%}
  .studio .intro h1{font-size:clamp(115px,min(7.6vw,13vh),190px)}
  .studio .intro p{font-size:clamp(21px,1.05vw,25px);max-width:36ch}
  .studio .intro .hello>span{font-size:clamp(32px,1.75vw,42px)}
  .studio .intro .available{font-size:clamp(14px,.75vw,17px);padding:5px 12px}
  .studio .intro .chips span{font-size:clamp(13px,.7vw,16px);padding:6px 13px}
  .studio-widgets{inset-inline-start:10%;top:clamp(96px,11vh,150px)}
}
/* Phone spacing: 8px inside a group, 16px between related blocks, 32px between sections, one 16px side margin. */
@media(max-width:767px){
  .studio .intro h1{margin-top:12px}
  .studio-contact{margin-top:16px}
  .studio-explore{margin:16px auto 32px}
  .studio .intro .chips{margin:0 0 16px;gap:8px}
  .studio-widgets{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:none;margin:0}
  .studio-widget{width:auto;min-height:100px;padding:14px 16px}
  .studio-avail{grid-column:1/-1;min-height:0;grid-template-columns:1fr auto;column-gap:16px;align-items:center;padding-block:16px}
  .studio-avail small{grid-area:1/1}.studio-avail span{grid-area:2/1}
  .studio-avail strong{grid-area:1/2/3/3;font-size:30px}
  .mobile-board{margin-top:32px;padding-inline:4%;gap:12px}
  .mobile-board>aside{margin-block:12px}
  .mobile-projects header{margin-bottom:24px}
  .mobile-projects>div{gap:10px}
}
</style>`;

function stage({lang, intro, role, items, folder, meta}) {
  const fa = lang === 'fa';
  const featured = ['fitters-direct','porsanto','hesabdari'];
  const projects = featured.map((slug, i) => {
    const project = items.find(item => item.slug === slug);
    return `<a class="studio-item" draggable="false" data-item="${slug}" href="#case-${slug}" style="--folder:${project.folderColor};--start:${41+i*13}%;--top:${i%2?22:16}%;--row:${i}">${folder}<b dir="auto">${project.name}</b><small>${meta[slug]}</small></a>`;
  }).join('');
  const files = items.filter(project => !featured.includes(project.slug)).map(project =>
    `<div class="studio-item" data-extra data-item="${project.slug}" style="--folder:${project.folderColor}"><a class="studio-project-link" draggable="false" href="#case-${project.slug}">${folder}<bdi>${project.name}</bdi></a><button type="button" class="folder-options" aria-label="${fa?'گزینه‌های بیشتر برای':'More options for'} ${project.name}" aria-haspopup="menu" aria-controls="project-options" aria-expanded="false">${icon('more')}</button></div>`
  ).join('');
  // The desktop has no notes below the fold, so the current role sits under the introduction.
  const face = `<img class="studio-face" src="/assets/desk/negin-face.webp" width="96" height="96" loading="lazy" alt="${fa?'تصویر نگین':'Portrait of Negin'}">`;
  const identity = intro.replace('<div class="hello">', `<div class="hello">${face}`).replace('<div class="chips">', `<p class="studio-role">${role}</p><div class="chips">`);
  return `<div id="stage" class="studio" tabindex="0" aria-label="${fa?'میز کار':'Desktop canvas'}">
    <!-- Same order as on phones, so nothing jumps while the page is still arriving. -->
    ${identity}<a class="studio-cv" href="/${cv}" download>${icon('download')}${fa?'دانلود رزومه':'Download CV'}</a>
    <div class="portrait-wrap">
      <picture><source media="(min-width:768px)" srcset="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="><img src="/assets/desk/negin-illustrated-600.webp" srcset="/assets/desk/negin-illustrated-400.webp 400w, /assets/desk/negin-illustrated-500.webp 500w, /assets/desk/negin-illustrated-600.webp 600w" sizes="68vw" width="800" height="1200" fetchpriority="high" alt="${fa?'تصویر نگین':'Portrait of Negin'}"></picture>
    </div>
    <a class="studio-contact" href="#contact">${fa?'بیا صحبت کنیم':'Let’s talk'}<span aria-hidden="true">${icon('arrow')}</span></a>
    <a class="studio-explore" href="#mobile-projects">${fa?'برای دیدن پروژه‌ها پایین بروید':'Scroll to explore'} ↓</a>
    <div class="studio-widgets"><div class="studio-widget studio-date"><small data-day></small><strong data-date></strong><span data-month></span></div>
    <div class="studio-widget"><small data-local-city>${fa?'زمان شما':'Your time'}</small><strong dir="ltr" data-local-clock></strong><span data-overlap>${fa?'زمان محلی شما':'Your local time'}</span></div>
    <a class="studio-widget studio-avail" href="#contact"><small><i class="status-dot"></i>${fa?'آماده همکاری':'Available now'}</small><strong>${fa?'دورکار':'Remote'}</strong><span>${fa?'سراسر جهان · تمام‌وقت':'Worldwide · Full-time'}</span></a></div>
    ${projects}
    <button class="studio-item" data-item="more" aria-controls="studio-drawer" aria-expanded="false" style="--folder:#7494bf;--start:81%;--top:22%;--row:3"><span class="studio-stack" aria-hidden="true">${folder.repeat(3)}</span><b>${fa?'پروژه‌های بیشتر':'More projects'}</b></button>
    <section class="studio-drawer" id="studio-drawer" hidden><header><strong>${fa?'پروژه‌های بیشتر':'More projects'}</strong><button data-close-drawer aria-label="${fa?'بستن':'Close'}">${icon('close')}</button></header><div class="studio-files">${files}</div></section>
    <div id="project-options" class="studio-menu" role="menu" aria-label="${fa?'گزینه‌های پروژه':'Project options'}" hidden><button role="menuitemcheckbox" data-stack aria-checked="false" hidden>${fa?'چیدمان پشته‌ای':'Use Stacks'}</button><button role="menuitem" data-view>${fa?'مشاهده پروژه':'View project'}</button><button role="menuitem" data-remove>${fa?'حذف از میز کار':'Remove from desktop'}</button></div>
    <span class="studio-coordinates" dir="ltr" aria-hidden="true" hidden></span>
    <script defer src="/studio-folders.js"></script><script defer src="/studio-hints.js"></script>
    ${playbookCard(lang)}</div>
    <script>
    function updateCalendar(){
      const parts = new Intl.DateTimeFormat(document.documentElement.lang,{weekday:'long',day:'numeric',month:'long',year:'numeric'}).formatToParts(new Date());
      const part = name => parts.find(item => item.type === name).value;
      document.querySelector('[data-day]').textContent=part('weekday');
      document.querySelector('[data-date]').textContent=part('day');
      document.querySelector('[data-month]').textContent=part('month')+' '+part('year');
    }
    updateCalendar();setInterval(updateCalendar,60000);
    </script>`;
}

// One studio page. `path` is where the two language versions live: 'studio/' for the preview, '' when the studio is the home page.
function studioPage(lang, initial = '', path = 'studio/') {
  const other = lang === 'en' ? 'fa' : 'en';
  const tools = `<div class="studio-tools"><b aria-current="true">${lang==='en'?'EN':'فا'}</b><a data-lang href="/${other}/${path}" hreflang="${other}">${other==='en'?'EN':'فا'}</a><button data-theme aria-label="${lang==='en'?'Change theme':'تغییر حالت نمایش'}">${icon('sun')}</button><a class="available" href="#contact"><i></i>${lang==='en'?'Available for work':'آماده همکاری'}</a></div>`;
  const windows = (language, win) => win('playbook', language === 'fa' ? 'ترکیب اصلی' : 'Playbook', renderPlaybook(language));
  const pageHead = path ? head : head.replace('<meta name="robots" content="noindex">', '');
  const page = renderDesk(lang, initial, {head: pageHead, stage, windows, languagePath: path}).replace('<body>','<body>'+loader).replace('</main>','</main>'+tools);
  // On a study page the desk is behind the window, so its portrait must not compete with the cover.
  return initial ? page.replace(' fetchpriority="high" alt', ' fetchpriority="low" alt') : page;
}

for (const lang of ['en','fa']) {
  const directory = new URL('../dist/'+lang+'/studio/',import.meta.url);
  await mkdir(directory,{recursive:true});
  const html = studioPage(lang);
  await writeFile(new URL('index.html',directory),html);
  const phone = new URL('phone/', directory);
  await mkdir(phone, {recursive:true});
  const title = lang === 'fa' ? 'پیش‌نمایش موبایل' : 'Mobile studio preview';
  await writeFile(new URL('index.html', phone), `<!doctype html>
<html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><style>
body { margin: 0; min-height: 100dvh; display: grid; place-items: center; background: #171717; }
iframe { display: block; width: min(390px, 100%); height: min(844px, 100dvh); border: 0; }
@media (max-width: 767px) { iframe { width: 100%; height: 100dvh; } }
</style><iframe src="../" title="${title}"></iframe></html>`);

}

// Production: `STUDIO_LIVE=1` (npm run build:live) makes the studio the home page and the page behind every
// published study URL, and drops the hidden /studio/ preview copies.
if (process.env.STUDIO_LIVE) {
  const { enhancePage, studioPaths, canonicalPaths, origin } = await import('../src/seo.mjs');
  const { projects } = await import('../src/content.mjs');
  const { rm } = await import('node:fs/promises');
  const { readFileSync } = await import('node:fs');
  const dist = new URL('../dist/', import.meta.url);
  // Browsers keep style and script files for a week, so each link carries a tag that changes with the file.
  const { createHash } = await import('node:crypto');
  const tags = new Map();
  const tagged = html => html.replace(/(href|src)="\/([\w.-]+\.(?:css|js))"/g, (whole, attr, file) => {
    if (!tags.has(file)) {
      try { tags.set(file, createHash('sha256').update(readFileSync(new URL(file, dist))).digest('hex').slice(0, 8)); }
      catch { tags.set(file, ''); }
    }
    return tags.get(file) ? `${attr}="/${file}?v=${tags.get(file)}"` : whole;
  });
  const put = (path, html) => writeFile(new URL(path + 'index.html', dist), tagged(enhancePage(html, '/' + path)));
  await put('', studioPage('en', '', ''));
  for (const lang of ['en','fa']) {
    await put(lang + '/', studioPage(lang, '', ''));
    for (const project of projects) await put(lang + '/work/' + project.slug + '/', studioPage(lang, project.slug, ''));
    for (const path of studioPaths.filter(item => item.startsWith('/' + lang + '/'))) {
      await mkdir(new URL(path.slice(1), dist), {recursive: true});
      await put(path.slice(1), studioPage(lang, path.split('/')[3], ''));
    }
    await rm(new URL(lang + '/studio/', dist), {recursive: true, force: true});
  }
  for (const project of projects) await put('work/' + project.slug + '/', studioPage(project.slug === 'coursera' ? 'en' : 'fa', project.slug, ''));
  await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...canonicalPaths, ...studioPaths].map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}\n</urlset>\n`);
  console.log('Studio promoted to the home page for production.');
}
