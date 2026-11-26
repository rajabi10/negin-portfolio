# Negin Rajabi — Portfolio

A bilingual English/Persian product design portfolio using Negin’s original Framer design system with her soft-blue (#b6dfed), navy (#002941), and coral (#fd6e6e) palette.

## Run locally

Requires Node.js 22 or newer. There are no third-party runtime or build dependencies.

```sh
npm run dev
```

Open http://127.0.0.1:43187. Set `PORT` to use another port. Run `npm test` for content-preservation and localization checks; `npm run build` generates the static site in `dist/`.

## Structure

- `src/content.mjs`: English and Persian copy, project records, source links.
- `src/render.mjs`: shared page templates.
- `src/case-study.mjs`: standalone case-study rendering and locale selection.
- `src/case-studies/`: preserved responsive markup, original CSS, complete source text, and translations keyed to source text hashes.
- `public/`: styles, theme controls, and assets from Negin’s public portfolio.
- `scripts/`: static build and local preview server.
- `tests/`: rendering and bilingual route checks.

The build produces 18 pages: an English entry page, `/en/` and `/fa/` homepages, all five studies in each language, and the five `/work/...` URLs in their original language. Language switching preserves the selected project. Homepage theme and motion preferences persist when browser storage is available.

## Migration status

Implemented: original green availability pulse, animated scroll cue, Lato typography, monogram, grain texture, blue light, round social controls, full-width project panels, hover/focus feedback, motion pause control, reduced-motion support, bilingual homepage, and full native case studies.

The four Framer case studies preserve the original responsive compositions and original-language text. Counterpart translations use the same structure; original artwork and embedded diagram labels remain unchanged. All study images and fonts are local, and Framer runtime/tracking scripts are removed. The small navigation bar adds local portfolio, CV, and language links. Tests check every source or translated text node, including sections near the end of each study.

The English Porsanto (`src/case-studies/porsanto-en.*`, Figma node 959:11204) and English Hesab.Link (`src/case-studies/hesabdari-en.*`, node 965:17538) pages are native, responsive rebuilds of the English Figma designs; the Persian pages keep the migrated Framer originals. On phones the Porsanto storyboard pins and moves sideways as the page scrolls. `src/case-study.mjs` lists such per-language native pages in `nativePages`. Its artwork, exported from Figma with the dark frame background removed, is in `public/assets/cases/porsanto-en/`.

The Bimeh Bazar study (`src/case-studies/bimehbazar.*`) was rebuilt natively from the team's Anima/Figma export: a responsive page with English source text and a Persian translation. Its artwork was trimmed, placed on a light background and converted to WebP in `public/assets/cases/bimehbazar/`; text inside the original artwork stays in English.

Career history, skills, education, contact email, and the downloadable PDF use Negin’s new supplied CV. Translations are drafts for Negin’s review. Nikigram and Talacity remain upcoming. The blog has not been migrated.

`scripts/import-case-studies.py` is the one-time source migration helper. It reads downloaded HTML from ignored `source/framer/`, preserves layout styles and text nodes, rewrites local routes, and downloads local assets. Re-running it intentionally refreshes the originals; translation files should be checked against any changed source hashes afterward. Normal builds do not use Python, the network, or Framer.

## Hosting

The GitHub repository is private, per Negin’s preference. GitHub Actions validates pushes and pull requests; the obsolete Pages deployment workflow was removed. Production targets Negin’s Parspack cPanel hosting for neginrajabi.com, with `public_html` as the document root. Canonical, hreflang, and social image URLs use that domain.

Deploy the contents of `dist/` into the web root after backing up existing files. `deployment/cpanel.htaccess` replaces the previous root-only Framer redirect after the upload is extracted. Leave existing subdomain directories, email, and SSL challenge files intact. The ignored `output/negin-portfolio-static.zip` contains the portable build, without Git metadata or private source history.

A separate Sites review deployment remains private and is tracked by `.openai/hosting.json`; it is not the production host. No DNS changes are required for the existing Parspack document root.

## Content and assets

Portfolio copy and imagery belong to Negin Rajabi and the respective project owners. This repository does not grant permission to reuse them. Reference-site imagery, code, and personal content are not included.

Case-study layout corrections: run `python3 scripts/prepare-study-layouts.py` after changing the original study markup. This produces tracked `*.body.html` content fragments, excluding old navigation/footer variants and adapting Porsanto's fixed illustration text to flexible layouts. The original `*.html` source remains intact. Shared site chrome is rendered by `src/chrome.mjs`.


### Search indexing and SEO-only deployments

`src/seo.mjs` owns canonical URLs, bilingual alternates, social metadata, and Person/ProfilePage structured data. Instagram is `https://www.instagram.com/rbuixd/` (display handle `Rbuixd`). The build generates `robots.txt` and a sitemap containing only the 12 canonical English/Persian routes; duplicate root and legacy URLs point to their language counterpart. Preview pages receive an HTTP `X-Robots-Tag: noindex, follow` via `.htaccess`, while remaining crawlable so search engines can read that directive.

The live site contains approved November 10–11 page edits that are newer than the historical renderer. For metadata-only work, run `npm run prepare:seo` rather than overwriting production with an older full build. It downloads each current public page, keeps a local backup in ignored `output/seo-before/`, verifies that everything from `<body` onward is unchanged, and writes the patch to `output/seo-deploy/`. Compare fresh live checksums with `output/seo-manifest.json` before deploying so concurrent edits are not lost. Upload only that patch, preserving assets and the current design. Full design deployments must reconcile these live edits first.

After deployment, verify the domain in Google Search Console, submit `https://neginrajabi.com/sitemap.xml`, and request indexing for `/en/` and `/fa/`. No verification token is invented or stored in source. Search engines decide whether and when to index or rank the pages. Instagram profile visibility also depends on the Instagram account's own public/profile/search settings and cannot be guaranteed by this website's code.


Google Search Console URL-prefix ownership for `https://neginrajabi.com/` was verified on 2026-11-26 using `public/googleb0ccdc03c53e69c2.html`. Keep this public verification file in every full build to retain ownership. The sitemap was submitted and Google reported successful processing with 12 discovered pages. Indexing/rankings remain Google's decision; sitemap discovery is not confirmation that pages are indexed.


The Person identity links Google Scholar profile `6QAMbWYAAAAJ`, found through the signed-in Google Scholar “My profile” link for Negin's account, alongside Instagram `rbuixd` and LinkedIn `neginrajabi`. The university affiliation comes from the supplied CV. Do not add other people with the same name, invent publication/achievement claims, or treat structured data as a guarantee of ranking. Google accepted manual indexing requests only when their Search Console success dialogs were observed.

### Experience updates

The Experience copy in `src/content.mjs` was reconciled with the supplied November 26 CV, including 3gaam as the earlier employer. Website descriptions are concise adaptations; they introduce no outcome metrics. `node scripts/prepare-experience-deploy.mjs` patches only the Experience section of the current root, English, and Persian homepages, saving backups and checksums under ignored `output/experience-*`. Upload only those three patched pages; check the live checksums against the manifest before replacing them.
