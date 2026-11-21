# harver.in design

## Design Read

Reading this as: a one-page personal portfolio for recruiters and hiring managers screening data science / ML interns (most of them on phones), in a Spider-Verse comic-page style over a Mumbai night skyline, dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

- **ENERGY 3**: the page has to feel like Harsh's LinkedIn banner (v3-glitch), not a template. One loud cover, then readable panels.
- **RHYTHM 3**: every section is a different comic-page layout (one splash panel plus a strip, a filmstrip of screenshots, a list of small panels, a timeline column, odd-sized personal panels, a form). No two sections share a grid.
- **MOTION 3** (raised in round 2 at Harsh's request): choreographed intro, scroll parallax and pointer effects, each with a job (below). Everything stops under `prefers-reduced-motion`.

## Identity motif

The **comic caption box with a misregistered shadow**: a yellow or white box, 3px ink border, and a solid red or cyan copy of the box offset 4 to 6px behind it. It is every section heading, the primary button, and the favicon. It comes from the banner captions. The cover no longer uses the two banner captions: read around the name they made no sense in order, and a label above the headline is a slop tell. The cover says plainly what he does instead ("Data science and machine learning. Mumbai.").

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
| Hero = the banner art with its text removed, real HTML text on top (name, one plain line on what he does, one Ultron line) | His chosen banner is the brand; HTML text stays selectable, translatable and readable by search engines. |
| Churn project as a splash panel with a two-bar recall chart | It has the strongest real result (recall 8.2% to 43.7%), so it gets the biggest panel; the other three ML projects sit in a strip under it (R-14 hierarchy). |
| Real screenshots for live builds | Brief: real screenshots beat any illustration (R-22). |
| Small builds as a plain list, not cards | They are side projects; a list keeps them below the ML work in weight. |
| Brand icons (Simple Icons 9.21, CC0) next to text labels | The icons are the real logos of the linked sites, so they are relevant; the label keeps each link readable. |
| Envelope glyph for email | The only generic icon, and it means exactly "email". |
| Live LeetCode count (two public CORS mirrors of LeetCode's data, then the last known count with a note) | His count changes weekly; a frozen number would go stale. |
| Game nods: "MISSION PASSED" on form success, "WASTED" on the 404, "Achievement get!" on achievements, "NEW QUEST" on availability | Harsh likes famous game nods (GTA, Minecraft); each one sits on a real event, not as a joke for its own sake. |
| Grain and halftone only inside the hero art | They belong to the banner illustration; the rest of the page stays flat so text stays clean (R-07). |
| Comic gutters: 20px on phones, 28px on desktop, larger gaps between sections | Gutters separate panels like a printed page; bigger section gaps mark a page turn. |

## Motion (MOTION 3)

1. **Name glitch-in**: letters rise one by one while the red and cyan offsets jitter and settle (1.3s, once). Hovering the name replays a short glitch. It introduces the identity motif in motion.
2. **Skyline parallax**: the cover text drifts up and fades while the skyline rises and scales, so scrolling feels like a camera move into the city.
3. **Scroll progress bar**: a 3px red-to-cyan line at the top shows how far through the page you are.
4. **Ink-wipe panels**: panels wipe in top to bottom (clip-path) the first time they enter view, staggered inside a row.
5. **Caption stamp**: section captions drop in with an overshoot, like a sticker slapped on a page.
6. **Counters and bars**: recall bars grow and numbers (8.2%, 43.7%, 90.3%, the live LeetCode total) count up when seen, so the result is the thing you watch.
7. **Pointer only**: screenshot frames tilt toward the cursor and zoom slightly; buttons lean toward the cursor. Touch screens skip these.

Nothing loops, so no pause control is needed. Under `prefers-reduced-motion: reduce` all of it is off and every value shows its final state.

## Voice

Written in the cadence of Ultron (MCU), on the cold side: calm, detached, superior, with the occasional dark "Oops." It never asks for anything, and there is no availability line. Every line still carries a real fact.

## Palette count (R-29)

Core: night indigo, caption yellow. Neutral: white and soft lavender. Motif: red and cyan as offset shadows only.

## Accessibility targets

WCAG AA contrast, full keyboard use with a 3px yellow focus outline plus offset, 44px minimum tap targets, labels on every field, `prefers-reduced-motion` respected.

## Owner rules that override defaults

No photo or avatar. No MalwareTracer. No generic skills wall or job-title layout. No chai, dad jokes or sunglasses jokes. GATE DA is not a personality. Email is built in JavaScript only.

## Slop check (round 4, against a 20-point list of AI-site tells)

No purple gradient or gradient text, no glow, no glossy blob, no emoji in the nav, no label above the headline, plain statement of what he does, no hype words, left-aligned layout, one main button per screen, no reviews, no stat banner, square corners, Barlow instead of Inter, no tiny all-caps labels (date tags are normal case now), no icon boxes, every panel carries a real fact, no bounce (caption entrance settles without overshoot), and one bright colour (caption yellow) used for headings and the main action.

## Artwork beyond the skyline (round 5)

The banner city alone made the site read as "the LinkedIn banner". Original drawings in the same ink, flat colour and red/cyan misprint style now carry the rest of him. Each one has a reason:

| Art | Where | Why |
|---|---|---|
| Pixel block | Hero cast | Games, a Minecraft nod without copying its art. |
| W A S D keycaps | Hero cast | Games and typing in one object. |
| Speech bubble "なに?!" | Hero cast | Anime and learning Japanese. |
| Loss-curve card | Hero cast | The ML work, in the site's own style. |
| "+1 EPOCH" burst | Hero cast | The game-buff joke format he liked, applied to training. |
| Loss landscape with a gradient-descent path | Behind Models | "Every model is wrong, mine are less wrong": the path walks downhill to the minimum as you scroll. |
| Manga focus lines and ハーシュ (Harsh) in outlined katakana | Behind Off duty | Anime and Japanese, kept faint so text stays AA. |

Motion: the cast pops in once after the name, then drifts at different depths with scroll and the mouse; the descent path and its steps draw with scroll; the katakana drifts slower than the page. Nothing loops. All of it is static under reduced motion. On phones only three cast objects show, sitting in the sky above the skyline. Models panels are 80% opaque so the landscape shows through without hurting contrast. Drawings are generated by `tools/build_art.py`.
