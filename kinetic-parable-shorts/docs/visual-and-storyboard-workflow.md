---
trigger: model_decision
description: Multi-scene visual storytelling, Gate-1 storyboarding, exact quantity/number sync, and 9:16 visual QC workflow for 2D stickman Shorts.
---

# Visual & Multi-Scene Storyboard Workflow (9:16 2D Stickman Shorts)

Never park an entire 35–48 second parable on one static backdrop. Every narrative beat must match the exact spoken story with a clear, relatable visual scenario.

## 1. Gate-1 Beat-by-Beat Multi-Scene Storyboard (Mandatory Before Coding)

Before writing HTML/SVG/JS, map the story into **4–6 distinct visual beats/settings** (indoor room, outdoor yard, calendar/time-lapse, symbolic spotlight, close-up macro, wide finale) where every spoken line drives a visible physical action:

| Beat | Spoken Idea | Visual Setting & Relatable Example | Exact Props / Numbers | Camera Zoom |
| :--- | :--- | :--- | :--- | :--- |
| **Hook (0–5s)** | Problem / conflict | Relatable real-life scene (living room, hallway, desk, street) | Concrete prop triggering action | `0.90x → 1.25x` push-in |
| **Action 1** | Rule / first attempt | Action location (e.g., fence, gym, shaft) | **Exact spoken count** (e.g., `1` first, then `37`) | `1.22x → 1.56x` tight |
| **Progression** | Time passing / struggle | Visual time-lapse (flipping calendar, seasons, progress) | Bold live numbers (`37 → 12 → 3 → 0`) | Cut or whip-pan |
| **Turning Point** | Real-world test / change | Callback to relatable scene with opposite reaction | Calm visual cue + `0` | `1.04x → 1.38x` |
| **Climax / Proof** | Visible consequence | Macro close-up on physical evidence (holes, roots, scars) | Exact count (`37 HOLES`) | `1.12x → 1.76x` macro |
| **Metaphor & Finale** | Emotional reframe | Dark spotlight metaphor → wide twilight pull-out | Final punchline visual | `1.20x → 0.55x` pull-out |

## 2. Exact Visual-Quantity & Voiceover Sync Rules

- **Match Singular vs. Plural Literally:** When the voiceover says *"a nail"* or *"one nail"*, show **EXACTLY 1** nail on screen. When it says *"thirty-seven nails"*, drive nails `2 → 37` in sync with the spoken phrase and SFX.
- **Show Clear Diegetic Numbers:** Display crisp, bold, sans-serif counters (`1 NAIL`, `37`, `37 → 12 → 3`, `0 NAILS`, `-1`, `37 HOLES`) inside the scene or chapter stamp whenever the story involves quantities, days, or countdowns.
- **Lock to Measured Audio:** Measure exact speech-island timestamps with `tools/sync_captions.py` before placing scene transitions, SFX hits, and subtitle onsets.

## 3. Universal 9:16 Safe Zone & Zero-Collision Framing

- **Canvas:** `1080 × 1920` @ `30fps`.
- **Safe Zone:** Horizontal `x = 180..900` (dead-center `x = 540`), vertical `y = 260..1460`.
  - Top Title / Chapter Stamp: `x = 540, y = 318–330` (boxless outlined sans-serif, never yellow).
  - Hero Visual Stage: `y = 440..1320`.
  - Live Word-by-Word Subtitles: `x = 540, y = 1418–1488` (see `docs/subtitle-rules-en.md`).
- **Zero-Collision Rule:** Never let world-space callouts overlap screen-space chapter stamps or subtitles at any camera zoom level (`0.42x–1.80x`).

## 4. Mandatory Visual QC Pass

Before finishing any Short:
1. Run `python3 stickman-skills/tools/render_svg_local.py index.html --samples '[t1,t2,t3,t4,t5,t6]'` across every scene.
2. Visually inspect every rendered PNG for framing, safe-zone clearance, puppet anatomy, number accuracy, and subtitle legibility.
3. Delete temporary `preview_sample_*.png` files after verification.
4. Keep HTML preview first + include executable `render.command` (`chmod +x`); never auto-render the full MP4 unless asked.
