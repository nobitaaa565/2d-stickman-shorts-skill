# Silent Video Reel Production Instructions (Mandatory Standard)

**Author:** [Tanvir Fuad Sunny (@nobitaaa565)](https://github.com/nobitaaa565) | **License:** MIT (`LICENSE`)  
**Channel:** The Better You  
**Scope:** All Pure-Visual / Silent 9:16 Stickman Shorts (`silent-<slug>-<N>`)  
**Golden Scenery Reference:** `/Users/sunny/work/gemini-works/reels/the-locked-room/index.html`  
**Locked Silent Reel Reference:** `/Users/sunny/work/gemini-works/reels/silent-the-borrowed-shadow-1/` (`index.html` + `reel.js`)

> **Important:** Never apply this silent spec to narrated story reels (`<story-slug>-project-<N>`). Narrated projects always keep their `Puck` voiceover, synced captions, and talking clouds.

---

## 1. Visual Craft: True 2.5D Cinema (Never Flat 2D)

Every silent reel must match the 2.5D cinema craft of `the-locked-room` and `#1 (silent-the-borrowed-shadow-1)`. Never ship flat vector shapes on plain solid gradients.

- **2.5D Architectural Walls & Depth:** Include concrete panel seams (horizontal & vertical), subtle hairline weathering cracks, bolted steel plates/rivets, and multi-layered distant mountain silhouettes for horizon depth.
- **Perspective Floors & Reflections:** Draw perspective-tiled ground planes below the horizon (`floorY ≈ 1320`) with receding floor grid lines and subtle reflective puddles (warm gold under spotlights/dawn; cool moonlit blue under rain/night).
- **True Draw-Order Occlusion (No Local Mask Boxes):** When characters or props emerge from a hatch, shaft, or water surface, layer them *behind* the foreground floor/water plane (or use full-width gradient veils) instead of placing a local gradient-filled mask `<rect>` over the floor—local mask rects leave visible box seams.
- **2.5D Extruded Props & Masonry:** Build structures with 3 visible faces (front chiseled face, top bevel with specular edge highlight, right-side shadow depth face, staggered mortar seams, metal corner brackets, and grounded contact shadows).
- **Volumetric Atmosphere:** Use volumetric light cones/sun shafts, floating dust motes, directional weather/rain streaks, and top/bottom cinema vignettes. Always anchor volumetric light polygons flush inside their light-source orb/fixture tangent—never leave flat protruding shoulders or hard horizontal beam cutoffs floating mid-air.
- **Faceless Puppets (`window.StickmanEngine.drawPuppet`):** Strictly faceless, grounded human-scale proportions, expressive silhouettes, and color-matched rim lighting.

---

## 2. Typography & Zero-Slop UI Rules

Never use AI-slop rounded pill boxes, glowing neon cards, or copy-pasted identical UI across both sides.

### A. Containerless Editorial Top Side Titles
- **Position:** Upper safe zone (`y ≈ 304`), centered cleanly in each half (`x = 270` Left, `x = 810` Right).
- **Style:** Bold uppercase (`32px`, `font-weight: 800`, `letter-spacing: 4.8`), dark stroke outline (`stroke: #090b10`, `stroke-width: 6.5`, `paint-order: stroke fill`), drop shadow (`url(#textShadow)`), **zero boxes or pills**.
- **Distinct Underline per Side:** Differentiate the two sides visually (e.g., hollow dashed amber hairline under the fragile/borrowed side vs. solid structural cyan bar under the built/anchored side).
- **Timing:** Fade out cleanly before the unified finale transition.

### B. Distinct Left vs. Right In-Scene Character Callouts
Never use the exact same callout UI on both sides. Tailor each side's pointer style to what the character is doing:
- **Left Side (Expressive / Ego / Flawed Action):** Hand-drawn curved arrows + slightly tilted containerless outlined labels (`~25px`, warm amber/red tint) pointing directly at the character or prop (e.g., `Rented light`, `Showing off`, `Zero base`). Crowd chants (e.g., `"PROUD OF YOU!"`) are containerless, tilted, and strictly clear of character silhouettes.
- **Right Side (Disciplined / Structural / Real Work):** Architectural blueprint straight leader lines with crisp elbow bends + circular target anchor dots + clean horizontal technical labels (`~24px`, cool ice-white/cyan tint) pointing to the work (e.g., `First stone`, `Quiet reps`, `Solid stone`).
- **Keep It Brief:** 1–3 words per callout. Never let arrows or text overlap heads, limbs, or the center split line.

---

## 3. Bottom Ground-Surface Captions (Locked Specification)

The dark lower ground surface below the floor horizon (`y > 1320`) is reserved for clean, scenario-grounding bottom captions.

### A. Audience-Connection Rule (NOT Story Narration)
- **DO NOT** narrate the video like a voiceover changing every 5 seconds (never write `"One rents a spotlight / One lays stone"`, `"Nobody watches the work"`, etc.).
- **DO** use steady, side-separated labels so the viewer instantly connects with the contrast of each scenario, changing only for the turning point and the final outcome.

### B. Mandatory 3-Phase Cadence (for a 30–32s Split → Unified Reel, default `31.0s`)
1. **Contrast / Build Phase (`~0.45s – 10.25s`):** Hold one steady phrase per side in its own lane while the visual action escalates continuously every `2.0s – 2.8s`:
   - Left (`x = 270`): e.g., `The art of showing off`
   - Right (`x = 810`): e.g., `Building silently`
2. **Turning-Point Event (`~10.35s – 13.35s`):** One single centered event line when the pressure test hits:
   - Center (`x = 540`): e.g., `Then the storm hits.`
3. **Outcome Phase (`~13.45s – 18.75s`):** Separate outcome lines back in each respective lane:
   - Left (`x = 270`): e.g., `The crowd walks away.`
   - Right (`x = 810`): e.g., `Real stone holds.`
4. **Unified Finale (`~19.00s – 31.00s`):** Bottom captions completely cleared so the unified visual resolution and early closing banner own the frame.

### C. Exact Visual Styling & Coordinates (Non-Negotiable)
| Property | Locked Value | Why |
| :--- | :--- | :--- |
| **Background Container** | **NONE (Zero yellow box / zero pill)** | Yellow highlight rectangles look cluttered on silent reels; plain outlined text reads cleaner. |
| **Text Color** | **`#fde047` (Focused Cinema Yellow)** | Plain white gets lost at medium size; yellow naturally draws audience focus. |
| **Stroke / Shadow** | `stroke: #090b10`, `stroke-width: 6.5`, `paint-order: stroke fill`, `filter: url(#textShadow)` | Crisp legibility over dark concrete floor and center divider. |
| **Font Size & Weight** | **`31px`** (Left/Right side lines), **`33px`** (Centered turning point), `font-weight: 800` | Balanced sweet spot: `36px` is too big/messy; `25px` is too small/unfocused. |
| **Horizontal Alignment** | Left **`x = 270`**, Right **`x = 810`**, Center **`x = 540`** (`text-anchor: middle`) | Both sides must be dead-center in their own 540px half, aligned with the top titles and main props. |
| **Vertical Placement** | **`y = 1442`** | Sits cleanly lower in the bottom ground space—clear of floor puddle reflections (`floorY = 1320`) and cleanly above the bottom-left brand logo (`y = 1468`). |

---

## 4. Pacing, Continuous Escalation & Finale Choreography Standard (Mandatory)

Never let a silent reel feel slow-motion, sluggish, or stagnant. Keep total runtime tight at **`30.0s – 32.0s`** (default **`31.0s`**) and give the audience a fresh visual progression every **`1.0s – 3.0s`**:

### A. The 1–3 Second Visual-Escalation Rule (NEVER > 3.0s Stagnant!)
- **NEVER** hold the same story state, callout, or visual plateau for `5–8` seconds waiting for the climax (e.g., sitting on `"Ignoring crack"` from `5.6s` to `12.6s`).
- Every **`1.0s – 3.0s`** (target **`2.0s – 2.8s`** per stage), introduce a **new visible physical progression** in BOTH the environment/prop AND character action (e.g., hairline crack → dripping puddle → pressurized spray jet → falling concrete rubble → dam rupture → rising flood, paired with flat sheet → first fold → raised hull → sealed glowing seams → boarding → riding wave).
- Every discrete physical action (laying a stone, extending a hand, folding, climbing, catching, bolting) must complete in **`0.9s – 1.8s`** with crisp **`0.15s – 0.45s`** transitions—never a `3.5s – 6.0s` slow-motion drag.

### B. Continuous Progressive Storytelling (Preferred over Discrete Loops)
- Avoid showing only 3 discrete states across 20 seconds (`chilling` → `ignoring` → `flood`). Build **6–7 continuous escalating stages** across Part 1 (`0.0s – 19.0s`) where physical progress visibly accumulates on screen (like digging a tunnel deeper stage-by-stage, stacking bricks higher, or assembling a craft piece-by-piece).
- For future new silent concepts (`#10+`), prioritize **continuous physical-progression parables** (digging, tunneling, climbing, building, bridging races) where momentum never resets.

### C. Tight 4-Beat Unified Finale (`19.0s – 31.0s`, `lt = 0.0s – 12.0s`) + Early CTA Banner
Transition smoothly (`0.14s–0.16s` dip-to-dark veil) at **`19.0s`** from split-screen into one unified 2.5D world. **NEVER** stretch the finale to 13.5–14s or delay the closing CTA text until `29.8s`. Structure the `12.0s` finale into **4 tight beats**:
1. **Beat 1 (`lt: 0.0s – 1.8s`) — Immediate Shift & Active Mentor Move:** Zero dead pause—Mentor immediately strides, rows, or sends a visual cue from frame 1.
2. **Beat 2 (`lt: 1.8s – 3.6s`) — Crisp Learner Recovery (`~1.8s` max):** Fast, physical recovery, grab, climb, or stride with real momentum.
3. **Beat 3 (`lt: 3.6s – 6.2s`) — Shared Climax Interaction & Visual Payoff:** Active two-character payoff (pulling aboard, striking pillar together, igniting/lifting in sync) triggering a visible world reaction (shockwave, light burst, wake ripple, or particle surge).
4. **Early CTA Banner & Living Resolution (`t = 25.0s` / `lt = 6.0s` through `31.0s`):** Bring in `renderClosingPunchline` **early at `t ≈ 25.0s` (`lt ≈ 6.0s`)** right as the visual payoff lands—never waiting until `29.8s`—strictly inside the safe zone (`x: 190..890`, clear of bottom-left logo `x = 36, y = 1468`) while keeping the world and characters alive with ongoing motion until `31.0s`.

---

## 5. Audio, Safe Zones & Pre-Delivery QC Gate

1. **Zero Voiceover:** Atmospheric music + diegetic SFX only (`audio_master.mp3`).
2. **Audio Loudness Gate:** `mean_volume` strictly between **`-14.0 dB` and `-16.0 dB`**, and `max_volume` strictly **`< -0.5 dB`**.
3. **YouTube Shorts Safe Zones (`1080×1920`):**
   - Keep critical action/titles clear of top-right (`x = 840..1080, y = 0..160`), right UI column (`x = 900..1080, y = 1020..1920`), and bottom channel bar (`y = 1580..1920`).
   - Channel logo stays at `x = 36, y = 1468, width = 144, height = 119` (50% opacity).
4. **NO MP4 Rendering by Default:** Never run `render.command` or render `.mp4` files unless the user explicitly asks.
5. **Executable `render.command` Verification:** Always run `chmod +x render.command` (and verify `-rwxr-xr-x` via `ls -la`) so double-clicking `render.command` on macOS launches immediately, reveals the finished MP4 in Finder (`open -R`), and pauses before closing Terminal.
6. **Mandatory 6-Frame Visual QC:** Always render and visually inspect all 6 sample frames via `render_svg_local.py ./index.html --samples '[1.5, 9.0, 14.3, 17.5, 24.5, 31.8]'` before showing the preview.
7. **Living Universal Rulebook:** Every time we create or modify a silent reel and discover a new universal craft, pacing, layout, or technical lesson, update this `SILENT_VIDEO_INSTRUCTIONS.md` file with the universal rule (never video-specific copy) so mistakes are never repeated.

---

## 6. Mistakes Never to Repeat (Quick Audit Checklist)

| Don't Do This (Rejected) | Do This Instead (Approved) |
| :--- | :--- |
| Flat 2D rectangles on plain dark backgrounds | 2.5D concrete panels, cracks, perspective floors, puddles, mountains, 3-face masonry, dust motes |
| Neon-bordered pill boxes around top titles or tags | Containerless bold editorial titles with distinct underlines (`dashed` vs `solid`) |
| Identical UI/arrows on both Left and Right sides | Curved hand-drawn arrows on Left vs. blueprint leader lines + anchor dots on Right |
| Yellow highlight box containers behind bottom text | Plain outlined `#fde047` yellow text with zero box container |
| Story-telling subtitles changing every 5 seconds | Steady side-by-side labels → 1 centered turning point → side-by-side outcomes |
| Oversized (`36px`) or tiny (`25px`) white bottom text | Focused **`31px` / `33px`** bold yellow (`#fde047`) text |
| Right-side bottom caption shifted off-center (`x = 730`) | Exact half-width centering: Left **`x = 270`**, Right **`x = 810`** |
| Bottom text riding too high near the floor (`y = 1406`) | Slightly lower grounded placement at **`y = 1442`**, still clear above the `y = 1468` logo |
| Slow-motion `3.5s – 6.0s` drags for single actions (standing up, climbing, gliding) | Snappy **`0.9s – 1.8s`** action beats with **`0.15s – 0.45s`** crisp transitions |
| Multi-second frozen idle gaps in Part 1 waiting for the turning point | Continuous rhythmic **`1.0s – 1.6s`** action cycles with visible cause-and-effect reactions |
| Frozen mentor / dead-air two-stickman standstills in the finale (`20.5s – 34.0s`) | Dynamic **4-Beat Finale** (active mentor cue → crisp recovery → shared climax interaction → living resolution) |
| Local gradient mask `<rect>` over floors/water to hide lower limbs | True draw-order layering (draw emerging/submerged figure behind the floor or water plane) |
| Setting `.innerHTML` on SVG `<g>` elements (children silently fail to render in SVG namespace) | Always construct SVG children via `el(...)` / `document.createElementNS('http://www.w3.org/2000/svg', ...)` |
| Leaving `render.command` non-executable (`-rw-r--r--`) | Always `chmod +x render.command` and verify `-rwxr-xr-x` before handoff |
| Auto-rendering MP4s before preview approval | Deliver `index.html` + 6 visually verified `preview_sample_0..5.png` frames first |
| Using `/Users/sunny/work/gemini-works/music/sigma-music-1.mp3` (flagged for YouTube copyright on `#4`) | Never use `sigma-music-1.mp3` (avoid entire track); use `sigma-music-2.mp3` or verified copyright-free music |
