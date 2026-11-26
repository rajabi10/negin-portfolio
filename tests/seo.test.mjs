import { test } from 'node:test';
import assert from 'node:assert/strict';
import { enhancePage, renderSitemap, robots, pagePaths, canonicalPaths, pageInfo, profileUrls } from '../src/seo.mjs';
import { renderPage } from '../src/render.mjs';
import { projects } from '../src/content.mjs';

const schema = html => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
test('SEO markup preserves design content and is safe to apply repeatedly', () => {
  const body = '<body><h1>Actual case study</h1><script>window.role = "design";</script></body></html>';
  const html = '<html lang="en"><head><title>Current title</title><meta name="description" content="Current description"><link rel="canonical" href="old"><style>.case{color:navy}</style></head>' + body;
  const updated = enhancePage(html, '/en/work/porsanto/');
  assert.equal(updated.slice(updated.indexOf('<body')), body);
  assert.ok(updated.includes('<style>.case{color:navy}</style>'));
  assert.ok(updated.includes('<title>Current title</title>'));
  assert.equal(enhancePage(updated, '/en/work/porsanto/'), updated);
  assert.equal((updated.match(/rel="canonical"/g) || []).length, 1);
});
test('all language and legacy routes produce consistent canonical and identity metadata', () => {
  for (const path of pagePaths) {
    const legacyLang = path.includes('coursera') || path.includes('bimehbazar') ? 'en' : 'fa';
    const lang = path.startsWith('/fa/') ? 'fa' : path.startsWith('/work/') ? legacyLang : 'en';
    const project = projects.find(item => path.includes(`/work/${item.slug}/`));
    const html = enhancePage(renderPage({ lang, project }), path);
    const info = pageInfo(path, html);
    assert.ok(html.includes(`<link rel="canonical" href="${info.canonical}">`));
    for (const locale of ['en', 'fa', 'x-default']) assert.ok(html.includes(`hreflang="${locale}"`));
    assert.ok(!html.includes('/preview/'));
    const graph = schema(html)['@graph'];
    const person = graph.find(item => item['@type'] === 'Person');
    assert.equal(person.name, 'Negin Rajabi');
    assert.ok(person.alternateName.includes('نگین رجبی'));
    assert.ok(person.alternateName.includes('Rbuixd'));
    assert.deepEqual(person.sameAs, profileUrls);
    assert.ok(person.sameAs.includes('https://scholar.google.com/citations?user=6QAMbWYAAAAJ'));
    assert.equal(person.alumniOf.name, 'K. N. Toosi University of Technology');
    const page = graph.find(item => ['WebPage', 'ProfilePage'].includes(item['@type']));
    assert.equal(page.url, info.canonical);
    assert.equal(page.inLanguage, lang);
  }
});
test('sitemap lists only canonical production pages and robots advertises it', () => {
  const xml = renderSitemap();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.equal(urls.length, 12);
  assert.equal(new Set(urls).size, urls.length);
  assert.deepEqual(urls, canonicalPaths.map(path => `https://neginrajabi.com${path}`));
  assert.ok(!xml.includes('/preview/'));
  assert.ok(robots.includes('Sitemap: https://neginrajabi.com/sitemap.xml'));
  assert.ok(!robots.includes('Disallow: /\n'));
});
