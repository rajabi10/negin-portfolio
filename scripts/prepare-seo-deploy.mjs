import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { enhancePage, pagePaths, renderSitemap, robots, origin } from '../src/seo.mjs';

// Live pages include approved edits that have not been ported to the older renderer.
// Preserve their bodies and assets; deploy only metadata and discovery changes.
const output = resolve('output/seo-deploy');
const backup = resolve('output/seo-before');
await mkdir(output, { recursive: true });
await mkdir(backup, { recursive: true });
const manifest = [];
for (const path of pagePaths) {
  const response = await fetch(`${origin}${path}`, { redirect: 'error' });
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
  const html = await response.text();
  if (!/<html\b/i.test(html) || !/<head\b/i.test(html) || !/<body\b/i.test(html)) throw new Error(`Invalid page: ${path}`);
  const updated = enhancePage(html, path);
  if (html.slice(html.indexOf('<body')) !== updated.slice(updated.indexOf('<body'))) throw new Error(`Body changed: ${path}`);
  const file = path === '/' ? 'index.html' : `${path.slice(1)}index.html`;
  for (const directory of [output, backup]) await mkdir(dirname(resolve(directory, file)), { recursive: true });
  await writeFile(resolve(backup, file), html, { mode: 0o644 });
  await writeFile(resolve(output, file), updated, { mode: 0o644 });
  manifest.push({ path, before: createHash('sha256').update(html).digest('hex'), after: createHash('sha256').update(updated).digest('hex') });
}
const rules = await readFile(new URL('../public/.htaccess', import.meta.url), 'utf8');
await writeFile(resolve(output, '.htaccess'), rules, { mode: 0o644 });
await writeFile(resolve(output, 'robots.txt'), robots, { mode: 0o644 });
await writeFile(resolve(output, 'sitemap.xml'), renderSitemap(), { mode: 0o644 });
await writeFile(resolve('output/seo-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`Prepared SEO-only patch for ${manifest.length} live pages; original bodies preserved.`);
