import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderPage, escapeHtml } from '../src/render.mjs';
import { projects, copy } from '../src/content.mjs';
import { readFileSync } from 'node:fs';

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
test('all four local studies preserve their complete original text and native language navigation', () => {
  for (const lang of ['en', 'fa']) {
    for (const project of projects) {
      const html = renderPage({ lang, project, root: '../../../' });
      const other = lang === 'en' ? 'fa' : 'en';
      assert.ok(html.includes(`../../../${other}/work/${project.slug}/`));
      const texts = JSON.parse(readFileSync(new URL(`../src/case-studies/${project.slug}.text.json`, import.meta.url)));
      const originalLang = project.slug === 'coursera' ? 'en' : 'fa';
      const translated = lang !== originalLang;
      const translations = translated ? JSON.parse(readFileSync(new URL(`../src/case-studies/${project.slug}.${lang}.json`, import.meta.url))) : {};
      for (const [key, original] of Object.entries(texts)) {
        const text = translations[key] ?? original;
        if (text === 'Rbuixd@gmail.com') continue;
        assert.ok(html.includes(escapeHtml(text)), `Missing study text in ${project.slug}: ${text.slice(0,80)}`);
      }
      assert.ok(html.includes('../../../assets/cases/'));
      assert.ok(!html.includes(project.source));
      assert.ok(!html.includes('source-note'));
      assert.ok(!html.includes('events.framer.com'));
      assert.ok(!html.includes('framer.com/edit/'));
      assert.ok(!html.includes('type="module"'));
      assert.ok(!html.includes('https://framerusercontent.com/'));
      assert.ok(!html.includes('https://fonts.gstatic.com/'));
      assert.ok(!html.includes('__TEXT_'));
      const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), match => match[1]));
      for (const match of html.matchAll(/<use[^>]+(?:href|xlink:href)="#([^"]+)"/g)) {
        assert.ok(ids.has(match[1]), `Missing original vector artwork: ${match[1]}`);
      }
    }
  }
});
test('new CV is served locally and current roles replace outdated homepage history', () => {
  const html = renderPage({ root: '../' });
  assert.ok(html.includes('../assets/negin-rajabi-cv.pdf'));
  assert.ok(html.includes('Flooring Surgeons'));
  assert.ok(html.includes('Ronexer'));
  assert.ok(!html.includes('Nexa Pixel Studio'));
  assert.ok(html.includes('class="scroll-cue motion-loop"'));
  assert.ok(html.includes('Pause animations'));
  const pdf = readFileSync(new URL('../public/assets/negin-rajabi-cv.pdf', import.meta.url));
  assert.equal(pdf.subarray(0,4).toString(), '%PDF');
});
test('content is escaped for HTML attributes and unsupported languages are rejected', () => {
  assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;');
  assert.throws(() => renderPage({ lang: 'de' }), /Unsupported language/);
});
