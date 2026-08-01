# Simran Farm & Restaurant
## Design System Specification

Version 1.0 — Master Design Specification

The single source of truth for every screen and component across the Simran Farm & Restaurant experience. Companion to the Brand Bible v1.0, the Information Architecture v1.0, and the Cinematic Homepage Storyboard v1.0. This document governs how the brand becomes interface.

This specification contains no UI, no React components, and no framework decisions. It defines the system — the tokens, rules, behaviours, and component contracts — that any implementation must follow.

---

## How to Use This Document

- The **Design Tokens (3)** are the foundation. Every pixel, colour, and motion value in the system derives from them. Nothing hardcodes.
- The **Systems (4–12)** define layout, imagery, and media behaviour at page scale.
- The **Components (13–26)** define reusable pieces. Each follows the same ten-point contract: Purpose, Anatomy, Variants, States, Usage Rules, Accessibility Rules, Animation Behaviour, Responsive Behaviour, Do, Don't.
- The **Behaviour Systems (27–31)** govern motion, scroll, hover, focus, and accessibility globally.
- The **Governance (32–36)** defines how the system is themed, measured, named, and organised.
- When a design decision conflicts with this document, this document wins. Changes require Principal Design review and a version bump.

| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026 | Principal Product Design | Initial design system specification |

---

# 1. Design Principles

Eight principles derived from the Brand Bible. Every component must satisfy all of them; if a component cannot, the component is wrong.

1. **Content first.** Components are invisible infrastructure. Guests should see food, farm, family, and light — never "cards", "modals", or "systems". If a component draws attention to itself, it fails.
2. **Warm minimalism.** Restraint is the luxury signal. One idea per screen, one primary action per screen, generous whitespace, nothing decorative added.
3. **Calm by default.** Motion breathes, it never performs. Durations are slow enough to feel considered, fast enough to feel responsive. Bounce, shake, and continuous animation are prohibited.
4. **Trust is designed, not claimed.** Certification, freshness, hours, and sourcing appear as first-class content above every conversion moment. The interface never asks for a decision before it has earned one.
5. **Editorial rhythm.** The interface is a magazine, not a dashboard. Hierarchy comes from type scale and whitespace, never from boxes, panels, or decoration.
6. **Accessible by default.** WCAG 2.1 AA is the baseline, not a stretch goal. Focus, contrast, keyboard, and reduced motion are solved at token level so every component inherits them.
7. **Token-driven.** Every colour, size, space, radius, shadow, and duration is a token. There are no local values, no arbitrary numbers, no one-off spacing.
8. **Rare but refined.** Few component types, each finished to a very high standard. A new component is only added when existing ones provably cannot express the need — absence is a feature (Brand Bible 22).

---

# 2. Visual Language

### The statement
**Warm minimalism — quiet luxury rooted in the land.** Warm paper surfaces hold deep, living greens. An editorial serif tells the story; a quiet sans organises the facts. One point of terracotta heat warms each composition. Space is the most expensive material we use. Motion is a slow breath.

### The five visual pillars (from Brand Bible 30)
1. **Earth and light** — the paper / fern / ember / saffron palette, calm at rest.
2. **The editorial serif voice** — Fraunces leads; Public Sans serves; mono records the facts.
3. **Generous space** — roughly 70% air by instinct; the luxury is the silence between elements.
4. **Honest, lived-in imagery** — golden-hour photography, real farm, real hands, real food.
5. **Restrained motion** — motion that breathes rather than performs.

### The visual attributes
Calm · Warm · Premium · Organic · Editorial · Modern · Timeless · Honest.

### Non-negotiables (the "we never" list)
- We never use loud colours, neon, or gradients as decoration.
- We never use template patterns: carousels, mega-menus, sticky chat-bots, confetti, countdowns, rotating testimonial sliders (Brand Bible 22 reserve).
- We never stack badges, chips, and tags into visual noise.
- We never place text on imagery without a scrim or duotone that guarantees contrast.
- We never use stock photography or fabricated testimonials.
- We never break the one-primary-action rule.

---

# 3. Design Tokens

Tokens are the atomic values of the system. Naming follows `--<domain>-<family>-<step>`; see Section 35 for full naming rules.

## 3.1 Colours

### Brand palette (from Brand Bible 10)

**Paper — warm neutrals**

| Token | HEX | Role |
|---|---|---|
| `--color-paper-50` | `#FBF8F3` | Primary background — "the cream of the tablecloth" |
| `--color-paper-100` | `#F5F0E7` | Secondary background, cards |
| `--color-paper-200` | `#ECE5D8` | Elevated surfaces, wells |
| `--color-sand-300` | `#E0D5C2` | Hairline borders, dividers |
| `--color-taupe-400` | `#B7A892` | Disabled, placeholders, secondary lines |
| `--color-stone-500` | `#8A7A64` | Secondary body text |
| `--color-slate-600` | `#5C5244` | Tertiary text, muted emphasis |
| `--color-ink-700` | `#3A342C` | Primary body text |
| `--color-ink-800` | `#262219` | Headlines |
| `--color-ink-900` | `#1A1710` | Near-black text, footer, deepest surfaces |

**Fern — farm greens (primary brand colour)**

| Token | HEX | Role |
|---|---|---|
| `--color-fern-100` | `#E7EEE4` | Soft green wash, icons on light |
| `--color-fern-200` | `#CFDDC9` | Green tint surfaces |
| `--color-fern-300` | `#9DB893` | Green hairlines, illustrations |
| `--color-leaf-400` | `#6E9267` | Secondary green, selected states |
| `--color-forest-500` | `#47684B` | Primary interactive green |
| `--color-pine-600` | `#2F4A38` | Deep green, hover, active nav |
| `--color-night-700` | `#22362A` | Dark green surfaces, footer alt |
| `--color-deep-800` | `#18251D` | Deepest green, overlay tints |

**Ember — heat accents (used sparingly)**

| Token | HEX | Role |
|---|---|---|
| `--color-ember-100` | `#F3E3D4` | Terracotta tint washes |
| `--color-ember-400` | `#C97A4E` | Hover / secondary accent |
| `--color-ember-500` | `#B9552E` | The brand accent — one pop of warmth per viewport |
| `--color-ember-600` | `#9C4527` | Accent hover, focus ring |

**Saffron — ceremonial gold (rarely used)**

| Token | HEX | Role |
|---|---|---|
| `--color-saffron-100` | `#F2E3C4` | Gold tint, celebration accents |
| `--color-saffron-400` | `#C9973E` | Star ratings, celebration moments |
| `--color-saffron-500` | `#B07F2C` | Saffron text on light |

**Status (tuned warm, never default blue/red)**

| Token | HEX | Role |
|---|---|---|
| `--color-positive` | `#3E6B46` | Success (forest-leaning) |
| `--color-negative` | `#B3442C` | Error (ember-leaning) |
| `--color-warning` | `#A87C1F` | Saffron-leaning caution |

### Semantic tokens (the mapping the interface actually uses)

| Token | Maps to | Use |
|---|---|---|
| `--color-bg` | `paper-50` | Page background |
| `--color-surface` | `paper-100` | Cards, secondary sections |
| `--color-surface-raised` | `paper-200` | Wells, inner panels |
| `--color-primary` | `forest-500` | Primary buttons, links, selected |
| `--color-primary-hover` | `pine-600` | Primary hover |
| `--color-primary-active` | `night-700` | Primary pressed |
| `--color-accent` | `ember-500` | One accent per viewport |
| `--color-accent-hover` | `ember-600` | Accent hover |
| `--color-ceremonial` | `saffron-500` | Celebration moments only |
| `--color-text-primary` | `ink-800` | Headlines |
| `--color-text-body` | `ink-700` | Body |
| `--color-text-secondary` | `stone-500` | Secondary text |
| `--color-text-tertiary` | `slate-600` | Tertiary text |
| `--color-text-inverse` | `paper-50` | Text on deep surfaces |
| `--color-border` | `sand-300` | Hairlines, dividers |
| `--color-border-strong` | `taupe-400` | Strong borders, focus offset |
| `--color-focus` | `ember-500` | Focus rings |
| `--color-overlay` | `deep-800` at 40–70% | Scrims over imagery |
| `--color-disabled-bg` | `sand-300` at 40% | Disabled fills |
| `--color-disabled-text` | `taupe-400` | Disabled text |

### Palette usage ratios (the discipline)
- Paper family: ~70% of any surface area.
- Fern/forest greens: ~25%.
- Ember + saffron combined: ≤5%, one accent point at a time. If ember is present, saffron is absent — and vice-versa.

### Contrast commitments (WCAG AA)
- `text-body` (`ink-700`) on `bg` (`paper-50`): ≈ 10:1. Pass for all text.
- `text-primary` (`ink-800`) on `bg`: ≈ 11:1. Pass.
- `text-inverse` (`paper-50`) on `primary` (`forest-500`): ≈ 7.6:1. Pass for small text.
- `accent` (`ember-500`) on `bg`: ≈ 4.6:1. **Large text and icons only** — never small body copy.
- `taupe-400` and `sand-300`: decorative only, never text.
- Any combination not listed must be checked against WCAG 2.1 before use.

## 3.2 Typography

### Families
| Token | Family | Role |
|---|---|---|
| `--font-display` | Fraunces (variable; `opsz`, `SOFT` axes) | Headlines, display, pull quotes |
| `--font-sans` | Public Sans | Body, UI, buttons, forms, nav |
| `--font-mono` | IBM Plex Mono | Data only: hours, prices, table numbers, certification refs |
| `--font-gujarati-display` | Noto Serif Gujarati | Gujarati headlines (fallback) |
| `--font-gujarati-sans` | Noto Sans Gujarati | Gujarati body (fallback) |

### Type scale (fluid; mobile-first)

| Token | Desktop | Mobile | Weight | Line-height | Tracking | Role |
|---|---|---|---|---|---|---|
| `--type-display-xl` | 88px | 56px | Fraunces 320–360 | 1.02 | −0.02em | Hero, film title |
| `--type-h1` | 64px | 40px | Fraunces 340–400 | 1.06 | −0.015em | Page headline |
| `--type-h2` | 44px | 32px | Fraunces 360–400 | 1.10 | −0.01em | Section headline |
| `--type-h3` | 30px | 26px | Fraunces 400 | 1.2 | 0 | Sub-block |
| `--type-h4` | 22px | 20px | Fraunces 420 / Sans 600 | 1.3 | 0 | Small section |
| `--type-lead` | 20px | 18px | Sans 400 | 1.6 | 0 | Lead paragraph |
| `--type-body` | 17px | 16px | Sans 400 | 1.65 | 0 | Body copy |
| `--type-body-sm` | 14px | 14px | Sans 400 | 1.5 | 0 | Captions, meta |
| `--type-label` | 13px | 12px | Fraunces italic small-caps / Sans 500 | 1.2 | +0.10em uppercase | Eyebrows, labels |
| `--type-mono` | 13px | 13px | Mono 400 | 1.4 | 0 | Data |

### Usage rules
- **One H1 per page.** H2s in narrative order; nothing skips levels.
- **Eyebrows open every section**: 1–3 words, uppercase, letterspaced, `stone-500` or `forest-500`.
- **Headlines** ≤ 12 words; one line at desktop preferred.
- **Lead** ≤ 50 words after every headline.
- **Body** never below 16px on mobile; measure ≤ 68 characters.
- **Italic serif** reserved for spoken emphasis — quotes, personal notes. Rare.
- **Mono** is for data only: hours, prices, table numbers, dates, certification numbers.
- **Gujarati text**: +12% line-height for script ascenders; weights mapped to the sans/serif roles.
- **Weight discipline:** Sans 400/500 only (600 for small interactive emphasis). Fraunces 320–430. No extra-bolds.

## 3.3 Spacing

4px base, 8px rhythm.

| Token | Value | Typical use |
|---|---|---|
| `--space-2` | 4px | Icon-to-label gap |
| `--space-4` | 8px | Micro gaps, inline spacing |
| `--space-6` | 12px | Field padding, small internals |
| `--space-8` | 16px | Card padding (mobile), form elements |
| `--space-12` | 24px | Standard component padding |
| `--space-16` | 32px | Between related blocks |
| `--space-20` | 40px | Between grouped content |
| `--space-24` | 48px | Section-internal rhythm, form groups |
| `--space-32` | 64px | Between major sections (mobile) |
| `--space-40` | 80px | Between major sections (desktop) |
| `--space-48` | 96px | Large section separation |
| `--space-64` | 128px | Page-level breathing room |
| `--space-80` | 160px | Hero / landing vertical padding |

**Rules:** tokens only, no ad-hoc values. When in doubt, take the next token up — generosity is the brand.

## 3.4 Grid

| Token | Value |
|---|---|
| `--grid-columns` | 12 |
| `--grid-gutter` | 24px (desktop) / 16px (tablet & mobile) |
| `--grid-margin` | 80px (desktop) / 40px (tablet) / 20px (mobile) |
| `--grid-container` | 1440px max |
| `--grid-content` | 1240px max |
| `--grid-baseline` | 8px |

See Sections 4–8 for layout and container rules.

## 3.5 Radius

| Token | Value | Use |
|---|---|---|
| `--radius-0` | 0px | Default — images, cards, buttons, inputs |
| `--radius-sm` | 2px | Gentle refinement |
| `--radius-md` | 4px | Small tags, chips, icon containers |
| `--radius-lg` | 8px | Media cards, market tiles, modals (cap 12px) |
| `--radius-full` | 999px | Pills, avatars |

**Rules:** default is 0 — sharpness is the editorial signature. 12px is the absolute cap for any surface. `radius-full` is reserved for the Reserve pill and avatar dots.

## 3.6 Shadows

Warm shadow black: `#1A1710`. Soft, diffuse, low opacity.

| Token | Value | Use |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(26,23,16,0.06)` | Hover lift on quiet elements |
| `--shadow-md` | `0 4px 12px rgba(26,23,16,0.08), 0 1px 3px rgba(26,23,16,0.06)` | Sticky header, elevated cards |
| `--shadow-lg` | `0 12px 32px rgba(26,23,16,0.12), 0 2px 8px rgba(26,23,16,0.08)` | Dropdowns, menus |
| `--shadow-xl` | `0 24px 64px rgba(26,23,16,0.16), 0 8px 20px rgba(26,23,16,0.10)` | Modals, overlays |
| `--shadow-inner` | `inset 0 1px 3px rgba(26,23,16,0.10)` | Input wells, inset panels |

**Rules:** shadows are for interactive and floating surfaces only. Imagery and editorial content never carry shadows — a photograph is a window, not a card. No coloured or glowing shadows.

## 3.7 Borders

| Token | Value | Use |
|---|---|---|
| `--border-width-sm` | 1px | Hairlines, dividers, input borders |
| `--border-width-md` | 2px | Focus offset gap, strong separators |
| `--border-style` | solid | — |
| `--border-color` | `sand-300` | Default border |
| `--border-color-strong` | `taupe-400` | Strong border |
| `--border-color-primary` | `forest-500` | Focus/selected borders |
| `--border-color-negative` | `negative` | Error borders |

**Rules:** hairlines are the primary separator — 1px `sand-300`. Thicker borders are reserved for emphasis (focus, selected) and never used decoratively.

## 3.8 Opacity

| Token | Value | Use |
|---|---|---|
| `--opacity-100` | 1 | Full |
| `--opacity-90` | 0.9 | Header over hero |
| `--opacity-80` | 0.8 | Strong scrim |
| `--opacity-60` | 0.6 | Secondary scrim, scroll cues |
| `--opacity-40` | 0.4 | Disabled fills, watermark |
| `--opacity-20` | 0.2 | Subtle tints |
| `--opacity-8` | 0.08 | Brand washes (fern/ember at 8%) |

**Rules:** tint washes never exceed 8% opacity over paper. Text over imagery uses scrims built from `overlay` (deep-800) at 40–70%, never from opacity on text alone.

## 3.9 Blur

| Token | Value | Use |
|---|---|---|
| `--blur-sm` | 4px | Frosted chips over imagery |
| `--blur-md` | 8px | Translucent header |
| `--blur-lg` | 16px | Frosted form sheet |
| `--blur-xl` | 32px | Modal backdrops (with scrim) |

**Rules:** blur is used sparingly and always combined with a warm surface tint — never bare translucent white. The brand is paper, not glass; blur serves legibility, not decoration.

## 3.10 Z-index

| Token | Level | Use |
|---|---|---|
| `--z-base` | 0 | Page content |
| `--z-sticky` | 10 | In-page sticky elements (sub-index pills) |
| `--z-header` | 100 | Header, bottom bar |
| `--z-float` | 200 | Floating action bar, back-to-top |
| `--z-modal` | 300 | Modals, sheets, drawers |
| `--z-toast` | 400 | Toasts, notifications |
| `--z-review` | 500+ | Only with Principal Design review |

**Rules:** elevation is communicated by shadow + z-index together, never z-index alone (Section 21 of Brand Bible). One modal at a time; two floating surfaces maximum on mobile (bottom bar + one sheet).

---

# 4. Layout Rules

1. **12-column grid, 8px baseline** (Section 3.4). All elements align to it.
2. **One idea per screen.** Each viewport states one thing; the hero states the page's promise.
3. **Editorial splits** — 60/40, 55/45, or 70/30 between imagery and text. Never 50/50 (reads as template).
4. **Full-bleed is a reward.** Full-viewport imagery is reserved for emotional moments (hero, farm, celebration). Used sparingly, it stays powerful.
5. **The quiet centre.** Reserve at least one axis of every composition for breathing space. If a screen is busy, remove the second most interesting thing.
6. **Imagery leads; text supports.** The photograph sells; the type names the feeling.
7. **Vertical rhythm.** Every section opens with eyebrow → headline → lead → detail, in the same cadence (Section 6).
8. **Depth via photography, not boxes.** Do not build hierarchy with panels, gradients, or decorative borders. Scale and whitespace carry hierarchy.
9. **No template patterns** — no carousels, no card-mountains, no hero-with-search-bar.

---

# 5. Responsive Breakpoints

Mobile-first. Each step refines, never rewrites, the mobile layout.

| Breakpoint | Name | Width | Grid | Margin | Gutter | Behaviour |
|---|---|---|---|---|---|---|
| Base | Mobile | < 768px | 12 (effectively 4) | 20px | 16px | Single column, stacked; bottom bar visible |
| `md` | Tablet | 768–1023px | 12 | 40px | 16px | Two columns; sub-index pills wrap |
| `lg` | Desktop | 1024–1279px | 12 | 80px | 24px | Editorial splits; header links visible |
| `xl` | Wide | 1280–1439px | 12 | 80px | 24px | Full editorial rhythm |
| `2xl` | Max | ≥ 1440px | 12 | 80px | 24px | Container caps at 1440px; content 1240px |

**Rules:**
- Design mobile-first; never desktop-first and shrink.
- Type scales are fluid (`clamp`) between the values in Section 3.2; body never below 16px.
- The bottom navigation bar exists below `lg`; the header links appear at `lg` and above.
- Touch targets ≥ 44px at every breakpoint (Section 31).
- Hover-dependent behaviour must have a tap/focus equivalent (Sections 29–30).

---

# 6. Section Spacing Rules

### Vertical rhythm tiers
| Tier | Desktop (vertical) | Mobile (vertical) | Use |
|---|---|---|---|
| `--section-spacing-lg` | 128px | 80px | Between major narrative sections |
| `--section-spacing-md` | 96px | 64px | Standard between related sections |
| `--section-spacing-sm` | 64px | 48px | Within a section's sub-blocks |
| `--section-spacing-xs` | 40px | 32px | Inside components |

### Rules
- Every section carries `--space-40`/`--space-48`/`--space-64` of vertical padding per Section 3.3; page-level rhythm uses the tier values above.
- **First section** on a page begins below the header with no extra top padding — the hero owns the top.
- **Adjacent sections** of the same visual weight collapse to the smaller padding once; never double-pad.
- **Full-bleed imagery sections** reset the rhythm — following content returns to full padding.
- The **type section pattern** (eyebrow → headline → lead → content) is separated internally by: eyebrow-to-headline `--space-4`, headline-to-lead `--space-6`, lead-to-content `--space-12`.

---

# 7. Content Width Rules

| Token | Max width | Use |
|---|---|---|
| `--container` | 1440px | Outer page wrapper |
| `--content` | 1240px | Standard page content |
| `--content-narrow` | 720px | Editorial prose, our-story, sourcing narrative |
| `--content-form` | 560px | Reservation, pre-order, enquiry forms |
| `--measure-body` | 68ch | Body text measure |

### Rules
- Imagery may bleed to the container edge or beyond (full-bleed); text never exceeds its measure.
- Long-form editorial (Our Story, Sourcing, FAQ answers) uses `content-narrow` — wider text reads as a dashboard.
- Forms never exceed `content-form`. The reserve sheet is the calmest form in the system (Section 21).
- Headlines may span `content`; supporting text obeys `measure-body`.

---

# 8. Container System

Five container primitives. No other wrappers exist.

| Container | Max width | Gutters | Use |
|---|---|---|---|
| `container` | 1440px | grid margins | Outer page frame; centres content |
| `content` | 1240px | 24px | Standard section content |
| `content-narrow` | 720px | auto | Editorial and narrative |
| `content-form` | 560px | auto | Forms |
| `full-bleed` | 100% viewport | none | Hero, farm, celebration imagery |

### Rules
- Containers nest only one level deep: `container` > `content` (or narrow/form) > component. No three-deep wrapping.
- `full-bleed` is used only for the emotional moments defined in the Homepage Storyboard (Scenes 1, 3, 8, 9, 12) and equivalent moments on inner pages.
- Imagery inside `content` may overhang the gutter by a defined `--space-8` only in editorial compositions; everything else aligns to the grid.
- The container system is the same on every page — there is no per-page container invention.

---

# 9. Icon System

### Philosophy (Brand Bible 12)
Thin, precise, calm. Icons orient; they never decorate.

### Spec
| Attribute | Value |
|---|---|
| Style | Line icons, 1.5px stroke |
| Joints | Rounded caps and joins |
| Canvas | 24×24px, 2px padding, 20px active area |
| Fill | None. No gradients, shadows, or emoji |
| Colour | Single-tone, inherits text colour; `forest-500` on light, `paper-50` on deep green |
| Accent | One `ember` icon per viewport maximum (e.g., "Open today") |

### The required set (one family)
Farm & nature: leaf, sprout, sun, tree, bird. Food & craft: tandoor flame, knife, bowl, spice, fish, chicken, lamb, prawn, egg, daily cut. Hospitality: table, family, candle, gift, star, calendar. Utility: map pin, phone, clock, menu, arrow, chevron, close, hamburger, search, check. Trust: certificate.

### Usage rules
- Icons used only to lead the eye to market, hours, and booking — never as decoration.
- Align to the 24px grid; optical corrections ≤ 1px.
- Hover/focus equivalents for every interactive icon.
- Reduced-motion: icons must not pulse or animate; "Open today" uses a static warm dot.

---

# 10. Illustration System

### Philosophy (Brand Bible 15)
Illustration is optional, minimal, and reserved for what photography cannot do.

### Spec
| Attribute | Value |
|---|---|
| Medium | Single-weight line drawing, 1.25–1.5px stroke |
| Inspiration | Ajrakh / Sanganeri block-print motifs (leaf, pipal, peacock, vine) |
| Ink | `forest-500`/`pine-600` on paper; `paper-50` on deep green |
| Accent | One `ember` or `saffron` accent per composition, maximum |
| Fill | Flat washes only: `fern-100`, `ember-100`, `saffron-100` |
| Prohibited | Gradients, noise, 3D, mascots, cartoon characters |

### Allowed uses
- Botanical border around the farm map.
- A simple line drawing on Our Story.
- Spot illustrations for market categories (chicken, mutton, prawns, seafood, daily cuts).
- Ceremonial ornaments on celebration pages.
- Optional companion to empty states (Section 24).

### Rules
- Never full-screen; always centred with generous margins.
- Illustration must never compete with photography. If a screen has a photograph, it does not also need illustration.

---

# 11. Image Rules

### Philosophy (Brand Bible 13)
Photography is the brand's single most important element: real, warm, editorial, golden-hour, honest.

### Technical rules
| Rule | Spec |
|---|---|
| Formats | AVIF / WebP with JPEG fallback; `srcset` at every breakpoint |
| Dimensions | Explicit `width`/`height` + `aspect-ratio` on every image (CLS = 0) |
| Lazy loading | Below-fold only; `loading="lazy"` with 300px margin; hero `eager` + preload |
| Object fit | `cover` for crops; `contain` never for photography |
| Aspect ratios | 21:9 (hero), 16:9 (landscape), 3:2 (editorial), 4:5 (portrait), 1:1 (market tiles) |
| Alt text | Meaningful, content-describing; `alt=""` for decorative |
| Scrims | Text over imagery always has a scrim or duotone: `overlay` at 40–70% rising from the text edge |
| Grade | Warm: +400–600K, lifted blacks, honey highlights, saturation −10 to −15 (Brand Bible 13) |

### Composition rules
- Every image is "real": our farm, our kitchen, our market, our guests. Stock photography is prohibited.
- Negative space inside the frame is required — images are placed in compositions that leave room to rest.
- No HDR, no neon, no over-processing.
- Consistency: one grade across all photography on all pages.

---

# 12. Video Rules

### Philosophy (Brand Bible 14)
Slow, ambient, sensory. Video is the closest the site comes to letting someone stand on the lawn.

### Spec
| Rule | Spec |
|---|---|
| Tempo | Long takes, slow; no jump cuts |
| Motion in frame | Natural: smoke, steam, leaves, water, light |
| Sound | Ambient, low; **never autoplay with sound** |
| Autoplay | Muted loops only; slow and ambient; respected `prefers-reduced-motion` |
| Poster frame | Always provided, same scene, best light |
| Formats | Source resolution only; lazy-init non-hero video |
| Aspect ratios | 16:9 hero; 9:16 / 4:5 social |
| Controls | Always present when sound matters; captions where speech matters |
| Grade | Identical to photography grade |

### Rules
- One video per viewport maximum.
- The testimonial scene (Storyboard Scene 10) is user-initiated only.
- Reduced motion: every video has a calm static poster that fully replaces the experience.

---

# 13. Card System

### Purpose
To present one idea — a story, a menu category, a market offering, an occasion — as a single considered unit that invites exploration.

### Anatomy
1. **Media** (optional, top) — photography with fixed aspect ratio; `radius-0` default, `radius-lg` for market tiles.
2. **Eyebrow / Label** (optional) — uppercase, letterspaced, `stone-500`.
3. **Title** — Fraunces, H3/H4.
4. **Description** — `body-sm`, one or two lines.
5. **Meta** (optional) — mono data (price, time, count).
6. **CTA link** (optional) — quiet text link with growing underline.
7. **Whole-card link** (optional) — the entire card is the single interaction.

### Variants
| Variant | Use | Radius | Media |
|---|---|---|---|
| `card--story` | Our story, sourcing, farm | `radius-0` | 3:2 |
| `card--menu` | Menu categories | `radius-0` | 4:5 or none |
| `card--market` | Market categories, daily cuts | `radius-lg` | 1:1 |
| `card--event` | Celebrations, packages | `radius-0` | 16:9 |
| `card--media` | Gallery, pure image | `radius-0` | as set |

### States
`default` → `hover` (elevation 2: `shadow-lg`, image 1.02 scale) → `focus` (ember ring) → `pressed` (image scale 0.99) → `loading` (skeleton, Section 26). Cards are not disabled; a card that has nothing to show is hidden, not greyed.

### Usage rules
- One idea per card; never more than one CTA inside a card.
- Maximum 4 cards per row (desktop), 2 (tablet), 1 (mobile).
- Cards never stack badges; one badge maximum (Section 18).
- Card grids use `--space-8`/`--space-12` gutters; cards are separated by space, never by borders.

### Accessibility rules
- Whole-card link: a single anchor with an `sr-only` (visually hidden) "read more" description; card text is not wrapped in redundant links.
- Title inside the link; media `alt=""` if the title describes it.
- Contrast for title and description on imagery: always scrim-backed.
- Keyboard: focus order = reading order; focus ring on the entire card boundary.

### Animation behaviour
- Hover: image scale 1.02 over 700ms (`cubic-bezier(0.4, 0, 0.2, 1)`), card to `shadow-lg` over 200ms.
- Reveal: cards in a grid reveal in reading order, 500ms, rise ≤ 12px, 60ms stagger, once (Section 28).
- Pressed: 0.99 scale, 150ms.
- Reduced motion: no scale or reveal; only colour/state changes.

### Responsive behaviour
- Mobile: single column, media above content, full-bleed width with grid margins.
- Tablet: 2 columns. Desktop: 3–4 columns depending on variant.
- Market tiles (`card--market`) keep a square crop at every breakpoint.

### Do
Do use cards for stories, categories, and occasions.
Do keep one badge maximum per card.
Do honour `aspect-ratio` for zero layout shift.

### Don't
Don't use cards for pricing tables (use Section 22) or menu rows (use Section 23).
Don't animate every card on scroll (reveal once, in order).
Don't put more than one link inside a card.

---

# 14. Button System

### Purpose
The action voice of the brand. One primary ask per screen; buttons say what happens next in the guest's words (IA CTA vocabulary).

### Anatomy
1. **Container** — background/border, height per size, `radius-full` (primary pill) or `radius-0` (all others).
2. **Label** — verb phrase ("Reserve a Table", "View the Menu"), Public Sans 500.
3. **Icon** (optional) — 16px, same stroke weight as system; arrow/chevron/phone/leaf.
4. **Mono detail** (optional) — a quiet data suffix (e.g., party capacity) for secondary actions.

### Variants
| Variant | Fill | Border | Text | Use |
|---|---|---|---|---|
| `btn--primary` | `forest-500` → `pine-600` | none | `paper-50` | The one primary action; pill shape |
| `btn--secondary` | transparent | 1px `forest-500` | `forest-500` | Second action on a screen |
| `btn--ghost` | transparent | none | `forest-500` | Quiet text-link with underline grow |
| `btn--quiet` | transparent | none | `stone-500` | Utility actions, tertiary |
| `btn--icon` | as primary/secondary | — | — | Icon-only with `aria-label` |

### Sizes
| Size | Height | Padding | Text | Use |
|---|---|---|---|---|
| `lg` | 48px | 12px × 28px | 16px | Primary, standalone |
| `md` | 44px | 12px × 24px | 15px | Standard inline |
| `sm` | 36px | 8px × 20px | 14px | Compact contexts only |

### States
`default` → `hover` (primary: `pine-600`; secondary: `fern-100` bg) → `active/pressed` (1px downward nudge; primary: `night-700`) → `focus` (ember ring, Section 30) → `loading` (20px spinner replaces label, `aria-busy`) → `disabled` (`disabled-bg`/`disabled-text`, no hover, pointer not allowed). Reserved: the Reserve pill pulses once on first view (Section 27).

### Usage rules
- **One primary per viewport.** A primary button never appears twice on the same screen.
- Labels are verbs from the CTA vocabulary (IA Section 6). Never "Submit", "Go", or "Click here".
- Minimum touch size 44px (accept `sm` only in dense desktop rows).
- Never place a primary CTA before the screen's trust content (IA principle).

### Accessibility rules
- Focus ring always visible (Section 30).
- Loading state: `aria-busy="true"`, label swap, not a frozen button.
- Disabled buttons are avoided — if an action is unavailable, provide a warm reason (Section 24).
- Colour is never the only state signal (weight, underline, or icon accompanies).

### Animation behaviour
- 200ms cross-fade (`cubic-bezier(0.4, 0, 0.2, 1)`) for colour states.
- 150ms pressed nudge (1px translate).
- Loading spinner: 20px, warm `paper-50`/`forest-500`, infinite but subtle (allowed — it is a progress signal, not decoration).
- Reduced motion: colour-only states; no nudge.

### Responsive behaviour
- Mobile: standalone primary buttons are full-width within `content-form`/grid margins; inline pairs stack.
- Never two full-width primary buttons stacked — one primary, one secondary.

### Do
Do use the approved CTA vocabulary.
Do reserve pill shape for the primary.
Do pair one primary with at most one secondary.

### Don't
Don't stack three buttons.
Don't use `btn--icon` without `aria-label`.
Don't disable a primary button without a warm reason.

---

# 15. Input System

### Purpose
To capture details with calm hospitality — reservation, pre-order, event enquiry, contact — with minimal friction and zero anxiety.

### Anatomy
1. **Field container** — 48px tall (textarea and selects follow the system), `paper-50` background, 1px `border-color` border.
2. **Label** — always visible, above the field, `body-sm`; floats above the border on focus (optional variant).
3. **Input** — text, correct `inputmode`/`type`; placeholder is sample, never the label.
4. **Affix** (optional) — prefix/suffix icon inside the field (calendar, phone, map pin).
5. **Helper / Error** — below the field, `body-sm`; error in `negative` with a warm message.
6. **Character counter / meta** (optional) — mono.

### Variants
`input--text`, `input--tel`, `input--date`, `input--time`, `input--number`, `input--select` (custom-styled native select), `input--textarea` (min 96px, resizes), `input--search`, `input--stepper` (quantity for pre-order).

### States
`default` (sand border) → `hover` (`taupe-400` border) → `focus` (`forest-500` border + ember focus ring, Section 30) → `filled` (ink text, default border) → `error` (`negative` border + message, `aria-invalid`) → `disabled` (`disabled-bg`, no interaction) → `readonly` (readable, not editable).

### Usage rules
- Labels always visible; placeholder never carries required information.
- Reserve sheet uses exactly three required fields (date, time, party size) + optional occasion and contact preference (IA Section 8).
- Group related fields; correct keyboard types (numeric for time, tel for phone).
- Fields within a form share one column width on mobile; side-by-side pairs only at `lg+`.

### Accessibility rules
- Label `for`/`id` pairing; `aria-invalid` + `aria-describedby` on error; error announced to screen readers.
- `autocomplete` attributes (name, tel, email, date) for every meaningful field.
- Focus ring always visible; focus never removed.
- Contrast: label ≥ 4.5:1; placeholder ≥ 4.5:1 (never `taupe-400`).

### Animation behaviour
- 200ms border/colour transitions.
- Floating label: label moves to the border line, 200ms ease.
- Error message: fade + 4px rise, 200ms.
- Reduced motion: colour-only changes.

### Responsive behaviour
- Full-width within `content-form` on mobile; fields stack.
- `input--stepper` keeps 44px touch targets on mobile.
- Date/time fields use native pickers that match the mobile OS.

### Do
Do keep the reserve sheet to three required fields.
Do give every field a visible label.
Do use warm, human error copy.

### Don't
Don't use placeholder as label.
Don't disable validation messages with bare "Invalid".
Don't request more than is needed at the moment.

---

# 16. Navigation System

### Purpose
Constant orientation and the persistent primary ask. Guests are never lost, and "Reserve a Table" is always in reach (IA Section 2).

### Anatomy — desktop header
1. **Logo** — wordmark, left.
2. **Primary links** — Dine · The Farm · The Market · Celebrate (label vocabulary from IA Section 2).
3. **Utility link** — Visit.
4. **Primary CTA** — Reserve a Table pill (Section 14).
5. **Header container** — 64px, translucent over hero → `paper-50` + `shadow-md` on scroll (elevation 1).

### Anatomy — mobile
1. **Top bar** — logo + Reserve pill (56px).
2. **Bottom bar** — 64px, thumb zone: Dine · Farm · Market · Celebrate + [Reserve]; Call + More in an overflow sheet (Level 3, full-screen).

### Variants
`header--hero` (translucent over imagery) · `header--solid` (scrolled: `paper-50` + `shadow-md`) · `bottom-bar` (mobile) · `nav-sheet` (mobile overflow).

### States
`default` → `scrolled` (300ms background transition) → `active-section` (current link: `pine-600` weight + 2px underline growing from left) → `focus` (ember ring) → `sheet-open` (mobile, `aria-expanded`, calm fade).

### Usage rules
- Three-click rule: Menu, Today's Cuts, and Reserve each reachable in one click from anywhere (IA Section 2).
- No dropdowns or mega-menus, ever (Brand Bible 23).
- Current section is marked quietly — never a bright badge.
- One primary CTA in the navigation at all times.

### Accessibility rules
- Landmarks: `header`, `nav`, `main`, `footer`; skip-to-content link first in DOM.
- Mobile sheet: `aria-expanded`, `aria-controls`, focus moved into sheet, focus trapped while open, closed on `Esc`.
- Touch targets ≥ 44px; bottom bar 64px.
- Keyboard order matches visual order.

### Animation behaviour
- Header background: 300ms fade to `paper-50` + shadow.
- Active underline: grows 200ms from the left.
- Mobile sheet: 300–400ms fade + 12px rise, ease-out; backdrop at `overlay` 40% + `blur-lg`.
- Reduced motion: background fades only; sheet appears without rise.

### Responsive behaviour
- < `lg`: bottom bar replaces header links; header shows logo + Reserve.
- ≥ `lg`: full header with links; bottom bar removed.
- Sheet never opens on desktop.

### Do
Do keep Reserve persistent and identical everywhere.
Do mark the current section with a quiet underline.
Do trap focus in the mobile sheet.

### Don't
Don't add dropdowns or hover menus.
Don't show the bottom bar and a desktop header simultaneously.
Don't auto-close the sheet on scroll.

---

# 17. Footer System

### Purpose
The reception desk — the second chance. Everything a guest missed is here; no path dead-ends (IA Section 12).

### Anatomy
1. **Brand block** — logo, tagline, one-line promise.
2. **Five columns** — Explore · Dine · Market · Celebrate · Visit & Connect (IA Section 12).
3. **Trust strip** — "Halal Certified · Cut Fresh Daily · Farm-to-Table" + link to Halal & Sourcing; hours in mono.
4. **CTA band** (optional, above footer on key pages) — "We'll keep the table warm." + Reserve pill.
5. **Legal bar** — copyright · privacy · terms · sitemap, `stone-500`, `body-sm`.

### Variants
`footer--standard` · `footer--with-cta` (CTA band present).

### States
Links: default → hover (underline grow) → focus (ember ring). No other interactive states in the footer.

### Usage rules
- NAP (name, address, phone) is identical and consistent everywhere (local-SEO hard requirement, Brand Bible 29).
- Every world and leaf from the sitemap (IA Section 1) is reachable from the footer.
- No newsletter pop-up, no email-capture pressure. The only opt-in is the reservation reminder, inside the booking flow.
- Footer links are text links only — no icon buttons.

### Accessibility rules
- Footer is a `footer` landmark; columns use heading structure (h2 for column titles, or visually hidden headings).
- Legal bar text meets contrast on `deep-800` background (footer background is `ink-900`/`deep-800` with `text-inverse`).
- Focus order follows columns top-to-bottom, left-to-right.

### Animation behaviour
- Reveal once on scroll into view: 500ms fade + 8px rise (Section 28).
- No other motion; the footer is at rest.
- Reduced motion: static.

### Responsive behaviour
- Desktop: 5 columns.
- Tablet: 3 + 2 stack.
- Mobile: single column, grouped; the CTA band becomes a full-width Reserve button.

### Do
Do repeat the primary CTA in the Dine column and CTA band.
Do keep NAP identical across the site.
Do include every sitemap leaf.

### Don't
Don't add a newsletter sign-up.
Don't make the footer visually heavy — it is calm and complete.
Don't omit the trust strip.

---

# 18. Badge System

### Purpose
To state short, factual signals: "Open Today", "Halal Certified", "Cut Fresh Daily", "New". Badges carry truth, never decoration.

### Anatomy
1. **Container** — inline-flex, `radius-full`, `--space-2`/`--space-4` padding, `body-sm` (12–13px).
2. **Label** — short, factual text.
3. **Dot** (optional) — 6px, warm (`ember`/`forest`/`saffron`), `aria-hidden`.

### Variants
| Variant | Background | Text | Use |
|---|---|---|---|
| `badge--info` | `fern-100` | `forest-500` | Halal Certified, Cut Fresh Daily |
| `badge--accent` | `ember-100` | `ember-600` | Open Today (live), Seasonal |
| `badge--ceremonial` | `saffron-100` | `saffron-500` | Celebrations, Special Occasion |
| `badge--neutral` | `paper-200` | `slate-600` | Meta, capacity, timing |
| `badge--outline` | transparent | `forest-500` | Quiet tags on imagery |

### Sizes
`sm` (20px, 11px text) for dense rows · `md` (24px, 12px text) for cards.

### States
`default` · `hover`/`focus` (only when interactive; most badges are static). The "Open Today" badge reflects live state.

### Usage rules
- Maximum 1–2 badges per card or section; never a badge wall.
- Badges state facts only — no superlatives.
- "Open Today" must be live and accurate; it is the single allowed accent per viewport.
- Badges are never used as CTAs.

### Accessibility rules
- Text always present; the dot is decorative (`aria-hidden="true"`).
- Contrast: `forest-500` on `fern-100` ≥ 4.5:1; `ember-600` on `ember-100` ≥ 4.5:1.
- Live state ("Open today") uses polite `aria-live` where the value changes.

### Animation behaviour
- Static. At most a 150ms colour fade on hover when interactive.
- Reduced motion: unchanged (none).

### Responsive behaviour
- Badges wrap gracefully; never truncate label text.

### Do
Do use badges for trust signals and live states.
Do keep one accent badge per viewport.

### Don't
Don't decorate headlines with badges.
Don't invent non-factual badges ("Best in City").

---

# 19. Chip System

### Purpose
For selection and orientation: market categories, menu categories, the world sub-index, and filters.

### Anatomy
1. **Container** — `radius-full`, 36px height, `--space-6`/`--space-4` padding, `body-sm`.
2. **Label** — category word.
3. **Count** (optional) — mono, muted.
4. **Check** (optional) — 14px line icon in selected state, `aria-hidden`.

### Variants
`chip--filter` (selectable, `aria-pressed`) · `chip--link` (navigational, links to category) · `chip--subindex` (the quiet sub-index under a world hub).

### States
`default` (transparent, 1px `sand-300` border, `slate-600` text) → `hover` (`fern-100` bg, `forest-500` text) → `selected` (`forest-500` fill, `paper-50` text, check icon) → `focus` (ember ring) → `disabled` (rare; `disabled-bg`/`disabled-text`).

### Usage rules
- A chip selects or navigates to exactly what its label says.
- Selected state is never colour-only — include the check icon or a weight change.
- Sub-index chips sit at the top of world hubs and link to leaves (IA Section 2 secondary navigation).
- Chips are grouped with `--space-4` gaps; groups wrap, never scroll, on desktop.

### Accessibility rules
- Filter chips use `role="group"` + `aria-pressed` per chip; arrow-key navigation within a group.
- Link chips are anchors; selection chips are buttons.
- Contrast per Section 31.

### Animation behaviour
- 150–200ms background/border cross-fade.
- Check icon draws in 200ms on selection.
- Reduced motion: colour-only.

### Responsive behaviour
- Mobile: chip groups become a horizontal scroll row with edge fade (scrollable, not a carousel).
- ≥ `lg`: chips wrap normally.

### Do
Do use chips for categories and filters.
Do make selection state perceptible beyond colour.

### Don't
Don't use chips for navigation to full pages (use links/buttons).
Don't put more than 6 chips in a row on desktop.

---

# 20. Tag System

### Purpose
To label metadata on content: "Signature", "Chef's Special", "Mild · Medium · Hot", "Daily Cut", dish categories.

### Anatomy
1. **Container** — `radius-sm`, 1px `sand-300` border or `fern-100` fill, `--space-2`/`--space-6` padding, `body-sm` (12px).
2. **Label** — short, factual.
3. **Icon** (optional) — 12–14px line icon.

### Variants
`tag--outline` (transparent, sand border) · `tag--filled` (`fern-100`) · `tag--accent` (`ember-100`, reserved for Signature) · `tag--ceremonial` (`saffron-100`, celebration metadata).

### States
Static only. Tags never animate, never hover, and are never interactive. If a tag needs to be interactive, it is a chip (Section 19).

### Usage rules
- Tags attach to content (menu rows, market items, events) — they are metadata, not navigation.
- Maximum 2 tags per item; in the menu, spice level tags are consistent and factual.
- Tags never duplicate a badge (Section 18) on the same element.

### Accessibility rules
- Contrast ≥ 4.5:1 on fills; 12px is the minimum tag text size.
- Tags are read as text content; icons are `aria-hidden`.

### Animation behaviour
- None.

### Responsive behaviour
- Tags wrap inline; no truncation.

### Do
Do tag menu items and market products factually.
Do keep tag text ≥ 12px.

### Don't
Don't make tags interactive.
Don't use tags for trust signals (that is the badge's job).

---

---

# 21. Form Design

### Purpose
Forms are hospitality moments, not administrative chores. The reservation, pre-order, and event enquiry sheets must feel like being seated by a host.

### Form-level anatomy
1. **Form title** — one warm headline (H3, Fraunces) + a 1–2 line lead.
2. **Field groups** — related fields grouped with `--space-12` gaps, labelled with section labels (e.g., "The Occasion").
3. **Fields** — per Input System (Section 15).
4. **Actions** — one primary submit + one quiet fallback ("Prefer to talk? Call us").
5. **Feedback** — inline errors (Section 15), a calm success state, and a warm busy state.

### The three standard forms
| Form | Fields (required) | Optional | Promise shown |
|---|---|---|---|
| **Reserve a Table** (IA Section 8) | Date, time, party size | Occasion, contact preference (WhatsApp default / call / email) | "We reply within one working day" / confirmation |
| **Market Pre-order** (IA Section 9) | Items, pickup time, phone | Name, notes | "Ready when you arrive" |
| **Plan an Event / Request a Proposal** (IA Section 10) | Occasion or event type, date, headcount, contact | Budget band, message, company (corporate), requirements | "We reply within one working day" |

### Rules
- **Three required fields maximum** on reserve; two on pre-order; a compact set on enquiry. Nothing is asked that is not needed now.
- Contact preference makes WhatsApp the default — the lowest-friction, most familiar channel.
- No login, no account creation, no email-capture beyond the flow itself.
- Warm failure states: "That time is full — we have 1:30 on the lawn, or would you prefer a call?" Never a bare error.
- The human fallback ("Call us — a person answers") is visible on every form.
- Success state: warm confirmation with add-to-calendar, directions, and the fallback contact — never a cold "Submitted".

### Accessibility rules
- All rules from Section 15, plus: form has a single `form` landmark relationship, `aria-labelledby` the title, submit is a primary button (Section 14), and no timeouts that lose data silently.
- Keyboard: natural tab order, Enter submits in single-field forms.
- The optional reminder checkbox ("Remind me the day before") is the only opt-in.

### Animation behaviour
- Field errors: 200ms fade + 4px rise.
- Submit → success: 400ms calm transition; check icon draws ≤ 600ms (Section 26 micro rules).
- Reduced motion: colour-only.

### Responsive behaviour
- Forms are `content-form` (≤ 560px) on desktop, full-width within grid margins on mobile.
- Field pairs (date + time) sit side-by-side at `lg`, stack below.

---

# 22. Tables

### Purpose
For factual comparisons only: celebration packages, market rate lists, corporate facilities. Tables are rare in this system — the brand prefers editorial lists (Section 23).

### Anatomy
1. **Caption** — table purpose, `body-sm`, accessible caption.
2. **Header row** — mono small-caps, `stone-500`, left-aligned, `--space-8` padding.
3. **Body rows** — `body`, 56px minimum height, hairline `sand-300` dividers, zebra none or `fern-100` at 50%.
4. **Number column** — mono, right-aligned for amounts.
5. **Action column** (optional) — one quiet CTA per row, maximum.

### Variants
`table--packages` (package comparison) · `table--market` (cut / price / availability) · `table--facilities` (corporate).

### States
Rows: `default` → `hover` (`fern-100` at 40%) → `focus` (ember ring on interactive rows). No sorted-column styling in v1.

### Usage rules
- One table per viewport maximum.
- Package tables show **indicative price ranges**, never hidden pricing (IA Section 10 rule).
- Availability shown with a warm badge (Section 18), not colour alone.
- Tables never exceed 6 rows on a page without pagination — long data becomes a list (Section 23).

### Accessibility rules
- `<table>` semantics with `caption`, `th scope="col"` for headers, `th scope="row"` for row labels.
- No nested tables; no complex multi-row headers.
- Contrast per Section 31; mono numbers are `text-body` for accessibility.

### Animation behaviour
- Rows reveal in order with the standard 500ms + 12px rise, once.
- Hover: 200ms background.
- Reduced motion: none.

### Responsive behaviour
- Mobile: tables become stacked cards (`radius-0`) with each row as a labelled field pair, or a horizontal scroll with a visible edge cue (prefer stacked cards — calm over scroll).
- Never squeeze a 6-column table onto a phone.

### Do
Do use tables for genuine comparisons.
Do show price ranges and live availability.

### Don't
Don't style tables like a dashboard.
Don't overload a table with more than 5 columns.

---

# 23. Lists

### Purpose
The brand's primary content pattern: menu rows, market items, event inclusions. A list is the menu of the site — and the menu is editorial, not a card wall.

### Anatomy
1. **List** — single column, `--space-8` internal gap, hairline `sand-300` rules between rows.
2. **Row** — 64px minimum height; name (sans 500, 17px), description (`body-sm`, one line), and meta.
3. **Meta** — mono data right-aligned: price, weight, timing, count.
4. **Left rule** — a 2px warm rule that warms from `sand-300` to `ember-400` on hover (Section 29).
5. **Tag row** (optional) — 1–2 tags (Section 20) under the name.

### Variants
`list--menu` (dish: name, description, spice tag, price) · `list--market` (cut, cut-type, weight, price) · `list--event` (inclusions, capacity, indicative price) · `list--meta` (hours, address, contact).

### States
Rows: `default` → `hover` (left rule warms; name colour warms to `pine-600`) → `focus` (ember ring) → `pressed`. Rows are interactive only when they link to a detail; otherwise static.

### Usage rules
- The menu list is the craft: honest dish names, one-line descriptions, factual prices in mono.
- No thumbnails in menu lists — a menu is words; imagery belongs to scenes (Storyboard Scene 5).
- Lists never display more than 12 rows without grouping (categories, collapsible sections).
- A `list--meta` (hours, address) uses mono exclusively — data looks like data.

### Accessibility rules
- Interactive rows are single links (no nested links in a row).
- The `list--menu` is read naturally as text; prices are part of the row, not visually hidden.
- Keyboard order follows rows.

### Animation behaviour
- Rows reveal in order (500ms, 12px rise, 60ms stagger, once).
- Hover: left rule 200ms warm; price slides in 4px only in interactive contexts.
- Reduced motion: none.

### Responsive behaviour
- Mobile: description wraps to 2 lines; meta aligns under name (name + price line, description below) — never compress to two cramped columns.
- Single column at every breakpoint; lists do not become multi-column grids.

### Do
Do write menu rows as editorial entries.
Do keep meta in mono.

### Don't
Don't add thumbnails to menu rows.
Don't use more than 12 rows without grouping.

---

# 24. Empty States

### Purpose
To handle "nothing to show" with warmth — a fully-booked day, a pre-order with no items, a search with no results. An empty state is an opportunity to be helpful, never a dead end.

### Anatomy
1. **Illustration** (optional) — one botanical line drawing (Section 10), small and centred, `fern-300`/`forest-500`.
2. **Title** — H4, Fraunces.
3. **Body** — `body`, one or two sentences, warm and specific.
4. **Action** — one primary or secondary CTA (Section 14).

### Variants
`empty--full` (no availability: "That evening is fully booked — the next table is Saturday 1:30.") · `empty--preorder` (no items: "Your order is empty — add today's cuts.") · `empty--search` ("No matches for that dish — try 'mutton' or browse the menu.") · `empty--error` (soft-failure).

### Rules
- Every empty state offers a next step: an alternative time, the fallback call link, or a browse action.
- Never show a bare "No results" or a broken-state message.
- Empty states never look broken — they look intentional and calm.

### Accessibility rules
- The state is announced politely where it appears after an action (`aria-live="polite"`).
- Action is a real button/link; illustration is `aria-hidden`.
- Contrast per Section 31.

### Animation behaviour
- State fades in 300ms with a 8px rise, once.
- Reduced motion: fade only.

### Responsive behaviour
- Centred, `content-narrow` width, vertical padding `--space-48`.

### Do
Do give every empty state a warm next step.
Do keep the tone consistent with the brand voice (IA Section 5).

### Don't
Don't use sad-face icons or error-red palettes.
Don't render an empty state for a loading state (that is Section 26's job).

---

# 25. Loading States

### Purpose
To communicate progress with calm. Loading is a pause, not an apology.

### Anatomy
1. **Button loading** — 20px spinner replaces the label; `aria-busy="true"`.
2. **Form submission** — submit button busy + inline "Preparing your reservation…" `body-sm`.
3. **Route/page transition** — nothing spins at page level; content fades in when ready (the header and shell appear immediately).
4. **Image loading** — the skeleton (Section 26) holds the box.

### Variants
`loading--button` · `loading--form` · `loading--page` (none — fade-in) · `loading--image` (skeleton).

### Rules
- **Prohibited:** full-page spinners, infinite spinners without a bound, "loading…" text walls.
- Every loading state is bounded: buttons show a duration expectation, forms show a warm sentence.
- Skeleton (Section 26) is preferred for all media and lists.

### Accessibility rules
- `aria-busy` on the busy element; screen readers receive a polite progress message.
- Spinner is decorative (`aria-hidden`); the text label carries meaning.

### Animation behaviour
- Spinner: 20px, `forest-500` on light / `paper-50` on dark, 0.9s rotation, subtle. The only permitted continuous motion.
- Reduced motion: spinner replaced by a static "…" or a small progress note.

### Responsive behaviour
- Identical at all breakpoints.

### Do
Do use skeletons over spinners for content.
Do keep button loading compact.

### Don't
Don't show a full-page spinner.
Don't make loading states louder than the brand.

---

# 26. Skeleton Screens

### Purpose
To hold the exact layout of final content so the page never jumps (CLS = 0) and the guest is never confused.

### Anatomy
1. **Image placeholder** — the final `aspect-ratio` box, `paper-200` with a warm shimmer sweep.
2. **Text lines** — 1–3 lines at final widths (eyebrow short, title 60%, body 100%/80%), final type sizes.
3. **Row placeholders** — list rows at final height with a muted meta block.

### Variants
`skeleton--media` · `skeleton--text` · `skeleton--list` · `skeleton--card`.

### Rules
- Skeleton geometry is **identical** to the final content geometry — same grid position, same aspect ratio, same line count.
- Skeletons replace images, cards, and lists on first paint; they never stack with a spinner.
- Reveal replaces the skeleton with a calm fade (300ms), not a pop.

### Accessibility rules
- Skeleton containers are `aria-hidden="true"`; a single polite `aria-live` region announces "Content is loading" once.
- Reduced motion: no shimmer; static placeholder that fades to content.

### Animation behaviour
- Shimmer: warm gradient sweep across `paper-200`, 1.2s loop. Prohibited in reduced motion.
- Fade-to-content: 300ms.

### Responsive behaviour
- Skeleton matches the responsive layout of the final content at every breakpoint.

### Do
Do mirror final geometry exactly.
Do replace skeletons with a calm fade.

### Don't
Don't shimmer in reduced motion.
Don't show skeletons for content already cached.

---

# 27. Motion System

### Philosophy (Brand Bible 25)
Motion calms; it never impresses. Every animation has a purpose: orient, connect, or reveal.

### Duration tokens
| Token | Value | Use |
|---|---|---|
| `--duration-micro` | 150–200ms | Hover, focus, pressed |
| `--duration-fast` | 300–400ms | State changes, sheet open |
| `--duration-reveal` | 500–700ms | Scroll reveals |
| `--duration-hero` | 900–1200ms | Hero entrance, film closing shot |

### Easing tokens
| Token | Curve | Use |
|---|---|---|
| `--ease-entrance` | `cubic-bezier(0.2, 0, 0, 1)` | Entrances, reveals, hero |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Exits, fades |
| `--ease-micro` | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover, micro-interactions |

### Allowed motion
- Scroll reveals (Section 28), parallax ≤ 10%, hero intro (once), ambient loops (video), button/field state transitions, sheet open/close, check-icon draw, the single Reserve-pill pulse, image hover scale.

### Prohibited motion
- Bounce, elastic, shake, wobble, marquee, infinite looping (except video ambient loops and the spinner), scroll-jacking, motion-triggered sound, autoplay audio, continuous pulsing.

### Reduced motion
Every animation has a static equivalent. Under `prefers-reduced-motion`: no reveals, no parallax, no scale, no shimmer, no pulse — only colour and opacity changes ≤ 200ms.

### Rules
- One set of curves and timings globally; no per-page invention.
- Animations are triggered once, in reading order.
- Motion is never required to understand content.

---

# 28. Scroll Behaviour

### Philosophy
The scroll is the film's camera (Homepage Storyboard). It must be smooth, unhurried, and never hijacked.

### Spec
| Behaviour | Spec |
|---|---|
| Header | Sticky, translucent → `paper-50` + `shadow-md` on scroll (300ms) |
| Scroll reveals | Fade + rise ≤ 12px, 500–700ms, 60ms stagger, once, via IntersectionObserver (only what is in viewport) |
| Parallax | ≤ 10% shift, imagery only, disabled under reduced motion |
| Hero | Slow push-in 900–1200ms on load only; content drifts past as image holds |
| Anchors | Smooth scroll with `scroll-margin-top` equal to header height + `--space-8` |
| Back-to-top | Quiet pill (elevation 1), appears after one viewport, bottom-right, never over the reserve CTA |

### Rules
- No scroll-jacking, no fixed-section scroll snapping, no progress bars.
- Reveals fire once and never re-fire on the same element.
- Above-the-fold content reveals immediately — never delay first paint for animation.
- On mobile, reveals are limited to 2–3 sections at a time (performance).

### Accessibility
- Reduced motion disables all reveals and parallax; content is fully present.
- No scroll-triggered traps; keyboard scroll always works.

---

# 29. Hover Behaviour

### Philosophy
Hover is the handshake: considered, warm, and never gating access to a function.

### Global rules
- Hover duration: 150–200ms, `--ease-micro`.
- Hover feedback is always paired with a focus equivalent (Section 30).
- Hover never hides or reveals essential information.

### Element hover table
| Element | Behaviour |
|---|---|
| Primary button | `forest-500` → `pine-600` cross-fade; pressed nudge |
| Secondary/ghost link | underline grows from left (200ms); secondary adds `fern-100` fill |
| Card | `shadow-lg` (200ms) + image scale 1.02 (700ms) |
| Image | scale 1.02, 700ms, caption opacity lift |
| Menu row | left rule warms `sand-300` → `ember-400`; name warms to `pine-600`; price slides 4px (interactive rows) |
| Chip | `fern-100` background, `forest-500` text |
| Table row | `fern-100` at 40% |
| Footer link | underline grows |

### Touch devices
- Hover effects must not be the only affordance — tap/focus equivalents exist for every hover behaviour.
- Avoid "sticky hover" bugs: hover styles are applied via media query `(hover: hover)` where possible, or reset on touch.

### Reduced motion
- Hover scale and price-slide disabled; colour/underline only.

---

# 30. Focus Behaviour

### Philosophy
Focus is how the brand welcomes keyboard users. It is never removed and never invisible.

### The focus ring (global token)
- **2px `ember-500` ring with a 2px `paper-50` gap**, applied via `box-shadow: 0 0 0 2px var(--color-bg), 0 0 0 4px var(--color-focus)`.
- On dark surfaces, the gap is `deep-800`/`night-700` instead of paper.
- The ring appears on all interactive elements: links, buttons, inputs, chips, cards, nav, footer, rows.

### Rules
- Focus is visible at all times, for keyboard and pointer, unless a native control provides equivalent indication.
- Use `:focus-visible` semantics: pointer users do not need the ring on click, but the ring must appear for keyboard navigation; the element must never be focus-invisible for keyboard.
- Focus order follows the DOM = visual order; skip-to-content link is first.
- Focus is never trapped outside modals/sheets; within them it is trapped and `Esc` closes.
- Target sizes: focus target ≥ 44px; where a 44px target is impossible, provide a larger hit area.

### Micro-interaction
- Ring transition: 150ms, no scale.

### Reduced motion
- Unchanged — focus must always be visible.

---

# 31. Accessibility Rules

Baseline: **WCAG 2.1 AA**. All component rules in Sections 13–26 inherit from here.

### Non-negotiables
1. **Contrast** — body ≥ 4.5:1, large text ≥ 3:1; every token combination in Section 3.1 must pass before use.
2. **Focus** — Section 30, always visible.
3. **Keyboard** — full linear flow, skip link, no traps, `Esc` closes overlays.
4. **Touch** — targets ≥ 44×44px; bottom bar 64px.
5. **Reduced motion** — Section 27 policy applied everywhere.
6. **Semantics** — landmarks, one H1 per page, ordered headings, labelled forms, `<table>` semantics.
7. **Imagery** — meaningful alt text; decorative `alt=""`; captions separate.
8. **Media** — no autoplay audio; video has controls; captions for speech; transcripts for meaningful content.
9. **Colour never sole signal** — icons, text, weight, or pattern accompany every colour state (chips, badges, tables, hover).
10. **Forms** — visible labels, `aria-invalid`/`aria-describedby`, announced errors, warm copy.
11. **Live regions** — polite for dynamic content ("Open today", loading, reservation availability).
12. **Language** — `lang` attribute; Gujarati content declares its language.

### Testing
- Automated (axe) in CI at every merge.
- Manual passes each release: screen reader (NVDA/VoiceOver), keyboard-only, zoom to 200%, reduced-motion on/off, and high-contrast OS settings.

---

# 32. Dark Mode Strategy

### Philosophy
The brand lives in warm paper light. Dark mode is not an inverted light mode — it is the **farm at night**: dusk greens, warm interior glow, and the same calm. It is a designed variant, described here for future implementation, not an in-v1 default.

### The dark palette (night theme)
| Token | Light value | Night value |
|---|---|---|
| `--color-bg` | `paper-50` | `deep-800` `#18251D` |
| `--color-surface` | `paper-100` | `night-700` `#22362A` |
| `--color-surface-raised` | `paper-200` | `night-700` raised (one step lighter) |
| `--color-text-primary` | `ink-800` | `paper-50` |
| `--color-text-body` | `ink-700` | `paper-100` |
| `--color-text-secondary` | `stone-500` | `fern-200` |
| `--color-primary` | `forest-500` | `leaf-400` (text/links), `leaf-400` fill for primary buttons with `deep-800` text |
| `--color-accent` | `ember-500` | `ember-400` |
| `--color-ceremonial` | `saffron-500` | `saffron-400` |
| `--color-border` | `sand-300` | `night-700` hairlines / `pine-600` |
| `--shadow-*` | warm black | deeper warm black, reduced opacity |
| `--color-focus` | `ember-500` | `ember-400` |

### Rules
- All tokens live behind theme mapping (Section 35); components reference semantic tokens only, so dark mode requires no component changes.
- Imagery: dark mode pairs with dusk/night photography grades; avoid glaring daylight crops.
- Motion: reduced-motion policy is stricter in dark mode (fewer reveals).
- Activation: follow `prefers-color-scheme` AND offer a calm manual toggle in the header; persist the choice.
- The light theme is the primary brand experience; dark mode is an enhancement, never the default for first-time visitors.

---

# 33. Performance Rules

Performance is respect for the guest's time (Brand Bible 28).

### Budgets (Core Web Vitals)
| Metric | Target | Hard max |
|---|---|---|
| LCP | < 1.8s | 2.5s |
| INP | < 200ms | 200ms |
| CLS | < 0.05 | 0.1 |
| Initial JS | ≤ 100KB gzipped | — |
| Initial CSS | ≤ 30KB gzipped | — |

### Rules
- **Images:** AVIF/WebP, `srcset`, explicit `width`/`height` + `aspect-ratio`, hero preloaded, lazy with 300px margin (Section 11).
- **Fonts:** ≤ 2 families; `font-display: swap`; preload display font; woff2; subset.
- **JavaScript:** no animation libraries — IntersectionObserver + CSS transforms; code-split; zero-dependency critical path.
- **Video:** lazy-init; source resolution only; poster frames (Section 12).
- **Token discipline:** design tokens compile to the final CSS — no unused tokens shipped; no per-page value overrides that create duplication.
- **Caching:** long-lived CDN cache for hashed assets.
- **Budget enforcement:** Lighthouse performance in CI; budgets fail the build.
- **Reduced data:** below `lg` and on slow connections, reveal count and parallax are limited (Section 28).

---

# 34. Reusable Component Philosophy

From Brand Bible 22, made operational.

1. **Content first** — components are invisible; guests see food, farm, family, and light.
2. **One component, one job** — a component behaves identically everywhere it appears.
3. **Token-driven** — components reference tokens only; no hardcoded values (Sections 3, 35).
4. **Accessible and responsive by default** — solved once at the component level, inherited everywhere (Sections 30–31).
5. **Editorial vocabulary** — components are named like a magazine: `Section`, `Eyebrow`, `DisplayHeadline`, `Lead`, `MediaPanel`, `MenuRow`, `MarketTile`, `StoryCard`, `EventCard`, `DividerRule`, `Pill`, `FormField`.
6. **Rare but refined** — few types, high finish. New components require a documented case proving no existing component can express the need.
7. **Composable, not sprawling** — components compose into scenes (Homepage Storyboard) and sections (IA); a scene is not a component.
8. **No drift** — any deviation from the spec is a bug, not a style.

### The editorial primitives (defined in the system, used everywhere)
`Section` (the scene frame), `Eyebrow`, `DisplayHeadline`, `Lead`, `MediaPanel`, `DividerRule` (hairline `sand-300`), `Pill` (the reserve CTA). These are the narrative grammar of every page, and follow the same ten-point contract as the components in Sections 13–26 when implemented.

---

# 35. Naming Convention

### Design tokens
- Format: `--<domain>-<family>-<step>`.
- Domains: `color`, `space`, `type`, `grid`, `radius`, `shadow`, `border`, `opacity`, `blur`, `z`, `duration`, `ease`, `section`.
- Examples: `--color-forest-500`, `--space-12`, `--type-h2`, `--radius-lg`, `--shadow-md`, `--z-modal`, `--duration-reveal`, `--ease-entrance`.
- Semantic tokens use role names: `--color-bg`, `--color-primary-hover`, `--color-text-body`.
- Component names never appear in global tokens.

### Component classes
- BEM-like: `.card`, `.card__media`, `.card__title`, `.card--market`.
- States as modifiers: `.card--hover` only where a persistent state exists; interaction states use pseudo-classes or `aria-`/`data-` attributes, not visual class names.
- Editorial primitives keep their magazine names (`Section`, `Eyebrow`, `MenuRow`).

### Files & assets
- Kebab-case: `reserve-sheet`, `market-tile`, `ember-500.svg`.
- Component files match their class base: `card/card.tsx`, `card/card.css`, `card/card.test.ts`.

### Accessibility naming
- Icons/illustration: `aria-hidden` or descriptive `aria-label`.
- Live data ("Open today"): `aria-live="polite"`.
- Test IDs (where used): `data-testid` in kebab-case.

### Utilities
- A small, defined utility set only (layout, spacing); the system prefers component tokens over utility sprawl.

---

# 36. File Organization Strategy

### Repository structure (implementation-agnostic contract)
```
design-system/
  tokens/                # single source: color, type, space, grid, radius, shadow, border, opacity, blur, z, motion
    color.json
    type.json
    space.json
    ...
  primitives/            # editorial primitives: Section, Eyebrow, DisplayHeadline, Lead, MediaPanel, Pill
  components/            # the reusable components (13–26): card, button, input, nav, footer, badge, chip, tag, table, list, ...
  sections/              # page sections composed from primitives + components (scene per Homepage Storyboard)
  pages/                 # page compositions: home (12 scenes), dine, farm, market, celebrate, visit, reserve, faq
  docs/                  # this spec + Brand Bible + IA + Storyboard (the source documents)
  tests/
    unit/
    visual/
    a11y/
```

### Rules
- **Tokens live once.** Implementations import from `tokens/`; no duplicated values in components.
- **One component per folder** with its spec-linked files; a README per component referencing this document's section.
- **Scenes are not components.** A homepage scene (Storyboard) is a `sections/` composition, never a reusable primitive.
- **Docs are versioned** alongside code; this spec is the binding reference and changes require the version bump in Section "How to Use".
- **Figma parity:** the token files are the single source; Figma library and code both import from them; token names match exactly.
- **Additions:** a new component touches: tokens (if needed), primitive/component folder, spec entry in this document, tests, and documentation. Nothing ships without its spec section.

---

## The System's Closing Contract

This specification is the single source of truth. Every screen, scene, and component traces back to a token, a rule, or a component contract in this document — and through it, to the Brand Bible, the Information Architecture, and the Homepage Storyboard. If a decision cannot be traced, it does not ship.

End of Design System Specification v1.0.
