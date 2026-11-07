import { readFileSync } from 'node:fs';

const cache = new Map();
const sourceLanguages = { porsanto: 'fa', hesabdari: 'fa', goldtravel: 'fa', coursera: 'en' };
function source(slug) {
  if (!Object.hasOwn(sourceLanguages, slug)) throw new Error('Unknown case study');
  if (!cache.has(slug)) {
    const read = suffix => readFileSync(new URL(`./case-studies/${slug}.${suffix}`, import.meta.url), 'utf8');
    const otherLocale = sourceLanguages[slug] === 'fa' ? 'en' : 'fa';
    cache.set(slug, { markup: read('html'), css: read('css'), texts: JSON.parse(read('text.json')), translations: JSON.parse(read(`${otherLocale}.json`)) });
  }
  return cache.get(slug);
}
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function renderCaseStudy({ project, lang, root }) {
  const { markup, css, texts, translations } = source(project.slug);
  const originalLanguage = sourceLanguages[project.slug];
  const translated = lang !== originalLanguage;
  const body = markup.replace(/__TEXT_([a-f0-9]+)__/g, (_, key) => {
    if (texts[key] === 'Rbuixd@gmail.com') return 'negin171378@gmail.com';
    return escape(translated ? translations[key] ?? texts[key] : texts[key]);
  });
  const replacePaths = text => text.replaceAll('__ROOT__', root).replaceAll('__LANG__', lang);
  const other = lang === 'en' ? 'fa' : 'en';
  const homeLabel = lang === 'fa' ? 'همه نمونه‌کارها' : 'All selected work';
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(project.name)} — Negin Rajabi</title><meta name="description" content="${escape(project[lang].description)}"><link rel="icon" href="${root}favicon.svg"><link rel="stylesheet" href="${root}fonts.css"><script src="${root}theme.js"></script><style>${replacePaths(css)}</style><style>
    .case-toolbar{display:flex;gap:24px;justify-content:space-between;align-items:center;padding:10px 24px;background:#002941;color:#b6dfed;border-bottom:1px solid #fd6e6e;font:14px/1.6 Arial,sans-serif;position:relative;z-index:2}.case-toolbar a{color:inherit;text-decoration:none}.case-toolbar a:hover{color:#fd6e6e}.case-toolbar a:focus-visible{outline:2px solid currentColor;outline-offset:4px;box-shadow:0 0 0 4px #fd6e6e}.case-toolbar [lang=fa]{font-family:Tahoma,sans-serif}[data-theme=light] .case-toolbar{background:#b6dfed;color:#002941}[data-theme=light] .case-toolbar a:hover{color:#002941;text-decoration:underline;text-decoration-color:#fd6e6e;text-decoration-thickness:2px}
    .translated-to-en .framer-text{font-family:Lato,Arial,sans-serif!important;direction:ltr!important;text-transform:none!important}.translated-to-fa .framer-text{font-family:Vazirmatn,Tahoma,sans-serif!important;direction:rtl!important;text-transform:none!important}
    .translated-to-en [style*="--framer-text-alignment:right"],.translated-to-en [style*="--framer-text-alignment: right"]{--framer-text-alignment:left!important}.translated-to-fa [style*="--framer-text-alignment:left"],.translated-to-fa [style*="--framer-text-alignment: left"]{--framer-text-alignment:right!important}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;scroll-behavior:auto!important}}
  </style><link rel="canonical" href="https://neginrajabi.com/${lang}/work/${project.slug}/"><link rel="alternate" hreflang="en" href="https://neginrajabi.com/en/work/${project.slug}/"><link rel="alternate" hreflang="fa" href="https://neginrajabi.com/fa/work/${project.slug}/"><meta property="og:image" content="https://neginrajabi.com/assets/${project.image}"></head><body class="${translated ? `translated-to-${lang}` : 'original-study'}"><nav class="case-toolbar" aria-label="Portfolio navigation"><a href="${root}${lang}/#work">${homeLabel}</a><a href="${root}assets/negin-rajabi-cv.pdf" download="Negin-Rajabi-CV.pdf">${lang === 'fa' ? 'دریافت رزومه' : 'Download CV'}</a><a href="${root}${other}/work/${project.slug}/" lang="${other}" hreflang="${other}">${other === 'fa' ? 'فارسی' : 'English'}</a></nav>${replacePaths(body)}</body></html>`;
}
