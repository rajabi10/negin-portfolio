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

The build produces an English entry page, `/en/` and `/fa/` homepages, and all four complete case studies in each language. Language switching preserves the selected project. Homepage theme and motion preferences persist when browser storage is available.

## Migration status

Implemented: original green availability pulse, animated scroll cue, Lato typography, monogram, grain texture, blue light, round social controls, full-width project panels, hover/focus feedback, motion pause control, reduced-motion support, bilingual homepage, and full native case studies.

All four case studies preserve the original responsive compositions and original-language text. Counterpart translations use the same structure; original artwork and embedded diagram labels remain unchanged. All study images and fonts are local, and Framer runtime/tracking scripts are removed. The small navigation bar adds local portfolio, CV, and language links. Tests check every source or translated text node, including sections near the end of each study.

Career history, skills, education, contact email, and the downloadable PDF use Negin’s new supplied CV. Translations are drafts for Negin’s review. Nikigram and Talacity remain upcoming. The blog has not been migrated.

`scripts/import-case-studies.py` is the one-time source migration helper. It reads downloaded HTML from ignored `source/framer/`, preserves layout styles and text nodes, rewrites local routes, and downloads local assets. Re-running it intentionally refreshes the originals; translation files should be checked against any changed source hashes afterward. Normal builds do not use Python, the network, or Framer.

## Hosting

The GitHub repository is private, per Negin’s preference. GitHub Actions validates pushes and pull requests; the obsolete Pages deployment workflow was removed. The alternative preview host is Sites, configured in `.openai/hosting.json`. It uses a separate deployment checkout and source remote, keeping the GitHub repository private. Deploy the generated `dist/` folder to any static host if changing providers later. Connecting neginrajabi.com and adding final canonical/hreflang/social-image URLs remain launch steps. No domain settings have been changed.

## Content and assets

Portfolio copy and imagery belong to Negin Rajabi and the respective project owners. This repository does not grant permission to reuse them. Reference-site imagery, code, and personal content are not included.
