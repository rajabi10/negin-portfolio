import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderPage, escapeHtml } from '../src/render.mjs';
import { projects, copy } from '../src/content.mjs';

test('English and Persian render complete, crawlable content with matching project routes', () => {
  for (const lang of ['en', 'fa']) {
    const html = renderPage({ lang, root: '../' });
    assert.ok(html.includes(`lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}"`));
    assert.ok(html.includes(copy[lang].intro));
    for (const project of projects) assert.ok(html.includes(`../${lang}/work/${project.slug}/`));
    assert.ok(!html.includes('undefined'));
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  }
});
test('language switch preserves the selected project and all assets resolve from nested pages', () => {
  for (const lang of ['en', 'fa']) {
    for (const project of projects) {
      const html = renderPage({ lang, project, root: '../../../' });
      const other = lang === 'en' ? 'fa' : 'en';
      assert.ok(html.includes(`../../../${other}/work/${project.slug}/`));
      assert.ok(html.includes(`../../../assets/${project.image}`));
      assert.ok(html.includes(project.source));
      assert.ok(html.includes(copy[lang].sourceNote));
    }
  }
});
test('content is escaped for HTML attributes and unsupported languages are rejected', () => {
  assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;');
  assert.throws(() => renderPage({ lang: 'de' }), /Unsupported language/);
});
