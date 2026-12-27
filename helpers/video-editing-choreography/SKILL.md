---
name: video-editing-choreography
description: Encodes the 7 core studio video editing pillars distilled from ChintaBox Antigravity exports and high-retention animated shorts, plus mandatory 9:16 social safe-zone discipline (YouTube Shorts, Instagram Reels, Facebook Reels). Use whenever designing scenes, camera motion, physical worlds, kinetic math or diagram manipulation, character blocking, transitions, orientation HUDs, or visual hierarchy in 9:16 HTML/SVG reels.
author: Tanvir Fuad Sunny (@nobitaaa565)
homepage: https://github.com/nobitaaa565
license: MIT
---
# Video Editing Choreography (7 Studio Pillars + Social Safe Zones)

Apply these 7 pillars and universal 9:16 safe-zone rules across animated reels and shorts so the output reads like hand-directed cinema and stays 100% visible across YouTube Shorts, Instagram Reels, and Facebook Reels.

For stickman-specific 2.5D rigging, physics, dynamic zoom choreography, lowered subtitles (`y = 1446`), zero bottom progress bar, and containerless typography, always defer to `kinetic-parable-shorts`.

## Mandatory 9:16 Social Safe-Zone Discipline (1080x1920)

Backgrounds and atmosphere always bleed edge-to-edge (`0..1080 x 0..1920`), while ALL readable text, HUDs, callouts, and primary action stay strictly inside the universal safe box:

- **True Optical Center (`x = 540`) + Safe Width (`<= 720px`, `x = 180..900`):** Always center titles, headlines, and subtitles on the true canvas center `x = 540` while capping their horizontal span at `x = 180..900` so they stay dead-center visually AND clear of the right-side social icons (`x = 910..1080`).
- **Top Dead Zone (`y = 0..250`):** Covered by camera notch, status bar, and Reels/Shorts header. Never put titles or HUD elements above `y = 260`.
- **Bottom Dead Zone (`y = 1480..1920`):** Covered by channel name, caption text, audio ticker, and video scrubber. Never put subtitles or key props below `y = 1460`.
- **Right Dead Zone (`x = 910..1080`):** Covered by Like, Comment, Share, Remix, and menu icons. Never put callouts, labels, or key action past `x = 900`.
- **HTML Preview Safe-Zone Toggle:** Include a browser-only `Safe zones` toggle button in HTML previews (hidden in `?rec=1` render mode) so the user can inspect safe-zone compliance immediately.

## Pillar 1: Motivated Camera Choreography

Never leave `#cam-world` locked at `scale(1)` for an entire video, and always place a full-bleed dark backdrop `<rect>` behind `#cam-world` so zoom/pan never exposes white edges.

- **Hook Push-In / Reveal Pull-Back:** Open tight or wide with intent, then push in or pull back smoothly to reveal the full environment.
- **Directed Focus Pans & Vertical Tracks:** Pan across rooms or track upward/downward through shafts, climbs, and summits so the camera participates in the story.
- **Emotional Push-In & Finale Pull-Back:** Tighten on setbacks or realization; pull back at the climax to show the whole journey in one frame.

## Pillar 2: Physical, Tactile 2.5D Worlds and Grounded Props

Build multi-layered 2.5D environments with perspective walls, floor lines, textured surfaces, directional light shafts, and grounded contact shadows.

## Pillar 3: In-Place Kinetic Manipulation

Animate the actual geometry and physics of the idea rather than fading static text—physical hazards, crate pushing/lifting, tool-latch interactions, rising water, and debris resting on real floor lines.

## Pillar 4: Character Blocking

Follow the articulated multi-segment rig and biomechanical physics standards in `kinetic-parable-shorts`.

## Pillar 5: Deliberate Transitions and Spatial Continuity

Match transitions to the physical world (whip-pan camera dives, vertical tracks, light reveals) and preserve spatial context across beats.

## Pillar 6: Visual Hierarchy and Contrast Discipline

Guide attention with directional light, dimmed inactive elements, and crisp intentional typography (`font-family` explicitly set on `<svg id="reel">`).

## HTML-Preview-First & Visual QC Gate

Always deliver an interactive HTML preview first (with Play, Mute, Scrubber, and Safe zones toggle) and visually inspect key sample frames via `tools/render_svg_local.py --samples` before running any full MP4 render (only render MP4 when the user asks).
