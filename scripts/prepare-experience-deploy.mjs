import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { renderPage } from '../src/render.mjs';

// Patch current pages because production includes approved edits beyond the renderer.
const section = /<section\b[^>]*\bid="experience"[\s\S]*?<\/section>/g;
const manifest = [];
for (const [path, lang] of [['/', 'en'], ['/en/', 'en'], ['/fa/', 'fa']]) {
  const response = await fetch(`https://neginrajabi.com${path}`, { redirect: 'error', cache: 'no-store' });
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
  const before = await response.text();
  const matches = [...before.matchAll(section)];
  if (matches.length !== 1) throw new Error(`${path}: expected one Experience section`);
  const replacement = renderPage({ lang }).match(section)?.[0];
  if (!replacement) throw new Error(`${lang}: no rendered Experience section`);
  const after = before.replace(section, () => replacement);
  if (before.replace(section, '') !== after.replace(section, '')) throw new Error(`${path}: unrelated content changed`);
  const file = path === '/' ? 'index.html' : `${lang}/index.html`;
  for (const [folder, html] of [['experience-before', before], ['experience-deploy', after]]) {
    const target = resolve('output', folder, file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html);
  }
  const sha = html => createHash('sha256').update(html).digest('hex');
  manifest.push({ path, before: sha(before), after: sha(after) });
}
await writeFile(resolve('output/experience-manifest.json'), JSON.stringify(manifest, null, 2));
console.log('Prepared three homepages; only Experience sections changed.');
