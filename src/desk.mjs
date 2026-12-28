import { breadcrumb } from './breadcrumb.mjs';
import { icon, inlineIcon } from './desk-icons.mjs';
import { copy, cv, projects } from './content.mjs';
import { profileUrls } from './seo.mjs';
import { projectsFor, renderCatalog, renderProject } from './projects-desk.mjs';
import { renderSection } from './desk-sections.mjs';

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const folder = '<i class="folder-art" aria-hidden="true"><i></i></i>';

const folderColors = {
  paysr: '#347fe6',
  'fitters-direct': '#29b77c',
  'fitters-customer': '#7f965c',
  porsanto: '#df884b',
  hesabdari: '#d45e68',
  coursera: '#d9ac42',
  bimehbazar: '#ac497c',
  goldtravel: '#e6c495',
  parsia: '#977056',
  lingomaster: '#469eab',
  reera: '#8a69af',
  greenticket: '#9caf48',
  nemadeshahr: '#258f95',
  mahoor: '#d98eac',
  'aria-charkh': '#697681',
  'novin-cloud': '#64b5da',
  cloud: '#606bb5',
};

export function renderDesk(lang, initial = '', preview) {
  const fa = lang === 'fa', t = copy[lang], l = (en, persian) => fa ? persian : en;
  const items = projectsFor(lang).map(project => ({...project, folderColor: folderColors[project.slug]}));
  const featured = items.filter(item => item.featured);
  const labels = {desk:l('Desk','میز کار'), work:l('Projects','پروژه‌ها'), about:l('About','درباره من'), experience:l('Experience','سوابق کاری'), contact:l('Let’s talk','در تماس باشیم')};
  // Phones get these five in place of the dock: big enough to tap, each with its name.
  const tabs = [['desk','desk',l('Home','خانه')],['work','work',l('Projects','پروژه‌ها')],['about','about',l('About','درباره من')],['experience','experience',l('Experience','سوابق')],['contact','mail',l('Contact','تماس')]]
    .map(([key,glyph,label]) => `<a href="#${key}" data-nav="${key}"><i>${icon(glyph)}</i>${label}</a>`).join('');
  const link = (key, text, cls='') => `<a href="#${key}" class="${cls}" data-nav="${key}" aria-label="${labels[key]}">${text}</a>`;
  const meta = {paysr:l('Payments · Admin','پرداخت · پنل مدیریت'),'fitters-direct':l('Flooring marketplace','بازار خدمات کف‌پوش'),porsanto:l('Commission platform','مدیریت پورسانت'),hesabdari:l('Accounting software','نرم‌افزار حسابداری'),coursera:l('Learning · Mobile','یادگیری · موبایل')};
  const folderButton = (p,i) => `<button class="desk-folder f${i}" data-folder="${p.slug}" data-name="${escape(p.name)}" data-summary="${escape(p.summary)}" style="--folder:${p.folderColor}" aria-haspopup="dialog">${folder}${p.slug==='paysr'?'<small class="nda" dir="ltr"><svg class="lock-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 7V5.2a3 3 0 0 1 6 0V7" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="7" width="10" height="7.5" rx="1.8" fill="currentColor"/></svg>NDA</small>':''}<b dir="auto">${escape(p.name)}</b><small>${meta[p.slug] || escape(p.categories.join(' · '))}</small></button>`;
  const mobileFolders = featured.map(p => `<button data-folder="${p.slug}" data-name="${escape(p.name)}" data-summary="${escape(p.summary)}" style="--folder:${p.folderColor}" aria-haspopup="dialog">
    ${folder}${p.slug === 'paysr' ? '<small class="mobile-nda" dir="ltr"><svg class="lock-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 7V5.2a3 3 0 0 1 6 0V7" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="7" width="10" height="7.5" rx="1.8" fill="currentColor"/></svg>NDA</small>' : ''}
    <b dir="auto">${escape(p.name)}</b><small>${meta[p.slug] || escape(p.categories.join(' · '))}</small>
  </button>`).join('');
  const available = `<a class="available" href="#contact"><i></i>${l('Open to new projects','آماده همکاری')}<span>${l(' · Get in touch',' · تماس با من')}</span></a>`;
  const role = l('Product Designer at <b>Flooring Surgeons</b> and <b>Ronexer</b>.','طراح محصول در <b>Flooring Surgeons</b> و <b>Ronexer</b>.');
  const langLink = `<a data-lang href="/${fa?'en':'fa'}/${preview?.languagePath || ''}" hreflang="${fa?'en':'fa'}" aria-label="${l('Switch to Persian','Switch to English')}">${icon('globe')}<b>${fa?'EN':'فا'}</b></a>`;
  const socials = ['LinkedIn','Instagram','Google Scholar','Telegram'].map((name,i)=>`<a data-network="${name}" href="${profileUrls[i]}" target="_blank" rel="noopener"><i aria-hidden="true">${[icon('linkedin'),icon('instagram'),icon('scholar'),icon('telegram')][i]}</i><span><b>${name}</b><small>${[l('Work history & posts','سوابق و نوشته‌ها'),l('Design shots','نمونه طراحی‌ها'),l('Publications','مقالات'),l('Message me','ارسال پیام')][i]}</small></span><em>${inlineIcon('external')}</em></a>`).join('');
  const win = (key,title,body) => `<section class="window" data-window="${key}" id="${key}" aria-label="${escape(title)}" tabindex="-1" hidden><div class="titlebar" data-titlebar><div class="traffic"><button data-close aria-label="${l('Close','بستن')}"><span>×</span></button><button data-min aria-label="${l('Minimise','کوچک کردن')}"><span>−</span></button><button data-max aria-label="${l('Full screen','تمام‌صفحه')}"><span>⤢</span></button></div><a class="home-return" href="#${key.startsWith('case-') ? 'work' : 'desk'}">${inlineIcon('back')} ${key.startsWith('case-') ? l('Projects','پروژه‌ها') : l('Home','خانه')}</a>${breadcrumb(lang,key,title)}</div><div class="window-body">${body}</div></section>`;
  const windows = win('work',`~/work — ${items.length} ${l('folders','پوشه')}`,renderCatalog(lang)) + ['about','experience','contact'].map(key=>win(key,labels[key],renderSection(lang,key) + (key === 'about' ? `<div class="desk-options"><button data-motion aria-pressed="false">${icon('pause')}${l('Pause animations','توقف حرکت‌ها')}</button></div>` : ''))).join('') + items.map(p=>win('case-'+p.slug,p.name,renderProject(lang,p.slug))).join('') + (preview?.windows?.(lang, win) || '');
  const dockKey = key => link(key,icon(key)+`<span class="tip">${labels[key]}</span>`,'dock-key');
  const intro = `<div class="intro"><div class="hello"><span>${l('Hey, I’m <b>Negin Rajabi</b>','سلام، من <b>نگین رجبی</b> هستم')}</span>${available}</div><h1><span class="vh">${l('Negin Rajabi, ','نگین رجبی، ')}</span><span>${l('PRODUCT','طراح')}</span><span>${l('DESIGNER','محصول')}</span></h1><p>${l('I design complex B2B products, turning business rules into clear workflows.','محصولات B2B طراحی می‌کنم و قوانین پیچیده کسب‌وکار را به مسیرهایی روشن برای کاربران تبدیل می‌کنم.')}</p><div class="chips"><span data-category="B2B">B2B</span><span data-category="Fintech">${l('Fintech','فین‌تک')}</span><span data-category="Design systems">${l('Design systems','دیزاین سیستم')}</span></div></div>`;
  const stage = preview ? preview.stage({lang, intro, role, items, folder, meta}) : `<div id="stage"><svg id="curves" aria-hidden="true"></svg>${intro}
  <img id="portrait" src="/assets/desk/negin-illustrated.webp" alt="${t.photoAlt}" fetchpriority="high">
  <div class="desktop-folders">${featured.map(folderButton).join('')}</div><aside data-note><small>// ${l('current role','نقش فعلی')}</small><p>${role}</p></aside>
  ${link('contact',labels.contact+icon('arrow'),'mobile-cta')}</div>`;
  return `<!doctype html><html lang="${lang}" dir="${fa?'rtl':'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(initial?items.find(p=>p.slug===initial)?.name+' — '+t.name:t.title)}</title><meta name="description" content="${escape((initial && items.find(p=>p.slug===initial)?.summary) || t.description)}"><link rel="icon" href="/favicon.ico">${(fa?['IRANSansXVFaNum','lato-400']:['lato-400','lato-700','manrope-400']).map(f=>`<link rel="preload" href="/assets/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('')}<link rel="stylesheet" href="/fonts.css"><link rel="stylesheet" href="/desk.css"><link rel="stylesheet" href="/projects-desk.css"><link rel="stylesheet" href="/desk-sections.css"><script src="/theme.js"></script><script defer src="/desk.js"></script><script defer src="/projects-desk.js"></script><script defer src="/desk-sections.js"></script>${preview?.head || ''}</head><body>
  <a class="skip" href="#work">${l('Skip to projects','رفتن به پروژه‌ها')}</a>
  <main id="desk"><header class="desk-header"><a href="#desk" class="brand" aria-label="${t.name}"><img src="/assets/monogram.svg" width="41" height="39" alt=""></a><div class="mobile-top">${langLink}<button data-theme aria-label="${l('Change theme','تغییر حالت نمایش')}">${icon('sun')}</button></div></header>
  ${stage}
  <a class="scroll-cue" href="#mobile-projects">${l('Scroll to explore','برای دیدن پروژه‌ها پایین بروید')} ${inlineIcon('down')}</a><section class="mobile-board" aria-label="${l('Explore portfolio','بخش‌های پورتفولیو')}"><div id="mobile-projects" class="mobile-projects"><header><span class="home-icon" aria-hidden="true">${icon('work')}</span><a href="#work">${l('See all','مشاهده همه')} ${icon('arrow')}</a></header><h2>${labels.work}</h2><p>${l('Tap a folder to peek inside','برای پیش‌نمایش، روی یک پوشه بزنید')}</p><div>${mobileFolders}</div></div><aside><small>// ${l('current role','نقش فعلی')}</small><p>${role}</p></aside>${link('about',icon('about')+labels.about)}${link('experience',icon('experience')+labels.experience)}<a href="/${cv}" download>${icon('download')}${l('Download CV','دانلود رزومه')}</a><button data-mobile-social>${icon('link')}${l('Find me online','لینک‌های من')}</button><a href="#contact" class="mobile-contact">${l('Discuss a project','گفت‌وگو درباره یک پروژه')}${icon('arrow')}</a></section></main>
  <div id="shade" hidden></div>${windows}
  <div id="peek" role="dialog" aria-label="${l('Project preview','پیش‌نمایش پروژه')}" hidden><div class="titlebar"><div class="traffic"><button data-peek-close aria-label="${l('Close','بستن')}"><span>×</span></button><i></i><i></i></div><samp>${l('folder','پوشه')}</samp></div><div class="peek-body"><h2 data-peek-name></h2><p data-peek-summary></p><a data-peek-link href="#work">${l('View project','مشاهده پروژه')} ${icon('arrow')}</a></div></div>
  <nav id="dock" aria-label="${l('Portfolio sections','بخش‌های پورتفولیو')}">${['desk','about','experience'].map(dockKey).join('')}<button class="dock-key" data-social aria-controls="social-menu" aria-expanded="false" aria-label="${l('Find me online','لینک‌های من')}">${icon('link')}<span class="tip">${l('Find me online','لینک‌های من')}</span></button><i class="divider"></i><div class="theme-pair">${['light','dark'].map((mode,i)=>`<button data-theme="${mode}" aria-label="${i?l('Dark mode','حالت تیره'):l('Light mode','حالت روشن')}">${icon(i?'moon':'sun')}</button>`).join('')}</div><i class="divider"></i>${link('work',icon('work')+labels.work,'dock-long')}${langLink}<i class="divider"></i>${link('contact','<i class="status-dot"></i>'+labels.contact+icon('arrow'),'dock-talk')}</nav>
  <nav id="tabs" aria-label="${l('Pages','صفحه‌ها')}">${tabs}</nav>
  <div id="social-menu" hidden><small>${l('FIND ME ONLINE','لینک‌های من')}</small>${socials}</div>
  <noscript><style>#dock,#tabs,#stage,.mobile-board,.traffic,.home-return{display:none!important}.window[hidden]{display:block!important;position:static;width:auto;height:auto;margin:1rem}.window-body{overflow:visible}</style><nav>${projects.map(p=>`<a href="/${lang}/work/${p.slug}/original/">${escape(p.name)}</a>`).join(' · ')}</nav></noscript></body></html>`;
}
