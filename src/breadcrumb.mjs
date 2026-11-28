const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[character]);

export function breadcrumb(lang, key, title, prefix = '') {
  const fa = lang === 'fa';
  const items = [['desk', fa ? 'میز کار' : 'work']];
  if (key === 'work' || key.startsWith('case-')) items.push(['work', fa ? 'پروژه‌ها' : 'projects']);
  if (key !== 'work' && key !== 'desk') items.push([key, title]);
  const links = items.map(([route, label], i) =>
    `<span aria-hidden="true" dir="ltr">${i === 0 ? '~/' : '/'}</span><a href="${escape(prefix)}#${escape(route)}"${i === items.length - 1 ? ' aria-current="page"' : ''}><bdi>${escape(label)}</bdi></a>`
  );
  return `<nav class="path-nav" aria-label="${fa ? 'مسیر صفحه' : 'Breadcrumb'}">${links.join('')}</nav>`;
}
