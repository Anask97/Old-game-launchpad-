// PROTOTYPE - NOT FOR PRODUCTION
// Question: does the drop and snap feel good enough to chase for ten minutes, and does a relic pick change how you play the next floors?
// Date: 2026-12-06
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// Units: px are world pixels (one floor is floor_h tall), s is seconds, rad is radians.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- The tower -------------------------------------------------------------------------
  floor_h: { value: 46, min: 30, max: 70, step: 1 },              // px, height of one floor
  base_w: { value: 300, min: 200, max: 420, step: 10 },           // px, width of the stone base
  block_w_start: { value: 170, min: 90, max: 260, step: 2 },      // px, width of the first blocks
  block_w_min: { value: 104, min: 60, max: 200, step: 2 },        // px, blocks never get narrower
  narrow_start_floor: { value: 5, min: 0, max: 30, step: 1 },     // floors built at full width
  block_narrow_per_floor: { value: 3.2, min: 0, max: 8, step: 0.1 }, // px lost per floor after that
  narrow_w: { value: 135, min: 60, max: 200, step: 1 },           // px, narrower than this counts as narrow (Needle Bonus)

  // ---- The swing -------------------------------------------------------------------------
  swing_len: { value: 240, min: 200, max: 420, step: 5 },         // px, rope length to the block's centre: shorter means the block hangs higher above the tower
  swing_arc: { value: 0.95, min: 0.2, max: 1.2, step: 0.01 },     // rad, widest swing angle at the Hard level (each level scales it)
  tower_top_y: { value: 480, min: 380, max: 620, step: 5 },       // px from the screen top where the tower's top sits: the lower it is, the longer the drop
  swing_period_start: { value: 2.8, min: 1.2, max: 5, step: 0.1 },// s, one full swing at the start
  speedup_start_floor: { value: 5, min: 0, max: 30, step: 1 },    // floor where the swing starts to quicken
  speedup_per_floor: { value: 0.075, min: 0, max: 0.3, step: 0.005 }, // rad/s added per floor after that
  omega_max: { value: 5.2, min: 2, max: 9, step: 0.1 },           // rad/s, fastest swing
  gravity: { value: 2600, min: 800, max: 5000, step: 50 },        // px/s^2, a dropped block falls with this

  // ---- Landing ---------------------------------------------------------------------------
  perfect_tol_frac: { value: 0.14, min: 0.04, max: 0.3, step: 0.01 }, // of block width: a snap
  good_tol_frac: { value: 0.30, min: 0.1, max: 0.5, step: 0.01 },     // of block width: keeps the combo
  min_overlap_frac: { value: 0.30, min: 0.05, max: 0.7, step: 0.01 }, // of the narrower floor: less and it slides off

  // ---- Lean and sway ---------------------------------------------------------------------
  lean_per_px: { value: 0.008, min: 0.002, max: 0.05, step: 0.001 }, // lean added per px past the snap window
  lean_ease_floors: { value: 8, min: 1, max: 20, step: 1 },       // floors over which lean builds from 40% up to full: no wall on the first drops
  lean_limit: { value: 1.0, min: 0.4, max: 2, step: 0.05 },       // the tower topples at this lean
  perfect_lean_relief: { value: 0.6, min: 0, max: 1, step: 0.05 },// a snap multiplies the lean by this
  lean_visual: { value: 90, min: 0, max: 200, step: 5 },          // px of bend at 600 px height at full lean
  sway_k: { value: 40, min: 5, max: 120, step: 1 },               // spring stiffness of the sway
  sway_damp: { value: 3.2, min: 0.5, max: 10, step: 0.1 },        // spring damping of the sway
  sway_impulse: { value: 3.0, min: 0, max: 10, step: 0.1 },       // px/s of sway kick per px of landing offset
  wind_max: { value: 10, min: 0, max: 30, step: 1 },              // px, widest wind sway on tall towers

  // ---- Rules -----------------------------------------------------------------------------
  hitstop_s: { value: 0.04, min: 0, max: 0.12, step: 0.01 },      // s, freeze on a perfect snap
  spawn_delay: { value: 0.2, min: 0.05, max: 1, step: 0.05 },     // s between a landing and the next block
  collapse_time: { value: 1.5, min: 0.5, max: 4, step: 0.1 },     // s of tumbling before the end screen

  // ---- Score -----------------------------------------------------------------------------
  floor_score: { value: 100, min: 10, max: 500, step: 10 },       // points per floor
  combo_step: { value: 0.25, min: 0.05, max: 1, step: 0.05 },     // multiplier added per snap in a row
  perfect_bonus: { value: 50, min: 0, max: 300, step: 10 },       // flat points on a snap

  // ---- Relics ----------------------------------------------------------------------------
  draft_combo: { value: 3, min: 1, max: 10, step: 1 },            // snaps in a row that earn the first relic pick
  draft_combo_step: { value: 1, min: 0, max: 3, step: 1 },        // extra snaps in a row each later pick asks for
  draft_combo_max: { value: 7, min: 2, max: 14, step: 1 },        // snaps in a row: the most any pick asks for

  // ---- The flood: it rises from the ground and chases the tower top ------------------------
  tide_start: { value: -240, min: -500, max: 100, step: 10 },     // px, where the flood starts (0 is the plaza): lower gives a calmer first minute
  tide_speed: { value: 10, min: 0, max: 40, step: 1 },            // px/s, how fast it rises at the start (each level scales it)
  tide_growth: { value: 0.5, min: 0, max: 2, step: 0.05 },        // px/s added for every floor built
  tide_push: { value: 34, min: 0, max: 120, step: 2 },            // px, how far a snap pushes it back
  tide_push_combo: { value: 8, min: 0, max: 40, step: 1 },        // px more for each snap already in the chain
  tide_push_max: { value: 90, min: 20, max: 300, step: 5 },       // px, the most one snap pushes it back
  tide_catchup: { value: 320, min: 60, max: 900, step: 20 },      // px/s, how fast it drains back after a push
  tide_recoil: { value: 280, min: 60, max: 800, step: 10 },       // px, how far it falls back after it swallows the top
  tide_margin: { value: 8, min: 0, max: 60, step: 1 },            // px under the tower top where it counts as a hit
  tide_warn: { value: 240, min: 80, max: 600, step: 10 },         // px of gap where the warning starts
  tide_gauge: { value: 700, min: 300, max: 1800, step: 50 },      // px of gap that fills the side gauge from empty to full

  // ---- Birds and gusts: they cross the screen and mess with the drop --------------------------
  hazard_start_floor: { value: 3, min: 0, max: 20, step: 1 },     // floors before the first bird or gust
  hazard_gap_min: { value: 7, min: 2, max: 30, step: 1 },         // s, shortest wait between hazards (each level divides it)
  hazard_gap_max: { value: 13, min: 3, max: 40, step: 1 },        // s, longest wait between hazards
  hazard_warn: { value: 1.3, min: 0.4, max: 3, step: 0.1 },       // s of warning before a bird or gust shows up
  bird_speed: { value: 330, min: 120, max: 700, step: 10 },       // px/s across the screen
  bird_jolt: { value: 1.1, min: 0, max: 3, step: 0.1 },           // rad, how far a hit throws the swing off its rhythm
  bird_shove: { value: 46, min: 0, max: 140, step: 2 },           // px, how far a hit knocks a block that is falling
  gust_time: { value: 2.4, min: 0.8, max: 6, step: 0.1 },         // s a gust blows
  gust_push: { value: 80, min: 0, max: 260, step: 5 },            // px/s a gust drifts a falling block (the Hard level; others scale it)
  gust_sway: { value: 320, min: 0, max: 1200, step: 20 },         // px/s^2 a gust pushes the tower's sway

  // ---- Levels: Easy, Hard, Harder. Each level scales the same rules ---------------------------
  // swing: swing width · speed: swing speed · snap: size of the snap window · lean: how fast the tower leans
  // tide: flood speed · hazard: how often birds and gusts come · lives: starting lives · guide: 0 none, 1 faint line, 2 line that turns amber on a snap
  easy_swing: { value: 0.8, min: 0.4, max: 1.6, step: 0.05 },
  easy_speed: { value: 0.85, min: 0.4, max: 2, step: 0.05 },
  easy_snap: { value: 1.3, min: 0.4, max: 2, step: 0.05 },
  easy_lean: { value: 0.7, min: 0.2, max: 2, step: 0.05 },
  easy_tide: { value: 0.7, min: 0, max: 3, step: 0.05 },
  easy_hazard: { value: 0.6, min: 0.2, max: 3, step: 0.05 },
  easy_lives: { value: 4, min: 1, max: 6, step: 1 },
  easy_guide: { value: 2, min: 0, max: 2, step: 1 },
  hard_swing: { value: 1.0, min: 0.4, max: 1.6, step: 0.05 },
  hard_speed: { value: 1.0, min: 0.4, max: 2, step: 0.05 },
  hard_snap: { value: 1.0, min: 0.4, max: 2, step: 0.05 },
  hard_lean: { value: 1.0, min: 0.2, max: 2, step: 0.05 },
  hard_tide: { value: 1.0, min: 0, max: 3, step: 0.05 },
  hard_hazard: { value: 1.0, min: 0.2, max: 3, step: 0.05 },
  hard_lives: { value: 3, min: 1, max: 6, step: 1 },
  hard_guide: { value: 1, min: 0, max: 2, step: 1 },
  harder_swing: { value: 1.15, min: 0.4, max: 1.6, step: 0.05 },
  harder_speed: { value: 1.2, min: 0.4, max: 2, step: 0.05 },
  harder_snap: { value: 0.75, min: 0.4, max: 2, step: 0.05 },
  harder_lean: { value: 1.3, min: 0.2, max: 2, step: 0.05 },
  harder_tide: { value: 1.4, min: 0, max: 3, step: 0.05 },
  harder_hazard: { value: 1.5, min: 0.2, max: 3, step: 0.05 },
  harder_lives: { value: 3, min: 1, max: 6, step: 1 },
  harder_guide: { value: 0, min: 0, max: 2, step: 1 },

  // ---- Juice and camera ------------------------------------------------------------------
  shake_perfect: { value: 3, min: 0, max: 20, step: 1 },          // px of screen shake
  shake_miss: { value: 8, min: 0, max: 30, step: 1 },
  shake_collapse: { value: 16, min: 0, max: 40, step: 1 },
  ripple_speed: { value: 18, min: 4, max: 50, step: 1 },          // floors per second the glow runs down
  cam_follow: { value: 4, min: 1, max: 12, step: 0.5 },           // 1/s, how fast the view chases the tower top
};
