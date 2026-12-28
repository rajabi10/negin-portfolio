# Portfolio design direction

Mode: Experience. Lead with Negin’s identity, then let actual project imagery carry the page.

Negin’s original Framer design system is the visual authority. The user rejected the initial interpretation based on Ali’s layout and explicitly requested her original green availability indicator, green accents, animated scroll cue, animations, and micro-interactions. Ali’s site is no longer the source of visual tokens.

ENERGY 2 / RHYTHM 2 / MOTION 2. Restore the compact portrait, single-line introduction, outlined monogram, circular social buttons, pill CV action, and full-width project panels. Case study content and responsive compositions are preserved from the originals, rather than restyled using a shared summary template.

## Tokens
- User-supplied palette: soft blue #b6dfed, midnight navy #002941, coral orange #fd6e6e.
- Dark theme: navy background, soft blue foreground; light theme reverses that pairing. Secondary surfaces and text derive from navy/soft blue. The primary pair measures 10.6:1 contrast.
- Coral carries hover strokes, interactive fills, focus feedback, and scroll motion. Coral fills use navy text (5.48:1). On the soft-blue light surface, small link text stays navy with coral underlining rather than using low-contrast coral text.
- Green #aafc81 remains the explicitly requested availability status. The light theme uses #28651c for readable status text. Its pulse stroke uses coral.
- The source grain and ambient blue light retain the Framer material; grain is reduced in light mode.
- English homepage: Lato, the original site's typeface. Original case-study fonts remain self-hosted with their native styles.
- Persian: IRANSansX by Fontiran (paid licence, file unchanged). Latin letters and digits inside Persian text use Lato.
- Content max: 1040px; mobile gutters: 20px; section space: 40–80px.
- Panel radius: 32px desktop, 28px phone, taken from the original card language. Circular social controls and pill CV actions intentionally match the source.

## Identity and interaction
Focal motion: the original availability pulse and traveling scroll stroke connect the introduction to the work below. A short entrance resolves the introductory text from a slight blur. Supporting feedback: social and CV actions illuminate on hover/focus; project preview artwork rises slightly and its bounded light follows the pointer. Experience rows use native details with a rotating disclosure arrow.

Budget and controls: no motion dependencies; bounded CSS transitions and native events. Persistent pause control, reduced-motion handling, and offscreen/hidden-page suspension stop nonessential loops. All content remains visible without JavaScript. Original case-study pages are standalone static documents and do not run Framer runtime or tracking scripts.

Translations replace text in the preserved source structure. English uses Lato and left-to-right paragraphs; Persian uses IRANSansX and right-to-left paragraphs where a counterpart was needed. Source artwork, diagrams, and typography specimens remain untouched.

The case-study navigation bar uses the new brand palette and persisted theme. Study-specific palettes remain the original designs as the user requested. A paused or reduced-motion page always shows fully readable text; loops have static alternatives.

## November 7 review corrections
The latest user feedback supersedes the earlier soft-blue foreground/background pairing: use opaque deep navy #001b2c with near-white text in dark mode, and a neutral #f5f7f8 light surface. Reserve soft blue #b6dfed for hover fills and feedback; coral keeps interactive strokes and animation accents. Remove the ambient blue wash and greatly reduce grain.

All case studies share the homepage header, footer, theme and motion controls. Source navigation, duplicated breadcrumbs, and Framer footer variants are excluded by scripts/prepare-study-layouts.py; original sources remain available. Study-specific screenshots and diagrams are retained. Porsanto's original Story Part was inspected in Framer: section-in-view scroll transform X 0 to -1190. Its coded equivalent uses a horizontal scene rail driven by vertical scroll on desktop; touch scrolling, arrow buttons, keyboard, pause, and reduced-motion provide alternatives. Original character art accompanies flexible copy rather than fixed speech bubbles. Interview quotes and credit-allocation explanations use normal document flow to accommodate English expansion. English timeline labels use Gregorian months and years.

Telegram: https://t.me/Rbrb_10 on every page.

## Annotated case-study review
Light Coursera insight cards use black ink; Hesab.Link's pale metadata and speech bubbles use navy ink in both themes. Porsanto's metadata gives more width to text and a smaller logo. Insight text boxes grow with translation, the English persona sits left, and numbered badges use black ink. The impact/effort ideas use flowing columns so labels cannot overlap long English copy. Credit allocation is summarized into five localized bullets in a panel matching credit release. Its closing reads “Thanks for watching.” Hesab.Link's feature chips wrap into a mobile stack, English outcome guide lines sit left, and its repeated closing is removed. Gold Travel has a single flowing designer credit, a complete Spacing label, and correctly cased/sized GOLD TRAVEL title. The pause control is retained in the footer, removed from every header, and reduced-motion remains supported.
