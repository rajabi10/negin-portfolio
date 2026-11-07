import { copy, projects, cv } from './content.mjs';

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const sun = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" stroke="currentColor" stroke-width="1.5"/></svg>';

export function renderPage({ lang = 'en', project = null, root = './' } = {}) {
  if (!copy[lang]) throw new Error(`Unsupported language: ${lang}`);
  if (project && !projects.includes(project)) throw new Error('Unknown project');
  const t = copy[lang];
  const home = `${root}${lang}/`;
  const otherLang = lang === 'en' ? 'fa' : 'en';
  const projectUrl = item => `${home}work/${item.slug}/`;
  const image = (file, alt, extra = '') => `<img src="${root}assets/${file}" alt="${escapeHtml(alt)}" ${extra}>`;
  const projectCards = projects.map(item => `<article class="project ${item.tone}">
    <a class="project-image" href="${projectUrl(item)}" aria-label="${escapeHtml(`${t.projectLink}: ${item.name}`)}">
      ${image(item.image, `${item.name} — ${t.projectAlt}`, 'width="1600" height="1000" loading="lazy"')}
      <span class="image-action">${arrow}</span>
    </a>
    <div class="project-meta"><span>${item[lang].category}</span><span dir="ltr">${item.name}</span></div>
    <h3><a href="${projectUrl(item)}">${item[lang].title}</a></h3>
    <p>${item[lang].description}</p>
  </article>`).join('');

  const main = project ? `<main id="main">
    <section class="case-intro wrap">
      <a class="text-link back" href="${home}#work">${t.back}</a>
      <p class="case-category">${project[lang].category}</p>
      <h1 class="case-name" dir="ltr">${project.name}</h1>
      <h2>${project[lang].title}</h2>
      <p class="case-description">${project[lang].description}</p>
    </section>
    <div class="case-art ${project.tone} wrap">${image(project.image, `${project.name} — ${t.projectAlt}`, 'width="1600" height="1000" fetchpriority="high"')}</div>
    <section class="case-overview wrap"><h2>${t.overview}</h2><div><p>${project[lang].context}</p><p class="focus">${project[lang].focus}</p><a class="button primary" href="${project.source}" target="_blank" rel="noopener noreferrer">${t.sourceLink}${arrow}</a><p class="source-note">${t.sourceNote}</p></div></section>
    <div class="next-project wrap"><span>${t.next}</span><a href="${projectUrl(projects[(projects.indexOf(project) + 1) % projects.length])}">${projects[(projects.indexOf(project) + 1) % projects.length].name}${arrow}</a></div>
  </main>` : `<main id="main">
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy"><p class="availability"><span aria-hidden="true"></span>${t.available}</p>
        <h1 id="hero-title">${t.first}<br><span>${t.last}</span></h1>
        <p class="role">${t.role}</p><p class="hero-intro">${t.intro}</p>
        <p class="hero-bio">${t.bio}</p>
        <div class="hero-actions"><a class="button primary" href="#work">${t.viewWork}${arrow}</a><a class="text-link" href="${cv}" target="_blank" rel="noopener noreferrer">${t.resume}</a></div>
      </div>
      <figure class="portrait">${image('negin.png', t.photoAlt, 'width="946" height="1024" fetchpriority="high"')}<figcaption>${t.photoNote}</figcaption></figure>
    </section>
    <section class="work-section wrap" id="work" aria-labelledby="work-title"><div class="section-heading"><h2 id="work-title">${t.selected}<span class="accent">.</span></h2><p>${t.selectedIntro}</p></div>
      <div class="project-grid">${projectCards}</div>
      <div class="upcoming"><h3>${t.upcoming}</h3><p>${t.upcomingText}</p></div>
    </section>
    <section class="about-section" id="about" aria-labelledby="about-title"><div class="wrap about-grid"><h2 id="about-title">${t.aboutTitle}</h2><div><p class="about-lead">${t.aboutLead}</p><p>${t.aboutBody}</p><p>${t.personal}</p><ul class="skills">${t.skills.map(skill=>`<li>${skill}</li>`).join('')}</ul></div></div></section>
    <section class="experience-section wrap" id="experience" aria-labelledby="experience-title"><h2 id="experience-title">${t.experienceTitle}<span class="accent">.</span></h2><div class="jobs">${t.jobs.map(([company, dates], index)=>`<article class="job"><p class="job-date">${dates}</p><h3>${company}</h3><p>${index === 3 ? t.developer : t.designer}</p></article>`).join('')}</div></section>
  </main>`;

  return `<!doctype html>
<html lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark light"><meta name="theme-color" content="#111211">
  <title>${escapeHtml(project ? `${project.name} — ${t.name}` : t.title)}</title>
  <meta name="description" content="${escapeHtml(project ? project[lang].description : t.description)}">
  <meta property="og:title" content="${escapeHtml(project ? `${project.name} — ${t.name}` : t.title)}">
  <meta property="og:description" content="${escapeHtml(project ? project[lang].description : t.description)}">
  <meta property="og:type" content="website"><meta property="og:locale" content="${lang === 'fa' ? 'fa_IR' : 'en_US'}">
  <link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}styles.css"><script src="${root}theme.js"></script>
  <script src="${root}app.js" defer></script>
</head>
<body id="top"><a class="skip-link" href="#main">${t.skip}</a>
  <header class="site-header wrap"><a class="wordmark" href="${home}">${t.name}<span class="accent">.</span></a>
    <nav aria-label="${lang === 'fa' ? 'منوی اصلی' : 'Main navigation'}"><a href="${home}#work">${t.work}</a><a href="${home}#about">${t.about}</a><a href="${home}#contact">${t.contact}</a></nav>
    <div class="header-tools"><a class="language" lang="${otherLang}" hreflang="${otherLang}" href="${root}${otherLang}/${project ? `work/${project.slug}/` : ''}" aria-label="${t.switchLabel}">${t.switchText}</a><button class="theme-toggle" type="button" aria-label="${t.theme}">${sun}</button></div>
  </header>
  ${main}
  <footer class="contact-section" id="contact"><div class="wrap"><div class="contact-top"><h2>${t.contactTitle}</h2><div><p>${t.contactText}</p><a class="button primary" href="mailto:rbuixd@gmail.com">${t.email}${arrow}</a></div></div>
    <div class="contact-links"><a href="mailto:rbuixd@gmail.com" dir="ltr">rbuixd@gmail.com</a><div><a href="https://www.linkedin.com/in/neginrajabi/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://www.instagram.com/rbuixd/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="${cv}" target="_blank" rel="noopener noreferrer">${t.resume}</a></div></div>
    <div class="footer-bottom"><span>© ${new Date().getUTCFullYear()} ${t.rights}</span><a href="#top">${t.backTop}</a></div></div>
  </footer>
</body></html>`;
}
