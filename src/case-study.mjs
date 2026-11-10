import { readFileSync } from 'node:fs';
import { studyCopy } from './study-copy.mjs';

const cache = new Map();
const sourceLanguages = { porsanto: 'fa', hesabdari: 'fa', goldtravel: 'fa', coursera: 'en', bimehbazar: 'en' };
function source(slug) {
  if (!Object.hasOwn(sourceLanguages, slug)) throw new Error('Unknown case study');
  if (!cache.has(slug)) {
    const read = suffix => readFileSync(new URL(`./case-studies/${slug}.${suffix}`, import.meta.url), 'utf8');
    const otherLocale = sourceLanguages[slug] === 'fa' ? 'en' : 'fa';
    cache.set(slug, { markup: read('body.html'), css: read('css'), texts: JSON.parse(read('text.json')), translations: JSON.parse(read(`${otherLocale}.json`)) });
  }
  return cache.get(slug);
}
const nativePages = { bimehbazar: { en: 'bimehbazar-en', fa: 'bimehbazar-en' }, porsanto: { en: 'porsanto-en', fa: 'porsanto-en' }, hesabdari: { en: 'hesabdari-en' } };
const nativeCache = new Map();
function nativePage(slug, lang) {
  const name = nativePages[slug]?.[lang];
  if (!name) return null;
  const key = `${name}:${lang}`;
  if (!nativeCache.has(key)) {
    const read = suffix => readFileSync(new URL(`./case-studies/${name}.${suffix}`, import.meta.url), 'utf8');
    let markup = read('body.html');
    if (lang === 'fa') markup = localizeNativeMarkup(markup, JSON.parse(read('fa.json')));
    nativeCache.set(key, { markup, css: read('css') });
  }
  return nativeCache.get(key);
}
export const hasNativePage = (slug, lang) => Boolean(nativePages[slug]?.[lang]);

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function localizeNativeMarkup(markup, translations) {
  const translate = raw => {
    const decoded = raw.trim().replace(/&(amp|quot|#39|lt|gt);/g, (_, entity) => ({ amp: '&', quot: '"', '#39': "'", lt: '<', gt: '>' })[entity]);
    if (!Object.hasOwn(translations, decoded)) {
      if (/[a-z]/i.test(decoded)) throw new Error(`Missing Persian case-study translation: ${decoded}`);
      return raw;
    }
    return raw.replace(raw.trim(), () => escape(translations[decoded]));
  };
  return markup.replace(/>([^<]+)(?=<)/g, (_, text) => `>${translate(text)}`)
    .replace(/\b(aria-label|alt|data-title)="([^"]*)"/g, (_, attribute, text) => `${attribute}="${translate(text)}"`);
}

export const studySourceLanguage = slug => sourceLanguages[slug];

export function renderCaseStudy({ project, lang, root, chrome }) {
  const native = nativePage(project.slug, lang);
  if (native) return renderNativeStudy({ project, lang, root, chrome, native });
  const { markup, css, texts, translations } = source(project.slug);
  const originalLanguage = sourceLanguages[project.slug];
  const translated = lang !== originalLanguage;
  const body = markup.replace('id="main"', 'class="study-content"').replace('role="main"', '').replace(/__TEXT_([a-f0-9]+)__/g, (_, key) => {
    if (texts[key] === 'Rbuixd@gmail.com') return 'negin171378@gmail.com';
    return escape(translated ? translations[key] ?? texts[key] : texts[key]);
  });
  const t = studyCopy[lang];
  const additions = {
    __ALLOCATION_SUMMARY__: `<h3>${escape(t.allocationTitle)}</h3><ul>${t.allocation.map(text => `<li>${escape(text)}</li>`).join('')}</ul>`,
    __MATRIX_HEADING__: escape(t.matrixHeading), __LOW_EFFORT__: escape(t.lowEffort),
    __HIGH_EFFORT__: escape(t.highEffort), __LOW_IMPACT__: escape(t.lowImpact),
    __STUDY_CLOSING__: escape(t.closing), __GOLD_TEAM__: escape(t.team)
  };
  const studyBody = Object.entries(additions).reduce((html, [key, value]) => html.replaceAll(key, value), body);
  const replacePaths = text => text.replaceAll('__ROOT__', root).replaceAll('__LANG__', lang);
  const other = lang === 'en' ? 'fa' : 'en';
  return `<!doctype html><html lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#001b2c"><meta name="color-scheme" content="dark light"><title>${escape(project.name)} — Negin Rajabi</title><meta name="description" content="${escape(project[lang].description)}"><link rel="icon" href="https://neginrajabi.com/favicon.ico" sizes="48x48"><link rel="icon" type="image/svg+xml" href="https://neginrajabi.com/favicon.svg"><link rel="apple-touch-icon" href="https://neginrajabi.com/apple-touch-icon.png"><link rel="manifest" href="https://neginrajabi.com/site.webmanifest"><link rel="stylesheet" href="${root}fonts.css"><script src="${root}theme.js"></script><style>${replacePaths(css).replaceAll('#1a2230','var(--surface)').replaceAll('#0f151f','var(--bg)')}</style><link rel="stylesheet" href="${root}styles.css?v=20261108-17"><link rel="stylesheet" href="${root}case-study.css?v=20261108-17"><script src="${root}app.js?v=20261108-17" defer></script><script src="${root}case-study.js?v=20261108-17" defer></script><link rel="canonical" href="https://neginrajabi.com/${lang}/work/${project.slug}/"><link rel="alternate" hreflang="en" href="https://neginrajabi.com/en/work/${project.slug}/"><link rel="alternate" hreflang="fa" href="https://neginrajabi.com/fa/work/${project.slug}/"><meta property="og:image" content="https://neginrajabi.com/assets/${project.image}"></head><body id="top" class="study-page study-${project.slug} ${translated ? `translated-to-${lang}` : 'original-study'}"><a class="skip-link" href="#main">${lang === 'fa' ? 'رفتن به محتوای اصلی' : 'Skip to content'}</a>${chrome.header}<nav class="study-breadcrumb wrap" aria-label="${lang === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'}"><a href="${root}${lang}/">${lang === 'fa' ? 'خانه' : 'Home'}</a><span aria-hidden="true">/</span><a href="${root}${lang}/#work">${lang === 'fa' ? 'نمونه‌کارها' : 'Work'}</a><span aria-hidden="true">/</span><span aria-current="page">${escape(project.name)}</span></nav><main class="study-original" id="main">${replacePaths(studyBody).replaceAll('__STORY_LABEL__',lang === 'fa' ? 'داستان؛ برای دیدن ادامه به چپ بروید' : 'Storyboard; scroll to reveal the next scene').replaceAll('__PREV_LABEL__',lang === 'fa' ? 'صحنه قبل' : 'Previous scene').replaceAll('__NEXT_LABEL__',lang === 'fa' ? 'صحنه بعد' : 'Next scene')}</main>${chrome.footer}</body></html>`;
}

function renderNativeStudy({ project, lang, root, chrome, native }) {
  const replacePaths = text => text.replaceAll('__ROOT__', root).replaceAll('__LANG__', lang);
  const fa = lang === 'fa';
  return `<!doctype html><html lang="${lang}" dir="${fa ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#001b2c"><meta name="color-scheme" content="dark light"><title>${escape(project.name)} — Negin Rajabi</title><meta name="description" content="${escape(project[lang].description)}"><link rel="icon" href="https://neginrajabi.com/favicon.ico" sizes="48x48"><link rel="icon" type="image/svg+xml" href="https://neginrajabi.com/favicon.svg"><link rel="apple-touch-icon" href="https://neginrajabi.com/apple-touch-icon.png"><link rel="manifest" href="https://neginrajabi.com/site.webmanifest"><link rel="stylesheet" href="${root}fonts.css"><script src="${root}theme.js"></script><style>${replacePaths(native.css)}</style><link rel="stylesheet" href="${root}styles.css?v=20261108-17"><link rel="stylesheet" href="${root}case-study.css?v=20261108-17"><script src="${root}app.js?v=20261108-17" defer></script><link rel="canonical" href="https://neginrajabi.com/${lang}/work/${project.slug}/"><link rel="alternate" hreflang="en" href="https://neginrajabi.com/en/work/${project.slug}/"><link rel="alternate" hreflang="fa" href="https://neginrajabi.com/fa/work/${project.slug}/"><meta property="og:image" content="https://neginrajabi.com/assets/${project.image}"></head><body id="top" class="study-page native-study study-${project.slug}-native"><a class="skip-link" href="#main">${fa ? 'رفتن به محتوای اصلی' : 'Skip to content'}</a>${chrome.header}<nav class="study-breadcrumb wrap" aria-label="${fa ? 'مسیر صفحه' : 'Breadcrumb'}"><a href="${root}${lang}/">${fa ? 'خانه' : 'Home'}</a><span aria-hidden="true">/</span><a href="${root}${lang}/#work">${fa ? 'نمونه‌کارها' : 'Work'}</a><span aria-hidden="true">/</span><span aria-current="page">${escape(project.name)}</span></nav><main class="study-original" id="main">${replacePaths(native.markup)}</main>${chrome.footer}</body></html>`;
}
