---
trigger: model_decision
description: Multi-scene visual storytelling, Gate-1 storyboarding, exact quantity/number sync, and 9:16 visual QC workflow for 2D stickman Shorts.
---

# Visual & Multi-Scene Storyboard Workflow (9:16 2D Stickman Shorts)

Never park an entire 35–48 second parable on one static backdrop. Every narrative beat must match the exact spoken story with a clear, relatable visual scenario.

## 1. Gate-1 Beat-by-Beat Multi-Scene Storyboard (Quick Pre-Production Approval Gate)

Before writing HTML/SVG/JS, present a compact **5-row beat table** (`Scene | Spoken Beat | Hero Props / Reaction Icon / Logic Screen | Camera Zoom`) to align on the visual direction in 10 seconds before full production. Map the story into **4–6 distinct visual beats/settings** (indoor room, outdoor yard, symbolic dark-void logic screen, close-up macro, wide finale) where every spoken line drives a visible physical action:

| Beat | Spoken Idea | Visual Setting & Relatable Example | Exact Props / Numbers | Camera Zoom |
| :--- | :--- | :--- | :--- | :--- |
| **Hook (0–5s)** | Problem / conflict | Relatable real-life scene (living room, hallway, desk, street) | Concrete prop triggering action | `0.90x → 1.25x` push-in |
| **Action 1** | Rule / first attempt | Action location (e.g., fence, gym, shaft) | **Exact spoken count** (e.g., `1` first, then `37`) | `1.22x → 1.56x` tight |
| **Progression** | Time passing / struggle | Visual time-lapse (flipping calendar, seasons, progress) | Bold live numbers (`37 → 12 → 3 → 0`) | Cut or whip-pan |
| **Turning Point** | Real-world test / change | Callback to relatable scene with opposite reaction | Calm visual cue + `0` | `1.04x → 1.38x` |
| **Climax / Proof** | Visible consequence | Macro close-up on physical evidence (holes, roots, scars) | Exact count (`37 HOLES`) | `1.12x → 1.76x` macro |
| **Metaphor & Finale** | Emotional reframe | Dark spotlight metaphor → wide twilight/sunset pull-out | Final punchline visual | `1.20x → 0.62x` pull-out |

## 1.5 Think Deeply Before Coding — The 5-Question Visual Director Protocol

Never jump straight into coding flat rooms or generic standing puppets. Before writing SVG/JS, answer these 5 director questions for your storyboard:

1. **Lighting & Spatial Contrast:** How can warm vs. cold light cones, shadows, or sky shifts (twilight → sunrise → sunset) tell the emotional conflict *before* a single subtitle is read?
2. **2–3 Signature Illustrated Props:** Which physical objects carry the story's weight? Give them real 2.5D craft (wood grain & knots, vintage brass register, riveted steel & leather leg brace with metallic glint, cracked wood splinters) — never flat bare boxes or SaaS dashboard cards.
3. **Biomechanical Body Language:** What human postures sell each beat? (kneeling on one knee, head bowing in realization, arm on shoulder, calm blue exhale mist, puppy hop & cheek lick with heart spark).
4. **The Separate "Logic Screen" (Symbolic Dark-Void Metaphor Cutaway):** What hidden psychological logic sits behind the story? Dedicate `4–6s` on a stark dark-void spotlight canvas (`#06080f`) with 1–2 bold luminous vector symbols (e.g., knife + glowing X-scar; matching golden empathy rings from boy's brace & puppy's missing leg interlocking into one heart while `BROKEN` shatters into `PRICELESS`).
5. **Scene Transitions & Camera Breathing:** Place smooth `0.26–0.34s` dip-to-dark veils between physical locations and ensure every scene breathes dynamically across `0.60x–1.84x` (wide establishing → `1.34x` speaker zoom on talking clouds → `1.75x–1.84x` macro twist reveal → `0.62x` sweeping finale pull-out).

## 2. Exact Visual-Quantity & Voiceover Sync Rules

- **Match Singular vs. Plural Literally:** When the voiceover says *"a nail"* or *"one nail"*, show **EXACTLY 1** nail on screen. When it says *"thirty-seven nails"*, drive nails `2 → 37` in sync with the spoken phrase and SFX.
- **Show Clear Diegetic Numbers:** Display crisp, bold, sans-serif counters (`1 NAIL`, `37`, `37 → 12 → 3`, `0 NAILS`, `-1`, `37 HOLES`) inside the scene or chapter stamp whenever the story involves quantities, days, or countdowns.
- **Lock to Measured Audio:** Measure exact speech-island timestamps with `tools/sync_captions.py` before placing scene transitions, SFX hits, and subtitle onsets.

## 3. Universal 9:16 Safe Zone & Zero-Collision Framing (Measured Against Real YouTube Shorts UI)

- **Canvas:** `1080 × 1920` @ `30fps`.
- **Blocked YouTube Shorts UI Overlays (NEVER place text, logos, or key action here):**
  - **Top-Right (`x = 840..1080, y = 0..160`):** Search & menu (`...`) buttons.
  - **Right Action Column (`x = 900..1080, y = 1020..1920`):** Like, Comment, Bookmark, Share, Remix, Audio thumbnail.
  - **Bottom Channel & Title Bar (`x = 0..860, y = 1580..1920`):** Channel avatar, `@handle`, `Subscribe` button, and video title.
- **Verified Clear Safe Zones:**
  - **Bottom-Left Channel Logo (`x = 36..180, y = 1468..1587`):** Sits directly above the YouTube Shorts channel head (`@handle` avatar starting at `y ≈ 1605`) while staying strictly left of the `700px` centered subtitle band (`x = 190..890`). Copy `stickman-skills/assets/the-better-you-logo.png` into each project folder as `brand-logo.png` and place `<image id="brandLogo" href="brand-logo.png" x="36" y="1468" width="144" height="119" opacity="0.50" preserveAspectRatio="xMidYMid meet" pointer-events="none"/>`.
  - **Top Title / Chapter Stamp:** `x = 540, y = 318–330` (boxless outlined sans-serif, never yellow).
  - **Hero Visual Stage:** `x = 60..880, y = 360..1340`.
  - **Live Word-by-Word Subtitles:** `x = 540, y = 1418–1488`, max line width `<= 700px` (`x = 190..890`) so lines stay strictly above the bottom `@handle/Subscribe` bar (`y = 1580`) and strictly left of the right `Share/Bookmark` column (`x = 900`).
- **Zero-Collision & Zero-UI-Slop Rules:**
  - Never let world-space callouts, top titles, or subtitle lines cross into the right action column (`x >= 900`), left screen border (`x < 180`), bottom channel bar (`y >= 1580`), or collide with character heads/floating counters.
  - Never use SaaS dashboard cards, multi-column tables, loading progress bars, or blank speech clouds—use rich illustrated 2.5D props and a dedicated **Symbolic Dark-Void Metaphor Cutaway** (`4–6s`) to dramatize the emotional logic.
  - Keep camera zoom alive (`0.60x–1.82x`) in every scene—never park a scene at a flat `1.0x–1.15x`.

## 4. Mandatory Visual QC Pass

Before finishing any Short:
1. Run `python3 stickman-skills/tools/render_svg_local.py index.html --samples '[t1,t2,t3,t4,t5,t6]'` across every scene.
2. Visually inspect every rendered PNG for framing, safe-zone clearance, puppet anatomy, number accuracy, and subtitle legibility.
3. Delete temporary `preview_sample_*.png` files after verification.
4. Keep HTML preview first + include executable `render.command` (`chmod +x`); never auto-render the full MP4 unless asked.
