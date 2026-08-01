# Simran Farm & Restaurant
## Information Architecture & User Journey Design

Version 1.0 — Senior UX Architecture Specification

Companion to the Brand Bible v1.0. This document defines how the digital experience is organised, how guests move through it, and the emotional logic behind every path. It contains no UI, no components, and no code — only structure, narrative, and psychology.

If the Brand Bible is the brand's soul, this document is its nervous system: every page, every path, every decision point, and every feeling along the way.

---

## How to Use This Document

- Read it together with the Brand Bible. This document assumes its principles (three worlds, warm minimalism, calm hospitality, one primary CTA) are in force.
- The sitemap (1) and navigation (2) are the structural contract. All pages must exist exactly where defined here.
- The journeys (7–11) are the behavioural contract. They define what a guest experiences, in order, and what must never break.
- When a tactical choice conflicts with a journey's emotional beats, the journey wins.
- This document is versioned and requires Creative Direction sign-off for any structural change.

| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026 | Senior UX Architecture | Initial information architecture & journey specification |

---

## The Architecture Philosophy

Before structure, five rules borrowed from luxury hospitality and applied to information:

1. **The guest is never lost.** A guest in a fine hotel can always find the reception, the restaurant, and the way out. Every screen must preserve that same calm certainty — one primary path, always visible.
2. **Three worlds, one home.** The restaurant (Dine), the land (Farm), and the market (Market) are distinct experiences under one roof. The architecture must let a guest enter any world without ever forgetting the others exist.
3. **Narrative before navigation.** Pages are chapters, not URLs. The sitemap is designed to be read like a story — arrival, discovery, trust, decision, return.
4. **Trust is an object, not a claim.** Halal certification, freshness, sourcing, and hours are placed as first-class content, exactly where doubt happens — never buried in a menu of links.
5. **One intention per screen.** Every page has a single primary intention and a single primary action. Everything else is context.

---

# 1. Complete Website Sitemap

## URL architecture principles
- Flat, lowercase, hyphenated, human-readable URLs. No parameters, no hashes for primary pages.
- Max depth: 3 levels (per Brand Bible). The root, the world, the leaf.
- Each world (Dine / Farm / Market / Celebrate) is a top-level section with 2–4 leaves. No world has more than four leaves — excess is moved to support pages (FAQ, Visit).
- Utility pages (Visit, FAQ, Contact, Reserve) live outside the worlds but are reachable from every screen.

## The full sitemap

```mermaid
graph TD
    R["/ Home"]
    R --> D["/dine Dine"]
    D --> D1["/dine/menu Menu"]
    D --> D2["/dine/kitchen Kitchen and Craft"]
    D --> D3["/dine/farm-to-table Sourcing"]
    R --> F["/farm The Farm"]
    F --> F1["/farm/our-story Our Story"]
    F --> F2["/farm/experience The Experience"]
    F --> F3["/farm/visiting Visiting the Farm"]
    R --> M["/market The Market"]
    M --> M1["/market/fresh-cuts Fresh Cuts"]
    M --> M2["/market/seafood Seafood"]
    M --> M3["/market/daily-cuts Daily Cuts"]
    M --> M4["/market/halal-certification Halal and Sourcing"]
    R --> C["/celebrate Celebrate"]
    C --> C1["/celebrate/family-gatherings Family Gatherings"]
    C --> C2["/celebrate/birthday-parties Birthday Parties"]
    C --> C3["/celebrate/corporate-events Corporate Events"]
    C --> C4["/celebrate/packages Packages and Pricing"]
    R --> V["/visit Visit"]
    V --> V1["/visit/location Location and Directions"]
    V --> V2["/visit/hours Hours"]
    V --> V3["/visit/contact Contact"]
    R --> B["/reserve Reserve a Table"]
    B --> B1["/reserve/confirmation Confirmation"]
    R --> M0["/market/preorder Market Pre-order"]
    R --> Q["/faq FAQ"]
```

## Page register (every page, its intention, and its one primary action)

| Route | Page | Primary intention | One primary action |
|---|---|---|---|
| `/` | Home | "Come this weekend." | Reserve a Table |
| `/dine` | Dine (world hub) | "This is why our kitchen is worth travelling for." | View the Menu |
| `/dine/menu` | Menu | "Here is the craft, honestly described." | Reserve a Table |
| `/dine/kitchen` | Kitchen & Craft | "This is who cooks, and how." | View the Menu |
| `/dine/farm-to-table` | Sourcing | "This is where the food comes from." | View the Menu |
| `/farm` | The Farm (world hub) | "This is the calm we protect." | Plan Your Visit |
| `/farm/our-story` | Our Story | "This is the family behind the name." | Reserve a Table |
| `/farm/experience` | The Experience | "This is what a day here feels like." | Plan Your Visit |
| `/farm/visiting` | Visiting the Farm | "Here is exactly how to come." | Get Directions |
| `/market` | The Market (world hub) | "Fresh, today, Halal — always." | View Today's Cuts |
| `/market/fresh-cuts` | Fresh Cuts (chicken & mutton) | "Cut the same morning." | Pre-order |
| `/market/seafood` | Seafood (prawns & seafood) | "From the coast, fresh to the counter." | Pre-order |
| `/market/daily-cuts` | Daily Cuts | "Choose your cut, your way." | Pre-order |
| `/market/halal-certification` | Halal & Sourcing | "Verified Halal, shown not claimed." | Visit the Market |
| `/market/preorder` | Market Pre-order | "Have it ready when you arrive." | Submit Pre-order |
| `/celebrate` | Celebrate (world hub) | "Make the occasion feel like the occasion." | Plan an Event |
| `/celebrate/family-gatherings` | Family Gatherings | "Room for every generation." | Plan an Event |
| `/celebrate/birthday-parties` | Birthday Parties | "A birthday the child will remember." | Plan an Event |
| `/celebrate/corporate-events` | Corporate Events | "A venue that works as hard as you do." | Request a Proposal |
| `/celebrate/packages` | Packages & Pricing | "Clear packages, no surprises." | Plan an Event |
| `/visit` | Visit (utility hub) | "Come to us, easily." | Get Directions |
| `/visit/location` | Location & Directions | "Here is exactly where we are." | Get Directions |
| `/visit/hours` | Hours | "We are open now." | Reserve a Table |
| `/visit/contact` | Contact | "Talk to a person." | Call / WhatsApp |
| `/reserve` | Reserve a Table | "Give us the details, we'll do the rest." | Submit Reservation |
| `/reserve/confirmation` | Confirmation | "You are taken care of." | Add to Calendar |
| `/faq` | FAQ | "Every question, plainly answered." | Contact |

## Sitemap structural rules
- **World hubs carry no unique burden** beyond orientation and one primary CTA. The hubs exist to set expectation, never to block a path.
- **Reserve is global**, not a world. It is reachable from every page, header, footer, and mobile bar.
- **The Market pre-order** is a single form, shared by all market leaves.
- **No orphan pages.** Every page is linked from a world hub or the footer. Every leaf links back to its world hub.

---

# 2. Navigation Structure

## Naming (the words guests see)
| Node | Label | Why this word |
|---|---|---|
| Dine | "Dine" | An invitation, present tense, not "Restaurant" |
| Farm | "The Farm" | The definite article makes it a real, specific place |
| Market | "The Market" | Familiar, trustworthy, not "Shop" |
| Celebrate | "Celebrate" | A verb — the guest's intent, not a category |
| Visit | "Visit" | A promise of welcome, not "Info" |
| Reserve | "Reserve a Table" | The primary action, always a verb phrase |
| Contact | "Talk to Us" | Human, warm; "Contact" is for the footer |

## Desktop navigation (Level 1, per Brand Bible)
```
[Logo: Simran]      Dine   The Farm   The Market   Celebrate      Visit   [Reserve a Table]
```
- Logo left. Four worlds in the primary group. "Visit" as a quiet utility link beside the primary CTA.
- Current section: quiet `pine-600` weight + 2px underline growing from the left. No badges, no colour blocks.
- On scroll: header becomes `paper-50` + `--shadow-md`. Over hero imagery: translucent.
- **Hover behaviour:** calm 150ms weight shift. No dropdowns, no mega-menus. World leaves are reachable via the world hub and in-page links, not through hover menus — hover menus are a template pattern and are banned.

## Mobile navigation (Level 1 bottom bar, per Brand Bible)
```
[bottom bar]   Dine   Farm   Market   Celebrate   [Reserve]
              ─────────────────────────────  [Call] [More]
```
- Four entry points plus the persistent Reserve pill. "Call" and "More" (Celebrate → Visit, FAQ, Contact, Market pre-order) live in the overflow sheet.
- The sheet opens at Level 3, calm fade, full-screen, with the reserve pill pinned.

## Secondary navigation (in-page)
- Every world leaf carries a **quiet sub-index** at the top of its hub: small pills or a one-line list of the world's leaves ("Menu · Kitchen · Sourcing").
- Long editorial pages use anchor links within the page for scannability — never a separate sub-navigation layer.
- Breadcrumbs appear only on leaf pages deeper than the hub, styled as quiet text (`Visit / Hours`).

## The three-click rule
From any page, a guest can reach: the Menu, the Market's today's-cuts, and the Reservation, each within one click. This is a hard constraint.

---

# 3. Homepage Narrative Flow

The homepage is not a page — it is the first chapter of a story told in eight beats, matching the emotional arc of a real visit to the farm.

## The narrative arc
**Arrival → Wonder → Curiosity → Craving → Trust → Belonging → Invitation → Return**

## Section-by-section flow (in order, top to bottom)

| # | Section | Purpose | Emotional beat | Primary CTA |
|---|---|---|---|---|
| 1 | **Hero** | Full-bleed farm imagery at golden hour, one line of type: "Spend your weekend here." | Arrival — "I want to be there." | Reserve a Table |
| 2 | **The Promise** | Short manifesto: farm → kitchen → table, one paragraph. | Wonder — "This is different." | (none — let it land) |
| 3 | **The Three Worlds** | Three editorial panels: Dine / The Farm / The Market, one line each. | Curiosity — "Show me more." | View Menu / Visit Farm / Today's Cuts |
| 4 | **Kitchen Story** | A single sensory image (tandoor steam) + 50-word craft note + "The Menu" link. | Craving — "I can smell it." | View the Menu |
| 5 | **Trust Strip** | A quiet, factual line: "Halal · Certified · Cut Fresh Daily." | Trust — "They show it, not shout it." | View Halal & Sourcing |
| 6 | **Today at the Farm** | A live, warm strip: today's fresh cuts, market hours, weather on the lawn. | Authenticity — "This is happening now." | View Today's Cuts |
| 7 | **Celebrations** | One image of a family celebration + one line: "Every occasion has a home here." | Belonging — "We belong here." | Plan an Event |
| 8 | **Visit & Invitation** | Hours, location preview, directions, and a final, quiet line: "We'll keep the table warm." | Return — "I want to go back." | Reserve a Table |

## Homepage hierarchy rules
- The hero is **the only full-screen moment**. Every other section breathes.
- Between sections 1–3 the eye is led down by imagery, not arrows or animations.
- The Trust Strip (5) must appear **above** the first decision point (the menu), not below it — trust precedes conversion.
- The page ends with action, never with a "thank you for visiting" page-flavour. The final beat is an invitation to book.

---

# 4. Section Hierarchy

## The universal section anatomy (Brand Bible cadence)
Every section across the site follows the same internal order:
1. **Eyebrow** — 1–3 words, uppercase, letterspaced (e.g., "THE KITCHEN · TODAY").
2. **Headline** — one thought, serif, ≤12 words.
3. **Lead** — one paragraph, ≤50 words.
4. **Detail** — optional supporting content (list, spec, quote) — only if the lead needs it.
5. **Media** — photography carries the section; never decorative blocks.
6. **CTA** — one action, present only when the section's intention is to act.

## Heading hierarchy (per page)
- **Exactly one H1 per page** — the page's promise ("The Market — Fresh, today, Halal").
- H2s are the section headlines, in narrative order.
- H3s are sub-blocks inside H2s (e.g., categories under the menu, packages under Celebrate).
- Nothing skips levels. Nothing uses H2 for a footnote.

## World hub hierarchy
Each world hub (Dine, Farm, Market, Celebrate) uses the same quiet template:
1. H1 world promise
2. Lead paragraph (what this world is)
3. Editorial sub-index (the leaves as one-line invitations)
4. One deep emotional anchor (image or quote)
5. Primary CTA

## Hierarchy visual rules
- Hierarchy is expressed through **type scale and whitespace only** (Brand Bible 11, 17). Never through boxes, coloured panels, or decorative dividers.
- Sections that must be "seen" (Today's Cuts, Hours) are given visual weight through their own rhythm, not through alarm.

---

# 5. Content Hierarchy

## Content types (ranked by strategic weight)
| Rank | Content type | Examples | Weight / placement |
|---|---|---|---|
| 1 | **Trust content** | Halal certification, sourcing, hygiene, hours, freshness signals | Must appear above the first conversion moment on every world page |
| 2 | **Conversion content** | Reservation, packages, pre-order, proposal request | One primary action per page; always reachable in one click |
| 3 | **Craft content** | Menu, kitchen story, recipes, daily cuts | The reason for the visit; deep and rich, never thin |
| 4 | **Narrative content** | Our story, the experience, testimonials | Emotional support; placed at moments of doubt or wonder |
| 5 | **Support content** | FAQ, directions, contact, policies | Always one click away; never on the critical path unless asked |

## Content ordering rule
On any page, content flows in this order: **Promise → Proof → Detail → Action.**
- Promise: what this page is (H1 + lead).
- Proof: why it is true (trust content — certification, freshness, real imagery).
- Detail: the full craft (menu, packages, sourcing).
- Action: the one CTA.

## Content density rules
- No page carries more than one "very long" content block. If two sections need depth, one becomes a link to its own page.
- Menus and packages are written, not tiled. Prices, cuts, and names appear as text with quiet typographic treatment — no card-mountains.
- Every claim ("cut fresh daily") is backed by visible proof on the same page or one click away.

---

# 6. CTA Strategy

## CTA tiers
| Tier | CTA | Appearance | Colour / treatment (Brand Bible 10, 19, 21) |
|---|---|---|---|
| **Primary** | "Reserve a Table" | Global — header, bottom bar, footer, and at every emotional peak | Pill, `forest-500`, `paper-50` text |
| **Secondary** | "View the Menu" · "Plan an Event" · "Pre-order Today's Cuts" · "Request a Proposal" | World-specific, one per world hub and leaf | Quiet text-link with growing underline, or outline pill |
| **Tertiary** | "Get Directions" · "Call Us" · "Talk to Us" · "View Halal & Sourcing" · "Visit the Market" | Utility | Text link, `stone-500`, underline on hover |

## Placement rules
- **One primary CTA per screen.** If a page already shows "Reserve a Table", no second element competes with it.
- **Reserve is persistent** — in the header/bottom bar at all times, on every scroll position.
- **CTAs arrive at emotional peaks, not by rote.** The menu page offers "Reserve a Table" after the craft is shown, not before. The celebration page offers "Plan an Event" only after the promise of the occasion is felt.
- **Trust precedes CTA.** Never place a conversion action before the page's trust content.
- **Language is a promise, not a command.** Buttons say what happens next: "Reserve our table", "Plan your celebration", "See today's cuts". Never "Submit", "Go", or "Click here".

## The CTA vocabulary (approved language)
| Intent | Button wording |
|---|---|
| Dine | "Reserve a Table" / "Reserve our table" |
| Menu | "View the Menu" |
| Kitchen | "Meet the Kitchen" |
| Farm visit | "Plan Your Visit" / "Get Directions" |
| Market | "View Today's Cuts" / "Pre-order" |
| Events | "Plan an Event" / "Request a Proposal" |
| Contact | "Call Us" / "Talk to Us" |
| Trust | "View Halal & Sourcing" |

---

# 7. User Journeys — by Persona

Six journeys. Each defines the persona's goal, the path through the architecture, the emotional beats, the moments where trust is won or lost, and the design implications.

## Persona A — The Weekend Family

**Goal:** A calm, trusted, premium Sunday lunch with the kids and grandparents.
**Entry:** Mobile search "family restaurant farm Ahmedabad" or a friend's recommendation.

| Step | Touchpoint | Emotional beat | Risk point |
|---|---|---|---|
| 1 | Search result → Home hero | "I want to be there." | — |
| 2 | Trust Strip + Today at the Farm | "Is it genuinely family-friendly and fresh?" | If certification/freshness is hidden → they leave |
| 3 | Menu page | "Can we all eat — including the kids?" | If no children's consideration visible → doubt |
| 4 | Reserve sheet | "Will they hold our table and keep it simple?" | If the form asks too much → they call or abandon |
| 5 | Confirmation | "We're taken care of." | If confirmation is cold or vague → anxiety |
| 6 | Visit/hours + directions | "We know exactly how to get there." | — |

**Outcome:** Booked. **Design implications:** trust content above the fold; short reserve form (3–4 fields); confirmation includes directions and kids' note; WhatsApp as fallback.

## Persona B — The Urban Food Explorer

**Goal:** Verify the craft is real; find something worth photographing and sharing.
**Entry:** Social referral → Home → Kitchen & Craft.

| Step | Touchpoint | Emotional beat | Risk point |
|---|---|---|---|
| 1 | Kitchen & Craft page | "Someone who loves this made it." | If the story is generic → she dismisses it |
| 2 | Sourcing page | "The provenance is honest." | If sourcing claims lack proof → trust breaks |
| 3 | Menu page | "The writing respects the food." | If the menu is hype → she leaves |
| 4 | Photography throughout | "This is real, and beautiful." | If imagery is stock → the whole brand collapses |

**Outcome:** A visit planned, and organic sharing. **Design implications:** deep, honest craft content; real photography only; no marketing superlatives anywhere.

## Persona C — The Celebration Planner

**Goal:** A flawless birthday party (and a future anniversary) with clear packages and a human response.
**Entry:** Search "birthday party venue Ahmedabad farm" → Celebrate.

| Step | Touchpoint | Emotional beat | Risk point |
|---|---|---|---|
| 1 | Celebrate hub | "They take occasions seriously." | If it feels generic → she compares elsewhere |
| 2 | Birthday Parties leaf | "This looks like a real celebration." | If no real event photography → doubt |
| 3 | Packages & Pricing | "Clear numbers, no awkward phone game." | If pricing is hidden → she leaves |
| 4 | Plan an Event form | "A person will actually read this." | If no response time promised → anxiety |
| 5 | Human follow-up (phone/WhatsApp) | "I chose well." | If response is slow or cold → lost booking |

**Outcome:** Event booked. **Design implications:** transparent package ranges; real event photography; explicit response-time promise on the form; warm human follow-up.

## Persona D — The Corporate Event Organiser

**Goal:** A professional, scenic venue for an offsite/team dinner, with clear logistics and billing.
**Entry:** Desktop search → Celebrate → Corporate Events.

| Step | Touchpoint | Emotional beat | Risk point |
|---|---|---|---|
| 1 | Corporate Events leaf | "They understand corporate realities." | If capacity/facilities unclear → he moves on |
| 2 | Packages & Pricing | "This is within a reasonable band." | If no indication of cost → waste of time |
| 3 | Request a Proposal form | "They'll treat this seriously." | If form lacks company/date/logistics fields → friction |
| 4 | Proposal + human response | "They're organised." | If response is slow or informal → lost deal |
| 5 | Confirmation with GST/billing detail | "Business-clean." | If billing is vague → concern |

**Outcome:** Corporate event confirmed. **Design implications:** factual facilities list (capacity, AV, parking, customisation), indicative pricing bands, a professional enquiry form, a named single point of contact, GST/billing clarity.

## Persona E — The Halal Shopper

**Goal:** A trusted, premium Halal market with fresh cuts, clear sourcing, and convenient pre-order.
**Entry:** Search "halal market Ahmedabad fresh" → The Market.

| Step | Touchpoint | Emotional beat | Risk point |
|---|---|---|---|
| 1 | Market hub | "They talk about Halal like it matters." | If Halal is only implied → he leaves |
| 2 | Halal & Sourcing page | "Verified. Shown, not claimed." | If certification is unverifiable → trust fails |
| 3 | Today's cuts / freshness signals | "I can see what's fresh right now." | If no freshness signal → doubt |
| 4 | Pre-order form | "It'll be ready when I arrive." | If pre-order is complex → he'll just call |
| 5 | Hours & location | "I can get there at a time that works." | If hours are hard to find → frustration |

**Outcome:** A pre-order or a visit; and a repeat customer. **Design implications:** certification visible on the market hub; "today" freshness signals; 3-field pre-order; hours and directions one click away.

## Persona F — The Peace Seeker

**Goal:** Confirm the farm is genuinely calm, and plan a quiet visit.
**Entry:** Word of mouth → The Farm.

| Step | Touchpoint | Emotional beat | Risk point |
|---|---|---|---|
| 1 | Farm hub | "This is a real place, not a venue." | If it feels commercial → disappointment |
| 2 | The Experience | "Quiet, green, unhurried." | If the imagery is busy/crowded → doubt |
| 3 | Our Story | "A family that cares." | If the story is salesy → distrust |
| 4 | Visiting the Farm | "I know what to expect, and when to avoid crowds." | If quiet hours aren't communicated → a bad visit |

**Outcome:** A planned, peaceful visit. **Design implications:** unhurried pacing, quiet hours communicated, photography full of negative space, no promotional noise on the farm pages.

---

# 8. Booking Journey (Reserve a Table)

The booking journey is the highest-stakes path on the site. It must feel like being seated by a warm host, not filling in a form.

## The six movements
1. **Decide** — guest reaches Reserve from any screen (persistent CTA).
2. **Confirm the details** — a single, calm sheet asks: date, time, party size, occasion (optional, incl. children/elders note).
3. **Human handover** — optional contact preference: WhatsApp / phone call / no call. WhatsApp is default — low-friction, familiar.
4. **Confirm** — instant, warm confirmation: date, time, party, a quiet note ("We'll have the table near the lawn ready"), add-to-calendar, and directions.
5. **Remind** — an optional gentle reminder (SMS/WhatsApp/email) the day before; no spam after.
6. **Arrive & return** — the guest arrives; post-visit, a quiet "we'd love to see you again" is the only follow-up.

## The reserve sheet rules
- **Exactly three required fields:** date, time, party size. Everything else optional.
- **Occasion field** is a friendly select (Family lunch, Birthday, Anniversary, Corporate, Just passing by) — it feeds the host's prep, and the guest feels seen.
- **Contact** is one choice: WhatsApp (default), call, or email. No forced account creation. No login, ever.
- **Failure states are warm and helpful:** "That time is already full — the next table we have is 1:30, or would you prefer the lawn?" Never a bare error.
- **Capacity awareness:** if the date is near-full, the system offers alternatives before the guest hits a dead end.

## Fallback promise
On every reserve screen: "Prefer to talk? Call us at [number] — a person answers." The human fallback is never hidden. This is hospitality, and it is also the strongest conversion lever for a family audience.

---

# 9. Fresh Halal Market Journey

The market journey serves Persona E primarily, but every diner is a potential market customer and vice-versa. The two worlds must cross-reference each other.

## The seven movements
1. **Discover** — via search, the Market hub, or a "fresh from the farm" note on a Dine page.
2. **Verify trust** — Halal certification and sourcing shown on the hub, not buried. This is the make-or-break moment.
3. **See today's freshness** — "Today at the Market": the day's chicken, mutton, prawns, seafood, and daily cuts, with a freshness signal (photographed that morning, marked "cut today").
4. **Choose** — the guest browses Fresh Cuts / Seafood / Daily Cuts, each page an honest catalogue with cuts, preparation notes, and price indication.
5. **Pre-order or visit** — the pre-order form (name, phone, items, pickup time — three-ish fields) or "visit hours". Pre-order promise: "Ready when you arrive."
6. **Arrive** — directions and hours one click away; the market page includes parking note and pickup counter location.
7. **Return** — the pre-order flow makes it easy to repeat; a quiet "same order again?" shortcut is offered after a completed order.

## Market trust rules
- The certification reference is shown on the hub **and** linked from every market page.
- Prices are shown as honest indications with a note that daily market rates apply — clarity beats surprises.
- Hygiene, cutting-on-order, and daily-cuts transparency are described plainly, with photography of the actual counter.
- No "offer" countdowns, no "limited time" pressure. The market is premium and calm, never a sale.

---

# 10. Event Booking Journey (Celebrate)

Events are the highest-value journeys. They need two paths: **celebration** (emotional, personal) and **corporate** (professional, logistical).

## Celebration path (Persona C)
1. **Wonder** — Celebrate hub with real event photography, "every occasion has a home here."
2. **Orient** — Family Gatherings / Birthday Parties leaves, each with what the occasion includes (space, menu, decor, coordinator).
3. **Price clarity** — Packages & Pricing with indicative ranges. The guest can shortlist without a phone call.
4. **Human handoff** — Plan an Event form (occasion, date, guests, budget band, message). **Explicit response promise: "We reply within one working day."** This single line removes the biggest anxiety.
5. **Conversation** — a warm human response (call/WhatsApp) with a tailored proposal.
6. **Confirm** — deposit/dates confirmed; a confirmation page with event details, coordinator's name, and next steps.
7. **The event** — the coordinator is the single point of contact.
8. **After** — a quiet thank-you and an invitation to leave a genuine review; never a hard sell.

## Corporate path (Persona D)
1. **Facts first** — Corporate Events leaf: capacity, private spaces, AV, parking, catering flexibility, indicative pricing. Factual, organised, no fluff.
2. **Proposal request** — a professional form: company, contact, event type, date, headcount, requirements. GST/billing handled as standard.
3. **Prompt proposal** — a named account contact replies with a formal proposal within a stated window.
4. **Contract & billing** — confirmation with professional invoicing details. Business-clean.
5. **Delivery** — logistics confirmed ahead; the coordinator executes.
6. **Review** — follow-up for feedback; relationship maintained for repeat offsites.

## Event journey rules
- **Never hide price.** Indicative ranges on every package. The luxury is in the care, not in the secrecy.
- **One human point of contact** for every event, named on the confirmation.
- **Every event page ends with the same invitation:** "Let's plan it together." (Plan an Event / Request a Proposal).

---

# 11. Mobile User Journey

Mobile is the primary surface for the Weekday Family, the Halal Shopper, and the Celebration Planner. The mobile journey is the baseline; desktop is an enhancement.

## The mobile journey in eight taps
1. **Arrive** — bottom bar immediately visible: Dine · Farm · Market · Celebrate · [Reserve].
2. **See the promise** — hero image + one line. One-thumb scroll begins.
3. **Decide what's first** — the guest taps the world that matches their intent (Menu, Today's Cuts, Plan an Event).
4. **Reassure** — trust content (certification, freshness) is above the fold of each world, not below three scrolls.
5. **Act** — the persistent Reserve pill (and Call button) is always within thumb reach — bottom of screen, always present.
6. **Reserve** — a single-sheet, 3-field form; WhatsApp default; never a login.
7. **Confirm** — confirmation with add-to-calendar, directions link, and call button.
8. **Return** — the bottom bar remembers context ("Today's Cuts" badge if the market was visited), so a return visit starts where they left off.

## Mobile rules (from Brand Bible 27)
- Primary actions in the bottom 25% of the screen, in the thumb zone.
- One column; 16px gutters; images lead every section.
- Long content (menu, packages) collapses into categories with calm fades — no page-jumps.
- Tap targets ≥ 44px; bottom bar 64px tall.
- No hover-dependent functionality: everything reachable by tap/focus.
- Calls and WhatsApp deep-links open the native app. No in-app browser traps.

## The one-screen mobile priority
Content priority for every mobile page: **Reserve/Call → Menu or Today's Cuts → Hours & Location → everything else.** If a mobile screen cannot show the priority items in one scroll, the page is too heavy.

---

# 12. Footer Architecture

The footer is the "reception desk" of the site — where guests who could not find what they needed are finally taken care of. It is comprehensive, calm, and useful.

## The footer structure

**Brand block (top, full width)**
- Logo + tagline ("From our soil, to your table.") + one-line promise ("Farm-fresh, family-warm, always Halal, always honest.")

**The five columns (below the brand block)**
| Column | Content |
|---|---|
| **Explore** | Dine · The Farm · The Market · Celebrate · Our Story |
| **Dine** | Menu · Kitchen & Craft · Farm-to-Table Sourcing · Reserve a Table |
| **Market** | Fresh Cuts · Seafood · Daily Cuts · Halal & Sourcing · Pre-order |
| **Celebrate** | Family Gatherings · Birthday Parties · Corporate Events · Packages & Pricing |
| **Visit & Connect** | Address · Hours · Directions · Call Us · WhatsApp · Email · FAQ |

**Trust strip (above the legal bar)**
- A quiet, factual line: "Halal Certified · Cut Fresh Daily · Farm-to-Table" with a link to Halal & Sourcing.
- Opening hours in mono type (Brand Bible 11) — data should look like data.

**Legal bar (bottom)**
- Copyright · Privacy · Terms · Sitemap — quiet, `stone-500`, never a distraction.

## Footer rules
- The primary CTA (Reserve a Table) is **repeated** as a quiet invitation within the footer's Dine column and as a full-width soft band just above the footer on key pages ("We'll keep the table warm.").
- NAP (name, address, phone) is consistent and identical everywhere — a local-SEO hard requirement (Brand Bible 29).
- The footer is the second chance: it contains every link that a guest might have missed, so no path dead-ends at the bottom of a page.
- No newsletter pop-up, no email-capture pressure. The only opt-in is the reservation reminder, offered inside the booking flow.

---

# 13. Cross-Linking Strategy (supporting map)

The three worlds are one business, so they must cross-pollinate:

- Dine pages → "Fresh from our market" link to The Market.
- Market pages → "Taste it cooked" link to Dine / Reserve.
- Farm pages → "Stay for lunch" and "Browse the market" links.
- Celebrate → "Hosted at the farm" and "Private dining" links.
- Every world page → one quiet reference to the other two worlds, placed at the emotional low point (after a full read), never as a banner.

---

# 14. Governance & Success Measures

## Non-negotiables (structure cannot be changed without review)
- Three-click rule from any page to Menu / Today's Cuts / Reserve.
- One primary CTA per screen; persistent Reserve.
- Trust content above the first conversion moment on every world page.
- No login, no account creation, no newsletter pop-ups.
- Mobile bottom bar with persistent Reserve and Call.

## Success measures (quantitative)
- **Booking completion rate** on the 3-field reserve sheet (target: ≥ 60% of sheet opens).
- **Market pre-order starts** and completions.
- **Event enquiry conversion** (form → human conversation → confirmed event).
- **Drop-off points:** identify and fix the exact scroll/tap where a persona's journey fails.
- **Core Web Vitals** (Brand Bible 28) as the performance baseline.

## Success measures (qualitative)
- Guests describe the site as "calm" and "trustworthy" in testing.
- A first-time visitor can find Menu, Hours, and Halal certification without instruction.
- Personas recognise their own journey in the architecture ("that's exactly what I'd do").

---

### The closing promise
Every structure in this document exists to answer one question a guest never asks out loud: **"Will they take care of us?"** If the architecture answers it with calm certainty, the site is doing its job. If it ever makes a guest search, wait, or wonder, the structure has failed and must be fixed.

End of Information Architecture & User Journey Design v1.0.
