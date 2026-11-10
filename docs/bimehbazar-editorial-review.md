# Bimeh Bazar: content, evidence, and reading hierarchy

## Current presentation

The English case centers the user finding Negin confirmed: offer cards felt cluttered and important information was hard to find. The team therefore focused on reorganizing card information. The main page covers the finding, three design proposals, priorities, and reflection.

The visible main-page copy was reduced from 1,085 to 324 words, counting headings, labels, and team names but excluding dialogs, templates, and no-JavaScript fallback text. Paragraphs use 16px text and follow the shared site frame. A visual finding-to-design summary, numbered decisions, and homepage work-card badges break up the reading. The status badges state Concept proposal, Not implemented, and Not usability-tested.

All five names link to their original LinkedIn profiles. The numbered team label is removed from the English page; the heading is simply The team.

## Evidence stays available

Eleven evidence views restore the original material without expanding the main story:

- Brief, illustrative journey, initial assumptions, and research approach.
- Stakeholder and user interview guide.
- Interview notes and research themes.
- Online-comment excerpts.
- Problem statement, behavioral framing, and ideation questions.
- Competitor review.
- Prioritization and early sketches.
- Proposed filter screens.
- Reflection and next steps.
- Original Offer page and detail.
- Full proposed Offer page.

Each view includes a short explanation and the original artwork. Images can be enlarged and panned within the view. On wider screens the view is a dialog; at 700 CSS pixels or below it is a bottom sheet. A plain X closes it, with an accessible Close evidence label. Escape and the backdrop also dismiss it. Keyboard focus cycles through its controls and returns to the opener. The main page stays in place.

Templates keep evidence images out of the initial download. Opening a view loads its images. The evidence script serves both languages with localized image controls. A small no-JavaScript fallback supplies direct evidence links.

## What this demonstrates

The strongest material is the connection between interviews and a concrete design priority, plus Negin’s contribution to research, ideas, screens, and competitor review within an eight-hour team challenge. Stakeholder questions show an attempt to clarify the conversion brief before designing. The questions cover conversion stages, the expected action, baseline and target, measurement, and purchase volume versus value. User questions cover actual purchases, channel choice, and ranked selection criteria.

The compact case lets a reviewer understand the direction quickly and inspect the supporting work on demand. It complements Porsanto’s financial-workflow story with research synthesis and collaboration.

## Evidence boundaries

Negin confirmed the clutter/information-finding problem, her contribution, the eight-hour challenge, positive feedback from product-team employees, no implementation, and no usability testing. The original guide supplies questions rather than stakeholder answers or metric values.

The four-interview count, other research themes, competitor names, prioritization, and screen details come from the previous case and original artifacts. Retained boards are historical working artifacts: their hypotheses about clarity, tags, or conversion are not measured competitor outcomes. The brief’s journey is illustrative; the behavioral groupings are working models.

The Compare action is an entry point; a full comparison journey still needs evaluation. The reflection and proposed comprehension tasks describe future work. The case does not claim a conversion lift, a formal award, adoption, or sole ownership of the team’s decisions.

Both English and Persian now share this focused presentation and evidence behavior. See `bilingual-case-study-update.md` for localization and the current upload package.

## Validation and upload

The rendering/localization suite and build pass. All eleven evidence views were opened and closed in the browser; their images, viewport fit, keyboard behavior, zoom, and page overflow were checked. Mobile bottom-sheet anchoring, icon-only close, image panning, and both themes were reviewed.

The v3 cPanel archive contains en/work/bimehbazar/index.html and bimehbazar-evidence.js. It uses the existing study assets. Back up the corresponding current files, then upload and extract the archive in public_html. Reload the live page afterward. No server configuration or DNS changes are part of this update.
