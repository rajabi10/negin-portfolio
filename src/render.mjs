import { copy, projects, cv, email } from './content.mjs';
import { renderCaseStudy } from './case-study.mjs';
import { renderSiteChrome } from './chrome.mjs';

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
const svg = paths => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const arrow = svg('<path d="M5 19 19 5M5 5h14v14"/>');
const sun = svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>');
const documentIcon = svg('<path d="M14 3H6v18h13V8l-5-5Z"/><path d="M14 3v5h5"/>');
const linkedIn = svg('<rect x="4" y="9" width="3" height="11" rx="1"/><circle cx="5.5" cy="4.5" r="1.5"/><path d="M12 20V9h3v2c1-3 5-2 5 2v7M15 13v7"/>');
const instagram = svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>');
const telegram = svg('<path d="m3 11 18-8-4 18-6-6-4 3 1-6 10-6-7 9"/>');
const pause = svg('<path class="pause-bars" d="M9 6v12M15 6v12"/><path class="play-triangle" d="m9 5 10 7-10 7Z"/>');
const chevron = svg('<path d="m7 10 5 5 5-5"/>');


function gridPattern(i) {
  const sq = Array.from({ length: 5 }, (_, k) => {
    const n = Math.sin((i + 1) * 97 + k * 31) * 10000;
    const r = n - Math.floor(n);
    const n2 = Math.sin((i + 1) * 53 + k * 17) * 10000;
    const r2 = n2 - Math.floor(n2);
    return [Math.floor(r * 4) + 7, Math.floor(r2 * 6) + 1];
  });
  return `<svg class="gc-pattern" aria-hidden="true"><defs><pattern id="gp-${i}" width="20" height="20" patternUnits="userSpaceOnUse" x="-12" y="4"><path d="M.5 20V.5H20" fill="none"/></pattern></defs><rect width="100%" height="100%" stroke-width="0" fill="url(#gp-${i})"/>${sq.map(([x, y]) => `<rect class="gc-lit" stroke-width="0" width="21" height="21" x="${x * 20}" y="${y * 20}"/>`).join('')}</svg>`;
}

export function renderPage({ lang = 'en', project = null, root = './' } = {}) {
  if (!copy[lang]) throw new Error(`Unsupported language: ${lang}`);
  if (project && !projects.includes(project)) throw new Error('Unknown project');
  const chrome = renderSiteChrome({lang,root,project});
  if (project) return renderCaseStudy({ project, lang, root, chrome });
  const t = copy[lang];
  const home = `${root}${lang}/`;
  const cvUrl = `${root}${cv}`;
  const otherLang = lang === 'en' ? 'fa' : 'en';
  const projectUrl = item => `${home}work/${item.slug}/`;
  const image = (file, alt, extra = '') => `<img src="${root}assets/${file}" alt="${escapeHtml(alt)}" ${extra}>`;
  const socialLinks = `<a class="social-link" href="https://www.linkedin.com/in/neginrajabi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${linkedIn}</a><a class="social-link" href="https://www.instagram.com/rbuixd/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${instagram}</a><a class="social-link" href="https://t.me/Rbrb_10" target="_blank" rel="noopener noreferrer" aria-label="Telegram">${telegram}</a>`;
  const cards = projects.map(item => `<article class="project ${item.tone}">
    <a class="project-card" href="${projectUrl(item)}" aria-label="${escapeHtml(`${t.projectLink}: ${item.name}`)}">
      <div class="project-copy"><h3 dir="ltr">${item.name}</h3><p>${item[lang].description}</p><span class="project-focus">${item[lang].focus}</span><span class="button project-cta">${t.projectLink}${arrow}</span></div>
      <div class="project-image"><div class="project-glass" aria-hidden="true"><ul class="project-tags">${item[lang].focus.split('·').map(tag=>`<li>${tag.trim()}</li>`).join('')}<li>${item[lang].category.split('·')[0].trim()}</li></ul></div>${image(item.image, `${item.name} — ${t.projectAlt}`, 'width="1600" height="1000" loading="lazy"')}</div>
    </a>
  </article>`).join('');

  const main = `<main id="main">
    <section class="hero wrap" aria-labelledby="hero-title">
      <canvas class="ink-hero" data-ink-hero aria-hidden="true"></canvas>
      <div class="hero-copy"><p class="availability motion-loop"><span aria-hidden="true"></span>${t.available}</p>
        <figure class="portrait">${image('negin.png', t.photoAlt, 'width="946" height="1024" fetchpriority="high"')}</figure>
        <h1 id="hero-title">${t.greeting} <span>${t.name}</span></h1>
        <p class="hero-bio"><span class="hero-intro">${t.intro}</span> ${t.bio}</p>
        <div class="hero-actions">${socialLinks}<a class="button cv-link liquid" href="${cvUrl}" download="Negin-Rajabi-CV.pdf"><span class="liquid-sheen" aria-hidden="true"></span>${t.resume}${documentIcon}</a></div>
      </div>
      <a class="scroll-cue motion-loop" href="#work" aria-label="${t.scrollLabel}"><span class="scroll-track" aria-hidden="true"><span></span></span><span>${t.scroll}</span></a>
    </section>
    <section class="work-section wrap" id="work" aria-labelledby="work-title"><canvas class="dot-grid" data-dot-grid aria-hidden="true"></canvas><div class="section-heading"><h2 id="work-title">${t.selected}</h2><p>${t.selectedIntro}</p></div><div class="project-list">${cards}</div></section>
    <section class="experience-section wrap" id="experience" aria-labelledby="experience-title"><h2 id="experience-title">${t.experienceTitle}</h2><div class="jobs">${t.jobs.map(job=>`<details class="job"><summary><span class="job-role">${job.role}</span><span class="job-company">${job.company}<small>${job.mode}</small></span><span class="job-date">${job.dates}</span><span class="job-expand">${chevron}</span></summary><div class="job-details"><ul>${job.details.map(detail=>`<li>${detail}</li>`).join('')}</ul></div></details>`).join('')}</div></section>
    <section class="about-section wrap" id="about" aria-labelledby="about-title" data-about>
      <div class="section-heading"><h2 id="about-title">${t.aboutTitle}</h2><p>${t.aboutLead}</p></div>
      <div class="about-grid2">
        <div class="about-panel ap-intro">
          <div class="about-chips" role="group" aria-label="${t.rolesLabel}">${t.aboutRoles.map((r,i)=>`<button type="button" class="about-chip${i===0?' is-on':''}" data-role="${r.key}" data-intro="${escapeHtml(r.intro)}" aria-pressed="${i===0}">${r.chip}</button>`).join('')}</div>
          <p class="about-intro" data-about-intro>${t.aboutRoles[0].intro}</p>
        </div>
        <article class="about-panel ap-beyond" data-panel="beyond">${gridPattern(10)}<h3>${t.aboutPanels.beyond.title}</h3><p>${t.aboutPanels.beyond.body}</p></article>
        <article class="about-panel ap-design is-active" data-panel="design">${gridPattern(11)}<h3>${t.aboutPanels.design.title}</h3><p>${t.aboutPanels.design.body}</p><ul class="about-skill-chips">${t.aboutPanels.design.chips.map(c=>`<li>${c}</li>`).join('')}</ul></article>
        <article class="about-panel ap-code" data-panel="code">${gridPattern(12)}<h3>${t.aboutPanels.code.title}</h3><p>${t.aboutPanels.code.body}</p><ul class="about-skill-chips">${t.aboutPanels.code.chips.map(c=>`<li>${c}</li>`).join('')}</ul></article>
        <div class="about-panel ap-edu"><h3>${t.educationTitle}</h3><div class="ap-edu-items">${t.education.map(([degree, university, dates])=>`<div><h4>${degree}</h4><p>${university}</p><span>${dates}</span></div>`).join('')}</div></div>
      </div>
    </section>
  </main>`;

  return `<!doctype html>
<html lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><meta name="theme-color" content="#001b2c">
  <title>${escapeHtml(project ? `${project.name} — ${t.name}` : t.title)}</title><meta name="description" content="${escapeHtml(project ? project[lang].description : t.description)}"><meta property="og:title" content="${escapeHtml(project ? `${project.name} — ${t.name}` : t.title)}"><meta property="og:description" content="${escapeHtml(project ? project[lang].description : t.description)}"><meta property="og:type" content="website"><meta property="og:locale" content="${lang === 'fa' ? 'fa_IR' : 'en_US'}">
  <link rel="canonical" href="https://neginrajabi.com/${lang}/"><link rel="alternate" hreflang="en" href="https://neginrajabi.com/en/"><link rel="alternate" hreflang="fa" href="https://neginrajabi.com/fa/"><meta property="og:image" content="https://neginrajabi.com/assets/negin.png">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap"><link rel="icon" href="${root}favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${root}styles.css?v=20261108-4"><script src="${root}theme.js"></script><script src="${root}app.js?v=20261108-4" defer></script><script src="${root}ink.js?v=proto-3" defer></script>
</head>
<body id="top"><a class="skip-link" href="#main">${t.skip}</a><div class="ambient-light" aria-hidden="true"></div>
  ${chrome.header}
  ${main}
  ${chrome.footer}
</body></html>`;
}
