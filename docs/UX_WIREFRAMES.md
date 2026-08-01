# Simran Farm & Restaurant
## UX Wireframe Specification

Version 1.0 — Layout & Interaction Blueprint

The spatial blueprint for the entire Simran Farm & Restaurant experience. It fixes **layout, spacing, hierarchy, and flow** at the wireframe level — the structure inside which the Design System provides tokens and the Content & Copy System provides words. Companion to the Brand Bible v1.0, the Information Architecture & User Journeys v1.0, the Homepage Storyboard v1.0, the Design System v1.0, and the Content & Copy System v1.0.

This document contains **no final copy, no final imagery, no colour, no typeface, and no animation values**. Those belong to the Content & Copy System and the Design System. What is fixed here is where things sit, in what order they appear, how a guest moves through them, and why.

| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026 | UX Direction | Initial UX wireframe specification |

---

## How to Use This Document

- Wireframes are drawn **mobile-first** but shown desktop-first for reading; the mobile frame is the base and the desktop frame is the refinement (Design System §5).
- Every screen maps to a node in the IA sitemap (`IA_USER_JOURNEYS.md`) and, on the homepage, to a scene in `HOMEPAGE_STORYBOARD.md`. Traceability is the proof a screen was planned, not improvised.
- Wireframes reference Design System tokens and sections by number (§6, §8, §16, §21, §27, §28). They never invent new tokens, containers, or components.
- Layout decisions reference the Brand Bible's principles (§16 Grid, §17 Layout, §23 Navigation) and the Content & Copy System's CTA rules (§7) — a CTA here must match the approved vocabulary there.
- If a choice of layout conflicts with this document, this document wins; changes require UX review and a version bump.

### What wireframes decide
- Position, order, and hierarchy of blocks on the grid.
- Which container a block lives in (`container`, `content`, `content-narrow`, `content-form`, `full-bleed`).
- Which CTA (or none) a screen carries, and where it sits relative to trust content.
- Scroll behaviour, sticky elements, and reveal cadence.
- Responsive re-arrangement at each breakpoint.
- Accessibility affordances that belong to structure (landmarks, order, targets).

### What wireframes defer
- Colour, type, imagery, illustration, motion curves (Brand Bible §10–§15, §25).
- Exact copy (Content & Copy System).
- Component internals and tokens (Design System §13–§15, §19, §21).

---

# 1. Wireframe Conventions & Legend

### Grid reference (Design System §3.4, §5)
All desktop frames sit on a **12-column grid**, 8px baseline. Columns are annotated as `n/12`. Containers cap at: `container` 1440px · `content` 1240px · `content-narrow` 720px · `content-form` 560px · `full-bleed` 100vw.

### Breakpoints
| Name | Width | Margin | Gutter | Behaviour |
|---|---|---|---|---|
| Mobile | < 768px | 20px | 16px | Single column; bottom bar visible |
| Tablet `md` | 768–1023px | 40px | 16px | Two columns; 3-up collapses to 2-up |
| Desktop `lg+` | ≥ 1024px | 80px | 24px | Editorial splits; header links visible |

### Marks used in the frames
```
  n/12        column span on the 12-column grid
  [IMG]       image or video frame — the words inside describe the shot
  [■]         image placeholder block (filled)
  [EYEBROW]   uppercase letterspaced label
  [H1]        display headline
  [Lead]      lead paragraph (≤ 50 words)
  [body]      body copy block
  [mono]      data in the mono voice — hours, prices, counts, facts
  [CTA]       primary action — always "Reserve a Table" (pill)
  [cta]       secondary action
  [link]      tertiary / quiet link (destination named)
  [.  ]       form field (label above it)
  [v]         select control
  (x) / [x]   radio / checkbox
  ●           current-section marker (quiet underline)
  ↓ ↑         scroll cue / reveal direction
  ──────────  section divider (vertical rhythm tier, §6)
  ~n%         viewport height the hero / section occupies
```

### Reading a frame
Each frame shows the block skeleton, the container each block lives in, and the CTA. Captions under a frame give the rules that are not visible: spacing tiers, sticky behaviour, and breakpoint collapse. Where tablet simply inherits the mobile single-column stack or the desktop split, the frame is marked "same as desktop" or "same as mobile" with only the deltas noted — never drawn twice.

---

# 2. Global Shell

The shell repeats on every page. Wireframes below are the fixed skeleton; page sections in Part 3 and Part 4 slot into `main` between the header and the footer.

## 2.1 Header — Desktop (≥ 1024px)

```
container (1440) ───────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│   header (sticky, 64px, elevation 1)                              │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  ▢ wordmark        Dine ● The Farm  The Market  Celebrate    │  │
│  │  Simran Farm            ── current section underline         │  │
│  │  (left)                (primary links)     Visit   [CTA]      │  │
│  │                                                     Reserve  │  │
│  │                                                     a Table  │  │
│  └────────────────────────────────────────────────────────────┘  │
│  translucent over imagery → paper-50 + shadow-md on scroll (300ms)│
└──────────────────────────────────────────────────────────────────┘
```

**Rules**
- One primary action in the header at all times: the Reserve pill (Design System §16).
- Current section marked with a quiet 2px underline growing from the left — never a badge.
- No dropdowns, no mega-menus, depth capped at 3 levels (Brand Bible §23).
- Logo links home; keyboard order = visual order; skip-to-content link is first in the DOM.

## 2.2 Header & Bottom Bar — Mobile (< 1024px)

```
top bar (56px, sticky)  ─────────────────────────────
┌───────────────────────────────────────────────────┐
│ ▢ wordmark        Simran Farm          [CTA]       │
│                                           Reserve  │
│                                           a Table  │
└───────────────────────────────────────────────────┘

bottom bar (64px, elevation 1, thumb zone) ──────────
┌───────────────────────────────────────────────────┐
│  Dine    The Farm    The Market    More ▾          │
│  ● current section  (opens full-screen sheet)      │
└───────────────────────────────────────────────────┘
   [Call]  is one tap away — a quiet circular action
   on the far right of the bottom bar at all times.
```

**Rules**
- Header links are removed below `lg`; the bottom bar replaces them (Design System §16).
- Bottom bar: Dine · The Farm · The Market · More + persistent Call; Reserve lives in the top bar.
- The "More" sheet is a Level-3 full-screen sheet (fade + 12px rise, 300–400ms) carrying Celebrate, Visit, Questions, Talk to Us — focus trapped, closes on `Esc`.
- Touch targets ≥ 44px; the bottom bar itself is 64px tall.

## 2.3 Footer (all breakpoints)

```
container ───────────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│   CTA band (optional, key pages only):                            │
│   [H2] We'll keep the table warm.            [CTA] Reserve a Table│
├──────────────────────────────────────────────────────────────────┤
│   brand block        Explore    Dine        Market    Celebrate   │
│   ▢ wordmark         Home       Menu        Fresh     Birthdays   │
│   tagline            The Farm   Kitchen &   Cuts      Family      │
│   promise line       Gallery    Craft       Chicken   Gatherings  │
│                              Dining        Mutton    Corporate   │
│                                        Prawns &    Proposals     │
│                                        Seafood                    │
│                        Visit & Connect                            │
│                        Directions  Hours  Talk to Us  Call  NAP   │
├──────────────────────────────────────────────────────────────────┤
│   trust strip: Halal Certified · Cut Fresh Daily · Farm-to-Table  │
│   [mono] hours line            link → View Halal & Sourcing       │
├──────────────────────────────────────────────────────────────────┤
│   legal bar: © year Simran Farm & Restaurant · privacy · terms ·  │
│   sitemap · NAP (identical everywhere, Brand Bible §29)           │
└──────────────────────────────────────────────────────────────────┘
```

**Rules**
- Five columns: Explore · Dine · Market · Celebrate · Visit & Connect (IA §12).
- Every sitemap leaf is reachable from the footer; NAP is byte-identical site-wide.
- Desktop 5 columns → tablet 3 + 2 → mobile single column, grouped.
- The CTA band is a full-width Reserve button on mobile.
- No newsletter pop-up, no email-capture pressure; the only opt-in is the reservation reminder inside the booking flow.
- Footer reveals once (500ms fade + 8px rise) and is otherwise at rest.

## 2.4 The Reservation Sheet (global)

The reserve path opens as a Level-3 sheet on mobile and a centred modal (or in-page section) on desktop. It is the same component everywhere (Design System §21, Content & Copy System §16).

```
overlay (40% + blur) ────────────────────────────────────────────────
┌──────────────────────────── content-form (560) ────────────────┐  │
│  [H2] When should we expect you?                                │  │
│  [Lead] We hold tables for real people, not numbers.            │  │
│                                                                │  │
│  THE OCCASION  (group label)                                    │  │
│   [Date  .]  [Time  .]          3 required fields, side-by-side │  │
│   [Party size  v]                 at lg, stacked below          │  │
│   [Occasion  v]                    (optional)                   │  │
│                                                                │  │
│  YOUR DETAILS  (group label)                                    │  │
│   How should we reach you?                                      │  │
│   (x) WhatsApp (fastest)  ( ) A call  ( ) Email only            │  │
│   [Phone  .]                                                    │  │
│   [x] Remind me the day before        (the only opt-in)         │  │
│                                                                │  │
│  [CTA] Reserve our table            (one primary, full-width)   │  │
│  [link] Prefer to talk? Call us — a person answers.             │  │
└────────────────────────────────────────────────────────────────┘  │
```

**Rules**
- Exactly three required fields: date, time, party size. Everything else is optional (IA §8).
- Warm failure states, alternatives-first: "That evening is full — the next table we have is Saturday 1:30."
- Success state carries the concrete detail (date/time), add-to-calendar, directions, and the call fallback.
- Focus trapped while open; closed on `Esc`; backdrop click closes; one modal at a time.

---

# 3. Homepage — Scene by Scene

The homepage is the twelve-scene film from `HOMEPAGE_STORYBOARD.md`. Each scene is one screen-height beat (except where noted). Section spacing: 96–128px desktop, 64–80px mobile (§6).

## Scene 1 — Arrival (the hero)

| Attribute | Direction |
|---|---|
| Purpose | Name the feeling: this is a weekend place, not a meal vendor |
| User Goal | "Where am I, and can I spend my weekend here?" |
| Primary CTA | None in-scene — the header Reserve pill carries the ask |
| Storyboard reference | Scene 1 · Act I · message "Spend your weekend here." |

**Desktop (~100vh, full-bleed):**
```
full-bleed (100vw, 100vh) ──────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [■■■ FULL-BLEED FARM IMAGE / VIDEO ■■■]                        │
│  golden-hour lawn; slow push-in 900–1200ms on load; 1.0–1.1× zoom │
│  content sits on the quiet centre; text left, air right           │
│                                                                  │
│  left third ────────────────────────────                          │
│   [EYEBROW] SIMRAN FARM · AHMEDABAD                              │
│   [H1] Spend your weekend here.                                  │
│   [Lead] The city is three kilometres away and a world apart.    │
│                                                                  │
│  bottom-left meta (mono voice):                                  │
│   [mono] Opens 12:00 · Sat–Sun    3 km from the city             │
│   ↓  scroll cue (quiet, bottom centre)                           │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet:** same composition; margins 40px; H1 fluid via `clamp`; full-bleed held to ~90vh.

**Mobile (< 768px):**
```
┌───────────────────────────────────┐
│  [■■■ image 4:5 ■■■]               │
│  hero content pinned to lower 40%  │
│  [EYEBROW] SIMRAN FARM             │
│  [H1] Spend your weekend here.     │
│  [Lead] one line                   │
│  [mono] Opens 12:00 · Sat–Sun      │
│  ↓ scroll cue                      │
└───────────────────────────────────┘
```

**Content hierarchy:** 1 Eyebrow → 2 H1 (names the feeling) → 3 Lead → 4 mono meta. **Scroll behaviour:** hero image holds while content drifts past; header turns translucent → solid over it. **Interactions:** hero intro fires once on load only; the reserve pill pulses once when first visible. **Accessibility:** text never sits on imagery without a scrim/duotone; alt text describes the place, not the shot; reduced motion disables the zoom. **Rationale:** the film opens with place, not offer — no CTA competes with the invitation (Brand Bible §17 one idea per screen).

## Scene 2 — The Crossing

| Attribute | Direction |
|---|---|
| Purpose | The threshold — make arriving feel like an act |
| User Goal | "I'm being welcomed in." |
| Primary CTA | None — a spoken beat, not an ask |
| Storyboard reference | Scene 2 · Act I · first-person plural register |

**Desktop (editorial split 55/45):**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [5/12]                          [7/12]                           │
│  [EYEBROW] THE CROSSING          [■■■ IMG: the drive/gate ■■■]    │
│  [H2] The road turns to gravel    wide shot, morning light,       │
│  [body] two sentences. The gate   negative space dominant         │
│  [body] opens onto green.                                         │
│  (no CTA)                                                         │
│                                                                  │
│  air on the far left — the quiet centre (at least one empty axis) │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** text then image, stacked; image bleeds the gutter; spacing tier `sm`.

**Content hierarchy:** Eyebrow → H2 → two short body blocks. **Scroll behaviour:** standard reveal (500–700ms, 60ms stagger, once). **Interactions:** none beyond links; the paragraph is a breath. **Accessibility:** pure text beat; generous whitespace carries it. **Rationale:** asymmetry over 50/50 — an editorial threshold, not a template (Brand Bible §16).

## Scene 3 — The Land Awakens

| Attribute | Direction |
|---|---|
| Purpose | The farm as a character with its own voice |
| User Goal | "This place is alive; I want to know the land." |
| Primary CTA | Tertiary only: link → "More about the farm" (→ The Farm page) |
| Storyboard reference | Scene 3 · Act I · nature-first, slow register |

**Desktop (full-bleed emotional moment):**
```
full-bleed ──────────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [■■■ FULL-BLEED: land, morning, birds ■■■]                      │
│  content bottom-left:                                            │
│   [EYEBROW] THE FARM · WEEKENDS                                  │
│   [H2] The farm wakes before the kitchen does.                   │
│   [Lead] one line of quiet fact                                  │
│   [link] More about the farm →                                    │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** same full-bleed; text block pinned bottom; tertiary link full-tap-height (44px).

**Content hierarchy:** Eyebrow → H2 → Lead → single tertiary link. **Scroll behaviour:** the only parallax-eligible scene (≤ 10% shift, imagery only, disabled under reduced motion). **Interactions:** the link is the only interactive element — it must not compete with a primary ask. **Accessibility:** contrast scrim behind text; link has a focus ring; reduced motion kills parallax. **Rationale:** the first soft CTA appears only after the place has been established (trust before ask).

## Scene 4 — The Kitchen

| Attribute | Direction |
|---|---|
| Purpose | Craft, fire, hands — the restaurant world opens |
| User Goal | "Show me the food and how it's made." |
| Primary CTA | Secondary: "View the Menu" (→ Dine page) |
| Storyboard reference | Scene 4 · Act I · craft-first, humble register |

**Desktop (editorial 60/40):**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [6/12 text]                     [6/12]                           │
│  [EYEBROW] THE KITCHEN · TODAY   [■■■ IMG: tandoor fire ■■■]      │
│  [H2] The tandoor is older than  steam, hands at work, wood smoke │
│  the recipe it keeps.                                             │
│  [Lead] two sentences of method.                                  │
│  [cta] View the Menu →                                            │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** image first, text below; `cta` full-width within margins; image-then-text stack per §5.

**Content hierarchy:** Eyebrow → H2 → Lead → secondary CTA. **Scroll behaviour:** reveal in reading order. **Interactions:** "View the Menu" arrow shifts +4px on hover/focus (Design System §26); image scales 1.02 on hover. **Accessibility:** 44px target; focus ring; alt text describes craft. **Rationale:** imagery leads, text supports — the photograph sells the craft (Brand Bible §17).

## Scene 5 — The Signature

| Attribute | Direction |
|---|---|
| Purpose | One dish worth travelling for — specific, proud, never boastful |
| User Goal | "What would I drive out for?" |
| Primary CTA | Secondary: "View the Menu" |
| Storyboard reference | Scene 5 · Act I · specific, no superlatives |

**Desktop (full-bleed editorial):**
```
full-bleed ──────────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [■■■ FULL-BLEED: the dish, open at the table ■■■]               │
│  text right third:                                                │
│   [EYEBROW] THE SIGNATURE                                         │
│   [H2] The dish we open at the table.                             │
│   [Lead] dish name → one line on method → one line on serving     │
│   [mono] serves the family · weekend only                         │
│   [cta] View the Menu →                                           │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** image bleeds; text pinned bottom; dish name largest element of the beat.

**Content hierarchy:** Eyebrow → H2 → Lead (method before description) → mono data → CTA. **Scroll behaviour:** reveal on entry; no repeated animation. **Interactions:** CTA link-arrow nudge; nothing else moves. **Accessibility:** contrast scrim; mono data read as plain text. **Rationale:** one dish, one idea; the menu link satisfies craving without a competing ask.

## Scene 6 — The Market

| Attribute | Direction |
|---|---|
| Purpose | Fresh, today, Halal — the market world opens |
| User Goal | "What's fresh today, and can I pre-order?" |
| Primary CTA | Two quiet asks: "View Today's Cuts" · "Pre-order" |
| Storyboard reference | Scene 6 · Act II · clean, factual register |

**Desktop (3-up within content):**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [EYEBROW] THE MARKET · FRESH TODAY                               │
│  [H2] Cut the same morning it is cooked.                          │
│  [Lead] one factual line                                          │
│                                                                  │
│  [4/12]            [4/12]            [4/12]                        │
│  [■■■ IMG ■■■]     [■■■ IMG ■■■]     [■■■ IMG ■■■]                │
│  Chicken           Mutton           Prawns & Seafood             │
│  (spot illo opt.)  (spot illo opt.) (spot illo opt.)              │
│  [mono] today      [mono] today     [mono] today                  │
│  [link] cuts →     [link] cuts →    [link] cuts →                 │
│                                                                  │
│  [cta] View Today's Cuts →    [link] Pre-order →                  │
│  (secondary)               (quiet, never a second primary)        │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet:** 3-up → 2-up + 1 full row. **Mobile:** single column stack; both actions stack, one full-width secondary, one quiet link beneath it (never two full-width primaries).

**Content hierarchy:** Eyebrow → H2 → Lead → tiles (image, name, mono freshness) → actions. **Scroll behaviour:** tiles reveal staggered 60ms. **Interactions:** tiles lift one elevation level on tap/hover; "today" dot is the single allowed ember icon per viewport. **Accessibility:** tiles are links with clear labels; images `alt=""` decorative, names are the links. **Rationale:** the market earns trust with the word "today" before any ask (Content & Copy §6).

## Scene 7 — The Proof

| Attribute | Direction |
|---|---|
| Purpose | Three facts, certified — trust before the first Reserve ask |
| User Goal | "Can I believe them?" |
| Primary CTA | Tertiary: "View Halal & Sourcing" |
| Storyboard reference | Scene 7 · Act II · formal, still register |

**Desktop (3-up facts, quiet):**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [EYEBROW] HALAL · CERTIFIED                                      │
│  [H2] Halal, certified, and shown to you.                         │
│                                                                  │
│  [4/12]          [4/12]          [4/12]                           │
│  [mono] 100%     [mono] Daily     [mono] Third-                   │
│  Halal — every  hand-cut at the  party inspected —                │
│  cut, certified  market counter  papers on the wall              │
│  and shown      (2)               (3)                             │
│                                                                  │
│  [link] View Halal & Sourcing →                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet:** 3-up → 2-up + 1. **Mobile:** stacked facts, mono first, one line each.

**Content hierarchy:** Eyebrow → H2 → three mono facts → single tertiary link. **Scroll behaviour:** facts reveal in reading order. **Interactions:** none beyond the link; the section is deliberately still. **Accessibility:** numbers read as plain text; no colour-only signalling. **Rationale:** the proof scene sits before Scene 8's first Reserve ask (IA principle: trust before ask); still means believable.

## Scene 8 — The Table

| Attribute | Direction |
|---|---|
| Purpose | Family belongs here — the first primary ask |
| User Goal | "I want us to eat here." |
| Primary CTA | Primary: "Reserve a Table" (first Reserve in the film) |
| Storyboard reference | Scene 8 · Act III · warm, inclusive register |

**Desktop (full-bleed emotional moment + centred ask):**
```
full-bleed ──────────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [■■■ FULL-BLEED: three generations at one table ■■■]            │
│  content centred, quiet centre respected:                        │
│   [EYEBROW] THE TABLE                                            │
│   [H2] Every chair is for someone you love.                      │
│   [Lead] one inclusive line                                       │
│   [CTA] Reserve a Table                                          │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** same centred stack; CTA full-width within margins on mobile.

**Content hierarchy:** Eyebrow → H2 → Lead → primary CTA. **Scroll behaviour:** hero holds as content drifts past. **Interactions:** the Reserve pill pulses once on first visible; CTA cross-fades on hover (200ms). **Accessibility:** scrim behind text; 44px target; focus ring. **Rationale:** the ask is earned — trust (Scene 7) precedes it; one primary per screen, no competing secondary (Design System §14).

## Scene 9 — The Celebration

| Attribute | Direction |
|---|---|
| Purpose | Occasions have a home here |
| User Goal | "Could we hold our birthday / gathering here?" |
| Primary CTA | Secondary: "Plan an Event" (→ Celebrate page) |
| Storyboard reference | Scene 9 · Act III · ceremonious register |

**Desktop (full-bleed with right-third ask):**
```
full-bleed ──────────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [■■■ FULL-BLEED: celebration, respectful distance ■■■]          │
│  text right third:                                                │
│   [EYEBROW] CELEBRATE                                             │
│   [H2] Occasions have a home here.                                │
│   [Lead] one line, ceremonious                                    │
│   [cta] Plan an Event →                                           │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** text pinned bottom; secondary CTA full-width on mobile.

**Content hierarchy:** Eyebrow → H2 → Lead → secondary CTA. **Scroll behaviour:** reveal once; no auto-loop of imagery. **Interactions:** CTA link-arrow nudge. **Accessibility:** scrim; focus ring. **Rationale:** Celebrate is the one world whose CTA is not Reserve — "Plan an Event" is the correct single ask here (Content & Copy §7 rule of one).

## Scene 10 — The Voices

| Attribute | Direction |
|---|---|
| Purpose | Real guests, real words — social proof in their own register |
| User Goal | "Others like us came and were welcome." |
| Primary CTA | None |
| Storyboard reference | Scene 10 · Act IV · intimate, specific register |

**Desktop (3 quotes, editorial, no slider):**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [EYEBROW] THE VOICES                                             │
│  [H2] In their own words.                                         │
│                                                                  │
│  [4/12]            [4/12]            [4/12]                        │
│  [quote]           [quote]           [quote]                       │
│  "We came for     "Three           "The lawn was                 │
│  a birthday,      generations      the table."                    │
│  we stayed for    under one        — a grandmother                │
│  the lawn."       roof."           (italic serif = spoken)        │
│  — a father       — a couple       [mono] Aug 2025               │
│                                                                  │
│  (never a carousel, never auto-rotating — Brand Bible §17)        │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet:** 3-up → 2-up + 1. **Mobile:** stacked; each quote is its own block.

**Content hierarchy:** Eyebrow → H2 → three quotes (quote, attribution, mono date). **Scroll behaviour:** quotes reveal staggered; never rotate. **Interactions:** none — the section does not move. **Accessibility:** quotes are blockquotes with the speaker named; dates in mono as plain text. **Rationale:** restraint is the luxury signal; a static editorial trio out-trusts any auto-play slider (Brand Bible §17 no template patterns).

## Scene 11 — The Visit

| Attribute | Direction |
|---|---|
| Purpose | Here is how to come — complete, trustworthy |
| User Goal | "How far, when open, and how do I get there?" |
| Primary CTA | Two tertiary: "Get Directions" · "Call Us" |
| Storyboard reference | Scene 11 · Act IV · complete, trustworthy register |

**Desktop (55/45 with map):**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [5/12 text]                        [7/12]                        │
│  [EYEBROW] THE VISIT                [■■■ MAP ■■■]                 │
│  [H2] The city is three             line-drawn botanical border   │
│  kilometres away.                   around the map (Brand Bible 15)│
│  [Lead] one line                    [link] Get Directions →       │
│  [mono] 3 km · 15 minutes · free parking                         │
│  [link] Call Us →  [mono] +91 98…                                 │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** map above text on mobile; the two actions stack full-width.

**Content hierarchy:** Eyebrow → H2 → Lead → mono logistics → two tertiary actions. **Scroll behaviour:** standard reveal. **Interactions:** "Get Directions" opens the platform maps app — never an in-app browser trap (Brand Bible §23). **Accessibility:** the map has a text equivalent (address + distance); actions 44px. **Rationale:** logistics feel safe in mono voice; directions open the native app because that is where the guest already is.

## Scene 12 — The Reservation

| Attribute | Direction |
|---|---|
| Purpose | The table is waiting — the closing shot |
| User Goal | "Book it. Now I know how." |
| Primary CTA | Primary: "Reserve a Table" (final ask) |
| Storyboard reference | Scene 12 · Act IV · final invitation register |

**Desktop (centred closing beat):**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  centred, quiet centre dominant:                                  │
│   [EYEBROW] THE RESERVATION                                       │
│   [H2] The table is waiting.                                      │
│   [Lead] one line                                                 │
│   [CTA] Reserve a Table                                           │
│   [link] Prefer to talk? Call us — a person answers.              │
│   [mono] opens · address · phone (one quiet line)                 │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** same centred stack; CTA full-width within margins.

**Content hierarchy:** Eyebrow → H2 → Lead → primary CTA → call fallback → mono meta. **Scroll behaviour:** the film's closing shot — hero-duration entrance (900–1200ms) once. **Interactions:** opens the reservation sheet (§2.4); pill pulses once. **Accessibility:** fallback contact present for anyone who cannot use the form; focus ring. **Rationale:** the arc closes on the single ask — Arrival → Action, with trust earned at Scene 7 before the first Reserve at Scene 8 (Content & Copy §5).

---

# 4. Inner Pages

All inner pages follow the **world hub template** from the IA: **H1 promise → lead → editorial sub-index → emotional anchor → primary CTA**, with content hierarchy Promise → Proof → Detail → Action. Forms and utility pages have their own skeletons, noted below.

## 4.1 Dine — The Restaurant

| Attribute | Direction |
|---|---|
| Purpose | The craft of the kitchen — menu, method, dining experiences |
| User Goal | "Show me the menu and how the food is made." |
| Primary CTA | Primary: "Reserve a Table" (header + hub) |
| IA reference | Dine node; nav label "Dine" (never "Restaurant") |

**Desktop:**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  HERO (editorial split 55/45, not full-bleed)                     │
│  [5/12]                        [7/12]                             │
│  [EYEBROW] DINE · THE RESTAURANT  [■■■ IMG: kitchen / tandoor ■■■]│
│  [H1] The craft is in the hands.                                  │
│  [Lead] promise line, ≤50 words                                   │
│  [CTA] Reserve a Table          [link] Menu →                     │
├──────────────────────────────────────────────────────────────────┤
│  SUB-INDEX (editorial rows, not cards):                           │
│   Menu → Kitchen & Craft → Dining Experiences →                   │
│   (each row: index number [mono], name, one-line description)     │
├──────────────────────────────────────────────────────────────────┤
│  THE MENU PREVIEW (narrow, content-narrow 720)                    │
│   category groups; MenuRow pattern: name … [mono] price           │
│   [link] View the full menu →                                     │
├──────────────────────────────────────────────────────────────────┤
│  EMOTIONAL ANCHOR (full-bleed, one line + CTA)                    │
│   [H2] The tandoor is older than the recipe it keeps.  [CTA]      │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet:** hero stacks; sub-index rows stay two-column; anchor keeps its full-bleed. **Mobile:** everything single column; menu rows stack with prices inline; the anchor CTA is full-width.

**Content hierarchy:** Promise (H1) → Proof (menu rows, method) → Detail (experiences) → Action (Reserve). **Scroll behaviour:** sub-index reveals staggered; menu rows reveal in reading order. **Interactions:** menu rows reveal the price in mono on hover/focus and warm the left rule (Design System §26); "View the full menu" may anchor to the same page's menu block — Reserve is always one click away. **Accessibility:** menu rows are semantic lists; prices in mono still read as text; no hover-only information (focus equivalent). **Rationale:** Dine is a world hub — the menu satisfies the craving, and the primary Reserve never leaves the screen (Design System §16 three-click rule).

## 4.2 The Market — Fresh Cuts & Pre-order

| Attribute | Direction |
|---|---|
| Purpose | Fresh, today, Halal — cuts, categories, certification |
| User Goal | "What is fresh today, and can I pre-order?" |
| Primary CTA | Secondary: "View Today's Cuts" · "Pre-order" |
| IA reference | Market node; nav label "The Market" |

**Desktop:**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  HERO (60/40)                                                     │
│  [6/12]                      [6/12]                               │
│  [EYEBROW] THE MARKET · TODAY [■■■ IMG: the counter ■■■]          │
│  [H1] Fresh, today, Halal.                                        │
│  [Lead] promise line                                              │
│  [cta] View Today's Cuts →    [link] Pre-order →                  │
├──────────────────────────────────────────────────────────────────┤
│  TODAY STRIP (mono, quiet):                                       │
│   [mono] Tuesday · chicken in · mutton in · prawns from 8:00      │
├──────────────────────────────────────────────────────────────────┤
│  CATEGORIES (4-up tiles):                                         │
│   Chicken | Mutton | Prawns & Seafood | Daily Cuts                │
│   (image + name + spot illustration option, Brand Bible §15)      │
├──────────────────────────────────────────────────────────────────┤
│  CERTIFICATION (3 facts + link)                                   │
│   [mono] Halal · certified · shown   [link] View Halal & Sourcing │
├──────────────────────────────────────────────────────────────────┤
│  PRE-ORDER strip: [H2] Ready when you arrive.  [cta] Pre-order →  │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet:** 4-up → 2×2. **Mobile:** categories stack; the today strip stays one mono line; pre-order CTA full-width.

**Content hierarchy:** Promise → Today strip (Proof) → Categories (Detail) → Certification (Proof again) → Pre-order (Action). **Scroll behaviour:** tiles reveal staggered. **Interactions:** tiles lift one elevation on tap/hover; "today" items carry the single ember dot; pre-order opens the market form (fields: items, pickup time, phone — Design System §21). **Accessibility:** category tiles are labelled links; the strip is plain text; no hover-only info. **Rationale:** the word "today" and the certified facts sit before the ask — the market never sells, it shows (Content & Copy §6).

## 4.3 Celebrate — Events & Proposals

| Attribute | Direction |
|---|---|
| Purpose | Occasions have a home — birthdays, gatherings, corporate |
| User Goal | "Can they host my occasion, and what does it cost?" |
| Primary CTA | Secondary: "Plan an Event" · "Request a Proposal" |
| IA reference | Celebrate node; nav label "Celebrate" |

**Desktop:**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  HERO (55/45)                                                     │
│  [5/12]                      [7/12]                               │
│  [EYEBROW] CELEBRATE          [■■■ IMG: a family gathering ■■■]   │
│  [H1] Occasions have a home here.                                 │
│  [Lead] promise line                                              │
│  [cta] Plan an Event →                                            │
├──────────────────────────────────────────────────────────────────┤
│  OCCASIONS (3 editorial rows):                                    │
│   Birthday → Family gathering → Corporate →                       │
│   (each: [mono] 01 · name · capacity · what the farm provides)    │
├──────────────────────────────────────────────────────────────────┤
│  PACKAGES (3-up, mono prices):                                    │
│   [mono] lunch / [mono] evening / [mono] whole-day                │
├──────────────────────────────────────────────────────────────────┤
│  PROPOSAL (content-form 560, centred):                            │
│   [H2] Tell us about the occasion.                                │
│   [. Occasion  v] [. Date .] [. Headcount .]                      │
│   [. Contact  .]  [x] corporate                                  │
│   [cta] Request a Proposal          [link] Prefer to talk? Call   │
│   helper: We reply within one working day.                        │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet:** occasions 2-up + 1; packages stack. **Mobile:** everything single column; proposal fields stack; helper line under the CTA.

**Content hierarchy:** Promise → Occasions (Detail) → Packages (Proof/pricing) → Proposal (Action). **Scroll behaviour:** rows reveal in order; the proposal form is the calmest block on the page. **Interactions:** the corporate `[x]` toggles a company field group; "Request a Proposal" opens/anchors the form; success reads "Thank you — we will reply within one working day." **Accessibility:** the proposal form has `aria-labelledby` its H2; corporate toggle announces state; no urgency copy. **Rationale:** Celebrate is the warm secondary ask — pricing in mono, response promise on the form, and a human fallback keep it trust-forward (Content & Copy §11).

## 4.4 The Farm — Our Story & Sourcing

| Attribute | Direction |
|---|---|
| Purpose | The land, the family, the proof — who we are |
| User Goal | "I want to believe this place is real and honest." |
| Primary CTA | Primary: "Reserve a Table" |
| IA reference | Farm node; nav label "The Farm"; aka About / Our Story |

**Desktop:**
```
content-narrow (720) ────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  HERO (editorial, narrow)                                         │
│   [EYEBROW] THE FARM · OUR STORY                                 │
│   [H1] Three generations, one piece of land.                     │
│   [Lead] promise line                                             │
├──────────────────────────────────────────────────────────────────┤
│  THE STORY (narrative, content-narrow, long-form)                 │
│   [body] story in brand voice; prose blocks with generous space   │
│   [■■■ IMG: hands at work ■■■]  [■■■ IMG: the land ■■■]           │
│   (block-print botanical ornament option at section breaks)       │
├──────────────────────────────────────────────────────────────────┤
│  THE PROOF (3 facts + link)                                       │
│   [mono] Halal · certified · farm-to-table   [link] View Halal &  │
│                                                Sourcing →        │
├──────────────────────────────────────────────────────────────────┤
│  GALLERY CROSS-LINK: [■■■ IMG trio ■■■]  [link] See the farm →    │
├──────────────────────────────────────────────────────────────────┤
│  EMOTIONAL ANCHOR (full-bleed) + [CTA] Reserve a Table            │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** same narrow column throughout — prose never widens to `content`; full-bleed anchor only.

**Content hierarchy:** Promise → Story (Detail) → Proof → Gallery cross-link → Action. **Scroll behaviour:** long-form reveals in reading order; anchor holds as the film's closing shot. **Interactions:** proof link, gallery link, then the single Reserve; nothing else moves. **Accessibility:** long-form prose at `content-narrow` keeps line measure comfortable (≤ 68ch); images carry descriptive alt; heading order H1 → H2. **Rationale:** narrow measure is the premium signal — wider text would read like a dashboard (Design System §7); the story earns the ask.

## 4.5 Gallery

| Attribute | Direction |
|---|---|
| Purpose | See the farm with your own eyes — a quiet, editorial visual index |
| User Goal | "Show me what this place actually looks like." |
| Primary CTA | Header Reserve only; images carry quiet links to their world |
| IA reference | Gallery leaf (linked from Explore column; cross-linked from The Farm) |

**Desktop:**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  INTRO (narrow, centred):                                         │
│   [EYEBROW] GALLERY                                               │
│   [H1] The farm, in photographs.                                  │
│   [Lead] one line                                                 │
├──────────────────────────────────────────────────────────────────┤
│  QUIET FILTER (inline, chip-style, no chrome):                    │
│   All · The Farm · The Kitchen · The Table                        │
│   (filter is optional progressive disclosure, not a dashboard)    │
├──────────────────────────────────────────────────────────────────┤
│  EDITORIAL MOSAIC (asymmetric, no uniform card grid):             │
│   [7/12 ■■■] [5/12 ■■]                                           │
│   [5/12 ■■]  [7/12 ■■■]                                          │
│   (large shots bleed, small shots rest; caption + world link)     │
├──────────────────────────────────────────────────────────────────┤
│  LOAD MORE (quiet link, only if long)                             │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet:** mosaic becomes 2-up pairs. **Mobile:** single column, full-bleed images with captions.

**Lightbox (overlay, elevation 3):**
```
┌──────────────────────────────────────────────────────────────────┐
│  full-screen: [■■■ IMAGE ■■■]                                     │
│  caption bar: world · caption · [link] visit this world →         │
│  controls: ‹ ›  ·  ✕ (keyboard: ← → Esc)                          │
└──────────────────────────────────────────────────────────────────┘
```

**Content hierarchy:** Intro → Filter → Mosaic → captions. **Scroll behaviour:** images lazy-load with explicit aspect-ratio boxes (no CLS, Design System §33); reveals staggered. **Interactions:** tap opens the lightbox (focus trapped, Esc closes); filter swaps the mosaic with a calm fade (300–400ms); captions link to the image's world. **Accessibility:** each image has meaningful alt (content, not decoration); lightbox has `role="dialog"`, `aria-modal`, focus management; ← → navigate, Esc closes; no autoplay. **Rationale:** the gallery does not sell — it lets the place be seen; every image is a doorway back to a world page, keeping the three-click rule intact.

## 4.6 Reserve a Table

| Attribute | Direction |
|---|---|
| Purpose | The highest-stakes path — book in three fields, warmly |
| User Goal | "Hold my table in the least effort possible." |
| Primary CTA | Primary: "Reserve our table" |
| IA reference | Reserve node; §2.4 shell; booking flow (Decide → Confirm → Handover → Confirm → Remind) |

**Desktop (form = the page):**
```
content-form (560), centred ─────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [EYEBROW] RESERVATIONS                                           │
│  [H1] When should we expect you?                                  │
│  [Lead] We hold tables for real people, not numbers.              │
│                                                                  │
│  THE OCCASION                                                     │
│   [Date .]  [Time .]          (side-by-side at lg, stacked below) │
│   [Party size  v]                                                 │
│   [Occasion  v]  (optional)                                       │
│                                                                  │
│  YOUR DETAILS                                                     │
│   How should we reach you?                                        │
│   (x) WhatsApp (fastest)  ( ) A call  ( ) Email only              │
│   [Phone .]                                                       │
│   [x] Remind me the day before      (the only opt-in)             │
│                                                                  │
│  [CTA] Reserve our table                                          │
│  [link] Prefer to talk? Call us — a person answers.               │
│                                                                  │
│  (success state)                                                  │
│  [H2] Your table is held.                                         │
│  [body] We'll have the lawn table ready — see you Saturday at     │
│  1:30.                                                            │
│  [link] Add to calendar →   [link] Get Directions →   [link] Call │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** identical form, full-width within grid margins; fields always stacked on mobile.

**Content hierarchy:** Promise → three required fields → optional occasion → contact preference (WhatsApp default) → primary CTA → call fallback. **Scroll behaviour:** the page is the form; no competing content above it. **Interactions:** labels float on focus; error copy inline, alternatives-first ("That evening is full — the next table we have is Saturday 1:30"); success draws a quiet check (≤600ms) and shows the concrete detail. **Accessibility:** `aria-labelledby` the H1; `aria-invalid` + `aria-describedby` on errors; numeric keyboard for time, `tel` for phone; no silent data loss on timeout; reduced motion → colour-only states. **Rationale:** three required fields is the calmer contract there is; WhatsApp default is the lowest-friction channel; the fallback line never leaves the form (Content & Copy §16).

## 4.7 Talk to Us — Contact & Visit

| Attribute | Direction |
|---|---|
| Purpose | A person answers — reach, directions, hours, form |
| User Goal | "I need help, directions, or a person." |
| Primary CTA | Primary: "Reserve a Table" (persistent) + form submit "Send message" |
| IA reference | Contact node (nav label "Talk to Us"); Visit utility content folded here |

**Desktop (55/45):**
```
content (1240) ──────────────────────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [5/12 contact channels]         [7/12]                           │
│  [EYEBROW] TALK TO US            [■■■ MAP ■■■]                    │
│  [H1] A person answers.          botanical border, quiet          │
│  [Lead] one line                                                 │
│  [mono] Call +91 98… · WhatsApp · email@…                        │
│  [mono] 3 km · 15 minutes · free parking                          │
│  [link] Get Directions →        [link] View hours →               │
├──────────────────────────────────────────────────────────────────┤
│  SEND A MESSAGE (content-form 560, full-width on this page):      │
│   [. Name .]  [. Phone or email .]                                │
│   [. Message (textarea, min 96px) .]                              │
│   [cta] Send message             [link] Prefer to talk? Call      │
│   helper: We received your message. A person will reply soon.     │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** channels above map; map above form on mobile; form full-width.

**Content hierarchy:** Promise → channels (Proof) → logistics (Detail) → message form (Action). **Scroll behaviour:** standard reveals; map static (no heavy embed). **Interactions:** "Get Directions" opens the maps app; form success shows the warm confirmation line; the fallback call line is on the form. **Accessibility:** map has text equivalent; tel links use `tel:`; form labels visible; errors warm and inline. **Rationale:** "Talk to Us" is human and warm — the page leads with channels a guest can use without the form, because hospitality means options (Content & Copy §6).

## 4.8 Questions — FAQ

| Attribute | Direction |
|---|---|
| Purpose | Answer the real questions; no path dead-ends |
| User Goal | "Will they answer what I actually worry about?" |
| Primary CTA | Header Reserve persistent; answers link onward |
| IA reference | FAQ node (nav label "Questions"); long-form answers use content-narrow |

**Desktop:**
```
content-narrow (720), centred ───────────────────────────────────────
┌──────────────────────────────────────────────────────────────────┐
│  [EYEBROW] QUESTIONS                                              │
│  [H1] Asked often, answered plainly.                              │
│  [Lead] one line                                                  │
├──────────────────────────────────────────────────────────────────┤
│  GROUPS (by world, heading hierarchy):                            │
│   The Farm   |  Dining   |  The Market  |  Events  |  Practical   │
├──────────────────────────────────────────────────────────────────┤
│  ACCORDION (one open at a time, calm fade 300–400ms):             │
│   ▸ Is the meat Halal?         [link] View Halal & Sourcing →     │
│   ▸ What are your hours?       [mono] Sat–Sun 12:00–22:00         │
│   ▸ Do you host large parties? [link] Plan an Event →             │
│   ▸ How do I pre-order?        [link] Pre-order →                 │
│   ▸ Where do I park?           [link] Get Directions →            │
│   ▸ Is it good for kids?       [body] one warm line               │
├──────────────────────────────────────────────────────────────────┤
│  CLOSING (centred):                                               │
│   [H2] Still wondering?  [link] Call us — a person answers.       │
│   [CTA] Reserve a Table                                           │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet / Mobile:** single column; accordion headers ≥ 56px rows; the closing block stacks.

**Content hierarchy:** Promise → Groups → Answers → Closing CTA. **Scroll behaviour:** accordion panels expand in place with `scroll-margin-top` = header height + 8px; no page jumps. **Interactions:** one panel open at a time; buttons announce expand/collapse; each answer ends with an onward link (no dead ends). **Accessibility:** accordion buttons use `aria-expanded` / `aria-controls`; keyboard navigable; answers written at `content-narrow` measure. **Rationale:** FAQ answers the real local-SEO questions in brand voice and sends every guest somewhere useful — the farm never dead-ends (Design System §17).

---

# 5. Cross-Page Navigation Validation

| Rule | Where enforced | Verified |
|---|---|---|
| Three-click rule: Menu, Today's Cuts, and Reserve reachable in one click from anywhere | Header (Menu is a world, not a leaf), footer Dine column, Reserve pill global | ✔ |
| Every page reaches Reserve within one click | Header pill (all pages) + footer Dine column + hub CTAs (Dine, Farm, FAQ closing) | ✔ |
| Current-section quiet underline, never a badge | Header active state on all world hubs | ✔ |
| No dead ends: every answer, caption, and empty state names a next step | FAQ answers, gallery captions, form success/failure copy | ✔ |
| NAP identical on every page | Footer legal bar + Scene 11 + Talk to Us; single source | ✔ |
| Gallery cross-links: Farm → Gallery, footer Explore → Gallery | Gallery link in Farm proof block; footer Explore column | ✔ |
| Visit utility always reachable | Footer Visit & Connect column + header Visit link (desktop) | ✔ |
| Internal linking Farm ↔ Dine ↔ Market ↔ Celebrate (SEO §29) | Footer columns + hub sub-indices + gallery captions | ✔ |

---

# 6. Mobile Usability Checklist

- [ ] Content priority order respected: Reserve / Call > Menu > Today's cuts > Hours & location (§27 mobile-first).
- [ ] Thumb zone: primary actions live in the bottom 25%; bottom bar 64px carries Dine · Farm · Market · More + persistent Call.
- [ ] One column, 16px gutters / 20px margins; editorial splits collapse to image-then-text stacks.
- [ ] Touch targets ≥ 44px; accordion rows ≥ 56px; ample spacing between links to prevent mis-taps.
- [ ] Forms: single friendly sheet; fields grouped; keyboard type matches input (numeric time, `tel` phone).
- [ ] Only two floating surfaces on mobile: bottom bar (Level 1) and the reservation sheet (Level 3) — never overlapping.
- [ ] Hero preloaded; everything else lazy-loaded with aspect-ratio boxes to eliminate CLS.
- [ ] Progressive disclosure: menu categories collapse with a calm fade, never a page jump.
- [ ] Reveals limited to 2–3 sections at a time for performance.
- [ ] "More" sheet focus trapped, closes on `Esc`, no auto-close on scroll.

---

# 7. Conversion Optimisation Checklist

- [ ] One primary CTA per viewport — "Reserve a Table" — identical everywhere (Content & Copy §7).
- [ ] Reserve path: three required fields only; WhatsApp default; call fallback visible on every step.
- [ ] Trust precedes ask: Scene 7 (The Proof) renders before Scene 8's first Reserve in the film.
- [ ] Success messages carry the concrete detail (date, time, name) plus add-to-calendar and directions.
- [ ] No urgency, no scarcity, no "limited", no countdown, no pop-ups — the brand converts by calm.
- [ ] World hubs end in their correct single ask: Dine → Reserve, Market → Today's Cuts/Pre-order, Celebrate → Plan an Event.
- [ ] Every empty state names a specific next step; every error offers retry, alternative, or a human.
- [ ] The Reserve pill pulses once on first visible — the single allowed attention cue.

---

# 8. Accessibility Checklist (WCAG 2.1 AA)

- [ ] Single H1 per page; logical heading order; semantic landmarks (`header`, `nav`, `main`, `footer`).
- [ ] Skip-to-content link first in DOM; full linear keyboard flow; no traps in sheet, modal, or lightbox.
- [ ] Focus ring (2px ember, 2px gap) on every interactive element; focus never removed.
- [ ] Body text ≥ 4.5:1; large text ≥ 3:1; text on imagery always has a scrim or duotone.
- [ ] Touch targets ≥ 44px at every breakpoint; bottom bar 64px.
- [ ] `prefers-reduced-motion`: no reveals, no parallax, no zoom, no pulse — colour/opacity only ≤ 200ms.
- [ ] Forms: visible labels, `for`/`id`, `aria-invalid` + `aria-describedby`, errors announced; autocomplete on meaningful fields.
- [ ] Colour is never the only signal — icons, text, and patterns accompany every state.
- [ ] Alt text describes content, not decoration (`alt=""` for decorative); captions separate from alt.
- [ ] No autoplay audio; video has controls, captions where speech matters, transcript for meaningful content.
- [ ] Mobile sheet, modal, and lightbox: `aria-expanded`/`aria-modal`, focus moved in, Esc closes.
- [ ] Automated axe checks at every build plus quarterly manual screen-reader and keyboard-only passes.

---

# 9. UX Approval Checklist

Review the wireframes against the brand contract before any build begins:

- [ ] Every screen maps to the IA sitemap and (homepage) the twelve-scene storyboard — no improvised pages.
- [ ] One idea per screen; the hero names the page's promise; nothing competes with the primary CTA.
- [ ] Full-bleed used only for the emotional moments (Scenes 1, 3, 8, 9, 12 and their inner-page equivalents) — never routine.
- [ ] Editorial splits are 60/40, 55/45, or 70/30 — never 50/50.
- [ ] The quiet centre is respected: at least one empty axis per composition.
- [ ] No template patterns: no carousels, no rotating testimonials, no hero-with-search, no mega-menus.
- [ ] Trust content always precedes the first Reserve ask on any given screen.
- [ ] The reserve path is three fields, WhatsApp default, with a human fallback and warm failure states.
- [ ] Layout, spacing, and hierarchy trace to Design System tokens (§6, §8, §16, §21, §27, §28) — no invented values.
- [ ] Mobile is treated as the primary surface: priority order, thumb zone, and single-column stacks verified per §6.

---

### Appendix — The contract on every screen
**"From our soil to your table — farm-fresh, family-warm, always Halal, always honest."** (Brand Bible, brand promise line.) The layout exists to let that sentence breathe. When a wireframe feels too crowded, remove the second most interesting thing.
