import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderPage, escapeHtml } from '../src/render.mjs';
import { projects, copy } from '../src/content.mjs';
import { readFileSync } from 'node:fs';
import { studySourceLanguage, hasNativePage } from '../src/case-study.mjs';

test('English and Persian render complete, crawlable content with matching project routes', () => {
  for (const lang of ['en', 'fa']) {
    const html = renderPage({ lang, root: '../' });
    assert.ok(html.includes(`lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}"`));
    assert.ok(html.includes(copy[lang].aboutRoles[0].bio));
    assert.ok(html.includes('class="role-inline"'));
    for (const project of projects) assert.ok(html.includes(`../${lang}/work/${project.slug}/`));
    assert.ok(!html.includes('undefined'));
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  }
});
test('all local studies preserve their complete original text and native language navigation', () => {
  for (const lang of ['en', 'fa']) {
    for (const project of projects) {
      if (hasNativePage(project.slug, lang)) continue;
      const html = renderPage({ lang, project, root: '../../../' });
      const other = lang === 'en' ? 'fa' : 'en';
      assert.ok(html.includes(`../../../${other}/work/${project.slug}/`));
      const texts = JSON.parse(readFileSync(new URL(`../src/case-studies/${project.slug}.text.json`, import.meta.url)));
      const originalLang = studySourceLanguage(project.slug);
      const translated = lang !== originalLang;
      const translations = translated ? JSON.parse(readFileSync(new URL(`../src/case-studies/${project.slug}.${lang}.json`, import.meta.url))) : {};
      const content = readFileSync(new URL(`../src/case-studies/${project.slug}.body.html`, import.meta.url), 'utf8');
      const retained = new Set([...content.matchAll(/__TEXT_([a-f0-9]+)__/g)].map(match => match[1]));
      for (const [key, original] of Object.entries(texts)) {
        if (!retained.has(key)) continue;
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
  assert.ok(html.includes('class="cv-link3"'));
  assert.ok(html.includes('Pause animations'));
  const pdf = readFileSync(new URL('../public/assets/negin-rajabi-cv.pdf', import.meta.url));
  assert.equal(pdf.subarray(0,4).toString(), '%PDF');
});
test('content is escaped for HTML attributes and unsupported languages are rejected', () => {
  assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;');
  assert.throws(() => renderPage({ lang: 'de' }), /Unsupported language/);
});

test('study pages share the homepage header and footer, with local breadcrumbs and current Telegram', () => {
  for (const lang of ['en','fa']) for (const project of projects) {
    const html=renderPage({lang,project,root:'../../../'});
    assert.equal((html.match(/<header /g)||[]).length,1);
    assert.equal((html.match(/<footer /g)||[]).length,1);
    assert.ok(html.includes('class="study-breadcrumb wrap"'));
    assert.ok(html.includes('t.me/Rbrb_10'));
    assert.ok(!html.includes('t.me/rajabi_10'));
    assert.ok(!html.includes('case-toolbar'));
    assert.ok(!html.includes('neginrajabi.framer.website/blog'));
    if(lang==='en') assert.ok(!/Tir 1403|Mehr 1403|Azar 1403|Khordad 1403/.test(html));
  }
  const story=renderPage({lang:'fa',project:projects.find(p=>p.slug==='porsanto'),root:'../../../'});
  assert.ok(story.includes('data-story-scroll'));
  assert.equal((story.match(/class="research-quote"/g)||[]).length,3);
});

test('review corrections keep motion out of the header and summarize allocation without losing approval rules', () => {
  for (const lang of ['en','fa']) {
    const p=renderPage({lang,project:projects.find(p=>p.slug==='porsanto'),root:'../../../'});
    const header=p.match(/<header class="site-header"[\s\S]*?<\/header>/)[0];
    assert.ok(!header.includes('motion-toggle'));
    assert.ok(!/__ALLOCATION_|__MATRIX_|__STUDY_CLOSING__|__GOLD_TEAM__/.test(p));
    if(lang==='fa') assert.ok(p.includes('class="allocation-copy"'));
    if(lang==='en') {
      assert.ok(p.includes('one-time code'));
      assert.ok(p.includes('non-withdrawable'));
      assert.ok(p.includes('weight from 1 to 10'));
    }
    const h=renderPage({lang,project:projects.find(p=>p.slug==='hesabdari'),root:'../../../'});
    assert.ok(!h.includes('Thank you for your time'));
  }
  const gold=renderPage({lang:'en',project:projects.find(p=>p.slug==='goldtravel'),root:'../../../'});
  assert.ok(gold.includes('Mahsa Motarjemi and Negin Rajabi'));
  assert.ok(gold.includes('Spacing'));
  assert.ok(gold.includes('GOLD TRAVEL'));
  assert.ok(!gold.includes('>GOLD tRAVEL<'));
});

test('Bimeh Bazar study is local, bilingual and keeps its team credits', () => {
  const project = projects.find(p => p.slug === 'bimehbazar');
  assert.ok(project);
  for (const lang of ['en', 'fa']) {
    const html = renderPage({ lang, project, root: '../../../' });
    assert.ok(html.includes(lang === 'en' ? '../../../assets/cases/bimehbazar/after-page.webp' : '../../../assets/cases/bimehbazar/cover.webp'));
    if (lang === 'en') {
      assert.ok(html.includes('Eight-hour team design challenge'));
      assert.ok(html.includes('<li>Not implemented</li>'));
      assert.ok(html.includes('<li>Not usability-tested</li>'));
      assert.ok(!html.includes('Team 9'));
      assert.ok(html.includes('bb-evidence-dialog'));
      assert.ok(html.includes('bimehbazar-evidence.js'));
      assert.ok(!html.includes('Improving the conversion rate'));
    }
    assert.ok(!html.includes('animaapp.com'));
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    for (const name of ['Negin Rajabi', 'Mahsa Qarebaqi', 'Zahra Sangtarash', 'Sahel Maleki', 'Ava Sadeghian']) assert.ok(html.includes(name));
  }
  assert.ok(renderPage({ lang: 'fa', project, root: '../../../' }).includes('بیمه‌بازار'));
  const home = renderPage({ lang: 'en', root: '../' });
  assert.ok(home.includes('../en/work/bimehbazar/'));
  assert.ok(home.includes('bimehbazar-screen.png'));
});

test('English Porsanto is the native responsive study while Persian keeps the original', () => {
  const project = projects.find(p => p.slug === 'porsanto');
  const en = renderPage({ lang: 'en', project, root: '../../../' });
  assert.ok(en.includes('class="pe-study"'));
  assert.ok(en.includes('Separating commission allocation from payment release'));
  assert.ok(en.includes('../../../assets/cases/porsanto-en/screen-allocation.png') || en.includes('../../../assets/cases/porsanto-en/screen-allocation.webp'));
  assert.ok(en.includes('../../../fa/work/porsanto/'));
  assert.equal((en.match(/<h1[ >]/g) || []).length, 1);
  assert.ok(!en.includes('__ROOT__') && !en.includes('framer-'));
  for (const text of ['Mahsa Motarjemi', 'Ofoogh Daro', 'Not launched because of insufficient funding', 'These are next steps, rather than completed testing']) assert.ok(en.includes(text), text);
  assert.ok(!en.includes('we ran usability tests') && !en.includes('Key Feedback'));
  const fa = renderPage({ lang: 'fa', project, root: '../../../' });
  assert.ok(!fa.includes('pe-study'));
  assert.ok(fa.includes('../../../assets/cases/'));
});

test('English Hesab.Link is the native responsive study while Persian keeps the original', () => {
  const project = projects.find(p => p.slug === 'hesabdari');
  const en = renderPage({ lang: 'en', project, root: '../../../' });
  assert.ok(en.includes('class="he-study"'));
  assert.ok(en.includes('Redesigning the user experience to reduce churn in accounting software'));
  assert.equal((en.match(/<h1[ >]/g) || []).length, 1);
  assert.ok(!en.includes('__ROOT__') && !en.includes('framer-'));
  for (const text of ['Mahsa Motarjami', 'How might we', 'Thanks', 'For Your Time', 'assets/cases/hesabdari-en/hero-phone.webp']) assert.ok(en.includes(text), text);
  const fa = renderPage({ lang: 'fa', project, root: '../../../' });
  assert.ok(!fa.includes('he-study'));
});

test('case study heroes carry no eyebrow label and the breadcrumb hides on small screens', () => {
  const en = renderPage({ lang: 'en', project: projects.find(p => p.slug === 'porsanto'), root: '../../../' });
  assert.ok(!en.includes('UI/UX case study · Commission management'));
  assert.ok(en.includes('aria-label="Case study sections"'));
  const bb = renderPage({ lang: 'en', project: projects.find(p => p.slug === 'bimehbazar'), root: '../../../' });
  assert.ok(!/bb-hero">\s*<p class="bb-eyebrow"/.test(bb));
  const css = readFileSync(new URL('../public/case-study.css', import.meta.url), 'utf8');
  assert.ok(css.includes('.study-breadcrumb{display:none}'));
});
