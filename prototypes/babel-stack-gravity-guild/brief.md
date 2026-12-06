# Game Brief: Babel Stack: Gravity Guild *(inferred (strong), from the founder's uploaded brief)*

## In your words
build me a playable Babel Stack now
*Earlier:* "babel stack also worth checking beacuse clude regect it as its need high feeling and senstivity"
*Earlier:* "kind of old vibe games kind of the penguine resturants and the hotdog kiosk"
Answers 1–7: you pick

**Pitch:** Tap to drop swinging blocks and raise a glowing spire higher; every perfect snap rings a chime, and every few floors you draft a relic that bends the rules. *(guessed)*

**Genre:** stacking arcade × relic roguelite *(guessed)*

**Controls:** Space, click or tap drops the swinging block; one input. *(guessed)*

**Question:** does the drop and snap feel good enough to chase for ten minutes, and does a relic pick change how you play the next floors? *(guessed)*

**Hooks:** the perfect-snap combo (40 ms hit-stop, climbing chime, glow rippling down the tower) · rule-bending relics · the sway, which makes a collapse worth clipping. *(guessed)*

**Intent:**

## Look and references
- Look: flat-vector 2.5D skyline diorama at dusk, drawn as 2D layers with depth and parallax under a fixed tilted view that rises with the tower. Floors are blocky slabs with lit windows, each floor type with its own silhouette. Every figure is drawn in code: no emoji, no plain circles, no generated images. *(provisional)*
- Palette: indigo dusk sky (background, narrow range) · warm amber windows and combo glow (player and reward) · stone-teal floors (ground) · coral red (danger and misses) · cream highlights. Shadows cooler, lights warmer. *(provisional)*
- Signature: a lantern glow that ripples down the whole tower on a combo.
- References: one-tap stackers (the drop verb only), Balatro (relic picks and counting-up scores), Thronefall (clean diorama).
- View: 2.5D · Camera: fixed tilt, rising with the tower

## First minute
A block swings over a stone base and a hint reads "Tap to drop". Floors 1–4 teach by doing: a near-centre landing snaps with hit-stop, the chime climbs one step per snap, and an off-centre landing makes the tower lean. By 30 seconds the swing quickens and the tower sways. At floor 5 the first relic draft opens: pick 1 of 3, such as "Wide Load: your next floor can't narrow". The very next drop obeys it. That is the first payoff, and where the arcade and relic halves meet. *(provisional)*

## Challenge
Trouble starts around floors 8–10: the swing speeds up, the safe landing narrows, and the sway grows. A block that misses costs 1 of 3 lives, and a toppled tower ends the run. A loss shows your height, your best and your relics, and one tap restarts in under 2 seconds. Later floors get harsher, and relics trade risk for reward. *(provisional)*

## Core loop
- Time the tap to drop the swinging block onto the tower.
- A perfect snap raises the combo and score multiplier. An off-centre landing adds lean. A miss costs a life.
- Every 5 floors, pick 1 of 3 relics. A perfect streak in that stretch adds a fourth choice.
- Climb until the lives run out or the tower topples, beat your best height, and restart in one tap.

**Leads:** input and camera: arcade · rules and death: arcade (sway and lives) · progression: roguelike-deckbuilder (relic picks) · score: arcade (combo multiplier)

## Goal & fail state
Climb as high as you can and beat your best height, which is kept between visits. The run ends when the 3 lives are gone or the tower topples. *(provisional)*

## Features
- [x] One-tap swinging-block drop with offset, lean and sway physics
- [x] Perfect-snap combo: 40 ms hit-stop, climbing chime, glow ripple, score pops with a multiplier
- [x] 3 lives, miss and topple rules, instant restart
- [x] Relic draft: pick 1 of 3 every 5 floors, about 10 rule-bending relics with flashy effects
- [x] Difficulty curve: the swing speeds up and the safe landing narrows with height
- [x] Best height kept between visits, shown beside the current height
- [ ] Dusk skyline look with procedural chimes and sounds (Web Audio)

## Keep

## Avoid
- Any generated or image-file art; everything is drawn in code *(from the founder's uploaded brief)*
- Forced ads, wait timers and pay-to-win *(from the founder's uploaded brief)*
- Another game's name, art or look; no nostalgic names in the title or text *(from the founder's uploaded brief)*
- Any hint longer than 5 words *(from the founder's uploaded brief)*

## Out of scope
- A persistent skyline with a landmark from every run: grow it
- A daily seeded tower: change it after play
- Online leaderboards and shared daily challenges: needs a server: not built yet
- Relics unlocked over many runs: grow it
- Emberfall and era DLC: separate games, later

## Build order
1. The slice: one full run with drop, snap, lean, 3 lives, topple, restart and best height.
2. The feel pass: hit-stop, chime, glow ripple and score pops. This is the riskiest part, so it comes early.
3. The relic draft with the first relics.
4. The dusk look and the difficulty curve.

---
**Kill condition:** if the drop still feels floaty or dull after two tuning rounds *(guessed)*

**Who it's for / what they feel:** short-session players who want one more go, and viewers who'd watch a wobble-collapse clip; tense, then satisfying *(guessed)*

**Games you love / don't:** old quick, tactile diner and kiosk games (Penguin Diner, hot dog stand) for the one-more-go feel; Balatro for the relic picks *(you said / guessed)*
