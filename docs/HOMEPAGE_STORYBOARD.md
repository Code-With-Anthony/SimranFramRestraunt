# Simran Farm & Restaurant
## Cinematic Homepage Storyboard

Version 1.0 — Experience Design Direction

A scene-by-scene blueprint for the homepage, written as a film storyboard for a luxury hospitality short film. Companion to the Brand Bible v1.0 and the Information Architecture v1.0. This document does not change either; it directs the homepage as the opening film of the experience.

There is no UI here. There are no components, no wireframes, and no code. There is only story, light, pacing, and psychology.

---

## How to Use This Document

- The homepage is a **film of twelve scenes**. Every design and development decision must serve the scene it belongs to and the transition into the next.
- The emotional arc below is non-negotiable. If a scene is cut or reordered, the arc breaks.
- Copy direction (field 9) is direction, not final copy. Copywriters write within the tone of the Brand Bible (Section 5).
- Motion, photography grade, typography, and colour referenced here come from the Brand Bible (Sections 10, 11, 13, 14, 25, 26) and are assumed to be in force.
- At every review, ask: **"Does this feel like a film, or like a website?"** If the answer is "a website", the scene has drifted.

---

## The Director's Frame

The homepage is directed like a luxury commercial with a running time of one scroll. Four acts, twelve scenes, one emotional arc.

### The arc (the spine of the film)
```mermaid
graph LR
    A["Arrival"] --> B["Curiosity"]
    B --> C["Wonder"]
    C --> D["Trust"]
    D --> E["Craving"]
    E --> F["Connection"]
    F --> G["Desire"]
    G --> H["Action"]
```

### The four acts
| Act | Scenes | Emotional register | Directing note |
|---|---|---|---|
| Act I — The Call | 1–3 | Arrival, Curiosity, Wonder | Near-wordless. Nature speaks. Slow, expansive, breathing. |
| Act II — The Fire | 4–7 | Craving, Trust | Heat arrives. Fire, steam, knife, proof. Words arrive with craft. |
| Act III — The Table | 8–10 | Connection, Desire | The sound of people. Laughter, clinking, celebration, voices. |
| Act IV — The Invitation | 11–12 | Desire, Action | The film turns to the guest. Quiet, direct, warm. |

### The twelve scenes at a glance
| Scene | Name | Emotion | Introduces |
|---|---|---|---|
| 1 | Arrival | Arrival | Nature · The destination |
| 2 | The Crossing | Curiosity | The threshold · Farm experience |
| 3 | The Land Awakens | Wonder | Nature · Farm experience |
| 4 | The Kitchen | Craving begins | Restaurant · Craft |
| 5 | The Signature | Craving peaks | Signature food |
| 6 | The Market | Trust begins | Fresh Halal Market |
| 7 | The Proof | Trust consolidates | Trust signals |
| 8 | The Table | Connection | Family gatherings |
| 9 | The Celebration | Desire | Celebrations |
| 10 | The Voices | Desire confirmed | Testimonials |
| 11 | The Visit | Action | Visit · Hours · Location |
| 12 | The Reservation | Action | Reservation |

---

## Global Storyboard Rules (apply to all scenes)

1. **Light is the protagonist.** Every scene has a time of day. Scene order is dawn → morning → firelight → golden afternoon → evening → dusk → night. The light warms as the film proceeds.
2. **Sound is half the film.** Each scene carries an ambient sound cue (video direction). Where video is absent, still imagery must imply the sound through texture — smoke, steam, wind, movement.
3. **Motion breathes.** Entrance curve `cubic-bezier(0.2, 0, 0, 1)`; scroll reveals 500–700ms, rise ≤ 12px; hero 900–1200ms on load only; parallax ≤ 10%; micro-interactions 150–200ms (Brand Bible 25, 26).
4. **One thought per scene.** Each scene has one headline and one CTA. If a second idea arrives, it belongs in its own scene.
5. **The photography grade is constant** (Brand Bible 13): warm, lifted blacks, honey highlights. The scenes change subject; the light never changes philosophy.
6. **Transitions are the punctuation.** No scene ends abruptly. Every transition is scored below — dissolve, wipe, fade-through-paper, or pull — and none repeat consecutively.
7. **Space is the silence.** Between scenes, the page breathes with a full section of paper. The silence before a scene makes its entrance louder.
8. **Reduced motion is honoured** (Brand Bible 24): every scene has a static, equally-calm form. The film becomes a photograph album; the story survives.

---

# ACT I — THE CALL

---

## SCENE 1 — ARRIVAL

**1. Section Name**
Arrival — the hero.

**2. Purpose**
To place the visitor on the farm at golden hour in one frame and one line, and to make a promise: *come here.* This scene earns every second the visitor gives next.

**3. Visitor Emotion**
Arrival. A held breath. "I want to be there."

**4. Story being told**
This is the opening shot of the film: a long golden-hour view across the farm — the lawn, the trees, a family in the distance, the kitchen's chimney smoke. The place exists before we say anything about it. We do not explain the farm; we let the visitor stand in it.

**5. Visual Direction**
Full-bleed, edge-to-edge, 100vh. One wide, unhurried composition with strong depth — foreground grass, mid-ground lawn and trees, distance horizon. The horizon sits low; the sky and the light carry the frame. A very slow, subtle 1.02–1.05 push-in on load (Ken Burns, 900–1200ms, once). No overlay boxes. Type sits directly on the light, protected by the grade's lifted blacks.

**6. Photography Style**
Cinematic landscape, golden hour, warm grade (Brand Bible 13). Shot on the actual farm. A family present but small and unposed, in the distance — the promise of people without a posed ad.

**7. Video Direction**
Primary: a 6–10 second ambient loop — wheat grass moving, smoke rising, the same slow push-in. Natural audio optional and very low: breeze, distant birds. Autoplay muted, looped, never with sound. Poster frame = the same scene at its most beautiful light, so the experience survives without video.

**8. Typography Style**
One line only. Fraunces Display, 88px desktop / 56px mobile, weight 340–400, tracking −0.02em. White/paper text with a whisper of warm shadow from the grade. Nothing else — no eyebrow, no sub-line, no buttons cluster. The word is few because the frame is enough.

**9. Suggested Copy Direction**
A single, short, unhurried line that is an invitation, not a headline. Direction: present tense, sensory, place-first. Thinking: "Spend your weekend here." / "The farm is waiting." / "Come for the evening." Copy must not explain, rank, or list. One thought.

**10. Layout Description**
Full-bleed imagery. Headline lower-left or centre-left, generous negative space to its right. A quiet scroll cue at the bottom centre — one thin line or chevron, `paper-50` at 60% — hinting the film continues below. No logo lock-up inside the scene (the header floats above it translucent, per Brand Bible 23).

**11. Animation & Scroll Behaviour**
On load: image settle + slow push-in (once). Scroll: the scene feels heavy and slow; content moves down faster than the image (the image holds while the headline drifts past), creating the sensation of walking toward the farm. Parallax on the image ≤ 5% only. On scroll-away, the scene fades through its own golden light.

**12. Micro-interactions**
The scroll cue breathes once on first arrival (a single quiet fade, not continuous). No interactive elements in this scene. The only interaction is the header's Reserve pill, always present.

**13. Primary CTA**
None in the scene. The header's persistent "Reserve a Table" pill is the single action available — visible, not shouted.

**14. Why this section exists**
First impressions are made in the first three seconds, and the Brand Bible's emotional target is "I want to spend my weekend here." This scene manufactures that desire with one frame. It also sets the film's grammar: place, light, and restraint.

**15. Transition into the next scene**
**Dissolve through golden light.** The hero image slowly warms to an overexposed glow and melts into the paper of Scene 2. The sun's position at the end of Scene 1 is the exact sun position at the start of Scene 2 — one continuous morning. The film has not cut; it has stepped through a gate.

---

## SCENE 2 — THE CROSSING

**1. Section Name**
The Crossing — the threshold.

**2. Purpose**
To create the physical sensation of entering the farm: the gate, the pathway, the first step. This is the moment curiosity is lit — the visitor begins to move through the place, not just look at it.

**3. Visitor Emotion**
Curiosity. A step forward. "What is around the bend?"

**4. Story being told**
The second shot of the film: a pathway through the farm — trees lining the route, dappled light, a curve that hides what is ahead. We are walking in. The film has not shown a kitchen or a menu; it has shown a threshold, and the visitor wants to cross it.

**5. Visual Direction**
A cinematic horizontal strip — the pathway in perspective, low dappled light, greens deep and layered. The composition is a corridor leading into the frame. Slight depth-of-field blur at the edges. A soft film grain unifies it with Scene 1.

**6. Photography Style**
Landscape-detail hybrid: the path in the foreground, the destination hidden. Morning light through leaves, mist possibility. Warm grade, negative space, no people — the visitor is the only person here.

**7. Video Direction**
Optional short loop (4–6s): light moving through leaves, dust in the light. Same rules as Scene 1 — muted, ambient, low. If absent, a single strong still with implied motion in the leaves.

**8. Typography Style**
The first eyebrow arrives: uppercase, letterspaced, `forest-500` — a quiet label, not a headline. Below it, a short serif lead in Fraunces italic, as if spoken: one line that names the act of arriving. Small enough to whisper.

**9. Suggested Copy Direction**
Direction: the first-person plural, present, threshold moment. One eyebrow ("THE FARM" or "WELCOME") and one spoken line. Thinking: "Step past the gate. The city is already behind you." / "You have arrived before you have arrived." Copy must evoke the physical act of walking in.

**10. Layout Description**
Split editorial composition (60/40): the pathway image on the left 60%, the words on the right 40%, vertically centred. Generous paper around both. This is the first moment the page feels like a magazine.

**11. Animation & Scroll Behaviour**
The scene enters as the hero dissolves: the image slides in with a gentle lateral drift (≤ 12px) suggesting forward motion; the eyebrow rises with it; the spoken line settles a beat later (60–120ms stagger). Parallax on the path image ≤ 10%, creating the pull of the corridor.

**12. Micro-interactions**
No CTA. A tiny arrow or leaf tick that nudges once to suggest "keep walking" is permitted. The header's Reserve pill remains. Hovering anywhere does nothing loud.

**13. Primary CTA**
None. The scene is a breath, not a button.

**14. Why this section exists**
A film does not cut from opening shot to kitchen. The threshold is where curiosity is earned — the visitor has started moving, and momentum is the cheapest form of engagement. It also separates the hero's grandeur from the intimacy of what follows.

**15. Transition into the next section**
**A lateral wipe in light.** As the visitor passes the trees, the frame brightens and widens — the path falls away and we are released onto the open lawn. The wipe carries the same tree silhouettes across the cut, so it reads as a single continuous walk.

---

## SCENE 3 — THE LAND AWAKENS

**1. Section Name**
The Land Awakens — nature itself.

**2. Purpose**
To give nature its own scene — not as a backdrop to food, but as the co-star of the destination. This is the scene that separates Simran from every city restaurant.

**3. Visitor Emotion**
Wonder. A slow exhale. "This is a real place."

**4. Story being told**
The wide lawn, the old trees, morning birds, the quiet. The camera holds on the land the way a nature film holds on a landscape. Nothing sells; everything simply is. This scene is the farm introducing itself.

**5. Visual Direction**
Full-bleed or near-full-bleed landscape, extreme calm: layered greens (fern through pine, Brand Bible palette), one horizon, a single point of life — birds crossing, a child running far away, wind in the grass. Composition is horizontal and deep, with the sky doing the emotional work.

**6. Photography Style**
Pure landscape photography, golden-to-morning light, wide-angle with respect — no ultra-wide distortion. Shot at a real quiet hour. The grade is at its softest here: lifted blacks, honey highlights, maximum negative space.

**7. Video Direction**
The signature scene for video: a single long ambient take (10–15s) of the lawn — grass moving, light travelling, birds. Audio is the full farm soundscape at low volume: birdsong, breeze, distant life. This is the one scene where sound can be offered as a deliberately-playable, gentle ambient loop (never autoplay with sound).

**8. Typography Style**
One serif headline, Fraunces, 64/44px, weight 360, set over the image with a soft paper scrim behind the words only. No eyebrow needed — the scene is bigger than a label. The line sits low and small-ish, humble against the scale of the land.

**9. Suggested Copy Direction**
Direction: nature-first, unhurried, one line that gives the land its own voice. Thinking: "The farm wakes before the kitchen does." / "Some mornings, the only menu is the light." / "Listen. The city is three kilometres away and a world apart." Copy must slow the reader's pulse.

**10. Layout Description**
Full-bleed image. Headline bottom-left, one line, with a soft `paper-50` gradient rising from the bottom edge for legibility (the only permitted scrim). A tiny caption possibility — a botanical line-drawing detail in the corner (Brand Bible 15), the first taste of the illustration language.

**11. Animation & Scroll Behaviour**
The scene reveals slowly: the image fades up over 700ms; the headline settles last, 900ms, as if waiting for the wind to drop. Parallax ≤ 8%. On exit, the frame gently desaturates the sky and warms toward firelight — a hint of the heat coming in Act II.

**12. Micro-interactions**
Optional: the play button for the ambient soundscape, drawn as a thin leaf, quiet. Everything else is still. The header Reserve pill remains the only loud element in the film.

**13. Primary CTA**
None. Or, at most, a tertiary text link: "More about the farm" → `/farm` (quiet, `stone-500`). This scene earns trust; it does not ask for action.

**14. Why this section exists**
The Brand Bible promises peace and nature as the product. This scene delivers that promise visually before any selling begins. It also varies the rhythm: two emotional peaks (Arrival, Wonder) before the film turns to appetite.

**15. Transition into the next section**
**Fade through smoke.** The green horizon begins to blur, and a thin column of tandoor smoke rises through the frame. The firelight of the kitchen bleeds into the bottom of the image. We have crossed from the land into the craft — a dissolve so natural the visitor barely notices the cut. Heat is coming.

---

# ACT II — THE FIRE

---

## SCENE 4 — THE KITCHEN

**1. Section Name**
The Kitchen — where craft lives.

**2. Purpose**
To introduce the restaurant through its hands, fire, and craft — before any dish is shown. The kitchen is the soul of the restaurant, and it deserves the gravity of a person at work.

**3. Visitor Emotion**
Craving begins. Warmth. "Someone who loves this is cooking."

**4. Story being told**
The camera enters the kitchen: the tandoor glowing, a hand working dough, steam rising off a vessel, brass catching the firelight. This is not a "chef's bio" scene; it is the craft itself, unnamed and personal. The restaurant is introduced as a living place, not a facility.

**5. Visual Direction**
Split scene: on the left, a full-height, near-bleed image of fire and hands in warm darkness; on the right, the words. The light is now firelight — amber, ember, and deep shadow (ember accents from the palette, used for the first time in the film). Contrast is higher than the farm scenes; the film has warmed.

**6. Photography Style**
Dark, intimate, documentary: close on the tandoor mouth, hands dusted with flour, steam against warm shadow. Shot on location, real smoke, real fire. Warm grade pushed slightly darker and richer than the daylight scenes — the brand's "ember" moment (Brand Bible 13, 10).

**7. Video Direction**
The fire deserves motion: a 6–10s loop of the tandoor flame and rising steam, muted, auto-played (silent). Smoke and steam are the motion — slow, hypnotic, never fast. If static, a strong still with visible smoke trails.

**8. Typography Style**
The first full headline of the film, Fraunces 64/44px, plus a short body lead in Public Sans 17px on the right. Eyebrow: "THE KITCHEN" or "CRAFT", uppercase, `ember-500` — the first time the accent colour appears, marking heat.

**9. Suggested Copy Direction**
Direction: craft-first, humble, sensory. Two beats: a headline about fire/hands, a lead about method and care. Thinking: "The tandoor is older than the recipe it keeps." / "Everything here is touched by hand — the dough, the fire, the cut." Copy should smell of smoke, not marketing.

**10. Layout Description**
60/40 editorial split. Image left (2/3 height), copy right, vertically centred. A thin `ember` rule or the word count in mono (e.g., the kitchen's start time) can appear as a quiet printed detail — the first use of the mono "data" voice.

**11. Animation & Scroll Behaviour**
The image enters with a slow lateral drift from left (following the film's walking direction); firelight flickers imperceptibly (a 200–400ms warm opacity pulse on the highlights, so subtle it is felt, not seen). Headline rises 12px, then lead follows at 60ms stagger.

**12. Micro-interactions**
A quiet hover on the image: a 1.02 scale over 700ms (Brand Bible 26 image rule). The mono detail's colour warms to `ember-400` on hover. No buttons here — the scene breathes before it asks.

**13. Primary CTA**
Secondary CTA: "View the Menu" — a quiet outline or underline link leading to `/dine/menu`. The primary Reserve remains in the header.

**14. Why this section exists**
Craving cannot be generated by a menu list alone; it is generated by witnessing craft. This scene converts the visitor's curiosity into appetite, and it introduces the restaurant with the dignity it deserves before a single dish is named.

**15. Transition into the next section**
**The steam pulls the camera.** A rising column of steam from the tandoor fills the frame, then clears to reveal a single dish in close-up. The heat from Scene 4 concentrates into the plate of Scene 5 — one continuous breath of fire.

---

## SCENE 5 — THE SIGNATURE

**1. Section Name**
The Signature — the food itself.

**2. Purpose**
To make the visitor crave a specific dish — the one dish that represents the kitchen. This is the food's close-up, shot with the reverence of a portrait.

**3. Visitor Emotion**
Craving peaks. Hunger, in the pleasant sense. "I need to taste that."

**4. Story being told**
The signature dish, alone, in near-darkness with a single source of warm light. It is not one of a dozen menu items; it is the plate that defines the place. The film holds on it longer than on anything else, because this is the moment the visitor decides to come.

**5. Visual Direction**
A single centred or slightly-off-centre close-up of the signature dish — steam rising, a brass vessel or hand-thrown clay plate, garnish placed with restraint. Background falls to near-black warm shadow. One ember light source. Maximum negative space around the plate; the dish is the entire frame.

**6. Photography Style**
Food portraiture: 50–85mm equivalent, shallow depth of field, single warm light, steam caught mid-rise. Real dish, real food from the actual kitchen. Grade is rich and dark — the deepest warmth of the film.

**7. Video Direction**
The money shot: a 8–12s slow loop of steam rising off the signature dish, maybe a single hand breaking a piece of bread or lifting the lid. No fast movement, no fork clatter. This loop is the homepage's most rewatched frame.

**8. Typography Style**
Minimal type floating in the darkness: the dish's name in Fraunces italic (as if spoken with pride), 44px, paper on shadow; a short descriptive lead in Public Sans, small. The name is a proper noun — "The Simran Mutton Biryani" (example) — with the mono showing its number or price as a printed detail.

**9. Suggested Copy Direction**
Direction: proud, specific, sensory, zero superlatives. The name of the dish, one line on its story, one line on how it is made. Thinking: "The biryani is sealed with dough and opened at the table." / "Twelve hours in the fire, five minutes at the table." Copy names ingredients plainly; the image does the seducing.

**10. Layout Description**
Centred composition: dish in the middle, type above and below it in the shadow. A generous ring of darkness — the negative space is the luxury. The scene is the film's visual climax.

**11. Animation & Scroll Behaviour**
The dish rises from shadow on a slow 900ms reveal; steam loops continuously (silent). The name typesetting settles after the dish. On exit, the dish fades into paper — the darkness of the food gives way to the white trust of the next scene.

**12. Micro-interactions**
A very subtle, 700ms hover zoom on the plate (1.03, no more). Hovering the mono detail reveals the full name/price in a quiet tooltip. Nothing asks for a click; the image is doing the work.

**13. Primary CTA**
Secondary CTA: "View the Menu" or "Taste the signature" → `/dine/menu`. The header Reserve pill stands ready.

**14. Why this section exists**
A food destination is decided on one dish. This scene gives the visitor something specific to want — specific is what converts. It is also the emotional peak the rest of the film was climbing toward.

**15. Transition into the next section**
**Fade through paper.** The dark dish dissolves into pure warm paper. The screen empties to `paper-50` for a full section of silence — then a single clean white image of a market counter appears. From fire to freshness; the heat of craving meets the cool honesty of trust.

---

## SCENE 6 — THE MARKET

**1. Section Name**
The Market — fresh, today, Halal.

**2. Purpose**
To introduce the Fresh Halal Market with the same reverence given to the food — clean, bright, honest. This is the first scene where trust begins to be shown, not claimed.

**3. Visitor Emotion**
Trust begins. Relief. "This is clean, this is honest, this is real."

**4. Story being told**
The morning at the market counter: chicken, mutton, prawns, seafood and daily cuts laid out cleanly under morning light, a hand in white gloves at work, the counter wiped and ordered. The market is presented as a place of care, the way a jeweller presents a counter.

**5. Visual Direction**
Light switches abruptly from firelight to clean morning: bright, white-warm, clinical-but-warm (paper and fern, not hospital white). A wide, tidy composition of the counter with the categories visible at a glance. Marble or steel surfaces, brass accents, green tones of the palette woven in.

**6. Photography Style**
Fresh-produce editorial: bright, airy, sharp-but-soft light; wet-look vegetables, glistening prawns, neatly portioned cuts. The grade returns to daylight (Brand Bible 13) — morning freshness after firelight. Real counter, real stock, photographed early.

**7. Video Direction**
A short 4–6s loop: a knife slicing, or water running over the counter, or a hand lifting a fresh cut to the light. Clean, crisp motion after the fire's smoke. Muted, ambient, low.

**8. Typography Style**
Eyebrow returns: "THE MARKET", uppercase, `forest-500`. Headline Fraunces 44/32px. The five categories — Chicken · Mutton · Prawns · Seafood · Daily Cuts — appear as quiet type, possibly in mono, laid out like a printed list. This is the "data" voice of the film.

**9. Suggested Copy Direction**
Direction: factual, clean, confident. Two claims, both proven on the page: freshness and Halal. Thinking: "Cut the same morning it is cooked." / "Halal, certified, and shown — not just said." / "Chicken · Mutton · Prawns · Seafood · Daily Cuts." Copy states facts plainly; the certification badge appears here for the first time.

**10. Layout Description**
Image-led with a clean list: the counter image on the left or as a full-bleed band; the five categories and the certification line on the right. Generous paper. A quiet inline link to the Halal & Sourcing page sits beside the certification statement.

**11. Animation & Scroll Behaviour**
The scene arrives fast after the silence of the previous transition — the white of the market is a visual reset. Elements reveal in a steady, unstacked rhythm (400–600ms, minimal stagger). Parallax ≤ 6%. The film's pace here is brisk and honest.

**12. Micro-interactions**
Hovering a category line warms its leading rule from `sand-300` to `ember-400` (Brand Bible 26 menu-row rule). The certification link underlines on hover. A single secondary action is permitted below.

**13. Primary CTA**
Secondary CTA: "View Today's Cuts" → `/market`, or "Pre-order" → `/market/preorder`. The header Reserve remains primary.

**14. Why this section exists**
The Halal Shopper persona (IA Persona E) decides on trust; this scene delivers it early and quietly. It also cross-links the worlds (IA Section 13) — a diner discovers the market, a market customer discovers the dining.

**15. Transition into the next section**
**A single line resolves.** The category list of Scene 6 narrows to a single printed line — "Halal · Certified · Cut Fresh Daily" — and that line expands into the full-screen Trust strip of Scene 7. The list becomes the proof.

---

## SCENE 7 — THE PROOF

**1. Section Name**
The Proof — trust made visible.

**2. Purpose**
To consolidate every trust signal into one quiet, unmissable beat: certification, freshness, farm-to-table. This is the scene where doubt dies.

**3. Visitor Emotion**
Trust consolidated. Certainty. "I can bring my family here."

**4. Story being told**
A moment of stillness on a paper field. Three facts, printed with the gravity of a certificate, each one backed by what we have already seen: the farm (Scene 3), the kitchen (Scene 4), the clean market (Scene 6). The film is not claiming trust — it is collecting the evidence.

**5. Visual Direction**
No photography. Pure typography on `paper-50`, the only scene built from words alone — its silence is its power. The three facts in a quiet row or column, in Fraunces small-caps or Public Sans letterspaced, with a thin ember rule and a subtle watermark of the certification mark. Space dominates.

**6. Photography Style**
Not applicable — the scene is type-only. If a texture is needed, a whisper of `fern-100` or `ember-100` wash (Brand Bible 10) behind the words, at 8% opacity.

**7. Video Direction**
None. The stillness is the point — after fire and motion, the film holds perfectly still, and the visitor reads. (Reduced-motion users are served perfectly by this scene.)

**8. Typography Style**
Three statements, each: small-caps label + short serif or sans line. Centred or left-aligned on the grid, large leading, enormous internal space. Mono could print the certification number as a "data" detail. This is the quietest, most formal typography in the film.

**9. Suggested Copy Direction**
Direction: three plain, unbreakable facts. Thinking: "Halal — certified, and shown to you." / "Fresh — cut the same morning it is cooked." / "Farm to table — from our soil to your plate." Copy uses no adjectives beyond what is true. A quiet supporting line links to `/market/halal-certification`.

**10. Layout Description**
Full-width section, generous vertical padding (128px), three facts balanced on the grid. The certification mark sits small and respected in the corner. Maximum whitespace; the scene is a certificate, not a poster.

**11. Animation & Scroll Behaviour**
The three facts appear one by one in a slow, reverent sequence (600ms each, 200ms stagger), each as if being set in print. No motion otherwise. On exit, the paper warms very slightly toward evening gold.

**12. Micro-interactions**
Only the certification link and the header's Reserve. Everything else is deliberately inert — trust is not clickable noise.

**13. Primary CTA**
Tertiary CTA: "View Halal & Sourcing" → `/market/halal-certification` (quiet). The primary Reserve stays in the header.

**14. Why this section exists**
Per the IA, trust content must appear above the first conversion moment. The reservation is coming (Scene 12) — this scene is the reason the visitor will click it without hesitation. It is the bridge from craving to commitment.

**15. Transition into the next section**
**The certificate dissolves into a dinner table.** The white paper of Scene 7 bleeds into a photograph of a family table — candlelight, shared dishes, reaching hands. The formal silence gives way to the warmest sound of the film: people.

---

# ACT III — THE TABLE

---

## SCENE 8 — THE TABLE

**1. Section Name**
The Table — family gatherings.

**2. Purpose**
To show the farm and kitchen in their true purpose: people together. This scene introduces family gatherings and makes the visitor hear their own family at this table.

**3. Visitor Emotion**
Connection. A pang of belonging. "This is us."

**4. Story being told**
A long table at golden evening light: three generations, dishes being passed, a child laughing, elders leaning in, hands reaching. The camera holds respectfully at a distance — we observe a family that is completely at home. The film's people finally appear, and they are ordinary and warm.

**5. Visual Direction**
A wide, warm evening composition — the table in the middle distance, golden light from the west, deep greens behind. Candlelight and the last sun. Slight motion blur of passing hands (implied, not literal). The scene is human and cinematic, never staged.

**6. Photography Style**
Documentary family photography, candid, shot from the perspective of a guest standing a few metres away. Warm grade, evening light, real people (with consent), no posed smiling-at-camera (Brand Bible 13 rule 6).

**7. Video Direction**
The heart of the film: a 10–15s ambient take of the table — laughter, a child reaching for a dish, hands passing a bowl, glasses touched. Audio present at a low, warm level: conversation, laughter, clinking — the sound of belonging. Autoplay muted; the sound is available on tap or in a variant.

**8. Typography Style**
Headline Fraunces 44/32px over the image's lower third with a soft paper scrim. A short lead in Public Sans. Eyebrow: "FAMILY GATHERINGS" or "THE TABLE", uppercase, `ember-500` — warmth returns.

**9. Suggested Copy Direction**
Direction: belonging, generosity, ordinary-sacred. Thinking: "Some tables are for eating. This one is for staying." / "Bring the whole family. We'll set the table for everyone." / "Grandparents, children, and every chair in between." Copy invites, never sells.

**10. Layout Description**
Full-bleed image with the headline over the lower third, or a 70/30 split (image dominant, copy on a paper strip beside). The composition should feel like watching from the garden edge — respectful distance.

**11. Animation & Scroll Behaviour**
The scene fades up slowly (700ms), and the image holds while a subtle evening parallax (≤ 6%) gives the sense of standing outside looking in. The headline settles last. No loud motion — the scene's life is in the image itself.

**12. Micro-interactions**
If video, a quiet tap-to-hear control for the ambient audio (a thin leaf/ear icon). Image hover zoom 1.02/700ms. The "View the Menu" link remains secondary; Reserve in header.

**13. Primary CTA**
Secondary CTA: "Reserve a Table" now appears as the film's primary turning point — the first time the big ask is offered in-scene, because the visitor is now emotionally inside the film. A quiet "About family gatherings" link → `/celebrate/family-gatherings`.

**14. Why this section exists**
The brand promise is family togetherness (Brand Bible 4). This scene makes the promise a memory the visitor already has — and lets them imagine their own family in it. It also earns the first in-scene Reserve: connection precedes conversion.

**15. Transition into the next section**
**The laughter carries forward.** As the table scene fades, the sound of clinking and celebration softens into a new scene — candles, a lit cake, a raised glass. The family table becomes a birthday. One family, one evening, continuous time: the celebration grew out of the table.

---

## SCENE 9 — THE CELEBRATION

**1. Section Name**
The Celebration — birthdays and occasions.

**2. Purpose**
To show the farm hosting the moments people remember — birthdays, anniversaries, gatherings — and to awaken the visitor's desire to host their own.

**3. Visitor Emotion**
Desire. "I want my moment to happen here."

**4. Story being told**
The same evening, one scene later: a birthday. A cake with candles, a child's face in firelight, a raised glass among adults, decorative touches in saffron and ember (the palette's ceremonial colours, finally shown). The film moves from ordinary warmth to extraordinary moments — all of them possible here.

**5. Visual Direction**
Warmer and richer than Scene 8: evening gone to dusk, fairy lights or marigolds, candle glow, the lawn at night visible behind glass or in the distance. Saffron accents appear (Brand Bible 10 — used sparingly and only here, for ceremony).

**6. Photography Style**
Event-ambiance photography: low light, candle and string-light bokeh, candid celebration moments. Real events or a respectful, tasteful recreation. Warm, intimate, never flash-photography.

**7. Video Direction**
A 8–12s loop: candles being lit or a toast at dusk, string lights swaying. Low ambient audio on tap. The film's emotional peak for the Celebration Planner persona (IA Persona C).

**8. Typography Style**
Headline Fraunces 44/32px, italic possible, over the glow. Eyebrow: "CELEBRATIONS", uppercase, `ember-500`. Lead in Public Sans. The saffron appears in the type's accents or a thin rule — never more than a touch.

**9. Suggested Copy Direction**
Direction: occasion-first, generous, aspirational-but-honest. Thinking: "Every birthday deserves its own light." / "Anniversaries, birthdays, and every reason to gather." / "Bring the moment. We'll bring the night." Copy points to the Celebration world without listing packages.

**10. Layout Description**
Full-bleed dusk image, headline lower-left over a soft dark scrim, an ember/saffron hairline rule beneath. A quiet secondary panel below (paper) previews "Birthdays · Gatherings · Corporate events" as one line.

**11. Animation & Scroll Behaviour**
The scene glows in: image fades from dusk-shadow to candle-glow over 700ms; string lights may have an imperceptible twinkle (a 300–400ms opacity pulse, so subtle it is atmospheric). Reduced-motion removes the twinkle entirely.

**12. Micro-interactions**
Image hover 1.02/700ms. The one-line preview links ("Birthdays · Gatherings · Corporate events") underline on hover. The in-scene CTA is the film's second turning point.

**13. Primary CTA**
Secondary CTA: "Plan an Event" → `/celebrate` (outline pill, now appropriate — the occasion has been felt). Header Reserve remains.

**14. Why this section exists**
Celebrations are the highest-value journey (IA Section 10). This scene plants the desire before any pricing or form appears — the Celebration Planner must first *want* the occasion here. It also introduces saffron, the palette's ceremonial colour, exactly where ceremony happens.

**15. Transition into the next section**
**The glow softens to faces.** The candles dim, and the firelight dissolves into close, quiet portraits — someone smiling mid-story, a shared glance. The celebration gives way to voices: the testimonials, spoken by the people we have been watching.

---

## SCENE 10 — THE VOICES

**1. Section Name**
The Voices — real words from real guests.

**2. Purpose**
To let guests do the final persuasion — not through badges or ratings, but through human, specific, believable voices.

**3. Visitor Emotion**
Desire confirmed. Reassurance. "Other families feel this too."

**4. Story being told**
Three or four real guests, in their own words, close and unhurried. No five-star carousel, no auto-rotating quotes (Brand Bible 22 reserve). One voice at a time, held long enough to be believed, drawn from genuine visits.

**5. Visual Direction**
Quiet editorial treatment on `paper-50`: a portrait thumbnail (small, respectful) with a generous block of quotation type. Saffron stars (Brand Bible 10 — the only place stars appear) sit small and calm. The scene is a pause after the emotional images — the film lets the reader rest and be convinced.

**6. Photography Style**
Small, warm, candid guest portraits (with consent) OR no portraits at all — names and details only, which can be more credible. Photography optional and secondary here.

**7. Video Direction**
Optional: one short (15s) testimonial clip, spoken, with subtitles — the only voice-on-film in the homepage. If used, it is user-initiated (tap to play), never autoplay. Otherwise, text-only.

**8. Typography Style**
Large, open quotation marks or a serif pull-quote in Fraunces italic, 30px, with the speaker's name in Public Sans small-caps below. Generous leading, wide margins, one quote per viewport. The mono prints the occasion ("Family lunch · Sunday") as a quiet detail.

**9. Suggested Copy Direction**
Real guest words — specific, sensory, unpolished. Direction: short quotes that mention concrete things (the lawn, the biryani, the kids running, the market counter). Thinking (direction only): "The children ran for an hour before we even ordered." / "We came for the meat and stayed for the evening." Quotes must be genuine; never fabricate reviews.

**10. Layout Description**
One quote at a time on `paper-50`, vertically centred, with a quiet progress row below (thin lines for the 3–4 voices, current one marked). The guest can tap through, or it advances on its own only with a gentle, honest fade (and respects reduced motion).

**11. Animation & Scroll Behaviour**
Quotes cross-fade over 500–700ms with a 12px rise. The progress row warms its active line to `ember-500`. No rotation speed, no automatic forward scrolling — the reader controls their pace.

**12. Micro-interactions**
Tap/click a progress line to choose a voice. Hover a quote lifts it one elevation (Level 2, `--shadow-lg`) only if it is interactive; if static, no hover at all. Nothing auto-plays.

**13. Primary CTA**
None. This scene persuades; the action comes next. Header Reserve remains.

**14. Why this section exists**
Testimonials are the social proof that converts doubt into decision — placed exactly when the visitor is emotionally ready to be convinced, and framed with the same cinematic calm as everything else (no carousel clichés).

**15. Transition into the next section**
**The voices fade to evening.** The last voice settles, the paper dims to dusk, and the film returns to the farm — but now it is night, and the lights of the dining room and the gate are lit. The journey from Scene 1 is complete; it is time to be invited in.

---

# ACT IV — THE INVITATION

---

## SCENE 11 — THE VISIT

**1. Section Name**
The Visit — hours, location, directions.

**2. Purpose**
To answer the final practical questions before the ask: where, when, how. Practical information delivered with the film's dignity — not a functional footer, but the end of the journey.

**3. Visitor Emotion**
Action begins. Readiness. "I know where I'm going and when."

**4. Story being told**
The farm at evening: the dining-room windows glowing, the gate in the distance, the last light leaving the lawn. Over this warm frame, the practical facts are printed like end credits — hours, address, directions, phone. The film is concluding, and the way in is being shown.

**5. Visual Direction**
Full-width, lower-key image: the farm at dusk, warm interior light spilling out, deep night-green around it. Type sits on the lower third or a paper band beneath. The palette goes to its deepest (night and pine) — the warmest, quietest light of the film.

**6. Photography Style**
Exterior evening photography: warm interior glow against dusk, lanterns, the property at night. Moody but inviting, never ominous.

**7. Video Direction**
Optional: a 4–6s dusk loop — light flickering in the windows, maybe a family walking toward the lit doorway from a distance. The film's closing image holds the promise of welcome.

**8. Typography Style**
The data voice takes over: hours, address, phone in mono (Brand Bible 11 — data looks like data), laid out like a printed card. The headline is quiet Fraunces italic. The type is the map to the door.

**9. Suggested Copy Direction**
Direction: plain, complete, trustworthy. Thinking: hours ("Lunch 12–4 · Dinner 7–11 · The Market opens at 8"), address with the farm's name, one phone line, "Open today" signal. Copy is data with warmth — complete, never vague.

**10. Layout Description**
Image above; a paper band below with three quiet columns: Hours / Location / Contact, printed in mono with tiny labels. A single "Open today" signal in `forest-500` with a warm dot. The directions link and call link sit among the data, not apart from it.

**11. Animation & Scroll Behaviour**
The scene settles quietly: image fades in 600ms, the data columns set one after another (300ms stagger) like a printer. No motion after that — the scene is information at rest.

**12. Micro-interactions**
"Get Directions" opens the maps app; the phone number is tappable (tel:) on mobile; "Open today" is a calm, accurate live state. Hover on a data column warms its top rule to `ember-400`.

**13. Primary CTA**
Secondary/tiered CTA: "Get Directions" and "Call Us" (utility). The film's final ask is reserved for the last scene.

**14. Why this section exists**
Per the IA, hours and location must never be hard to find, and practical friction kills bookings. This scene answers every remaining question while still holding the film's mood — so the final ask meets no resistance.

**15. Transition into the next section**
**The doorway opens.** The lit doorway of the farm glows brighter, filling the frame with warm light — and from that light, the final scene emerges: the reservation itself, the invitation to come in.

---

## SCENE 12 — THE RESERVATION

**1. Section Name**
The Reservation — the invitation home.

**2. Purpose**
To make the final ask with the warmth of a host, not the finality of a checkout. One screen, one action, one feeling: "The table is waiting."

**3. Visitor Emotion**
Action. Warm certainty. "Yes — we'll come this weekend."

**4. Story being told**
The closing shot: warm light (the same golden hour as Scene 1 — the film has come full circle), a single image of a laid table with two chairs waiting, and a final line of invitation. The visitor has travelled dawn to dusk to dawn; the journey ends where the real one begins.

**5. Visual Direction**
Full-bleed final image: the dining room at golden morning light — a table set, an empty chair catching the light, suggesting a place kept for the visitor. Palette: paper and forest and a single ember detail (a candle, a flower). The film's light closes where it opened.

**6. Photography Style**
Interior morning light: a set table, linen, brass, one warm accent. Intimate and calm. No people — the visitor is the person being seated.

**7. Video Direction**
Optional: the last loop — light moving across the empty table, a candle flame steadying. If any scene earns 1200ms, this one does. Reduced-motion: a beautiful still.

**8. Typography Style**
The headline returns at its largest: Fraunces 88/56px or italic spoken line, paper on warm shadow, over the image. The Reserve pill sits beneath, unmissable but calm. A mono line prints the reassurance: "Halal · Certified · Cut Fresh Daily" — the film's last words are its promise.

**9. Suggested Copy Direction**
Direction: a final, warm, personal invitation. Thinking: "We'll keep the table warm." / "Your chair is waiting." / "See you this weekend." One line, no exclamation, no urgency, no countdown — an invitation, not an imperative.

**10. Layout Description**
Full-bleed image, headline centre or lower-centre, the Reserve pill centred below, and the quiet trust line under it. No other elements. This is the least cluttered scene in the film — the film ends the way it began: one image, one line, one action.

**11. Animation & Scroll Behaviour**
The scene glows in over 900–1200ms (the slowest entrance in the film — it is the closing shot). The pill settles last, 150ms after the headline, and rests. Everything is still once settled. Reduced-motion: a calm static close.

**12. Micro-interactions**
The Reserve pill: on hover, `forest-500` → `pine-600` with a 1px downward nudge on press (Brand Bible 26); a single quiet pulse on first arrival to draw the eye, once, not continuously. The trust line links to `/market/halal-certification`.

**13. Primary CTA**
**Primary CTA: "Reserve a Table"** → the reserve sheet (per IA Section 8). This is the film's only true primary CTA in-scene, earned by eleven scenes of trust. The header pill is redundant here and fades into the scene.

**14. Why this section exists**
The entire film has been building to this single act. By placing the ask at the exact emotional summit — desire fully formed, trust fully earned — the conversion feels like the natural next step of the journey, not a sales prompt. "Reserve" here is the ending the story was always heading toward.

**15. Transition into the next section**
**The film closes; the journey begins.** Tapping Reserve opens the reserve sheet (IA Section 8) as if the host is stepping forward to seat the guest. Below the scene, the film gives way to the site — but the footer's final note returns the visitor to this same invitation, so the film never truly ends: "We'll keep the table warm."

---

## Pacing Score (the rhythm of the scroll)

| Scene | Mood | Pace | Light | Sound |
|---|---|---|---|---|
| 1 Arrival | Hushed, vast | Very slow | Golden dawn | Breeze, birds |
| 2 The Crossing | Curious, moving | Slow | Morning dappled | Footsteps, leaves |
| 3 The Land Awakens | Wonder, still | Slowest | Morning light | Full farm ambience |
| 4 The Kitchen | Warm, intimate | Slow–medium | Firelight | Fire, dough, steam |
| 5 The Signature | Focused, reverent | Slow (held) | Single ember source | Steam, silence |
| 6 The Market | Clean, brisk | Fastest | Bright morning | Knife, water |
| 7 The Proof | Formal, still | Still | Paper white | Silence |
| 8 The Table | Warm, human | Slow–medium | Golden evening | Laughter, clinking |
| 9 The Celebration | Glowing, festive | Medium | Dusk, candles | Music, toasts |
| 10 The Voices | Intimate, calm | Slow | Paper, soft | Human voices |
| 11 The Visit | Ready, concluding | Medium | Dusk, warm windows | Evening ambience |
| 12 The Reservation | Warm, closing | Slowest | Golden return | Single warm note |

The film alternates held and brisk beats — a slow scene is always followed by a faster one, so the visitor never tires and never rushes. Scene 7 is the intentional dead stop: the only fully silent, fully static moment, placed exactly where trust is decided.

---

## Storyboard Rules of Thumb

1. **Scenes are scenes, not sections.** If a block does not advance the emotional arc, it does not belong on the homepage.
2. **Transition is part of the scene.** Design each transition (dissolve, wipe, fade-through-paper, pull) as deliberately as the scene it joins. Never reuse the same transition twice in a row.
3. **One line per scene.** Twelve scenes, twelve lines. If a scene needs two headlines, split it or cut it.
4. **The film has one soundtrack** — the ambient sound of the farm, mixed low. Music is optional, spare, and never autoplays.
5. **Act II sells food; Act III sells belonging; Act IV sells a seat.** The homepage never sells "features".
6. **Accessibility is part of the direction** (Brand Bible 24): every scene has a calm static form, reduced motion is honoured, and the emotional story must survive a purely text reading.
7. **Test the film, not the pages.** In usability sessions, ask guests to describe the journey, not the layout. If they cannot narrate the arc back, the directing has failed.

---

### The Director's Final Note
A great homepage is not a collection of sections — it is a film in which the visitor is the main character, and the scroll is the camera. Eleven scenes earn the trust; the twelfth scene asks for the seat. When it is right, no one will say "nice website." They will say, **"I want to spend my weekend there."**

End of Cinematic Homepage Storyboard v1.0.
