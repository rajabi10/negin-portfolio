import { mkdir, cp, writeFile, rm, readdir, chmod } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { renderPage, renderOriginalStudy } from '../src/render.mjs';
import { projects } from '../src/content.mjs';
import { enhancePage, renderSitemap, robots } from '../src/seo.mjs';

const output = fileURLToPath(new URL('../dist/', import.meta.url));
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL('../public/', import.meta.url), output, { recursive: true });
await writeFile(`${output}/index.html`, enhancePage(renderPage(), '/'));
for (const lang of ['en', 'fa']) {
  await mkdir(`${output}/${lang}`, { recursive: true });
  await writeFile(`${output}/${lang}/index.html`, enhancePage(renderPage({ lang, root: '../' }), `/${lang}/`));
  for (const project of projects) {
    const directory = `${output}/${lang}/work/${project.slug}`;
    await mkdir(directory, { recursive: true });
    await mkdir(`${directory}/original`, { recursive: true });
    const original = renderOriginalStudy({ lang, project });
    await writeFile(`${directory}/original/index.html`, original);
    await writeFile(`${directory}/index.html`, enhancePage(renderPage({ lang, project, root: '../../../' }), `/${lang}/work/${project.slug}/`));
  }
}
for (const project of projects) {
  const directory = `${output}/work/${project.slug}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/index.html`, enhancePage(renderPage({ lang: project.slug === 'coursera' ? 'en' : 'fa', project, root: '../../' }), `/work/${project.slug}/`));
}
await writeFile(`${output}/sitemap.xml`, renderSitemap());
await writeFile(`${output}/robots.txt`, robots);

// Archives preserve local file modes; public assets must be readable by the web server.
async function setPublicPermissions(directory) {
  await chmod(directory, 0o755);
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) await setPublicPermissions(path);
    else if (entry.isFile()) await chmod(path, 0o644);
  }
}
await setPublicPermissions(output);
console.log(`Built ${3 + 5 * projects.length} static pages in dist/`);
