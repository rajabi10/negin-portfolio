import { mkdir, cp, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { renderPage } from '../src/render.mjs';
import { projects } from '../src/content.mjs';

const output = fileURLToPath(new URL('../dist/', import.meta.url));
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL('../public/', import.meta.url), output, { recursive: true });
await writeFile(`${output}/index.html`, renderPage());
for (const lang of ['en', 'fa']) {
  await mkdir(`${output}/${lang}`, { recursive: true });
  await writeFile(`${output}/${lang}/index.html`, renderPage({ lang, root: '../' }));
  for (const project of projects) {
    const directory = `${output}/${lang}/work/${project.slug}`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}/index.html`, renderPage({ lang, project, root: '../../../' }));
  }
}
for (const project of projects) {
  const directory = `${output}/work/${project.slug}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/index.html`, renderPage({ lang: project.slug === 'coursera' ? 'en' : 'fa', project, root: '../../' }));
}
console.log(`Built ${1 + 2 * (1 + projects.length) + projects.length} static pages in dist/`);
