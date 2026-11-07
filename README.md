# Negin Rajabi — Portfolio

A bilingual English/Persian UI/UX portfolio rebuilt from Negin’s existing Framer portfolio, with visual direction informed by alinazari.tech.

## Run locally

Requires Node.js 22 or newer. There are no third-party runtime or build dependencies.

```sh
npm run dev
```

Open http://127.0.0.1:4173. Run `npm test` for rendering and localization checks; `npm run build` generates the static site in `dist/`.

## Structure

- `src/content.mjs`: English and Persian copy, project records, source links.
- `src/render.mjs`: shared page templates.
- `public/`: styles, theme controls, and assets from Negin’s public portfolio.
- `scripts/`: static build and local preview server.
- `tests/`: rendering and bilingual route checks.

The build produces an English entry page, `/en/` and `/fa/` homepages, and four project overview pages in each language. Language switching preserves the selected project. The theme preference persists when browser storage is available.

## Migration status

Implemented: responsive homepage, RTL Persian layout, English/Persian copy, original portrait and project artwork, work overview pages, experience, social links, CV link, and light/dark themes.

Full case study bodies have not been migrated yet. Overview pages clearly link to the existing Framer studies. The Persian text is a first translation for Negin’s review. Employment dates follow the current public homepage and need confirmation before launch. Nikigram and Talacity remain marked as upcoming. The existing blog has not been migrated.

## Hosting

Deploy the generated `dist/` folder to any static host. Paths are relative so the build also works under a GitHub Pages repository path. GitHub Actions validates every push and pull request. Pushes to main also publish a preview at https://rajabi10.github.io/negin-portfolio/. Connecting neginrajabi.com and adding final canonical/hreflang/social-image URLs should happen after the deployment destination is confirmed. No domain settings have been changed.

## Content and assets

Portfolio copy and imagery belong to Negin Rajabi and the respective project owners. This repository does not grant permission to reuse them. Reference-site imagery, code, and personal content are not included.
