# Game Brief: Babel Stack: Gravity Guild *(inferred (strong), from the founder's uploaded brief)*

## In your words
build me a playable Babel Stack now
*Earlier:* "babel stack also worth checking beacuse clude regect it as its need high feeling and senstivity"
*Earlier:* "kind of old vibe games kind of the penguine resturants and the hotdog kiosk"
Answers 1–7: you pick
After play: I like the game. It is playful and the gameplay is good, but there is some stuff. First of all, the bonuses are coming so much fast. It has to be like as a combo, like in Ice Tower. I think it's better way that you reach a kind of like combo and then it will happen. It's a better way. And the needle is too much close to the building, so it's easy to do it. And I think there have to be kind of like levels, easy, hard, and like more hard and stuff like that. And another than that, I think there has to be some also touch or like a soul or like something which is unique to this game. Kind of like Subway Surf, how it's Subway Surf. There is surprises, there is like a chasing. It has to be also chasing, maybe from the ground up to up, like in Ice Tower. And also kind of like this way of like things which could be interfering, like birds, like the air coming. It has to be unique, because when we want also in Instagram or TikTok to hook up the people, we have to have a hook up, or like how a gameplay which is you are playing and the player or like the watcher feels, I can do better, but when he comes it will be hard for him.

**Pitch:** Tap to drop swinging blocks and raise a glowing spire higher while a flood rises from the ground to catch you; every perfect snap rings a chime and pushes the flood back, a chain of snaps earns a relic that bends the rules, and birds and gusts push your drop off. *(guessed)*

**Genre:** stacking arcade × relic roguelite *(guessed)*

**Controls:** Space, click or tap drops the swinging block; one input. The title screen picks a level: Easy, Hard or Harder (tap one, or arrows and Space). *(guessed)*

**Question:** does the drop and snap feel good enough to chase for ten minutes, and does a relic pick change how you play the next floors? *(guessed)*

**Hooks:** the perfect-snap combo (40 ms hit-stop, climbing chime, glow rippling down the tower) · the rising flood you outclimb and push back with snaps · birds and gusts that make a watcher think "I can do better" · rule-bending relics earned by a snap chain · the sway, which makes a collapse worth clipping. *(guessed)*

**Intent:**

## Look and references
- Look: flat-vector 2.5D skyline diorama at dusk, drawn as 2D layers with depth and parallax under a fixed tilted view that rises with the tower. Floors are blocky slabs with lit windows, each floor type with its own silhouette. Every figure is drawn in code: no emoji, no plain circles, no generated images. *(provisional)*
- Palette: indigo dusk sky (background, narrow range) · warm amber windows and combo glow (player and reward) · stone-teal floors (ground) · coral red (danger and misses) · cream highlights. Shadows cooler, lights warmer. *(provisional)*
- Signature: a lantern glow that ripples down the whole tower on a combo.
- References: one-tap stackers (the drop verb only), Balatro (relic picks and counting-up scores), Thronefall (clean diorama).
- View: 2.5D · Camera: fixed tilt, rising with the tower

## First minute
A block swings over a stone base and a hint reads "Tap to drop". Floors 1–4 teach by doing: a near-centre landing snaps with hit-stop, the chime climbs one step per snap, and an off-centre landing makes the tower lean. By 30 seconds the swing quickens and the tower sways. Three perfect snaps in a row open the first relic draft: pick 1 of 3, such as "Wide Load: blocks are 18% wider". The very next drop obeys it. The flood is already rising below, and by the first minute a bird or a gust shows up with a warning. That is the first payoff, and where the arcade and relic halves meet. *(provisional)*

## Challenge
Trouble starts around floors 8–10: the swing speeds up, the safe landing narrows, and the sway grows. The flood climbs faster the higher you build, and a snap pushes it back; if it reaches the tower top it costs a life. Birds knock the swing off its rhythm and gusts push a falling block sideways, each with a warning first. A block that misses costs a life (3 lives, 4 on Easy), and a toppled tower ends the run. Easy, Hard and Harder change the swing width and speed, the snap window, the lean, the flood, the birds and gusts, and the lives. A loss shows your height, your best and your relics, and one tap restarts in under 2 seconds. Later floors get harsher, and relics trade risk for reward. *(provisional)*

## Core loop
- Time the tap to drop the swinging block onto the tower.
- A perfect snap raises the combo and score multiplier. An off-centre landing adds lean. A miss costs a life.
- A chain of 3 perfect snaps in a row earns a pick of 1 of 3 relics; each later pick asks for one more snap in a row (up to 7). A sloppy drop or a miss breaks the chain.
- The flood rises from the ground, faster as you climb; each perfect snap shoves it back, and if it reaches the tower top you lose a life.
- Now and then a bird or a gust comes, shown first at the screen edge; time the drop around it.
- Climb until the lives run out or the tower topples, beat your best height, and restart in one tap.

**Leads:** input and camera: arcade · rules and death: arcade (sway and lives) · progression: roguelike-deckbuilder (relic picks) · score: arcade (combo multiplier)

## Goal & fail state
Climb as high as you can and beat your best height for the level you picked, which is kept between visits. The run ends when the lives are gone (to a miss or the flood) or the tower topples. *(provisional)*

## Features
- [x] One-tap swinging-block drop with offset, lean and sway physics
- [x] Perfect-snap combo: 40 ms hit-stop, climbing chime, glow ripple, score pops with a multiplier
- [x] 3 lives, miss and topple rules, instant restart
- [x] Relic draft: pick 1 of 3 when you chain perfect snaps (3 in a row, then one more each time), 12 rule-bending relics
- [x] Difficulty curve: the swing speeds up and the safe landing narrows with height
- [x] Best height kept between visits, shown beside the current height
- [ ] Dusk skyline look with procedural chimes and sounds (Web Audio)
- [x] Three levels, Easy, Hard and Harder, each with its own best height
- [x] A flood that rises from the ground and chases the tower top; snaps push it back
- [x] Birds and gusts with a warning first: a bird knocks the swing, a gust pushes the drop

## Keep
- it is playful and the gameplay is good *(you said)*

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
