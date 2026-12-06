import { projects, copy } from './content.mjs';
import { projectsFor } from './projects-desk.mjs';

// Projects that exist only in the studio still get their own address.
const studioOnly = projectsFor('en').filter(item => !projects.some(project => project.slug === item.slug)).map(item => ({ slug: item.slug, name: item.name, en: { description: item.summary }, fa: { description: projectsFor('fa').find(other => other.slug === item.slug)?.summary || item.summary } }));

export const origin = 'https://neginrajabi.com';
export const instagramUrl = 'https://www.instagram.com/rbuixd/';
export const scholarUrl = 'https://scholar.google.com/citations?user=6QAMbWYAAAAJ';
export const profileUrls = [
  'https://www.linkedin.com/in/neginrajabi/',
  instagramUrl,
  scholarUrl,
  'https://t.me/Rbrb_10',
];
const escape = text => String(text).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const decode = text => text.replace(/&(?:amp|quot|#39|lt|gt);/g, entity => ({ '&amp;': '&', '&quot;': '"', '&#39;': "'", '&lt;': '<', '&gt;': '>' })[entity]);
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`, 'i'))?.[2];

export function pageInfo(pathname, html = '') {
  const lang = pathname.startsWith('/fa/') ? 'fa' : pathname.startsWith('/en/') ? 'en' : html.match(/<html[^>]+lang=["'](en|fa)["']/i)?.[1] || 'en';
  const slug = pathname.match(/\/work\/([^/]+)\//)?.[1];
  const project = slug ? projects.find(item => item.slug === slug) || studioOnly.find(item => item.slug === slug) : null;
  if (slug && !project) throw new Error(`Unknown study: ${slug}`);
  return { lang, project, canonical: `${origin}/${lang}/${project ? `work/${project.slug}/` : ''}` };
}

export const pagePaths = ['/', '/en/', '/fa/', ...['en', 'fa'].flatMap(lang => projects.map(project => `/${lang}/work/${project.slug}/`)), ...projects.map(project => `/work/${project.slug}/`)];
export const canonicalPaths = pagePaths.filter(path => path.startsWith('/en/') || path.startsWith('/fa/'));
export const studioPaths = ['en', 'fa'].flatMap(lang => studioOnly.map(project => `/${lang}/work/${project.slug}/`));

export function enhancePage(html, pathname) {
  const { lang, project, canonical } = pageInfo(pathname, html);
  const existingTitle = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  const descriptionTag = (html.match(/<meta\b[^>]*>/gi) || []).find(tag => attr(tag, 'name')?.toLowerCase() === 'description');
  const title = project
    ? existingTitle || `${project.name} — Negin Rajabi`
    : lang === 'fa' ? 'نگین رجبی | طراح محصول و UI/UX — Negin Rajabi' : 'Negin Rajabi — Product & UI/UX Designer';
  const description = project ? decode(attr(descriptionTag || '', 'content') || project[lang].description) : lang === 'fa'
    ? 'پورتفولیوی نگین رجبی، طراح محصول و UI/UX با پیشینه توسعه فرانت‌اند؛ مطالعات موردی طراحی محصولات B2B، سیستم‌های مالی و دیزاین سیستم‌ها.'
    : 'Negin Rajabi is a product and UI/UX designer with a front-end background. Explore case studies in B2B platforms, financial workflows, and design systems.';
  // Wide cards made for link previews: the project's cover, or the home card.
  const image = `${origin}/assets/og/${project ? `${project.slug}-${lang}` : 'home'}.jpg`;
  const person = {
    '@type': 'Person', '@id': `${origin}/#person`, name: 'Negin Rajabi',
    alternateName: ['نگین رجبی', 'Rbuixd'], url: `${origin}/`, jobTitle: 'Product Designer',
    image: `${origin}/assets/negin.png`, sameAs: profileUrls,
    description: copy.en.description,
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'K. N. Toosi University of Technology' },
  };
  const webpage = {
    '@type': project ? 'WebPage' : 'ProfilePage', '@id': `${canonical}#webpage`, url: canonical,
    name: title, description, inLanguage: lang, isPartOf: { '@id': `${origin}/#website` },
    ...(project ? { author: { '@id': person['@id'] }, breadcrumb: { '@id': `${canonical}#breadcrumb` } } : { mainEntity: { '@id': person['@id'] } }),
  };
  const graph = [person, { '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`, name: 'Negin Rajabi', inLanguage: ['en', 'fa'], publisher: { '@id': person['@id'] } }, webpage];
  if (project) graph.push({ '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`, itemListElement: [
    { '@type': 'ListItem', position: 1, name: copy[lang].name, item: `${origin}/${lang}/` },
    { '@type': 'ListItem', position: 2, name: project.name, item: canonical },
  ] });
  const metadata = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    '<meta name="author" content="Negin Rajabi">',
    `<link rel="canonical" href="${canonical}">`,
    ...['en', 'fa'].map(locale => `<link rel="alternate" hreflang="${locale}" href="${origin}/${locale}/${project ? `work/${project.slug}/` : ''}">`),
    `<link rel="alternate" hreflang="x-default" href="${origin}/en/${project ? `work/${project.slug}/` : ''}">`,
    ...Object.entries({ title, description, type: 'website', url: canonical, site_name: 'Negin Rajabi', locale: lang === 'fa' ? 'fa_IR' : 'en_US', image, 'image:width': 1200, 'image:height': project ? 675 : 630, 'image:alt': project ? `${project.name} — Negin Rajabi` : 'Negin Rajabi, product designer' }).map(([key, value]) => `<meta property="og:${key}" content="${escape(value)}">`),
    ...Object.entries({ card: 'summary_large_image', title, description, image, 'image:alt': project ? `${project.name} — Negin Rajabi` : 'Negin Rajabi, product designer' }).map(([key, value]) => `<meta name="twitter:${key}" content="${escape(value)}">`),
    ...profileUrls.map(url => `<link rel="me" href="${url}">`),
    `<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': graph })}</script>`,
  ].join('\n');
  return html.replace(/<head\b[^>]*>([\s\S]*?)<\/head>/i, (head, contents) => {
    const cleaned = contents.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '')
      .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<(?:meta|link)\b[^>]*>/gi, tag => {
        const name = attr(tag, 'name')?.toLowerCase();
        const property = attr(tag, 'property')?.toLowerCase();
        const rel = attr(tag, 'rel')?.toLowerCase();
        return ['description', 'robots', 'author'].includes(name) || name?.startsWith('twitter:') || property?.startsWith('og:') || ['canonical', 'me'].includes(rel) || (rel === 'alternate' && attr(tag, 'hreflang')) ? '' : tag;
      }).trim();
    return `<head>${cleaned}\n${metadata}</head>`;
  });
}

export function renderSitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalPaths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}\n</urlset>\n`;
}
export const robots = `User-agent: *\nAllow: /\nDisallow: /cgi-bin/\n\nSitemap: ${origin}/sitemap.xml\n`;
