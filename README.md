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

The English Porsanto (`src/case-studies/porsanto-en.*`, originally based on Figma node 959:11204) uses a concise allocation, approval, and release story with a visual workflow, status badges, and seven explained evidence views. `public/porsanto-evidence.js` provides desktop dialogs, mobile bottom sheets, and image zoom. Negin’s ownership, Mahsa’s final UI refinement, and the funding constraint remain explicit; unsubstantiated testing claims stay excluded. Porsanto now shares its layout and evidence structure across English and Persian. The Persian copy, including evidence titles, captions, alternative text, and control labels, is in `src/case-studies/porsanto-en.fa.json`. English Hesab.Link (`src/case-studies/hesabdari-en.*`, node 965:17538) pages are native, responsive rebuilds of the English Figma designs; the Persian pages keep the migrated Framer originals. The focused English Porsanto page uses normal document flow, in-page navigation, and expandable supporting context. `src/case-study.mjs` lists such per-language native pages in `nativePages`. Its artwork, exported from Figma with the dark frame background removed, is in `public/assets/cases/porsanto-en/`.

The English Bimeh Bazar study (`src/case-studies/bimehbazar-en.*`) uses a compact main story for the eight-hour team challenge, with original research and design artifacts available in explained evidence views. `public/bimehbazar-evidence.js` opens desktop dialogs and mobile bottom sheets, with image zoom, keyboard dismissal, and focus restoration. The page uses the homepage work-card badges, preserves all five LinkedIn credits, and distinguishes design proposals from validated outcomes. The Persian Bimeh Bazar page uses the same focused markup and CSS with translations in `src/case-studies/bimehbazar-en.fa.json`. Both locales preserve the team links, status boundaries, and evidence panels. Missing Persian text causes rendering to fail so additions cannot silently ship untranslated. Its artwork was trimmed, placed on a light background and converted to WebP in `public/assets/cases/bimehbazar/`; text inside the original artwork stays in English.

Career history, skills, education, contact email, and the downloadable PDF use Negin’s new supplied CV. Translations are drafts for Negin’s review. Nikigram and Talacity remain upcoming. The blog has not been migrated.

`scripts/import-case-studies.py` is the one-time source migration helper. It reads downloaded HTML from ignored `source/framer/`, preserves layout styles and text nodes, rewrites local routes, and downloads local assets. Re-running it intentionally refreshes the originals; translation files should be checked against any changed source hashes afterward. Normal builds do not use Python, the network, or Framer.

## Hosting

The GitHub repository is private, per Negin’s preference. GitHub Actions validates pushes and pull requests; the obsolete Pages deployment workflow was removed. Production targets Negin’s Parspack cPanel hosting for neginrajabi.com, with `public_html` as the document root. Canonical, hreflang, and social image URLs use that domain.

Deploy the contents of `dist/` into the web root after backing up existing files. `deployment/cpanel.htaccess` replaces the previous root-only Framer redirect after the upload is extracted. Leave existing subdomain directories, email, and SSL challenge files intact. The ignored `output/negin-portfolio-static.zip` contains the portable build, without Git metadata or private source history.

A separate Sites review deployment remains private and is tracked by `.openai/hosting.json`; it is not the production host. No DNS changes are required for the existing Parspack document root.

## Content and assets

Portfolio copy and imagery belong to Negin Rajabi and the respective project owners. This repository does not grant permission to reuse them. Reference-site imagery, code, and personal content are not included.

Case-study layout corrections: run `python3 scripts/prepare-study-layouts.py` after changing the original study markup. This produces tracked `*.body.html` content fragments, excluding old navigation/footer variants and adapting Porsanto's fixed illustration text to flexible layouts. The original `*.html` source remains intact. Shared site chrome is rendered by `src/chrome.mjs`.

The Persian homepage summaries and `/work/porsanto/` and `/work/bimehbazar/` aliases also use the current content. RTL adjustments preserve reading order, reverse the horizontal finding arrow, and keep logos and original artwork unmirrored. Original project boards retain their original language. See `docs/bilingual-case-study-update.md` for the current cPanel package.

The focused Porsanto and Bimeh Bazar pages use the same `.wrap` container as the header and footer. Paragraphs and decision text fill their assigned grid space; screenshot previews and captions share their comparison-column edges. The responsive container controls wrapping instead of separate character-width caps.
