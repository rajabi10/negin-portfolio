import { breadcrumb } from './breadcrumb.mjs';
import { copy, cv, email, projects } from './content.mjs';
import { icon } from './desk-icons.mjs';
const sun = icon('sun');
const linkedIn = icon('linkedin');
const instagram = icon('instagram');
const telegram = icon('telegram');
const pause = icon('pause', 'pause-bars') + icon('play', 'play-triangle');
const menuIcon = icon('menu', 'nt-bars') + icon('close', 'nt-close');

export function renderSiteChrome({lang,root,project=null}) {
  const t=copy[lang];
  const home=`${root}${lang}/`;
  const otherLang=lang==='en'?'fa':'en';
  const cvUrl=`${root}${cv}`;
  const image=(file,alt,extra='')=>`<img src="${root}assets/${file}" alt="${alt}" ${extra}>`;
  const socialLinks = `<a class="social-link" href="https://www.linkedin.com/in/neginrajabi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${linkedIn}</a><a class="social-link" href="https://www.instagram.com/rbuixd/" target="_blank" rel="noopener noreferrer" aria-label="Instagram: @Rbuixd">${instagram}</a><a class="social-link" href="https://t.me/Rbrb_10" target="_blank" rel="noopener noreferrer" aria-label="Telegram">${telegram}</a>`;
  return {header:`<header class="site-header"><a class="wordmark" href="${home}" aria-label="${t.name}">${image('monogram.png', '', 'width="512" height="512"')}</a>${project ? breadcrumb(lang,'case-'+project.slug,project.name,home) : ''}<div class="header-right"><nav id="site-nav" aria-label="${lang === 'fa' ? 'منوی اصلی' : 'Main navigation'}"><a href="${home}#work">${t.work}</a><a href="${home}#experience">${t.experience}</a><a href="${home}#contact">${t.contact}</a></nav><div class="header-tools"><a class="language" lang="${otherLang}" hreflang="${otherLang}" href="${root}${otherLang}/${project ? `work/${project.slug}/` : ''}" aria-label="${t.switchLabel}">${t.switchText}</a><button class="theme-toggle icon-button" type="button" aria-label="${t.theme}">${sun}</button><button class="nav-toggle icon-button" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${lang === 'fa' ? 'منو' : 'Menu'}">${menuIcon}</button></div></div></header>`,footer:`<footer class="contact-section footer3" id="contact"><div class="wrap footer3-grid"><div class="f3-contact"><a class="wordmark" href="${home}" aria-label="${t.name}">${image('monogram.png', '', 'width="512" height="512"')}</a><p class="f3-name">${t.name}</p><p class="f3-role">${t.role}</p><h2 class="f3-heading">${t.footerHeading}</h2><a class="f3-email" href="mailto:${email}"><span dir="ltr">${email}</span></a></div><nav class="f3-col" aria-label="${t.navLabel}"><h3>${t.navLabel}</h3><ul><li><a href="${home}#work">${t.work}</a></li><li><a href="${home}#experience">${t.experience}</a></li><li><a href="#contact">${t.contact}</a></li></ul></nav><div class="f3-col"><h3>${t.connectLabel}</h3><ul><li><a href="https://www.linkedin.com/in/neginrajabi/" target="_blank" rel="noopener noreferrer">${lang === 'fa' ? 'لینکدین' : 'LinkedIn'}</a></li><li><a href="https://www.instagram.com/rbuixd/" target="_blank" rel="noopener noreferrer">${lang === 'fa' ? 'اینستاگرام' : 'Instagram'}</a></li><li><a href="https://t.me/Rbrb_10" target="_blank" rel="noopener noreferrer">${lang === 'fa' ? 'تلگرام' : 'Telegram'}</a></li><li><a href="${cvUrl}" download="Negin-Rajabi-CV.pdf">${t.resume}</a></li></ul></div></div><div class="wrap f3-bottom"><span>© ${new Date().getUTCFullYear()} ${t.rights}</span><span class="f3-bottom-right"><button class="motion-toggle f3-pause" type="button" aria-label="${t.pauseMotion}" data-pause-label="${t.pauseMotion}" data-resume-label="${t.resumeMotion}" aria-pressed="false">${pause}<span class="motion-label">${t.pauseMotion}</span></button><a href="#top">${t.backTop}</a></span></div></footer>`};
}
