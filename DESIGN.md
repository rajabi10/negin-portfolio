# Portfolio design direction

Mode: Experience. Lead with Negin’s identity, then let actual project imagery carry the page.

Negin’s original Framer design system is the visual authority. The user rejected the initial interpretation based on Ali’s layout and explicitly requested her original green availability indicator, green accents, animated scroll cue, animations, and micro-interactions. Ali’s site is no longer the source of visual tokens.

ENERGY 2 / RHYTHM 2 / MOTION 2. Restore the compact portrait, single-line introduction, outlined monogram, circular social buttons, pill CV action, and full-width project panels. Case study content and responsive compositions are preserved from the originals, rather than restyled using a shared summary template.

## Tokens
- Background: #050608; panel: #0f151f; text: #d1dae0; secondary: #a1abb5.
- Green: #aafc81, sampled directly from the original availability label and dot. Used for availability, active states, and the scroll indicator.
- Blue: #b5e1ff, sampled from original button glow treatments. Soft ambient blue light and the original grain asset reproduce the original material.
- Light theme: cool #f3f6f7, text #1c2b36, accessible green #34731e.
- English homepage: Lato, the original site's typeface. Original case-study fonts remain self-hosted with their native styles.
- Persian: Vazirmatn, selected for native Persian shaping and comfortable paragraph reading.
- Content max: 1040px; mobile gutters: 20px; section space: 40–80px.
- Panel radius: 32px desktop, 28px phone, taken from the original card language. Circular social controls and pill CV actions intentionally match the source.

## Identity and interaction
Focal motion: the original availability pulse and traveling scroll stroke connect the introduction to the work below. A short entrance resolves the introductory text from a slight blur. Supporting feedback: social and CV actions illuminate on hover/focus; project preview artwork rises slightly and its bounded light follows the pointer. Experience rows use native details with a rotating disclosure arrow.

Budget and controls: no motion dependencies; bounded CSS transitions and native events. Persistent pause control, reduced-motion handling, and offscreen/hidden-page suspension stop nonessential loops. All content remains visible without JavaScript. Original case-study pages are standalone static documents and do not run Framer runtime or tracking scripts.

Translations replace text in the preserved source structure. English uses Lato and left-to-right paragraphs; Persian uses Vazirmatn and right-to-left paragraphs where a counterpart was needed. Source artwork, diagrams, and typography specimens remain untouched.
