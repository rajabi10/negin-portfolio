# Persian case-study update

Porsanto and Bimeh Bazar now render the same focused structure in English and Persian. Their native HTML and CSS are shared. Persian dictionaries translate main copy, evidence explanations, captions, image alternatives, accessible labels, and template titles. Rendering rejects missing translations. The two evidence controllers localize zoom and fit labels from the document language.

The Persian summaries on the homepage now reflect the current scope, contribution, and unimplemented status. The language switch preserves the selected project. The language-neutral `/work/porsanto/` and `/work/bimehbazar/` routes render the current Persian pages rather than the old studies.

RTL styling uses Vazirmatn, removes Latin heading tracking, allows more line height, reverses the horizontal finding arrow, and preserves unmirrored logos and original artwork. The five linked team names remain in their original Latin spelling. Original research boards retain their original language.

The evidence boundaries match English: Porsanto was not launched because of insufficient funding, with no unsupported completed-test claims. Bimeh Bazar was an eight-hour team concept, not implemented or usability-tested. Interview questions are distinguished from confirmed findings.

## Validation

All 11 rendering tests pass and all 18 pages build. Parity checks cover evidence triggers, template IDs, image assets, team links, localized controls, and both alias routes. All 18 Persian evidence views were opened and closed in the browser. Zoom, Escape dismissal, focus restoration, right-to-left text, and bottom-sheet anchoring were checked at the browser's narrow viewport (325 CSS pixels). Both pages had no horizontal document overflow.

Headings use the available study width rather than the former 24ch/27ch title caps. The main title scales from 30px to 40px, keeping all four English/Persian titles on one line at 1440 CSS pixels and wrapping naturally without overflow at 390 CSS pixels. Section headings also use their available width.

The studies now use the site’s shared `.wrap` container, including its responsive gutters. Hero copy, section paragraphs, decision explanations, workspace captions, and dialog introductions no longer have independent character-width caps. The before/after screenshots, headings, and captions share their comparison columns. Checks across both studies and languages at 390, 768, 1052, and 1440 CSS pixels confirmed matching header/content/footer frames and no horizontal document overflow.

## cPanel upload

`output/portfolio-layout-update.zip` contains the current root, English, and Persian homepages; both case studies in English and Persian; both language-neutral case aliases; both evidence controllers; and the three compact logos. Existing study images and global styles remain in use.

Upload the ZIP to `public_html`, extract there, and overwrite the matching files. The archive paths are relative to that directory. Reload the English and Persian case pages after extraction. No hosting configuration changes are needed. The local build and GitHub branch do not publish the live cPanel site automatically.
