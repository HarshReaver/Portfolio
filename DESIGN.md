# harver.in design

## Design Read

Reading this as: a one-page personal portfolio for recruiters and hiring managers screening data science / ML interns (most of them on phones), in a Spider-Verse comic-page style over a Mumbai night skyline, dial **ENERGY 3 / RHYTHM 3 / MOTION 2**.

- **ENERGY 3**: the page has to feel like Harsh's LinkedIn banner (v3-glitch), not a template. One loud cover, then readable panels.
- **RHYTHM 3**: every section is a different comic-page layout (one splash panel plus a strip, a filmstrip of screenshots, a list of small panels, a timeline column, odd-sized personal panels, a form). No two sections share a grid.
- **MOTION 2**: three motions only, all with a job (below). Everything stops under `prefers-reduced-motion`.

## Identity motif

The **comic caption box with a misregistered shadow**: a yellow or white box, 3px ink border, and a solid red or cyan copy of the box offset 4 to 6px behind it. It is every section heading, the primary button, and the favicon. It comes straight from the banner captions ("MEANWHILE, IN MUMBAI..." and "...A MODEL IS LEARNING. SO IS HARSH.").

## Decisions and one-line reasons

| Decision | Reason |
|---|---|
| Fixed dark theme, no toggle | The brand is the night-time banner; a light version would be a different identity, not a preference (R-21). |
| Night indigo `#06061c` page, `#120a30` panels | Taken from the banner sky so the hero art bleeds into the page with no seam. |
| Caption yellow `#ffe14d` (core) | The banner's caption colour; used only on headings and the single primary action, so it always means "read this first". |
| Paper white `#ffffff` / soft `#d9d4f5` text | Neutral; white is the second caption box, soft lavender keeps long text calm and still passes AA (12:1 on panels). |
| Red `#ff2d55` + cyan `#19e3ff` only as offset shadows | They are the misregistration motif from the banner, never text colour, so they read as print, not as extra palette colours. |
| Square corners everywhere (radius 0) | Comic panels are cut square; one consistent shape keeps the page from looking like a card UI. Only the favicon is tilted. |
| Barlow Condensed 700 for captions and headings | Bahnschrift (the banner font) is Windows-only; Barlow Condensed is the closest open DIN-style condensed face. |
| Barlow 400/600 for body | Same family at normal width, so headings and text feel related, and it is easy to read at 17px on phones. |
| Uppercase only inside caption boxes, tracking 0.02em | Comic lettering is uppercase; no wide-tracked label rows (R-06). |
| Hero = the banner art with its text removed, real HTML text on top | His chosen banner is the brand; HTML text stays selectable, translatable and readable by search engines. |
| Churn project as a splash panel with a two-bar recall chart | It has the strongest real result (recall 8.2% to 43.7%), so it gets the biggest panel; the other three ML projects sit in a strip under it (R-14 hierarchy). |
| Real screenshots for live builds | Brief: real screenshots beat any illustration (R-22). |
| Small builds as a plain list, not cards | They are side projects; a list keeps them below the ML work in weight. |
| Brand icons (Simple Icons 9.21, CC0) next to text labels | The icons are the real logos of the linked sites, so they are relevant; the label keeps each link readable. |
| Envelope glyph for email | The only generic icon, and it means exactly "email". |
| Game nods: "MISSION PASSED" on form success, "WASTED" on the 404, "Achievement get!" on achievements, "NEW QUEST" on availability | Harsh likes famous game nods (GTA, Minecraft); each one sits on a real event, not as a joke for its own sake. |
| Grain and halftone only inside the hero art | They belong to the banner illustration; the rest of the page stays flat so text stays clean (R-07). |
| Comic gutters: 20px on phones, 28px on desktop, larger gaps between sections | Gutters separate panels like a printed page; bigger section gaps mark a page turn. |

## Motion (MOTION 2)

1. **Cover stamp**: on load the two hero caption boxes drop into place (0.35s, once) so the eye goes caption, name, caption. 
2. **Shadow shift**: on hover or focus, a caption-box button's offset shadow grows from 4px to 7px, so it feels pressable.
3. **Panel print-in**: panels fade in from a 6px offset the first time they scroll into view (once each), like ink landing.

All three are off under `prefers-reduced-motion: reduce`. Nothing loops.

## Palette count (R-29)

Core: night indigo, caption yellow. Neutral: white and soft lavender. Motif: red and cyan as offset shadows only.

## Accessibility targets

WCAG AA contrast, full keyboard use with a 3px yellow focus outline plus offset, 44px minimum tap targets, labels on every field, `prefers-reduced-motion` respected.

## Owner rules that override defaults

No photo or avatar. No MalwareTracer. No generic skills wall or job-title layout. No chai, dad jokes or sunglasses jokes. GATE DA is not a personality. Email is built in JavaScript only.
