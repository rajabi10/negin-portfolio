const head = `<meta name="robots" content="noindex,nofollow"><style>
#stage.feature-stage{width:min(100%,1500px);height:auto;min-height:100svh;padding:100px 5vw 120px;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,6fr);gap:5vw;align-items:center}
.feature-stage .intro{position:static;width:auto;text-align:start}
.feature-stage .hello{flex-wrap:wrap;gap:9px}
.feature-avatar{width:42px;height:42px;border-radius:50%;object-fit:cover;background:var(--soft)}
.feature-stage .intro h1{font-size:clamp(55px,6.1vw,96px)}
.feature-stage .intro .current-role{margin:30px 0 0;border-inline-start:2px solid var(--line);padding-inline-start:12px;font-size:14px;max-width:33ch}
.feature-work{min-width:0}
.feature-preview{margin:0}
.feature-preview img{display:block;width:100%;aspect-ratio:1.65;object-fit:cover;object-position:top center;border-radius:14px;border:1px solid var(--line);background:var(--surface)}
.feature-preview figcaption{display:grid;grid-template-columns:1fr auto;gap:5px 18px;align-items:center;padding:15px 0 18px}
.feature-preview h2{font:700 clamp(21px,2vw,32px)/1.1 Manrope,sans-serif;letter-spacing:-.045em;margin:0}
.feature-preview p{margin:0;color:var(--muted);font-size:14px}
.feature-preview a{grid-column:2;grid-row:1/3;font-weight:700;border-bottom:1px solid var(--accent);white-space:nowrap}
.feature-folders{display:flex;gap:6px;border-top:1px solid var(--line);padding-top:12px}
.feature-folders button{flex:1;display:flex;gap:9px;align-items:center;justify-content:center;border:1px solid transparent;border-radius:10px;padding:9px 5px;font-size:13px;color:var(--muted)}
.feature-folders button[aria-pressed=true]{background:var(--surface);border-color:var(--line);color:var(--ink)}
.feature-folders .folder-art{width:36px;flex:none}
.feature-folders [aria-pressed=true] .folder-art{transform:translateY(-3px)}
@media(prefers-reduced-motion:no-preference){html:not([data-motion=paused]) .feature-folders .folder-art{transition:transform .18s}}
@media(max-width:1024px){#stage.feature-stage{height:auto;min-height:0;display:grid;grid-template-columns:1fr;max-width:720px;padding:22px 6% 0;gap:28px}.feature-stage .hello,.feature-stage .chips{justify-content:flex-start}.feature-stage .intro h1 span,.feature-stage .intro p{margin-inline:0}.feature-stage .intro .current-role{margin-top:16px}.feature-folders button{flex-direction:column}.feature-stage+.scroll-cue{display:none}.feature-stage~.mobile-board>aside{display:none}}
</style>`;

function stage({lang, intro, role, items, folder}) {
  const fa = lang === 'fa';
  const choices = [
    ['fitters-direct',fa?'مقایسه نصاب‌ها و درخواست قیمت':'Compare fitters and request quotes'],
    ['porsanto',fa?'مدیریت پورسانت بازاریاب‌ها':'Track commissions and manage payouts'],
    ['parsia',fa?'مرور پروژه‌های مهندسی':'Explore engineering projects and services']
  ];
  const figures = [];
  const controls = [];
  for (const [slug, caption] of choices) {
    const project = items.find(item => item.slug === slug);
    const selected = figures.length === 0;
    figures.push(`<figure id="preview-${slug}" class="feature-preview"${selected?'':' hidden'}><img src="${project.cover}" alt="${project.name} — ${caption}"><figcaption><h2>${project.name}</h2><p>${caption}</p><a href="#case-${slug}">${fa?'مشاهده پروژه':'View project'} ↗</a></figcaption></figure>`);
    controls.push(`<button type="button" aria-pressed="${selected}" aria-controls="preview-${slug}" style="--folder:${project.folderColor}">${folder}${project.name}</button>`);
  }
  const identity = intro.replace('<div class="hello">','<div class="hello"><img class="feature-avatar" src="/assets/desk/negin-contact.webp" alt="">');
  return `<div id="stage" class="feature-stage"><div>${identity.slice(0,-6)}<p class="current-role">${role}</p></div></div><section class="feature-work" aria-label="${fa?'نمونه‌کارهای منتخب':'Featured projects'}">${figures.join('')}<div class="feature-folders" role="group" aria-label="${fa?'انتخاب پروژه':'Choose a project'}">${controls.join('')}</div></section></div>
  <script>
  document.querySelector('.feature-folders').addEventListener('click', event => {
    const selected = event.target.closest('button');
    if (!selected) return;
    for (const button of event.currentTarget.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
      document.getElementById(button.getAttribute('aria-controls')).hidden = button !== selected;
    }
  });
  </script>`;
}

export const homepagePreview = {head, stage};
