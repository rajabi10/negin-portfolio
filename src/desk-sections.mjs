import { icon, inlineIcon } from './desk-icons.mjs';
import { copy, cv, email } from './content.mjs';
import { profileUrls } from './seo.mjs';

const contacts = [
  { label: ['Email', 'ایمیل'], value: email, url: 'mailto:' + email },
  { label: ['Telegram', 'تلگرام'], value: '@Rbrb_10', url: profileUrls[3] },
  { label: ['LinkedIn', 'لینکدین'], value: 'in/neginrajabi', url: profileUrls[0] },
  { label: ['Instagram', 'اینستاگرام'], value: '@rbuixd', url: profileUrls[1] }
];

export function renderSection(lang, key) {
  const t = copy[lang];
  const fa = lang === 'fa';
  const word = (en, persian) => fa ? persian : en;
  const title = (small, heading) => `<header class="ds-head">${small ? `<p>${small}</p>` : ''}<h2 tabindex="-1">${heading}</h2></header>`;
  const skills = () => `<section class="ds-skills"><h3>${word('Skills & tools','مهارت‌ها و ابزارها')}</h3>
    <dl>${t.skillGroups.map(([group, items]) => `<div><dt>${group}</dt><dd>${items.map(item => `<bdi>${item}</bdi>`).join(fa ? '، ' : ', ')}</dd></div>`).join('')}</dl></section>`;
  const portrait = file => `<img src="/assets/desk/${file}.webp" alt="${t.photoAlt}" loading="lazy" class="ds-photo">`;
  const wrap = inner => `<article class="ds-page" lang="${lang}">${inner}</article>`;
  const location = word('Tehran, Iran', 'تهران، ایران');
  if (key === 'about') {
    const roles = t.aboutRoles;
    return wrap(title(t.about, word('Hello, I’m Negin.', 'سلام، من نگینم.')) + `<div class="ds-columns"><section><p class="ds-lead">${t.intro}</p>
      <h3>${word('What I focus on', 'روی چه چیزهایی کار می‌کنم')}</h3>
      ${roles.slice(0,2).map(role => `<div class="ds-focus"><h4>${role.role}</h4><p>${role.bio}</p></div>`).join('')}
      <h3>${word('Beyond the screen', 'بیرون از دنیای طراحی')}</h3><p>${t.personal}</p>
      <h3>${word('AI in my workflow', 'هوش مصنوعی در کار من')}</h3>
      <p>${word('At Ronexer, I use Claude to review UX flows and refine interface copy before handoff.', 'در رونکسر از کلود برای بررسی مسیرهای کاربر و بازنویسی متن‌های رابط کاربری پیش از تحویل طرح استفاده می‌کنم.')}</p>
      <a class="ds-text-link" href="#work">${t.viewWork} <span aria-hidden="true">${inlineIcon('external')}</span></a></section>
      <aside><div class="ds-portrait">${portrait('negin-illustrated')}</div><dl class="ds-facts"><dt>${word('Available','نحوه همکاری')}</dt><dd>${word('Remote · Worldwide','دورکاری · سراسر جهان')}</dd><dt>${word('Working with','همکاری با')}</dt><dd>Flooring Surgeons · Ronexer</dd></dl>
      ${skills()}<a class="ds-text-link" href="#contact">${t.footerHeading} <span aria-hidden="true">${inlineIcon('external')}</span></a></aside></div>`);
  }
  if (key === 'experience') {
    const jobs = t.jobs.map((job,i) => {
      if (i !== 3) return job;
      return { ...job, company: word('3gaam','۳گام'), mode: location,
        details: [word('Developed web interfaces with React and Bootstrap for study planning and exam preparation.', 'رابط‌های وب برنامه‌ریزی درسی و آمادگی آزمون را با React و Bootstrap توسعه دادم.'), ...job.details] };
    });
    return wrap(title(word('Résumé','رزومه'),t.experienceTitle) + `<div class="ds-intro"><p class="ds-lead">${t.bio}</p><a href="/${cv}" download="Negin-Rajabi-CV.pdf" class="ds-button">${t.resume} ${icon('download')}</a></div><div class="ds-jobs">
      ${jobs.map((job,i) => `<details${i === 0 ? ' open' : ''}><summary><span><strong>${job.company}</strong><small>${job.role}</small></span><span class="ds-dates">${job.dates}</span><span class="ds-chevron" aria-hidden="true">${inlineIcon('chevron')}</span></summary><div class="ds-job-body"><p>${job.mode}</p><ul>${job.details.map(s => `<li>${s}</li>`).join('')}</ul></div></details>`).join('')}</div>
      <div class="ds-resume-details">${skills()}<section><h3>${t.educationTitle}</h3>${t.education.map(([degree,school,years]) => `<div class="ds-degree"><h4>${degree}</h4><p>${school}</p><small>${years}</small></div>`).join('')}
      <h3>${word('Languages','زبان‌ها')}</h3><p>${word('Persian · English','فارسی · انگلیسی')}</p></section></div>`);
  }
  if (key !== 'contact') return '';
  const mailOptions = [['Gmail', 'https://mail.google.com/mail/?view=cm&to=' + email], ['Outlook','https://outlook.live.com/mail/0/deeplink/compose?to=' + email], [word('Mail app','برنامه ایمیل'),'mailto:' + email]];
  const fields = [
    ['name',word('Your name','نام و نام خانوادگی'),'text','name',120],
    ['email',word('Your email','ایمیل شما'),'email','email',254],
    ['subject',word('Subject','موضوع'),'text','off',160],
    ['phone',word('Phone (optional)','شماره تماس (اختیاری)'),'tel','tel',40]
  ];
  return wrap(title('',t.footerHeading) + `
    <div class="ds-columns"><section><p class="ds-lead">${t.contactText}</p><ul class="ds-channels">${contacts.map((c,i) => `<li><div>
      ${i ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer"><small>${c.label[+fa]}</small><bdi dir="ltr">${c.value}</bdi> ${inlineIcon('external')}</a>`
       : `<details class="ds-mail"><summary><small>${c.label[+fa]}</small><bdi dir="ltr">${c.value}</bdi> ${inlineIcon('chevron')}</summary><div>${mailOptions.map(([label,url]) => `<a href="${url}" ${url.startsWith('https:') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${label} ${inlineIcon('external')}</a>`).join('')}</div></details>`}
      </div><button type="button" data-contact-copy="${i ? c.url : email}" aria-label="${word('Copy','کپی')} ${c.label[+fa]}">${word('Copy','کپی')}</button></li>`).join('')}</ul>
      <span class="ds-feedback" role="status" data-copy-status></span></section>
      <aside class="ds-timecard"><div class="ds-avatar">${portrait('negin-contact')}</div><p>${word('Your local time','زمان محلی شما')}</p><strong data-local-clock>—</strong><small data-overlap></small></aside></div>
    <section class="ds-form-wrap"><h3>${word('Send me a message','برایم پیام بفرستید')}</h3><form class="ds-form" method="post" action="/contact.php">
      <input type="hidden" name="lang" value="${lang}"><label class="ds-honey" aria-hidden="true">Website<input tabindex="-1" autocomplete="off" name="website"></label>
      ${fields.map(([name,label,type,auto,max]) => `<label>${label}<input type="${type}" name="${name}" maxlength="${max}" autocomplete="${auto}" ${name === 'phone' ? '' : 'required'}></label>`).join('')}
      <label class="ds-wide">${word('Message','پیام')}<textarea required name="message" rows="5" maxlength="4000"></textarea></label>
      <div class="ds-form-end"><button class="ds-button" type="submit">${word('Send message','ارسال پیام')} ${inlineIcon('external')}</button><a class="ds-text-link" data-email-draft hidden href="mailto:${email}">${word('Open in my email app','باز کردن در برنامه ایمیل')}</a></div>
      <p role="status" aria-live="polite" class="ds-feedback ds-wide" data-form-status></p></form></section>`);
}
