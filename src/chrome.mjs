import { copy, cv, email } from './content.mjs';
const svg = paths => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const arrow = svg('<path d="M5 19 19 5M5 5h14v14"/>');
const sun = svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>');
const documentIcon = svg('<path d="M14 3H6v18h13V8l-5-5Z"/><path d="M14 3v5h5"/>');
const linkedIn = svg('<rect x="4" y="9" width="3" height="11" rx="1"/><circle cx="5.5" cy="4.5" r="1.5"/><path d="M12 20V9h3v2c1-3 5-2 5 2v7M15 13v7"/>');
const instagram = svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>');
const telegram = svg('<path d="m3 11 18-8-4 18-6-6-4 3 1-6 10-6-7 9"/>');
const pause = svg('<path class="pause-bars" d="M9 6v12M15 6v12"/><path class="play-triangle" d="m9 5 10 7-10 7Z"/>');
const chevron = svg('<path d="m7 10 5 5 5-5"/>');
const menuIcon = svg('<path class="nt-bars" d="M4 7h16M4 12h16M4 17h16"/><path class="nt-close" d="m6 6 12 12M18 6 6 18"/>');

export function renderSiteChrome({lang,root,project=null}) {
  const t=copy[lang];
  const home=`${root}${lang}/`;
  const otherLang=lang==='en'?'fa':'en';
  const cvUrl=`${root}${cv}`;
  const image=(file,alt,extra='')=>`<img src="${root}assets/${file}" alt="${alt}" ${extra}>`;
  const socialLinks = `<a class="social-link" href="https://www.linkedin.com/in/neginrajabi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${linkedIn}</a><a class="social-link" href="https://www.instagram.com/rbuixd/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${instagram}</a><a class="social-link" href="https://t.me/Rbrb_10" target="_blank" rel="noopener noreferrer" aria-label="Telegram">${telegram}</a>`;
  return {header:`<header class="site-header"><a class="wordmark" href="${home}" aria-label="${t.name}">${image('monogram.png', '', 'width="512" height="512"')}</a><div class="header-right"><nav id="site-nav" aria-label="${lang === 'fa' ? 'منوی اصلی' : 'Main navigation'}"><a href="${home}#work">${t.work}</a><a href="${home}#experience">${t.experience}</a><a href="${home}#contact">${t.contact}</a></nav><div class="header-tools"><a class="language" lang="${otherLang}" hreflang="${otherLang}" href="${root}${otherLang}/${project ? `work/${project.slug}/` : ''}" aria-label="${t.switchLabel}">${t.switchText}</a><button class="theme-toggle icon-button" type="button" aria-label="${t.theme}">${sun}</button><button class="nav-toggle icon-button" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${lang === 'fa' ? 'منو' : 'Menu'}">${menuIcon}</button></div></div></header>`,footer:`<footer class="contact-section wrap" id="contact"><canvas class="ink-footer" data-ink-footer aria-hidden="true"></canvas><div class="footer-identity"><p>${t.name}</p><span>${t.role}</span></div><div class="contact-top"><h2>${t.contactTitle}</h2><p>${t.contactText}</p></div><div class="contact-links"><a class="email-link" href="mailto:${email}"><span dir="ltr">${email}</span>${arrow}</a><div class="footer-socials">${socialLinks}<a class="button cv-link" href="${cvUrl}" download="Negin-Rajabi-CV.pdf">${t.resume}${documentIcon}</a></div></div><div class="footer-bottom"><span>© ${new Date().getUTCFullYear()} ${t.rights}</span><button class="motion-toggle icon-button" type="button" aria-label="${t.pauseMotion}" data-pause-label="${t.pauseMotion}" data-resume-label="${t.resumeMotion}" aria-pressed="false">${pause}</button><a href="#top">${t.backTop}</a></div></footer>`};
}
