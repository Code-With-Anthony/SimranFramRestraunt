# Simran Farm & Restaurant
## High Fidelity Visual Design Specification

Version 1.0 — Visual Design Direction for the UI Team

The high-fidelity translation of the approved UX wireframes (`docs/UX_WIREFRAMES.md`) into a complete visual specification. It extends — and never contradicts — the Brand Bible v1.0, the Information Architecture & User Journeys v1.0, the Homepage Storyboard v1.0, the Design System v1.0, and the Content & Copy System v1.0. This document tells the UI team exactly how the final screens must look, feel, and behave.

Quality reference — not imitation: Aman Resorts (restraint, connection to landscape), Apple (precision, negative space, finish), Aesop (editorial warmth, sensory texture), Airbnb (approachable clarity, trust through detail), Four Seasons (quiet service, ceremony without noise). We borrow the discipline, never the template.

| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026 | Visual Design Direction | Initial high fidelity visual design specification |

---

## How to Use This Document

- **Part 1** is the global visual language. Every value here applies on every screen. If a screen is not described in Part 3, Part 1 governs it.
- **Part 2** is the homepage, scene by scene, at the fidelity of a film frame.
- **Part 3** is every inner page, defined against the same sixteen attributes.
- Token names, type roles, spacing tiers, aspect ratios, motion curves, and interaction rules are referenced verbatim from the foundation documents. This document adds **placement and composition**, not new tokens.
- Where a leaf page inherits its world hub's template, this document says so and specifies only the deltas. A professional team reads the system once and applies it.

---

# Part 1 — The Global Visual Language

The one consistent visual grammar across every page. When in doubt, return here.

## 1.1 The High-Fidelity Statement

Warm minimalism, quiet luxury rooted in the land. The screen is a sheet of warm paper on which light, photography, and type perform with restraint. **70% air, 25% living green, one point of heat** is the ratio discipline that governs every frame. The eye is led by photography and editorial type; chrome disappears. The site must feel like an invitation to drive out of the city — never like a website about a restaurant.

**The five non-negotiables at high fidelity:**
1. **Paper is the canvas.** `paper-50` (`#FBF8F3`) is the default page surface — the cream of a tablecloth. Nothing ever sits on pure white.
2. **Green is the voice.** `forest-500`/`pine-600` carry interactivity and hierarchy; deep green scenes read as the farm at dusk.
3. **One point of heat.** `ember-500` appears at most once per viewport — the tandoor's glow. Saffron only on ceremonial moments (Celebrate).
4. **Type is editorial, not decorative.** Fraunces speaks; Public Sans serves; mono records facts.
5. **Imagery is real and graded warm.** Golden-hour grade, lifted blacks, honey highlights — identical on stills and motion.

## 1.2 Colour Usage

### Ratios (per viewport, Brand Bible §10)
| Family | Ratio | Use |
|---|---|---|
| Paper (50/100/200) | ~70% | Page, section, raised surfaces |
| Fern/forest (100–deep-800) | ~25% | Header, buttons, links, active states, deep scenes |
| Ember + saffron | ≤5% | One accent per viewport, or saffron on Celebrate only |

### Roles per surface
| Surface | Fill | Hairline | Text |
|---|---|---|---|
| Page | `paper-50` | — | `ink-800/900` headlines · `ink-700` body · `stone-500` secondary |
| Section (alternating) | `paper-100` | `sand-300` | same |
| Raised / wells | `paper-200` | `sand-300` | same |
| Header | translucent → `paper-50` + `shadow-md` | — | `ink-800` logo · `pine-600` active |
| Deep scenes (hero, farm, dusk) | `night-700`/`deep-800` scrims | — | `paper-50` text |
| Footer | `ink-900` / `deep-800` | — | `paper-100` text · `stone-500` legal |

### Accent discipline
- `ember-500` for a single accent per viewport: one link, one icon (e.g., "Open today"), the mono rule on a kitchen detail, the active testimonial line.
- `ember-600` only as focus ring / accent hover.
- `saffron-400/500` only in Celebrate scenes and the small guest-star rating (Scene 10). Never both ember and saffron in one viewport.
- Success `#3E6B46` (forest-leaning) and error `#B3442C` (ember-leaning) — never default blue/red.
- Text on imagery always carries a scrim or duotone (`overlay` 40–70% rising from the text edge). No text floats on a photograph without protection.

### Dark mode
Not a v1 default. If activated via `prefers-color-scheme`, use the Design System §32 night palette — dusk greens, warm glow — and pair with dusk photography crops, never daylight crops.

## 1.3 Typography Usage

### The roles (Brand Bible §11, fixed)
| Role | Desktop / Mobile | Face · weight | Leading | Tracking | Case |
|---|---|---|---|---|---|
| Display XL | 88 / 56px | Fraunces 320–360 | 1.02 | −0.02em | Sentence |
| H1 | 64 / 40px | Fraunces 340–400 | 1.06 | −0.015em | Sentence |
| H2 | 44 / 32px | Fraunces 360–400 | 1.10 | −0.01em | Sentence |
| H3 | 30 / 26px | Fraunces 400 | 1.2 | 0 | Sentence |
| H4 | 22 / 20px | Fraunces 420 / Sans 600 | 1.3 | 0 | Sentence |
| Lead | 20 / 18px | Public Sans 400 | 1.6 | 0 | Sentence |
| Body | 17 / 16px | Public Sans 400 | 1.65 | 0 | Sentence |
| Body small | 14px | Public Sans 400 | 1.5 | 0 | Sentence |
| Eyebrow | 13 / 12px | Fraunces italic small-caps **or** Sans 500 | 1.2 | +0.10em | Uppercase |
| Mono data | 13px | IBM Plex Mono 400 | 1.4 | 0 | As printed |

### Usage rules at high fidelity
- **One serif and one sans per screen.** Fraunces = story; Public Sans = structure; IBM Plex Mono = facts only (hours, prices, counts, certification numbers, menu indices).
- **Eyebrows open every section** in `stone-500` (or `forest-500` on deep green). They are labels, never sentences, never verbs.
- **Headlines never exceed 12 words**; display lines cap at 24 words; body measure max 68 characters (`measure-body`).
- **Italic Fraunces is the spoken voice** — the quote, the dish name, the personal note. Used rarely, with meaning.
- **Numbers**: menu/market prices and data use the mono voice; display numerals in headlines use Fraunces at the headline size.
- **No extra-bolds anywhere.** Fraunces 320–430, Public Sans 400/500 (600 only for tiny interactive emphasis). Luxury does not shout in weight.
- **Gujarati/Hindi**: Noto Sans/Serif Gujarati fallbacks, same sizes, line-height +12%.

## 1.4 Spacing & Rhythm

### Tokens in use (Brand Bible §18)
`space-2` 4 · `space-4` 8 · `space-6` 12 · `space-8` 16 · `space-12` 24 · `space-16` 32 · `space-20` 40 · `space-24` 48 · `space-32` 64 · `space-40` 80 · `space-48` 96 · `space-64` 128 · `space-80` 160. **No ad-hoc values. No 37px.**

### Section rhythm tiers
| Tier | Desktop | Mobile | Use |
|---|---|---|---|
| `section-lg` | 128px | 80px | Between major narrative scenes |
| `section-md` | 96px | 64px | Standard between related sections |
| `section-sm` | 64px | 48px | Within a section's sub-blocks |
| `section-xs` | 40px | 32px | Inside components |

### Section anatomy spacing (fixed cadence)
Eyebrow → `space-4` → Headline → `space-6` → Lead → `space-12` → content. Every section opens in this order. The first section of a page starts immediately below the header with no extra top padding — the hero owns the top.

### The quiet centre
Reserve at least one empty axis per composition. If a frame feels busy, remove the second-most-interesting thing. The whitespace *is* the luxury signal.

## 1.5 Photography Placement & Grade

### Grade (identical everywhere)
White balance +400–600K warm · lifted blacks · honey-tinted highlights · saturation −10 to −15 · gentle S-curve. No HDR, no neon, no gritty. The grade is applied at the source; images are then placed on `paper-50`/`fern-100` so the warm grade reads intentional.

### Aspect ratios (fixed)
| Ratio | Use |
|---|---|
| 21:9 | Hero (Scene 1) |
| 16:9 | Landscape, event cards, video |
| 3:2 | Editorial story imagery |
| 4:5 | Portrait editorial, menu categories |
| 1:1 | Market tiles (square at every breakpoint) |

### Placement rules
- Photography leads; text supports. Imagery always carries the section's emotional weight.
- Full-bleed is a reward — only the emotional scenes (homepage Scenes 1, 3, 8, 9, 12 and their inner-page equivalents) and the emotional anchor on world hubs.
- Editorial compositions use 60/40, 55/45, or 70/30 splits — never 50/50.
- Every image carries negative space inside the frame; images are cropped to leave room to rest (never crop away the horizon, the hands, or the steam).
- Explicit `width`/`height` + `aspect-ratio` on every element for zero CLS. Hero preloaded; everything else lazy with 300px margin.
- Scrims: `overlay` at 40–70%, rising from the text edge. Never place type on busy mid-frame imagery.

## 1.6 Video Placement

- One video per viewport maximum.
- Slow, ambient, long takes only: smoke, steam, light through leaves, water, candles. No jump cuts, no fast montage.
- Autoplay **muted** and looped only when slow and ambient; never autoplay with sound.
- Always a poster frame from the same scene at its best light.
- Testimonial clip (Scene 10) is user-initiated only (tap to play, subtitled).
- Scene 3's ambient soundscape may be a deliberately-playable loop (never autoplay with sound).
- 16:9 for desktop heroes; 4:5 / 9:16 for social crops.
- Reduced motion: every video is fully replaced by its calm static poster.

## 1.7 Icon Usage

- Style: 1.5px stroke line icons, rounded caps and joins, 24×24 canvas with 2px padding (20px active area). No fills, gradients, shadows, or emoji.
- Colour: single-tone, inherits text colour — `forest-500` on paper, `paper-50` on deep green. One `ember-500` priority icon per viewport allowed (e.g., "Open today" dot).
- Icons orient, never decorate: used to lead the eye to the market, hours, and booking. They never adorn headlines or empty space.
- The set: leaf, sprout, sun, tree, bird · tandoor flame, knife, bowl, spice, fish, chicken, lamb, prawn, egg, daily cut · table, family, candle, gift, star, calendar · map pin, phone, clock, menu, arrow, chevron, close, hamburger, search, check · certificate.
- Every interactive icon has a hover/focus equivalent and an `aria-label` (or `aria-hidden` when decorative).

## 1.8 Card Style

| Variant | Radius | Media | Use |
|---|---|---|---|
| `card--story` | `radius-0` | 3:2 | Sourcing, farm, our story |
| `card--menu` | `radius-0` | 4:5 or none | Menu categories |
| `card--market` | `radius-lg` | 1:1 | Market categories, daily cuts |
| `card--event` | `radius-0` | 16:9 | Celebrations, packages |
| `card--media` | `radius-0` | as set | Gallery |

- Anatomy: media → optional eyebrow → title (Fraunces H3/H4) → description (body-sm, ≤2 lines) → optional mono meta → optional single quiet CTA link.
- One idea per card; one CTA maximum; one badge maximum; cards separated by space, never borders.
- Cards are only elevated when interactive: resting at Ground, hover lifts to `shadow-lg` + image scale 1.02 (700ms).
- No disabled cards — a card with nothing to show is hidden, never greyed.
- Grid: max 4 per row (desktop), 2 (tablet), 1 (mobile); gutters `space-8`/`space-12`.

## 1.9 Button Style

| Variant | Fill | Border | Text | Use |
|---|---|---|---|---|
| `btn--primary` | `forest-500` → `pine-600` | none | `paper-50` | The one primary; pill (`radius-full`) |
| `btn--secondary` | transparent | 1px `forest-500` | `forest-500` | Second action; `fern-100` fill on hover |
| `btn--ghost` | transparent | none | `forest-500` | Text-link with underline grow |
| `btn--quiet` | transparent | none | `stone-500` | Tertiary / utility |
| `btn--icon` | as primary/secondary | — | — | Icon-only, must have `aria-label` |

- Sizes: `lg` 48px (primary standalone) · `md` 44px · `sm` 36px (dense desktop rows only).
- Internal padding `lg`: 12px × 28px; label Public Sans 500; optional 16px icon + optional mono suffix.
- One primary per viewport. Primary pill shape is reserved for Reserve.
- States: hover `pine-600` (200ms cross-fade) · pressed 1px downward nudge (150ms) · focus ember ring (Design System §30) · loading spinner replaces label with `aria-busy` · never disabled without a warm reason.
- On mobile, a standalone primary is full-width within `content-form`/grid margins; pairs stack with one primary + one secondary, never two full-width primaries.

## 1.10 Form Appearance

- Container: `content-form` (≤560px) on desktop; full-width within grid margins on mobile. Fields 48px tall, `paper-50` fill, 1px `sand-300` border.
- Labels always visible above the field; placeholder is a sample, never the label. Group labels are nouns ("The Occasion", "Your Details").
- States: default (sand border) → hover (`taupe-400`) → focus (`forest-500` border + ember ring) → filled → error (`#B3442C` border + warm inline message, `aria-invalid` + `aria-describedby`).
- Field pairs (date + time) sit side-by-side at `lg`, stack below.
- Keyboard types match input: numeric for time, `tel` for phone, native date/time pickers.
- Reserve form: exactly three required fields (date, time, party size); occasion + contact preference optional; WhatsApp default; "Remind me the day before" is the only opt-in; the call-fallback link is always present.
- Success: calm check-icon draw (≤600ms) + concrete confirmation detail + add-to-calendar + directions.

## 1.11 Navigation Appearance

### Desktop header
Logo (wordmark) left · primary links Dine · The Farm · The Market · Celebrate · quiet utility Visit · Reserve pill right. Height 64px, sticky. Translucent over imagery → `paper-50` + `shadow-md` on scroll (300ms). Current section: `pine-600` weight + 2px underline growing from the left. No dropdowns, no badges. Header carries the single primary CTA at all times.

### Mobile
Top bar (56px): logo + Reserve pill. Bottom bar (64px, thumb zone, elevation 1): Dine · The Farm · The Market · More + persistent Call; More opens the Level-3 full-screen sheet with Celebrate, Visit, Questions, Talk to Us. Focus trapped in sheet, `Esc` closes. Only two floating surfaces: bottom bar (Level 1) and the reservation sheet (Level 3).

## 1.12 Footer Appearance

- Background `ink-900`/`deep-800`; text `paper-100`; legal bar `stone-500` `body-sm`.
- Brand block: wordmark + tagline + one-line promise. Five columns: Explore · Dine · Market · Celebrate · Visit & Connect. NAP byte-identical everywhere.
- Trust strip: "Halal Certified · Cut Fresh Daily · Farm-to-Table" + mono hours + link to Halal & Sourcing.
- CTA band (key pages): "We'll keep the table warm." + Reserve pill; full-width button on mobile.
- Links are text-only with underline-grow hover. Footer reveals once (500ms fade + 8px rise) and rests. No newsletter, no pop-ups.

## 1.13 Responsive Adaptations

| Breakpoint | Margins | Gutters | Behaviour |
|---|---|---|---|
| Mobile <768px | 20px | 16px | Single column; bottom bar; images lead; type via `clamp` |
| Tablet 768–1023 | 40px | 16px | Two columns; 3-up → 2-up + 1; sub-index pills wrap |
| Desktop ≥1024 | 80px | 24px | Editorial splits; full header |
| 2xl ≥1440 | 80px | 24px | Container caps 1440; content 1240 |

- Mobile-first: each breakpoint refines, never rewrites.
- Editorial 60/40 collapses to image-then-text stacks on mobile; 3-up and 4-up grids collapse to 2-up (tablet) then 1-up (mobile).
- Forms full-width on mobile; pairs stack.
- Reveals limited to 2–3 sections at a time on mobile; parallax reduced on slow connections and below `lg`.
- Touch targets ≥44px; bottom bar 64px. No hover-only functionality.

## 1.14 Motion References

| Motion | Value | Notes |
|---|---|---|
| Micro (hover, focus, pressed) | 150–200ms | `--ease-micro` `cubic-bezier(0.4,0,0.2,1)` |
| State (sheet, menu) | 300–400ms | fade + 12px rise |
| Scroll reveals | 500–700ms | rise ≤12px, 60ms stagger, once, reading order |
| Hero intro | 900–1200ms | load only; 1.0–1.1× slow push-in (Ken Burns) |
| Parallax | slow | ≤10% shift, imagery only |
| Reduced motion | — | colour/opacity only ≤200ms; reveals and parallax disabled |

Prohibited everywhere: bounce, elastic, shake, marquee, infinite loops (except video ambient + spinner), scroll-jacking, autoplay audio, continuous pulse. The Reserve pill pulses **once** when first visible — the single allowed attention cue.

## 1.15 Interaction References

- Links: underline grows from the left (200ms); arrows shift +4px on hover/focus.
- Buttons: colour cross-fade (200ms), 1px pressed nudge (150ms), ember focus ring.
- Cards: image scale 1.02 (700ms) + `shadow-lg` (200ms) on hover; 0.99 on press.
- Menu rows: left rule warms `sand-300` → `ember-400`, name warms to `pine-600`, price slides 4px (interactive rows only).
- Market tiles: lift one elevation on tap/hover; the "today" dot is the single ember accent.
- Images: gentle 1.02 scale on hover, caption opacity lift.
- Reserve sheet / lightbox / mobile sheet: focus trapped, `Esc` closes, calm fade, one overlay at a time.
- "Get Directions" and phone open native apps (`maps:`, `tel:`) — never an in-app browser trap.
- Every hover behaviour has a focus/tap equivalent; hover styles gated to `(hover: hover)`.

## 1.16 Spacing Decisions (container system)

| Container | Max width | Use |
|---|---|---|
| `container` | 1440px | Outer page frame, centred |
| `content` | 1240px | Standard page content |
| `content-narrow` | 720px | Editorial prose, our story, sourcing, FAQ answers |
| `content-form` | 560px | Reservation, pre-order, enquiry forms |
| `full-bleed` | 100vw | Hero, farm, celebration emotional scenes |

Containers nest one level only: `container` > `content` (or narrow/form) > component. No three-deep wrapping, no per-page container invention. Text never exceeds `measure-body` (68ch); headlines may span `content`.

---

# Part 2 — Homepage, Scene by Scene

The homepage is the twelve-scene film of `HOMEPAGE_STORYBOARD.md`. Each scene is described at the fidelity of a film frame. The light warms dawn → morning → firelight → golden afternoon → evening → dusk → night, then returns to golden dawn at Scene 12.

## Scene 1 — Arrival (the hero)

**What the user sees:** A full-bleed golden-hour frame of the farm — lawn, trees, a small unposed family in the distance, a thread of kitchen smoke. One line of type on the light. No buttons, no eyebrow. A thin scroll cue breathes once at the bottom centre.

**Visual composition:** Edge-to-edge, 100vh, 21:9-weighted crop. The horizon sits low — sky and light own the top 60%; grass and family occupy the lower band. Type sits lower-left/centre-left, on the third column, with the right two-thirds empty. The composition is deliberately uncentred: the subject (the scene) is the frame itself.

**Camera feeling:** The opening shot of a luxury commercial. A slow push-in 1.0–1.1× on load (900–1200ms), then stillness. On scroll the image holds while content drifts past — the sensation of walking toward the farm. Parallax ≤5%.

**White space:** The single emptiest frame of the site. The sky is the whitespace. Nothing competes with the light.

**Balance:** Asymmetric and calm — one line of type against a vast frame. The weight sits in the negative space, not the text.

**Focal point:** The horizon and the family at the distance. The headline is secondary; the place is primary.

**Layering:** Image (base) → photographic grade → soft text scrim (40–60%, rising from bottom/left) → type → translucent header above. Exactly four layers. No boxes, no panels.

**Visual rhythm:** Very slow. One held breath. The only motion is the push-in, the drifting scroll, and the single scroll-cue fade.

**Image cropping:** Landscape, horizon in the lower third, deep perspective. Never crop the sky away; never crop the family out. Negative space inside the frame is mandatory.

**Overlay usage:** Type sits directly on light protected by the grade's lifted blacks; a 40–60% `overlay` gradient rises from the text edge for AA contrast. No overlay boxes, no tinted panels.

**Visual transitions:** **Dissolve through golden light** — the frame overexposes warmly and melts into Scene 2's paper. The sun's position is continuous: one morning, stepped through a gate.

## Scene 2 — The Crossing

**What the user sees:** A 60/40 editorial split: a pathway through trees in dappled light (left 60%), the first words of the film on paper (right 40%). The first eyebrow arrives; below it a spoken italic serif line. A tiny arrow or leaf tick nudges once.

**Visual composition:** Magazine-style editorial. Image on the left leads the eye into the frame (corridor perspective, depth-of-field blur at the edges); words vertically centred on the right with generous paper. The split is never 50/50 — the image dominates.

**Camera feeling:** A slow walk. The image enters with a lateral drift ≤12px suggesting forward motion; parallax ≤10% pulls the corridor. The eyebrow rises, the spoken line settles 60–120ms later.

**White space:** Paper dominates the right 40% — the words float in it. Generous space around both image and text.

**Balance:** Diagonal balance — the image's deep right-pointing perspective is answered by text resting high on the right. Nothing centres.

**Focal point:** The vanishing point of the path, with the eyebrow/line as the secondary beat.

**Layering:** Image → subtle film grain (unifies with Scene 1) → paper field → eyebrow → spoken line. Shallow, quiet.

**Visual rhythm:** Slow but moving. First "walking" beat of the film. The eyebrow is the first typographic label — introducing the cadence that will recur in every section.

**Image cropping:** Horizontal editorial strip; the path in the foreground, destination hidden by the curve. Morning light through leaves, possible mist. No people — the visitor is the only person here.

**Overlay usage:** None on the image. Pure paper and type on the right. The grade alone unifies.

**Visual transitions:** **Lateral wipe in light** — the frame brightens, the path falls away, tree silhouettes carry across the cut, releasing the visitor onto the open lawn.

## Scene 3 — The Land Awakens

**What the user sees:** A full-bleed or near-full-bleed landscape of extreme calm — layered greens, one horizon, a single point of life (birds, a child far away, wind in grass). One humble serif headline low on the frame. A soft paper scrim behind the words only. Optional: a thin leaf-shaped play button for the ambient soundscape, and a botanical line-drawing detail in the corner.

**Visual composition:** Pure landscape. Horizontal and deep; the sky does the emotional work. Headline bottom-left, small-ish and humble against the scale of the land — the type is subordinate to the scene.

**Camera feeling:** A nature film holding on the landscape. Slow fade-up over 700ms; the headline settles last at 900ms, "as if waiting for the wind to drop." Parallax ≤8%.

**White space:** Maximum negative space — this is the airiest photographic frame of the film. The greens themselves breathe.

**Balance:** Sympathetic imbalance: a huge quiet frame balanced by a small line of text at the bottom-left corner.

**Focal point:** The horizon and the single point of life (birds / child / wind line).

**Layering:** Image → photography grade (softest here: lifted blacks, honey highlights) → bottom scrim gradient (`paper-50` rising, the only permitted scrim) → headline → optional corner illustration. Illustration enters the language for the first time (Brand Bible §15).

**Visual rhythm:** The slowest beat in the film. A slow exhale after the arrival. No CTA — this scene earns trust, it does not ask.

**Image cropping:** Wide-angle with respect — no ultra-wide distortion. Layer fern through pine greens; one horizon; maximum sky. Real quiet hour.

**Overlay usage:** The single permitted soft `paper-50` gradient rising from the bottom edge for legibility. No other overlays.

**Visual transitions:** **Fade through smoke** — the green blurs, a thin column of tandoor smoke rises through the frame, and firelight bleeds in from the bottom. Land becomes craft; heat is coming.

## Scene 4 — The Kitchen

**What the user sees:** A warm-dark 60/40 split: full-height near-bleed image of the tandoor — glowing mouth, flour-dusted hands, steam against warm shadow (left); the film's first full headline, a body lead, and a mono detail (right). Eyebrow appears in `ember-500` — the accent colour's debut.

**Visual composition:** 60/40 editorial with the image at two-thirds height. Copy vertically centred on the right. A thin ember rule or the mono "data" voice appears (e.g., the kitchen's start time) — the first printed detail.

**Camera feeling:** Entering the kitchen. The image drifts in laterally from the left, following the walking direction. Firelight flickers imperceptibly (a 200–400ms warm opacity pulse on highlights, felt not seen). Headline rises 12px, lead follows at 60ms.

**White space:** The darkness is the whitespace. Deep warm shadow around the flame gives the fire room to glow. Copy side is airy paper.

**Balance:** Contrast balance — dark firelight (left) against calm paper words (right). The first scene where heat and craft share the frame.

**Focal point:** The tandoor's mouth / the hands at work. The mono detail draws a quiet secondary glance.

**Layering:** Dark image (base) → firelight highlights → ember eyebrow → headline → lead → mono rule. Contrast is higher than the farm scenes — the film has warmed.

**Visual rhythm:** Slow–medium. Craft moves; the reader's pulse lifts slightly. Craving begins.

**Image cropping:** Close, documentary: tandoor mouth, hands, steam against shadow. Cropped tight on the craft, never wide. Grade pushed darker and richer than daylight — the ember moment.

**Overlay usage:** None beyond the natural darkness; type sits on paper, not on the image. The scene needs no scrim because the copy lives off-image.

**Visual transitions:** **The steam pulls the camera** — a rising column of steam fills the frame and clears to reveal the signature dish in close-up. One continuous breath of fire.

## Scene 5 — The Signature

**What the user sees:** A single dish in near-darkness, one warm light source. Steam rising, a brass or clay vessel, restrained garnish. The dish's name in Fraunces italic floating in the shadow above it, a short descriptive lead and a mono number/price below. The scene is almost entirely negative space.

**Visual composition:** Centred. The dish sits in the middle; type lives above and below in the shadow. A generous ring of darkness — negative space is the luxury. The visual climax of the film.

**Camera feeling:** A portrait session. The dish rises from shadow on a slow 900ms reveal; steam loops silently. The name settles after the dish. The film holds here longer than anywhere else.

**White space:** The darkness is the whitespace — the deepest, richest negative space of the film. The plate is the entire frame.

**Balance:** Perfectly poised centring — the plate balanced by the name above and the lead/mono below. Symmetry with air.

**Focal point:** The dish. Unambiguous, unmissable. Steam is the only motion.

**Layering:** Near-black warm background → plate → steam (video loop) → floating name → lead → mono detail. Minimal, reverent.

**Visual rhythm:** Held. Slowest held beat. The emotional peak the film climbed toward.

**Image cropping:** 50–85mm equivalent, shallow depth of field, single warm light, steam caught mid-rise. Real dish from the actual kitchen. Crop tight enough that background falls to shadow.

**Overlay usage:** None — the darkness itself protects the type. No boxes, no scrim; the type sits on shadow with AA-safe contrast from the grade.

**Visual transitions:** **Fade through paper** — the dark dish dissolves into pure warm `paper-50`, one full section of silence, then a single clean white image of the market counter. From fire to freshness.

## Scene 6 — The Market

**What the user sees:** Bright, clean morning. The market counter — chicken, mutton, prawns, seafood, daily cuts laid out under morning light, a gloved hand at work. The five categories in quiet type (possibly mono) like a printed list. A certification statement appears for the first time, with a quiet inline link to Halal & Sourcing.

**Visual composition:** Image-led with a clean list. Counter image left or as a full-bleed band; the five categories and certification line on the right. Generous paper. Light switches abruptly from firelight to clean morning — a visual reset.

**Camera feeling:** Brisk and honest. The scene arrives fast after the silence of the transition. Elements reveal in a steady, unstacked rhythm (400–600ms, minimal stagger). Parallax ≤6%.

**White space:** Bright air. Marble/steel surfaces, brass accents, greens woven in. Paper and fern, never hospital white.

**Balance:** Clean two-part balance — the ordered counter against an ordered list. Order reads as care.

**Focal point:** The counter and the "today" freshness signal. The certification line is a deliberate second glance.

**Layering:** Bright image → categories list → certification line → single secondary action. Bright, shallow, honest.

**Visual rhythm:** The fastest beat of the film. Clean, crisp, decisive — morning freshness after fire's smoke.

**Image cropping:** Fresh-produce editorial: bright, airy, sharp-but-soft light; wet-look vegetables, glistening prawns, neatly portioned cuts. Real counter photographed early. Crops keep the whole counter legible — never tight on a single item.

**Overlay usage:** None on the image; type lives on paper beside it. If a full-bleed band is used, type carries a bottom scrim.

**Visual transitions:** **A single line resolves** — the category list narrows to one printed line, "Halal · Certified · Cut Fresh Daily," and that line expands into the full-screen Trust strip. The list becomes the proof.

## Scene 7 — The Proof

**What the user sees:** Pure typography on `paper-50`. Three facts, printed with the gravity of a certificate — each a small-caps label plus a short serif/sans line. A thin ember rule, a small certification mark in the corner, a quiet tertiary link. The only fully still, fully silent scene.

**Visual composition:** Full-width section, 128px vertical padding, three facts balanced on the grid (3-up desktop; 2-up + 1 tablet; stacked mobile). Centred or left-aligned with enormous internal space. The scene is a certificate, not a poster.

**Camera feeling:** The camera stops. After fire and motion, the film holds perfectly still and the reader reads. Reduced-motion users are served perfectly here.

**White space:** The most literal whitespace of the film — the scene is built from words and air alone.

**Balance:** Symmetrical and formal. Three equal facts; the certification mark small and respected in the corner.

**Focal point:** The three statements, read as one. No single fact wins.

**Layering:** Paper → optional whisper of `fern-100`/`ember-100` wash at 8% opacity → three facts → ember rule → certification mark → tertiary link. Quiet, formal.

**Visual rhythm:** Still. The intentional dead stop placed exactly where trust is decided. Facts appear one by one, reverent (600ms each, 200ms stagger), as if set in print.

**Image cropping:** N/A — no photography. This scene's power is its silence.

**Overlay usage:** Optional 8% wash only, never more. The certification mark is a watermark, not a badge.

**Visual transitions:** **The certificate dissolves into a dinner table** — the white paper bleeds into a photograph of a family table: candlelight, shared dishes, reaching hands. Formal silence gives way to people.

## Scene 8 — The Table

**What the user sees:** A wide, warm evening composition — a long table at golden light, three generations, dishes being passed, a child laughing. The first in-scene **Reserve a Table** primary CTA appears (the film's turning point), over the lower third of the image. Eyebrow in `ember-500` ("FAMILY GATHERINGS" or "THE TABLE").

**Visual composition:** Full-bleed image with the headline over the lower third, or a 70/30 split (image dominant, copy on a paper strip beside). The framing feels like watching from the garden edge — respectful distance.

**Camera feeling:** The heart of the film. Fades up slowly (700ms); a subtle evening parallax (≤6%) gives the sense of standing outside looking in. The headline settles last. The image itself is the life of the scene.

**White space:** Evening greens behind the table; the frame breathes around the gathering. Copy protected by a soft paper scrim.

**Balance:** Human balance — the table's warm mass centred or slightly off, answered by the CTA block low-left/centre.

**Focal point:** The family at the table; the child reaching. The Reserve pill is a calm secondary presence.

**Layering:** Evening image → soft scrim (rising from the text edge) → eyebrow → headline → lead → Reserve pill. Warm, layered, never busy.

**Visual rhythm:** Slow–medium, warm. The emotional crest of Act III — connection before conversion.

**Image cropping:** Documentary, candid, from a few metres away — never a posed smile at camera. Evening light from the west, deep greens behind. Crop respects the whole table; never tight on faces.

**Overlay usage:** Soft paper scrim rising from the lower edge for the text block; 40–70% depending on the light. No other overlays.

**Visual transitions:** **The laughter carries forward** — clinking and celebration soften into a new scene: candles, a lit cake, a raised glass. The family table becomes a birthday. One family, one evening, continuous time.

## Scene 9 — The Celebration

**What the user sees:** The same evening, one scene later: dusk. A birthday — cake with candles, a child's face in firelight, a raised glass, marigolds or fairy lights, the lawn at night behind glass. Saffron appears for the first time (the palette's ceremonial colour). Eyebrow "CELEBRATIONS" in `ember-500`; an ember/saffron hairline rule; the outline-pill "Plan an Event" CTA.

**Visual composition:** Full-bleed dusk image, headline lower-left over a soft dark scrim, an ember/saffron hairline beneath. A quiet paper secondary panel below previews "Birthdays · Gatherings · Corporate events" as one line.

**Camera feeling:** The film glows in: the image fades from dusk-shadow to candle-glow over 700ms; string lights twinkle imperceptibly (300–400ms opacity pulse, atmospheric). Reduced motion removes the twinkle entirely.

**White space:** The night is the whitespace — deep dusk green and warm candle glow. The secondary panel on paper gives the eye a rest.

**Balance:** Warm imbalance — glowing celebration dominates; the small preview line and outline pill balance quietly.

**Focal point:** The candle-lit moment. Saffron accents draw the ceremonial eye.

**Layering:** Dusk image → dark scrim → saffron/ember rule → eyebrow/headline/lead → outline CTA → paper preview panel. The richest layering of the film, still restrained.

**Visual rhythm:** Medium, glowing. The emotional peak for the Celebration Planner persona — desire to host, planted before any pricing appears.

**Image cropping:** Event-ambiance: low light, candle and string-light bokeh, candid celebration. Real events or a respectful recreation; never flash photography. Crops hold the mood — cake and faces in firelight, lawn at night in the distance.

**Overlay usage:** Soft dark scrim behind the lower-left text block; the hairlines carry the ceremonial accent. Never more than a touch of saffron.

**Visual transitions:** **The glow softens to faces** — candles dim, firelight dissolves into close, quiet portraits: someone mid-story, a shared glance. Celebration gives way to voices.

## Scene 10 — The Voices

**What the user sees:** A pause on `paper-50`. One quote at a time, vertically centred, in large open Fraunces italic — the speaker's name in Public Sans small-caps, the occasion in mono ("Family lunch · Sunday"), small calm saffron stars. A quiet progress row of thin lines below marks the current voice.

**Visual composition:** Single-column, centred, generous leading, wide margins. One quote per viewport. The progress row (3–4 thin lines, active line warmed to `ember-500`) sits quietly below.

**Camera feeling:** Intimate and calm. Quotes cross-fade 500–700ms with a 12px rise. The reader controls the pace — tap a progress line to choose a voice; nothing auto-plays, no auto-rotation.

**White space:** The most typographic scene — paper, quotation marks, air. The film lets the reader rest and be convinced.

**Balance:** Centred calm. A large quote balanced by small attribution and an even smaller progress row.

**Focal point:** The words. Small, respectful portrait thumbnails optional (or none at all — names and details can be more credible).

**Layering:** Paper → quotation marks/type → optional small portrait → attribution → mono occasion → saffron stars → progress row. The only scene where stars appear.

**Visual rhythm:** Slow, held, one voice at a time. Deliberately not a carousel — no rotation, no auto-advance.

**Image cropping:** Optional small, warm, candid guest portraits (with consent); never stock, never posed. If absent, pure type.

**Overlay usage:** None. This scene is type on paper.

**Visual transitions:** **The voices fade to evening** — the last voice settles, the paper dims to dusk, and the film returns to the farm at night: dining-room windows lit, the gate alight. The journey from Scene 1 is complete; it is time to be invited in.

## Scene 11 — The Visit

**What the user sees:** The farm at dusk — warm interior light spilling from the dining-room windows, lanterns, the gate in the distance, deep night-green around. Below the image, a paper band prints the end credits in mono: Hours / Location / Contact in three quiet columns, an "Open today" signal in `forest-500` with a warm dot, and the directions and call links sitting among the data.

**Visual composition:** Image above; a paper band below with three mono columns (Hours / Location / Contact), each with a tiny label. Type is the map to the door.

**Camera feeling:** The film concluding — a 4–6s dusk loop of light flickering in the windows, or a family walking toward the lit doorway. The scene settles quietly: image fades 600ms, the data columns set one after another (300ms stagger) like a printer.

**White space:** The dusk frame breathes; the data band is orderly and open. No crowding in the end credits.

**Balance:** Quiet two-part balance — an atmospheric frame over an orderly, factual band.

**Focal point:** The lit doorway (image) and the "Open today" signal (band). The palette goes to its deepest — night and pine.

**Layering:** Dusk image → lower scrim (if type on image) → paper data band → three mono columns → links. Warmest, quietest light of the film.

**Visual rhythm:** Medium, concluding. Information at rest; the film's mood holds.

**Image cropping:** Exterior evening: warm interior glow against dusk, lanterns, the property at night. Moody but inviting, never ominous. Crop keeps the doorway and gate in frame.

**Overlay usage:** Type sits in the paper band, not on the image; if a caption must sit on the frame, a dark bottom scrim protects it.

**Visual transitions:** **The doorway opens** — the lit doorway glows brighter, filling the frame with warm light, and from that light the final scene emerges: the reservation, the invitation to come in.

## Scene 12 — The Reservation

**What the user sees:** Full-bleed final image: the dining room at golden morning light — a table set, an empty chair catching the light, a place kept for the visitor. Paper and forest, one ember detail (a candle, a flower). Display XL headline (or italic spoken line) centre/lower-centre; the **Reserve a Table** pill centred below; a quiet mono trust line under it — "Halal · Certified · Cut Fresh Daily" — linking to Halal & Sourcing.

**Visual composition:** Full-bleed, centred, the least cluttered scene of the film. One image, one line, one action. The film's light closes where it opened — the same golden hour as Scene 1.

**Camera feeling:** The closing shot. The scene glows in over 900–1200ms — the slowest entrance in the film. The pill settles 150ms after the headline and rests. Everything is still once settled. Reduced motion: a calm static close.

**White space:** Generous, reverent air around the table and the type. The empty chair is the whitespace made emotional.

**Balance:** Perfectly centred poise — the set table, the headline, the pill, the trust line, all stacked on the vertical axis.

**Focal point:** The empty chair catching the light — a place kept for the visitor. Then the pill.

**Layering:** Interior-morning image → soft scrim (rising from text edge) → headline → Reserve pill → mono trust line. The quietest layering of the film.

**Visual rhythm:** Slowest. The film ends the way it began: one image, one line, one action. A single quiet pulse on the pill on first arrival, once.

**Image cropping:** Interior morning light: set table, linen, brass, one warm accent. No people — the visitor is the person being seated. Crop keeps the whole table and the light.

**Overlay usage:** Soft scrim behind the centred text block (40–60%). The grade's warm lift does the rest.

**Visual transitions:** **The film closes; the journey begins** — tapping Reserve opens the reserve sheet (§2.4 of the wireframes) as if the host steps forward to seat the guest. Below the scene, the footer's CTA band returns the visitor to the same invitation: "We'll keep the table warm." The film never truly ends.

---

# Part 3 — Inner Pages, High Fidelity

Every inner page is defined against the same sixteen attributes. Leaf pages that inherit a world hub's template are marked "inherits [hub]" with only their deltas specified. Page list follows the IA sitemap; Gallery is included per the UX wireframes.

## 3.1 Dine — the Restaurant world hub (`/dine`)

- **Visual hierarchy:** Eyebrow "DINE · THE RESTAURANT" → H1 promise → Lead → CTA + quiet Menu link → editorial sub-index → menu preview → emotional anchor. Hierarchy by type scale and whitespace only — no boxes.
- **Layout composition:** Hero as a 55/45 editorial split (image right, text left). Below, the sub-index as three editorial rows (index number in mono · name · one-line description). Menu preview in `content-narrow`. Emotional anchor full-bleed.
- **Typography usage:** H1 Fraunces 64/40 · sub-index titles Fraunces H3 · row descriptions `body-sm` · index numbers mono. Menu rows: name Public Sans 400 + price in mono.
- **Colour usage:** Paper 70% / green 25% / one ember accent (a rule or the menu link). Deep-green anchor for the emotional close.
- **Photography placement:** Hero image right (55/45) — kitchen/tandoor or dining room. Menu preview imagery 3:2 `card--story`. Anchor full-bleed 16:9, dusk grade.
- **Video placement:** Optional 4–6s ambient loop in the hero (steam or dining room, muted, poster frame). One video per viewport.
- **Icon usage:** A quiet menu/book icon on the "View the full menu" link; a table icon beside Reserve. No decorative icons elsewhere.
- **Card style:** No card mountains on a hub. Sub-index is editorial rows; menu preview uses `card--menu` (4:5) if a category image is shown, otherwise pure rows (Design System §23).
- **Button style:** Primary Reserve (header) + secondary "View the Menu" ghost link + quiet "View the full menu" text link. Never two primaries.
- **Form appearance:** None on the hub (Reserve opens the global sheet).
- **Navigation appearance:** Standard header; current-section underline on "Dine". Sub-index pills/links wrap on tablet.
- **Footer appearance:** Standard footer; the Dine column carries "Reserve a Table"; CTA band present ("We'll keep the table warm.").
- **Responsive adaptations:** Hero stacks image-then-text; sub-index rows become single column; anchor stays full-bleed with a bottom scrim; menu rows keep inline mono prices.
- **Motion references:** Hero reveal 900ms; sub-index rows 500ms stagger 60ms; anchor full-bleed reveal once; menu-row price slide on hover.
- **Interaction references:** Menu rows warm their left rule to `ember-400` on hover/focus; arrows shift 4px; whole-card links where cards are used.
- **Spacing decisions:** `content` 1240px; hero 55/45; sub-index rows `space-12` apart; menu preview `content-narrow`; anchor `section-lg`.

## 3.2 The Menu (`/dine/menu`)

- **Visual hierarchy:** Eyebrow → H1 ("Here is the craft, honestly described") → Lead → category groups (H2/H3) → menu rows → closing Reserve. Trust content (a quiet freshness note) appears above the first conversion moment.
- **Layout composition:** Single-column editorial, `content-narrow` for prose and `content` for the menu. Categories as H2/H3 with hairline `sand-300` rules; rows below. A quiet side or top sub-index of categories anchors long pages. The closing block centres the Reserve pill.
- **Typography usage:** Dish names Public Sans 400 (17px), method line `body-sm`, prices in mono 13px right-aligned. Category titles Fraunces H3. The signature dish may appear in italic Fraunces.
- **Colour usage:** Paper surfaces; mono prices in `ink-700`; category eyebrows `stone-500`; one ember accent on the signature dish row.
- **Photography placement:** Optional 4:5 dish images per category (`card--menu`), or pure typographic menu. The signature dish gets a single 3:2 editorial plate. No stock.
- **Video placement:** None (or one 4–6s steam loop beside the signature dish, muted, user-initiated).
- **Icon usage:** Menu/book icon on the reserve path; a leaf beside "fresh today" note. Minimal.
- **Card style:** `card--menu` only where imagery is needed; otherwise rows. No card grids for the menu itself.
- **Button style:** Primary Reserve (header + closing); secondary ghost links to Kitchen & Craft and Sourcing. One primary per viewport.
- **Form appearance:** None.
- **Navigation appearance:** Breadcrumb "Dine / Menu" (quiet text) on leaf; header underline on Dine.
- **Footer appearance:** Standard; CTA band present.
- **Responsive adaptations:** Rows stack; prices stay inline (name left, mono price right) until mobile where they sit on one line; category sub-index becomes a wrap of pills.
- **Motion references:** Rows reveal 500ms stagger 60ms; price slides 4px on hover; category fade on anchor jump.
- **Interaction references:** Menu-row hover (left rule warm + price slide); anchor links smooth-scroll with `scroll-margin-top`; Reserve pill pulses once.
- **Spacing decisions:** Categories `section-md` apart; rows `space-8`; category to first row `space-12`; measure 68ch.

## 3.3 Kitchen & Craft (`/dine/kitchen`)

- **Visual hierarchy:** Eyebrow "THE KITCHEN · CRAFT" → H1 → Lead → craft narrative (image-led) → a mono detail (start time, fire hours) → "Meet the Kitchen" secondary link → closing Reserve.
- **Layout composition:** 60/40 editorial alternating image/text blocks — the tandoor scene (dark, left), the hands (light, right). One deep emotional full-bleed anchor near the close. The mono "data" voice appears as a printed detail.
- **Typography usage:** Fraunces H2 narrative headlines; Public Sans body; mono for the kitchen data line. The craft voice is humble, specific, present-tense.
- **Colour usage:** The ember moment — warm dark image panels; `ember-500` eyebrow; paper text blocks. Green returns in the anchor.
- **Photography placement:** Dark, documentary, close (tandoor mouth, hands, steam) — 3:2 or 4:5. The anchor is 16:9 full-bleed. Real fire, real smoke, real hands.
- **Video placement:** One 6–10s muted tandoor/steam loop (autoplay muted) with a poster frame; user-initiated sound.
- **Icon usage:** Tandoor-flame icon beside the fire data line; a knife icon on the method note. Thin, quiet.
- **Card style:** `card--story` (3:2) for any supplementary craft story.
- **Button style:** Secondary "Meet the Kitchen" → itself or "View the Menu" ghost; primary Reserve stays in header.
- **Form appearance:** None.
- **Navigation appearance:** Breadcrumb "Dine / Kitchen & Craft"; header underline Dine.
- **Footer appearance:** Standard.
- **Responsive adaptations:** 60/40 collapses to image-then-text stacks; the dark panels keep their grade; the mono detail remains legible at `body-sm`.
- **Motion references:** Image lateral drift (left-in); headline rise 12px; firelight 200–400ms warm pulse on highlights; reveals once.
- **Interaction references:** Image hover scale 1.02/700ms; mono detail warms to `ember-400` on hover; arrows shift.
- **Spacing decisions:** Alternate blocks `section-md`; dark panels get extra internal `space-24`; anchor `section-lg`.

## 3.4 Sourcing — Farm-to-Table (`/dine/farm-to-table`)

- **Visual hierarchy:** Eyebrow "FARM TO TABLE" → H1 ("This is where the food comes from") → Lead → sourcing narrative → proof (three facts + certification link) → closing Reserve. Trust precedes the ask.
- **Layout composition:** Long-form editorial in `content-narrow`, alternating prose and 3:2 imagery; a proof block (three mono facts on the grid); a full-bleed emotional anchor of the farm.
- **Typography usage:** Narrative H2s in Fraunces; Public Sans prose; mono for supplier facts, distances, and the certification reference. Plain words, no claims without proof.
- **Colour usage:** Paper-forward with `fern-100` washes behind the proof block; `forest-500` for the certification link; one ember accent.
- **Photography placement:** Real sourcing imagery — the farm, the suppliers, the market counter — 3:2 `card--story`. Anchor 16:9 full-bleed at dusk.
- **Video placement:** One short muted loop (counter, knife, water) with poster; or none.
- **Icon usage:** Certificate icon beside the certification reference; a leaf on the freshness note.
- **Card style:** `card--story` for sourcing stories.
- **Button style:** Secondary "View the Menu" ghost; primary Reserve header; tertiary "View Halal & Sourcing" quiet link in the proof block.
- **Form appearance:** None.
- **Navigation appearance:** Breadcrumb "Dine / Sourcing"; header underline Dine.
- **Footer appearance:** Standard; cross-link to The Market in the prose (IA §13 "fresh from our market").
- **Responsive adaptations:** `content-narrow` persists on mobile (measure comfort); proof block 3-up → 2-up → 1-up; anchor full-bleed.
- **Motion references:** Prose reveals in reading order; proof facts appear reverent 600ms each/200ms stagger (Scene 7 language).
- **Interaction references:** Quiet links underline-grow; certification link opens Halal & Sourcing; rows/hovers per §1.15.
- **Spacing decisions:** `content-narrow` 720px; proof block on `content`; narrative paragraphs `space-12`; anchors `section-lg`.

## 3.5 The Farm — world hub (`/farm`)

- **Visual hierarchy:** Eyebrow "THE FARM · OUR STORY" → H1 promise ("This is the calm we protect") → Lead → editorial sub-index (Our Story · The Experience · Visiting the Farm) → emotional anchor → "Plan Your Visit" CTA.
- **Layout composition:** World-hub template: H1 + lead, one-line sub-index, one deep emotional full-bleed anchor, primary CTA. Peace Seeker persona — unhurried, quiet.
- **Typography usage:** Fraunces H1/H2; Public Sans body; mono for quiet-hours data. The slowest register on the site — short lines, long pauses.
- **Colour usage:** Paper-forward with deep greens; `fern-100` washes; one ember accent max. No promotional noise on the farm pages.
- **Photography placement:** Full of negative space — lawns, trees, light. Anchor 16:9 full-bleed at golden hour. 3:2 editorial imagery for sub-index.
- **Video placement:** The signature soundscape scene (10–15s lawn ambient) available here as a user-initiated playable loop — never autoplay with sound.
- **Icon usage:** Leaf, bird, tree icons in the sub-index; a quiet play/leaf for the soundscape. No decorative icons.
- **Card style:** `card--story` (3:2) for the sub-index leaves.
- **Button style:** Secondary "Plan Your Visit"; primary Reserve header; tertiary "Get Directions" in the visiting leaf.
- **Form appearance:** None.
- **Navigation appearance:** Header underline on The Farm; sub-index pills wrap on tablet.
- **Footer appearance:** Standard; Farm cross-links ("Stay for lunch", "Browse the market") per IA §13.
- **Responsive adaptations:** Sub-index stacks; anchor full-bleed with bottom scrim; imagery single column.
- **Motion references:** Slowest reveals; anchor fades 700ms; headline settles last; parallax ≤8% on the anchor.
- **Interaction references:** Soundscape play control (thin leaf, user-initiated); image hover 1.02; quiet links.
- **Spacing decisions:** `section-lg` between the hub beats; anchor uses full-bleed; quiet-hours data in mono.

## 3.6 Our Story (`/farm/our-story`)

- **Visual hierarchy:** Eyebrow → H1 ("This is the family behind the name") → Lead → long-form narrative → proof facts → closing Reserve.
- **Layout composition:** Long-form editorial in `content-narrow`, prose and 3:2 imagery alternating, generous space. The story of three generations — narrative content placed at the moment of doubt/wonder.
- **Typography usage:** Fraunces narrative H2s; Public Sans prose; italic Fraunces for a personal family note; mono for dates/names. Plain, warm, present-tense.
- **Colour usage:** Paper-forward; one ember accent (a family detail); deep-green anchor. No salesy warmth.
- **Photography placement:** Real family imagery (hands at work, the land, the kitchen) — 3:2 `card--story`, candid, golden hour. Consent always.
- **Video placement:** Optional one muted loop (hands kneading dough); user-initiated.
- **Icon usage:** Minimal — a leaf or sprout accent only.
- **Card style:** `card--story`.
- **Button style:** Primary Reserve header + closing; tertiary "View Halal & Sourcing" in the proof block.
- **Form appearance:** None.
- **Navigation appearance:** Breadcrumb "The Farm / Our Story"; header underline The Farm.
- **Footer appearance:** Standard.
- **Responsive adaptations:** `content-narrow` throughout; imagery 3:2 scales; anchor full-bleed.
- **Motion references:** Prose reveals in reading order; reveals once.
- **Interaction references:** Quiet links; image hover scale.
- **Spacing decisions:** `content-narrow`; paragraphs `space-12`; proof block on `content`.

## 3.7 The Experience (`/farm/experience`)

- **Visual hierarchy:** Eyebrow "THE EXPERIENCE" → H1 ("This is what a day here feels like") → Lead → a day-in-sequence (morning → afternoon → evening, image-led) → quiet-hours note → "Plan Your Visit".
- **Layout composition:** A timeline of imagery — three beats of a day, 60/40 alternating, deep greens and light. The quiet-hours data in mono. Ends with the secondary CTA.
- **Typography usage:** Fraunces H2s naming each beat of the day; Public Sans lead; mono for quiet hours and the "best time to come" line.
- **Colour usage:** Fern-forward; paper breaks; one ember accent (sunset beat). Calm at full screen.
- **Photography placement:** 3:2 editorial, golden light, negative space — the lawn in the morning, shade at noon, the lawn at dusk. Real, quiet hours.
- **Video placement:** One optional ambient lawn loop, user-initiated sound.
- **Icon usage:** Sun, leaf, bird icons on the day's beats. Thin, quiet.
- **Card style:** `card--story` (3:2) per beat.
- **Button style:** Secondary "Plan Your Visit"; primary Reserve header.
- **Form appearance:** None.
- **Navigation appearance:** Breadcrumb "The Farm / The Experience".
- **Footer appearance:** Standard.
- **Responsive adaptations:** Beats stack image-then-text; mono data stays legible.
- **Motion references:** Beats reveal in reading order, slow; image drift lateral.
- **Interaction references:** Image hover; quiet links.
- **Spacing decisions:** Beats `section-md`; quiet-hours line in mono; anchor optional.

## 3.8 Visiting the Farm (`/farm/visiting`)

- **Visual hierarchy:** Eyebrow → H1 ("Here is exactly how to come") → Lead → map + logistics (mono columns) → quiet hours → "Get Directions" + "Plan Your Visit".
- **Layout composition:** 55/45 split — map/dusk image left or right, mono logistics columns (address, hours, parking, best time). Ends with the two utility actions.
- **Typography usage:** Mono data voice for hours/distance/parking; Fraunces H1/H2; Public Sans lead. Data looks like data.
- **Colour usage:** Paper + deep greens; the "Open today" forest dot; one ember accent.
- **Photography placement:** A dusk exterior with warm windows; a line-drawn botanical border around the map (Brand Bible §15). Map has a text equivalent.
- **Video placement:** Optional 4–6s dusk loop (windows flickering) with poster.
- **Icon usage:** Map pin, clock, phone icons beside the mono columns; thin line style.
- **Card style:** None — the data reads as a printed card, not a component.
- **Button style:** Tertiary "Get Directions" (opens maps app) + "Call Us"; secondary "Plan Your Visit"; primary Reserve header.
- **Form appearance:** None.
- **Navigation appearance:** Breadcrumb "The Farm / Visiting the Farm".
- **Footer appearance:** Standard; NAP identical to here.
- **Responsive adaptations:** Map above logistics on mobile; actions stack full-width within margins.
- **Motion references:** Columns set like a printer (300ms stagger); image fades 600ms.
- **Interaction references:** "Get Directions" opens native maps; phone is `tel:`; data columns warm top rule to `ember-400` on hover.
- **Spacing decisions:** `content` 1240px; columns `space-16` apart; mono labels `body-sm`.

## 3.9 The Market — world hub (`/market`)

- **Visual hierarchy:** Eyebrow "THE MARKET · TODAY" → H1 ("Fresh, today, Halal — always") → Lead → today strip (mono) → categories (4 tiles) → certification block → "View Today's Cuts" + "Pre-order".
- **Layout composition:** World-hub template. 60/40 hero (counter image, list right); a mono "today" strip; 4-up `card--market` tiles; a certification facts block; two secondary actions. The certification reference is on the hub, not buried (IA §9).
- **Typography usage:** H1 Fraunces; categories as Fraunces H3; "today" data and prices in mono. Factual, clean, confident.
- **Colour usage:** Bright paper + fern; `forest-500` for links/actions; the single ember "today" dot; certification in deep green. No sales colours.
- **Photography placement:** 1:1 `card--market` tiles (chicken, mutton, prawns & seafood, daily cuts); hero 55/45 counter image; real counter photographed early.
- **Video placement:** One short muted loop (knife slicing / water over counter) with poster.
- **Icon usage:** Market-category icons (chicken, lamb, prawn, fish, daily cut) as line icons; a certificate icon; the "today" ember dot.
- **Card style:** `card--market` — `radius-lg`, square 1:1, one badge maximum ("cut today" chip). Tiles lift one elevation on tap.
- **Button style:** Secondary "View Today's Cuts" + quiet "Pre-order" link (never two primaries). Primary Reserve stays in header.
- **Form appearance:** None on hub (pre-order is its own page).
- **Navigation appearance:** Header underline on The Market; sub-index pills wrap on tablet.
- **Footer appearance:** Standard; the Market column lists all leaves + Pre-order.
- **Responsive adaptations:** 4-up → 2×2 tablet → 1-up mobile; square crop held at every breakpoint; today strip stays one mono line.
- **Motion references:** Tiles reveal staggered 60ms; hero reveal 600ms; brisk honest pace.
- **Interaction references:** Tiles lift elevation + image 1.02 on hover/tap; "today" dot is the single ember accent; category rows warm their rule.
- **Spacing decisions:** `content` 1240px; tiles gutters `space-8`/`space-12`; today strip `section-xs`; certification `section-md`.

## 3.10 Market Leaves — Fresh Cuts · Seafood · Daily Cuts (`/market/fresh-cuts`, `/market/seafood`, `/market/daily-cuts`)

- **Visual hierarchy:** Eyebrow (e.g., "FRESH CUTS · CHICKEN & MUTTON") → H1 → Lead → honesty notes (cut-to-order, daily rates) → catalogue (rows or 1:1 tiles) → "Pre-order" CTA. Trust (Halal, cutting-on-order, price transparency) above the ask.
- **Layout composition:** Inherits the Market hub. A catalogue of cuts as honest rows or 1:1 `card--market` tiles with preparation notes and price indication in mono ("Daily market rates apply" note). Cross-link "Taste it cooked" → Dine/Reserve.
- **Typography usage:** Cut names Public Sans 400 + mono price indication; preparation notes `body-sm`; honesty notes in mono. No marketing adjectives.
- **Colour usage:** Bright paper + fern; one ember accent (a "cut today" chip); certification link `forest-500`.
- **Photography placement:** 1:1 real counter/tile imagery, bright morning light, glistening fresh produce. Real stock, real counter.
- **Video placement:** None, or one shared muted counter loop on the hub only.
- **Icon usage:** Category line icons; certificate icon beside the Halal line.
- **Card style:** `card--market` (radius-lg, square, one badge max).
- **Button style:** Secondary "Pre-order" → `/market/preorder`; tertiary "View Halal & Sourcing" quiet link; primary Reserve header.
- **Form appearance:** None (pre-order is separate).
- **Navigation appearance:** Breadcrumb "The Market / Fresh Cuts" etc.; header underline The Market.
- **Footer appearance:** Standard.
- **Responsive adaptations:** 4-up → 2-up → 1-up; prices inline with names; square crops held.
- **Motion references:** Tiles reveal staggered; rows warm on hover.
- **Interaction references:** Tile lift; price slide on interactive rows; quiet links.
- **Spacing decisions:** `content`; tile gutters `space-8`/`space-12`; honesty note `section-sm`.

## 3.11 Halal & Sourcing (`/market/halal-certification`)

- **Visual hierarchy:** Eyebrow "HALAL · CERTIFIED" → H1 ("Verified Halal, shown not claimed") → lead → the certification facts (mono) → the three trust statements → sourcing narrative → "Visit the Market" CTA.
- **Layout composition:** The Proof scene's language, expanded to a page: type-forward, formal, still. `content-narrow` prose; three trust statements on the grid (Scene 7 composition); certification reference prominent and verifiable.
- **Typography usage:** The calmest, most formal register — Fraunces small-caps or Public Sans letterspaced for facts; mono for certification numbers and references; body for sourcing narrative.
- **Colour usage:** Paper-forward with a whisper of `fern-100` wash; `forest-500` link; one ember rule. Trust is shown, not shouted.
- **Photography placement:** Optional real counter/hygiene imagery 3:2; the page is primarily typographic.
- **Video placement:** None.
- **Icon usage:** Certificate icon; a small respected certification mark (watermark, not badge).
- **Card style:** None — facts read as printed lines, not cards.
- **Button style:** Secondary "Visit the Market" + quiet "View Today's Cuts"; primary Reserve header.
- **Form appearance:** None.
- **Navigation appearance:** Breadcrumb "The Market / Halal & Sourcing".
- **Footer appearance:** Standard; the trust strip links here from every page.
- **Responsive adaptations:** Three statements 3-up → 2-up → 1-up; `content-narrow` prose held.
- **Motion references:** Facts appear reverently (600ms each, 200ms stagger); nothing else moves.
- **Interaction references:** The certification link and Reserve only — trust is not clickable noise.
- **Spacing decisions:** `section-lg` vertical; statements on `content`; certification reference in mono.

## 3.12 Market Pre-order (`/market/preorder`)

- **Visual hierarchy:** Eyebrow "THE MARKET · PRE-ORDER" → H1 ("Have it ready when you arrive") → Lead → item list (today's cuts, tappable) → pickup time → phone → submit → promise line. Two required fields (items, pickup time) + phone.
- **Layout composition:** `content-form` (≤560px), centred — the calmest form in the market. Item selection as a quiet list with steppers; pickup time (native picker); phone (`tel`); submit as a secondary-style button "Send pre-order"; call fallback below.
- **Typography usage:** Form title Fraunces H2; labels Public Sans body-sm; quantities in mono; the promise "Ready when you arrive" as a warm lead.
- **Colour usage:** Paper surfaces; `forest-500` for the primary submit and selected items; one ember accent max; warm success green on confirmation.
- **Photography placement:** A single 3:2 image of the counter above the form, real, morning light. Nothing decorative.
- **Video placement:** None.
- **Icon usage:** Stepper quantity icons; phone icon on the fallback; a leaf on the freshness note.
- **Card style:** None — the order is a list, not cards (Design System §23).
- **Button style:** Submit "Send pre-order" (one primary on the page); quiet "Prefer to talk? Call us" link.
- **Form appearance:** Per §1.10: 48px fields, visible labels, sample placeholders, inline warm errors, `tel`/native pickers, `aria-invalid` + `aria-describedby`.
- **Navigation appearance:** Breadcrumb "The Market / Pre-order"; header underline The Market.
- **Footer appearance:** Standard; the market column links here.
- **Responsive adaptations:** Full-width within margins on mobile; item rows stack; steppers keep 44px targets.
- **Motion references:** Submit → success calm transition 400ms; check draws ≤600ms.
- **Interaction references:** Item toggle states; stepper tap; success shows concrete pickup time + "same order again?" shortcut on return (IA §9).
- **Spacing decisions:** `content-form` 560px; groups `space-12`; submit `space-16` above the fallback.

## 3.13 Celebrate — world hub (`/celebrate`)

- **Visual hierarchy:** Eyebrow "CELEBRATE" → H1 ("Make the occasion feel like the occasion") → Lead → occasions (editorial rows) → packages (indicative ranges) → proposal form → "Plan an Event" / "Request a Proposal". The response promise "We reply within one working day" is explicit on the form.
- **Layout composition:** World-hub template. 55/45 hero (real event photography); occasions as three editorial rows (Birthday · Family Gatherings · Corporate); packages as clear rows with indicative mono ranges (never hidden); the proposal form in `content-form`.
- **Typography usage:** Fraunces H1/H2; occasion names Public Sans 500; package ranges and headcounts in mono; the response promise in Public Sans body-sm. Celebration register warm and ceremonious; corporate register direct and organised (two paths on one page or split leaves).
- **Colour usage:** The saffron moment — ceremonial accents allowed here (saffron-100 washes, saffron-400 accents); ember for the occasion rows; deep-green anchors. One ceremonial accent per viewport.
- **Photography placement:** Real event imagery — a celebration, a toast, a family gathering — 16:9 `card--event` or full-bleed anchor. Never stock.
- **Video placement:** One muted 8–12s loop (candles lit / toast at dusk / string lights) with poster; user-initiated sound.
- **Icon usage:** Candle, gift, family icons on the occasion rows; a calendar icon on the proposal form.
- **Card style:** `card--event` (16:9) for occasion imagery; packages as rows, not cards (Design System §22/§23).
- **Button style:** Secondary "Plan an Event" + "Request a Proposal"; primary Reserve header. Corporate path: "Request a Proposal" with a named response window.
- **Form appearance:** Proposal form per §1.10: occasion, date, headcount, contact + optional budget band/message/company; corporate toggle adds company/logistics fields; helper line carries the response promise; call fallback present.
- **Navigation appearance:** Header underline on Celebrate; sub-index pills (Birthdays · Gatherings · Corporate) wrap on tablet.
- **Footer appearance:** Standard; Celebrate column lists all leaves + Packages.
- **Responsive adaptations:** Occasions 2-up + 1; packages stack; form full-width on mobile; hero stacks.
- **Motion references:** Occasion rows reveal in order; the proposal form is the calmest block; imagery glows in 700ms.
- **Interaction references:** Corporate toggle reveals company fields; proposal success "Thank you — we will reply within one working day"; occasion preview links underline-grow.
- **Spacing decisions:** `section-lg` hub beats; packages on `content`; form `content-form`; occasion rows `space-12`.

## 3.14 Celebration Leaves — Family Gatherings · Birthday Parties · Corporate Events (`/celebrate/family-gatherings`, `/celebrate/birthday-parties`, `/celebrate/corporate-events`)

- **Visual hierarchy:** Inherits the Celebrate hub. Each leaf: Eyebrow → H1 (occasion-specific promise) → Lead → what the occasion includes (space, menu, decor, coordinator — rows) → real event imagery → packages link → "Plan an Event"/"Request a Proposal".
- **Layout composition:** Editorial rows + `card--event` imagery; corporate leaf leads with facts (capacity, AV, parking, GST) in mono, direct and organised.
- **Typography usage:** Occasion promises in Fraunces; inclusion lists as Public Sans rows with mono data (capacity, price band); corporate copy logistical and specific.
- **Colour usage:** Celebration leaves warm with saffron touches; corporate leaf stays forest (organised, trusted). One accent per viewport.
- **Photography placement:** Real event photography 16:9 — a birthday the child will remember; a family gathering; a corporate offsite. Never stock.
- **Video placement:** None, or shared celebrate hub loop.
- **Icon usage:** Candle/gift (celebration), table/group (gatherings), calendar/fact (corporate).
- **Card style:** `card--event` (16:9).
- **Button style:** Secondary "Plan an Event" / "Request a Proposal"; primary Reserve header.
- **Form appearance:** Proposal form (as hub) on each leaf.
- **Navigation appearance:** Breadcrumb "Celebrate / Birthday Parties" etc.
- **Footer appearance:** Standard.
- **Responsive adaptations:** Rows stack; imagery 16:9 scales; corporate facts columns 2-up → 1-up.
- **Motion references:** Rows reveal in order; imagery glows.
- **Interaction references:** As hub.
- **Spacing decisions:** As hub.

## 3.15 Packages & Pricing (`/celebrate/packages`)

- **Visual hierarchy:** Eyebrow "PACKAGES & PRICING" → H1 ("Clear packages, no surprises") → Lead → package rows/table with indicative ranges (mono) → what's included → "Plan an Event".
- **Layout composition:** Honest pricing: a quiet table (Design System §22) or rows with indicative ranges and a "daily rates apply"-style note where relevant. Never hide price (IA §10). A note on the single point of contact.
- **Typography usage:** Package names Fraunces H3; inclusions Public Sans body-sm; ranges and headcounts in mono. Clarity over cleverness.
- **Colour usage:** Paper + forest; saffron accents reserved for celebration tiers; one accent max.
- **Photography placement:** A single 16:9 event image; the page is otherwise typographic.
- **Video placement:** None.
- **Icon usage:** Calendar, table, gift icons on tiers.
- **Card style:** None — a table or rows, not cards (Design System §22).
- **Button style:** Secondary "Plan an Event"; primary Reserve header.
- **Form appearance:** None (proposal on hub/leaves).
- **Navigation appearance:** Breadcrumb "Celebrate / Packages & Pricing".
- **Footer appearance:** Standard.
- **Responsive adaptations:** Table becomes stacked rows on mobile; mono ranges stay legible.
- **Motion references:** Rows reveal in order; no motion beyond reveals.
- **Interaction references:** Row hover `fern-100` at 40%; quiet links.
- **Spacing decisions:** `content`; table rows `space-8`; section tiers standard.

## 3.16 Visit — utility hub (`/visit`)

- **Visual hierarchy:** Eyebrow "THE VISIT" → H1 ("Come to us, easily") → Lead → three quiet utility panels (Location · Hours · Contact) → directions/call actions. Utility, always reachable, calm.
- **Layout composition:** Three quiet editorial panels (or rows) with mono data; the "Open today" signal with its forest dot; actions among the data. Simpler than a world hub — it is a utility page.
- **Typography usage:** H1 Fraunces; labels Public Sans; hours/address/phone in mono. Data looks like data.
- **Colour usage:** Paper + deep greens; the forest "Open today" dot; one ember accent.
- **Photography placement:** One dusk exterior image (warm windows) or the map; line-drawn botanical border option (Brand Bible §15).
- **Video placement:** Optional 4–6s dusk loop.
- **Icon usage:** Map pin, clock, phone, WhatsApp icons.
- **Card style:** Quiet editorial panels, not marketing cards.
- **Button style:** Tertiary "Get Directions" + "Call Us"; primary Reserve header.
- **Form appearance:** None (Contact leaf has the form).
- **Navigation appearance:** Header "Visit" quiet utility link; current state if active.
- **Footer appearance:** Standard; NAP identical.
- **Responsive adaptations:** Panels stack; actions full-width within margins on mobile.
- **Motion references:** Image fades 600ms; data columns set like a printer.
- **Interaction references:** Directions open maps app; phone `tel:`; "Open today" is an accurate live state (`aria-live="polite"`).
- **Spacing decisions:** `content`; panels `space-16` apart; mono labels `body-sm`.

## 3.17 Location & Directions · Hours (`/visit/location`, `/visit/hours`)

- **Visual hierarchy:** Inherits the Visit hub, single-panel focus: Location (map + address + directions) or Hours (open-now signal + weekly hours in mono + "Reserve a Table").
- **Layout composition:** 55/45 split — map/image and mono data; Hours is a calm list with the "Open today" state leading.
- **Typography usage:** Mono data voice throughout; Fraunces H1/H2; Public Sans lead.
- **Colour usage:** Paper + deep greens; forest "Open today" dot; one ember accent.
- **Photography placement:** Map with botanical border; dusk exterior option.
- **Video placement:** None.
- **Icon usage:** Map pin, clock, phone.
- **Card style:** None.
- **Button style:** Tertiary "Get Directions"; Hours page primary "Reserve a Table" (header + closing).
- **Form appearance:** None.
- **Navigation appearance:** Breadcrumb "Visit / Location" / "Visit / Hours".
- **Footer appearance:** Standard.
- **Responsive adaptations:** Stack; actions full-width.
- **Motion references:** Data sets like a printer.
- **Interaction references:** Native maps/`tel:` links.
- **Spacing decisions:** `content`.

## 3.18 Contact — Talk to Us (`/visit/contact`)

- **Visual hierarchy:** Eyebrow "TALK TO US" → H1 ("Talk to a person") → Lead → contact channels (call/WhatsApp/email, mono) → message form → send → fallback line. The human fallback is never hidden.
- **Layout composition:** 55/45 — channels and map left, message form right; or form-centred with channels above. `content-form` for the form; `content` for the split.
- **Typography usage:** H1 Fraunces; channel labels Public Sans; phone/email/hours in mono; form labels plain nouns.
- **Colour usage:** Paper + forest links; WhatsApp in a quiet green; one ember accent max.
- **Photography placement:** Map with botanical border; optional dusk exterior.
- **Video placement:** None.
- **Icon usage:** Phone, WhatsApp, email, map pin.
- **Card style:** None.
- **Button style:** Submit "Send message" (one primary on the page — Reserve stays in header); quiet "Prefer to talk? Call us" link.
- **Form appearance:** Per §1.10: name, phone/email, textarea (min 96px), visible labels, inline warm errors, success "We received your message. A person will reply soon."
- **Navigation appearance:** Breadcrumb "Visit / Contact"; header "Visit" utility.
- **Footer appearance:** Standard; "Talk to Us" in Visit & Connect column.
- **Responsive adaptations:** Channels above form on mobile; form full-width.
- **Motion references:** Submit → success 400ms; check draw ≤600ms.
- **Interaction references:** `tel:`, `whatsapp:` deep links open native apps; call fallback present.
- **Spacing decisions:** `content` split; form `content-form`; channels `space-16`.

## 3.19 Reserve a Table (`/reserve`)

- **Visual hierarchy:** Eyebrow "RESERVATIONS" → H1 ("When should we expect you?") → Lead → three required fields → optional occasion → contact preference (WhatsApp default) → submit → fallback. The calmest form in the system.
- **Layout composition:** `content-form` (≤560px), centred, no competing content above it. The page is the form.
- **Typography usage:** H1 Fraunces; group labels ("The Occasion", "Your Details") Public Sans; field labels Public Sans body-sm; the submit label from the CTA vocabulary ("Reserve our table").
- **Colour usage:** Paper surfaces; `forest-500` submit; ember focus/error (warm); success `#3E6B46`. One accent per viewport.
- **Photography placement:** None on the form — the reserve sheet is typographic calm (Scene 12 imagery lives on the homepage).
- **Video placement:** None.
- **Icon usage:** Calendar/clock/phone affixes inside fields; WhatsApp icon on the default choice.
- **Card style:** None.
- **Button style:** Primary "Reserve our table" (full-width within `content-form`); quiet "Prefer to talk? Call us — a person answers."
- **Form appearance:** Per §1.10 and IA §8: date, time, party size (required); occasion optional; contact preference (WhatsApp default); "Remind me the day before" is the only opt-in; warm alternatives-first failure states; success with concrete detail + add-to-calendar + directions.
- **Navigation appearance:** Standard header; Reserve pill active state if any.
- **Footer appearance:** Standard; CTA band optional.
- **Responsive adaptations:** Full-width within grid margins on mobile; date+time stack; native pickers; keyboard types match.
- **Motion references:** Labels float on focus (200ms); errors fade + 4px rise (200ms); submit → success 400ms; check draws ≤600ms.
- **Interaction references:** Floating labels; inline errors at field on blur/submit; success includes add-to-calendar and directions; the pill pulsed once on arrival.
- **Spacing decisions:** `content-form` 560px; groups `space-12`; fields `space-8`; submit `space-16` above fallback.

## 3.20 Confirmation (`/reserve/confirmation`)

- **Visual hierarchy:** Eyebrow "CONFIRMATION" → H1 ("Your table is held") → concrete details (date, time, party, lawn-table note) in mono → add-to-calendar + directions + call → gentle post-visit line. "You are taken care of."
- **Layout composition:** Centred `content-narrow`; the confirmation reads like a printed card — details in mono, actions as quiet links, no dashboard.
- **Typography usage:** H1 Fraunces; details in mono (data reads as proof); the note in Public Sans body; no exclamation marks.
- **Colour usage:** Paper; forest for actions; one ember detail. Calm success, no confetti.
- **Photography placement:** Optional small dusk image; otherwise typographic.
- **Video placement:** None.
- **Icon usage:** Check icon (draws ≤600ms); calendar, map pin, phone icons on actions.
- **Card style:** None — a printed confirmation, not a card.
- **Button style:** Tertiary "Add to calendar", "Get Directions", "Call us"; the header Reserve remains but is redundant here.
- **Form appearance:** N/A — the moment after the form.
- **Navigation appearance:** Standard; the bottom bar may show a "Today's Cuts" badge if the market was visited (context memory, IA §11).
- **Footer appearance:** Standard.
- **Responsive adaptations:** Centred stack; actions full-width within margins on mobile.
- **Motion references:** Check draw ≤600ms; the note fades in; everything else at rest.
- **Interaction references:** Add-to-calendar; directions open maps; phone `tel:`; the only follow-up is a quiet "we would love to see you again" — never a hard sell.
- **Spacing decisions:** `content-narrow` 720px; details `space-8`; actions `space-12`.

## 3.21 Questions — FAQ (`/faq`)

- **Visual hierarchy:** Eyebrow "QUESTIONS" → H1 ("Every question, plainly answered") → groups (Halal & sourcing · Dining · The Market · Events · Visiting) → accordion answers → closing "Still wondering? Call us" + Reserve.
- **Layout composition:** `content-narrow`, centred; group labels as H2s; accordions (one open at a time) with answers at 1–3 sentences ending in a path to action. No dead ends.
- **Typography usage:** H1 Fraunces; questions Public Sans 500 (56px tap rows); answers Public Sans body; data (hours, ranges) in mono.
- **Colour usage:** Paper; `forest-500` links/actions; one ember accent on the closing line.
- **Photography placement:** None (or one small dusk image at the close).
- **Video placement:** None.
- **Icon usage:** Chevron on accordion; map pin/phone on practical answers.
- **Card style:** None — accordion rows, not cards.
- **Button style:** Quiet links inside answers; closing "Call us" + primary Reserve.
- **Form appearance:** None.
- **Navigation appearance:** Breadcrumb or "Questions" in footer/utility; header Reserve persistent.
- **Footer appearance:** Standard; FAQ in Visit & Connect column.
- **Responsive adaptations:** Single column; accordion rows ≥56px; answers `content-narrow`.
- **Motion references:** Accordion panels fade 300–400ms in place; `scroll-margin-top` on anchors.
- **Interaction references:** `aria-expanded`/`aria-controls` on accordion buttons; one panel open at a time; answers always offer a next step.
- **Spacing decisions:** `content-narrow` 720px; groups `section-md`; rows `space-8`.

## 3.22 Gallery

- **Visual hierarchy:** Eyebrow "GALLERY" → H1 ("The farm, in photographs") → Lead → quiet filter (All · The Farm · The Kitchen · The Table) → editorial mosaic → captions with world links.
- **Layout composition:** Asymmetric editorial mosaic — large shots bleed, small shots rest; no uniform card grid. A quiet inline filter (chips), not a dashboard. Lightbox at Level 3 for full-screen viewing.
- **Typography usage:** H1 Fraunces; captions Public Sans `body-sm`; world links in `forest-500`. Captions are complete sentences.
- **Colour usage:** Paper canvas; the images carry the colour; one ember accent on the active filter or a highlighted image.
- **Photography placement:** Real imagery only — farm, kitchen, table, market — at varied ratios (3:2, 4:5, 16:9), always with negative space and the constant warm grade.
- **Video placement:** None in the mosaic (or a single muted loop pinned as one "live" tile).
- **Icon usage:** Filter chips (text only); lightbox controls (‹ › ✕); a play icon if a loop is present.
- **Card style:** `card--media` (radius-0) — images as windows, never bordered cards.
- **Button style:** Quiet "Load more" link only; no competing asks.
- **Form appearance:** None.
- **Navigation appearance:** Header standard; filter is inline; breadcrumb optional.
- **Footer appearance:** Standard; Explore column links here.
- **Responsive adaptations:** Mosaic → 2-up pairs (tablet) → single column (mobile); lightbox full-screen; images keep aspect-ratio boxes (zero CLS).
- **Motion references:** Images lazy-load and reveal staggered; filter swap fades 300–400ms; lightbox fades in.
- **Interaction references:** Tap opens the lightbox (focus trapped, `Esc` closes, ← → navigates); captions link to the image's world; every image a doorway back to a world page.
- **Spacing decisions:** Mosaic gutters `space-8`; captions `space-6` below; section tiers standard.

---

# Part 4 — The Quality Bar & Handoff Notes

## 4.1 Accessibility-in-Design (visual decisions that carry accessibility)

- Type on imagery always protected by a scrim/duotone (40–70% rising from text edge); text on imagery never floats unprotected.
- Contrast: body ≥4.5:1, large text ≥3:1; `taupe-400`/`sand-300` never used for text.
- Focus ring: 2px `ember-500` with 2px paper gap (deep green gap on dark scenes); visible on every interactive element; `:focus-visible` semantics.
- Touch targets ≥44px; bottom bar 64px; accordion rows ≥56px.
- Reduced motion: every animated moment has a calm static equivalent — the film becomes a photograph album and the story survives.
- Colour is never the only signal: weight, underline, and pattern accompany every colour state.
- One H1 per page; ordered headings; landmarks; skip-to-content first.
- Live data ("Open today", availability, loading) announced `aria-live="polite"` in plain words.

## 4.2 Performance-in-Design

- Every image carries explicit `width`/`height` + `aspect-ratio`; hero preloaded, below-fold lazy with 300px margin (CLS <0.05 target).
- One grade applied at source; assets AVIF/WebP with JPEG fallback and `srcset`.
- Video: source resolution only, poster frames always, lazy-init non-hero; one video per viewport.
- No animation libraries — IntersectionObserver + CSS transforms; reveals fire once in reading order.
- Tokens compile to CSS; no per-page value invention; budgets enforced in CI (LCP <1.8s, INP <200ms).

## 4.3 The Review Checklist (sign-off before build)

- [ ] Every screen traces to the IA page register and the UX wireframes — no improvised layouts.
- [ ] Ratio discipline held: ~70% paper, ~25% green, ≤5% accent; one accent per viewport.
- [ ] One primary CTA per viewport; Reserve is persistent and identical everywhere.
- [ ] Trust content (certification, freshness, hours) appears above the first conversion moment on every world page.
- [ ] Editorial splits are 60/40, 55/45, or 70/30 — never 50/50; full-bleed reserved for emotional scenes only.
- [ ] The quiet centre is respected on every frame; no template patterns (no carousels, mega-menus, auto-rotating testimonials, hero-with-search).
- [ ] Photography is real and graded warm; nothing stock, nothing posed-at-camera.
- [ ] Type hierarchy is Fraunces/Public Sans/mono per role; no extra-bolds; no ad-hoc sizes or spacing.
- [ ] Forms follow §1.10: three required fields on reserve, visible labels, warm alternatives-first errors, human fallback present.
- [ ] Motion honours reduced motion; hero intro once; reveals once; the single reserve-pill pulse is the only attention cue.
- [ ] WCAG 2.1 AA, Core Web Vitals budgets, and token discipline are binding.

## 4.4 Do / Don't Quick Reference

| Do | Don't |
|---|---|
| Warm paper surfaces, deep greens, one point of heat | Loud reds, neon, gradients, rainbow palettes |
| Editorial Fraunces headlines in generous whitespace | Template hero-with-search, generic card grids |
| Real farm, kitchen, table, and market photography | Stock photography, posed family shots |
| Slow ambient video with posters and no autoplay sound | Jump cuts, autoplay audio, fast montage |
| One idea per screen, clear Reserve path | Clutter, carousels, pop-up promo, countdowns |
| Sharp corners, thin 1.5px icons, precise spacing | Rounded playful UI, bold icon sets, cramped type |
| Data in mono, prices shown, hours shown | Hidden pricing, vague hours, sales language |
| Calm, honest, plainspoken copy | Exclamation marks, hype, superlatives, urgency |

---

### The final measure
When it is right, the site will not feel like a website. It will feel like an invitation to drive out of the city. **"From our soil to your table — farm-fresh, family-warm, always Halal, always honest."** (Brand Bible, brand promise line.) Every high-fidelity decision above exists so that sentence can breathe.

End of High Fidelity Visual Design Specification v1.0.
