---
name: kinetic-parable-shorts
description: Production playbook for stickman videos and viral 9:16 animated parable Shorts modeled on @SimplyAnimatedVisuals (thick-outlined 2.5D multi-segment capsule puppets, continuous underground-cutaway "iceberg" camera, biomechanical physics, diegetic SFX + rising score), Luminous Silhouette parallax runners, and doorlessai/stickman-video-director directing rules (no static holds > 2.5s, 5-stage high-completion script flow, frozen character contract, semantic animated captions). Use strictly for stickman videos, visual storytelling shorts, motivational/life-lesson parables, or contrast-driven viral animations.
---
# Kinetic Parable & Stickman Shorts Playbook

Use this skill **strictly for stickman videos, 2.5D survival/cutaway parables, and visual contrast Shorts** (25–48 seconds, 9:16 vertical). Do NOT apply these stickman visual/typography choices to ChintaBox Bengali math/ICT mascot reels or other video types.

## Universal Shared Engine (`engine/stickman-engine.js` + `templates/starter.html`) — Zero Drift, Zero Creative Barriers

To guarantee 100% consistent rendering across **Antigravity, Gemini App, and every AI coding agent** without ever limiting creativity:
- **Start every new Short from `kinetic-parable-shorts/templates/starter.html`** and copy `engine/stickman-engine.js` + `assets/the-better-you-logo.png` (`brand-logo.png`) into the project folder.
- **Use `window.StickmanEngine` for all fragile universal primitives** instead of rewriting them from scratch:
  - `drawPuppet(container, pose)` — faceless 2.5D multi-segment capsule puppet with depth shading, grounded shadow, optional `goldMode`/`dimMode`/`rimColor`/`apron`/`tie`, PLUS open callbacks (`onTorso`, `onHead`, `onFrontLeg`, `onHeldProp`) for any story-specific outfit or prop.
  - `drawReactionIcon(parent, kind, x, y, op, scale)` — minimalist faceless icons (`'!'`, `'?'`, `'sweat'`, `'teardrop'`, `'anger'`, `'heart'`, `'sparkle'`, `'breath'`).
  - `buildSubChunks(specs)` + `renderSubtitles(layer, chunks, t, suppress)` — fixed-slot pre-centered `Helvetica Neue` Bold subtitles with calibrated spacing (`SPACE = 16px`) and borderless yellow highlight pills.
  - `renderTalkingCloud(layer, clouds, t)` — anti-blank speech bubbles (`stern`, `warm`, `urgent`, `angry`, `gold`); returns `true` while active so you pass `hasCloud || hasClosing` as `suppress` to `renderSubtitles`.
  - `renderTopTitle(t, chapters)`, `renderClosingPunchline(t, startT, line1, line2)`, `renderTransitionVeil(t, cutTimes)`, `evalCam(keys, t)`, `applyCam(worldEl, fx, fy, s, sx, sy)`, `initPreview(totalDuration, onFrame)`.
- **100% Open Creative Stage (`#scenesRoot`):** The engine NEVER restricts your scenes, camera choreography, custom props, animals, vehicles, weather, lighting, or **Symbolic Dark-Void Metaphor Cutaways ("Logic Screens")** — write 100% of your unique story art inside `reel.js` targeting `#scenesRoot`.

## Core Visual Design System (Distilled from `@SimplyAnimatedVisuals` & `stickman-video-director`)

Choose one of these two proven high-craft stickman aesthetics depending on the setting:

### Style A — Thick-Outlined 2.5D Multi-Segment Puppet (`@SimplyAnimatedVisuals` Studio Standard — Default for Rooms, Cutaways & Survival Parables)
- **Articulated Multi-Segment Capsule Puppet (NOT thin 8px white lines):**
  - Render every body part — **head, neck, tapered torso capsule, upper arm, forearm, thigh, shin, and flat L-shaped rounded foot** — as a distinct solid-filled vector segment with a crisp thick dark charcoal outline (`#12151c`, `stroke-width: 4.5–6px`) and **visible joint separation lines** (hip crease, shoulder cap, knee/elbow bends).
  - **Depth Shading Between Limbs:** Shade far/back limbs slightly cooler/darker (`#b8c0cc`) than near/front limbs (`#f4f6fa`–`#ffffff`) so running, squatting, boxing, and climbing silhouettes read instantly without tangling.
  - **Spotlight Value-Isolation:** Render the hero inside the active light cone as bright crisp white (`#ffffff`), while unlit rivals, crowds, or mocking bystanders in the shadows drop to muted dark grey (`#6f7682`–`#949ca8`). Switching off rivals' spotlights is a high-impact visual pivot before a camera dive.
  - **Scene-Matched Lighting & Rim Highlights:** Cool night scenes pair cold-white figures with restrained cyan/moonlight rim highlights; warm scenes pair soft-white figures with restrained amber tungsten rim light.
- **Detailed Illustrated 2.5D Rooms & Subterranean Cutaways:**
  - Every prop (podiums, stage curtains, barbell rack, treadmill with red LED clock, wooden crates, ladders between chambers, plaster leg cast & crutches, swinging red heavy bag, pull-up bar, corkboard, hanging bulb) gets crisp dark illustrated outlines (`#14171f`, `1.5–2.5px`) and grounded cast shadows.
  - **Rounded-Corner Subterranean Cutaway Chambers:** Carve underground rooms out of dark cross-section earth with subtle horizontal strata lines, rounded chamber corners, alternating vertical ladders, and contrasting room lighting (alternating warm hanging bulbs and cool fluorescent tubes/moonlight) so each chamber feels distinct as the camera whips through.
  - **Heavy Top & Bottom Atmospheric Vignette:** Fade the top (`y = 0..380`) and bottom (`y = 1420..1920`) smoothly into deep dark shadow when using titles or subtitles, so the central illuminated room pops and floating typography reads cleanly with zero boxes.

### Style B — Luminous Silhouette Runner (Outdoor, City & Journey Parallax Parables)
- **Parallax Twilight World:** Multi-layered dark-indigo sky with stars -> silhouetted skyscrapers with lit windows -> midground houses with warm glowing windows -> picket fence -> lawn + road signs (`3 MI`) -> perspective sidewalk with expansion seams and asphalt road.
- **Streetlamp Volumetric Cones:** Overhead streetlamps with soft radial halos and translucent downward cones.
- **Articulated Luminous Runner:** Crisp white 2-bone silhouette stickman with a soft white outer rim halo, flying sweat droplets, tiny floating tag directly above the head (`6%`), and grounded elliptical shadow.

## Motivational Storytelling & Scriptwriting Engine (Single-Man + Comparison)

Use the dedicated helper `stickman-skills/helpers/motivational-shorts-scriptwriter/SKILL.md` to craft high-retention stories before animating:
- **First 3 Seconds = Everything:** Open immediately on a visual paradox, contrast, or counter-intuitive hook (`0–3s`). Never waste seconds on greetings or setup.
- **One Central Idea + Rhythmic Short Sentences:** Prove exactly one emotional truth in short spoken clauses (5–11 words) with strategic `0.5–0.8s` silence beats before pivots and impacts.
- **Show-Don't-Tell Physical Lock:** Every VO line must drive a visible physical action, prop reveal, or split-screen divergence—never abstract preaching over idle frames.
- **Single-Man Parable Engines:** *Hidden Burden / Subtraction* (dropping weights), *Iceberg / Unseen Reps* (underground compounding), *Wrong Door / Leverage* (strategy shift), *Three Feet From Gold* (quitting threshold).
- **Comparison (Two-Man / Split-Screen) Engines:** *Easy Now vs. Hard Later* (path inversion), *Fast Start vs. Never Stops* (talent vs. consistency), *Same Storm, Two Reactions* (excuses vs. ownership), *Chasing 5 Doors vs. Breaking 1* (noise vs. focus).
- **Emotional Reframe Ending (No Talking-Head CTAs):** Close on a memorable 2-line visual + verbal punchline that triggers organic saves and replays—put any engagement prompt/hashtags only in the accompanying posting caption, never inside the video.
- **Script Blueprint Hygiene:** Draft timestamped blocks (`[00:00-00:03]`, etc.), voice pacing cues, 2 alternative 3-second hooks, and a ready-to-post caption/hashtag block when planning a new Short.

## Directing Discipline (Adopted from `doorlessai/stickman-video-director` + Studio Audit Upgrades)

- **No Static Hold Longer Than `2.5s`:** Keep every principal frame moving. Never leave the stickman idle—drive every beat with concrete physical actions (leaping, gripping, releasing, reacting, opening doors, pushing, climbing, kneeling, lifting) broken into active sub-beats (`[0–3s]`, `[3–7s]`, `[7–10s]`).
- **Symbolic Dark-Void Metaphor Cutaway ("Logic Screen" — MANDATORY):**
  - Include **1 dedicated 4–6s Symbolic Dark-Void Focus Cutaway** near the climax/moral on a stark `#06080f` spotlight canvas that strips away the entire noisy background and focuses 100% of the viewer's emotion on **ONE central visual truth** (massive dark negative space, slow reverent camera push-in `1.0x → 1.12x`, subtle radial glow + floating dust motes).
  - **Auto-Select by Story Emotion (NEVER Repeat the Same Cliché Every Video):** Automatically match the Dark-Void treatment to the story's core feeling:
    1. **Warm Human-Connection Spotlight** *(use for loyalty, empathy, sacrifice, family, forgiveness, love)*: Strip the world to a single thin golden horizon line, switch characters to luminous `goldMode: true`, center a warm amber halo + slow concentric pulse rings on **one iconic physical contact point** (clasped hands, an embrace, a hand lifting another, matching scars/braces), and optionally strike through ONE muted false label above it (`~~MISTAKE~~`, `~~BROKEN~~`) when the story flips a judgment.
    2. **Visceral Impact / Scar Metaphor** *(use for anger, regret, harsh words, betrayal, warning parables)*: Center a stark crimson/cold-white spotlight on **one unmistakable symbolic action** (e.g., a glowing blade leaving a permanent scar, shattered glass that never un-cracks, a shadow growing taller than the speaker).
    3. **Transformation / Scale Shift** *(use for grit, failure, patience, time, perspective parables)*: Show **one bold physical metamorphosis** in the dark void (e.g., crushing grey slabs flipping into a glowing golden staircase, coins dissolving into falling hourglass sand, a heavy anchor transforming into a lantern).
  - **No Lone Generic Icons for the Main Climax:** A single small abstract outline icon floating alone (e.g., a lone cracked crown `WINNING`, a tiny trophy, a bare lightbulb, or a generic heart) is **too cold to carry the main 4–6s climax by itself**. Use abstract icons only as brief `1.5–2.0s` mid-story contrast flashes (*"it's not about winning..."*) or as a secondary accent *paired alongside* the human/story centerpiece — the main climax focus must always feature **story-specific human figures, gestures, or concrete physical metaphors** at full hero scale.
  - **STRICT ZERO-UI-SLOP RULE:** Never build SaaS dashboard tables (`ATTEMPTS | DROPS`), calendar app widgets, horizontal loading bars (`FOCUS & GRIT 91%`), or 2-column info cards (`SICK HUSBAND | 8 MOUTHS`). Show pure illustrated scenes and pure symbolic visual metaphors!
- **Dynamic Beat-Driven Zoom Choreography (MANDATORY IN EVERY SCENE):** Never park the camera at a flat `1.0x–1.15x` scale across an act or scene. Every narrative beat must breathe with purposeful zoom changes spanning **`0.60x` to `1.82x`**:
  - **Establishing Wide -> Push-In (`0.78x -> 1.25x`):** Open wide to establish scale/environment, then push in onto the hero's struggle.
  - **Tight Emotional / Detail Close-Ups (`1.50x -> 1.82x`):** Zoom deep into key props, labels, hands gripping/unbuckling, a revealed leg brace, or facial/posture strain when the VO or story emphasizes a specific detail.
  - **Action Anticipation & Impact Zoom Punches (`1.10x -> 1.38x`):** Push in subtly on crouches and punch in with camera shake on heavy slams, landings, or breakthroughs.
  - **Sweeping Pull-Out Reveals (`1.65x -> 0.85x` mid-story, `1.25x -> 0.60x` finale):** Pull wide at obstacle reveals and end on a grand continuous zoom-out that re-contextualizes the entire journey.
- **Native 9:16 Vertical Staging:** Stage with depth, stacked vertical motion, and vertical reveals (shaft dives, climbing through ceilings, zoom-out icebergs)—never just cropping a wide shot.
- **Faceless Stickman Contract & Listener Reaction Icons (STRICT):** Our stickmen have **NO FACES** (sleek minimalist white heads — zero eyes, zero mouths, zero cartoon facial features). Communicate listener reactions and emotions purely through **body posture** (head drop, shoulder slump, kneeling, recoil) + **short minimalist diegetic icons** floating cleanly near the character (`!`, `?`, teardrop, sweat drop, red anger sparks, golden heart/sparkle, calm blue exhale mist).
- **Frozen Character Contract & High-Craft Props:** Lock proportions, line weights, and silhouette identity across every scene (no morphing limbs or arm-through-torso clipping), and give every key prop real illustrated detail (wood grain, metallic highlights, leather straps, warm light cones, grounded contact shadows—never flat bare geometric boxes).
- **Tight Runtime Discipline (`35–48s`):** Open with an immediate 3-second visual+verbal hook (zero slow fairy-tale setup) and keep total runtime tight (`35–48s`, never drifting to sluggish `52–55s` pacing).

## Signature Camera Architecture — Continuous "Iceberg" Cutaway Camera (Modeled on *"What It Took to Get Here?"*)

For high-retention visual storytelling without voiceover, use **one unbroken 2D world-space camera** (`<g id="world" transform="translate(...) scale(...)">`) instead of hard cuts:
1. **Surface Hook & Spotlight Isolation (0–8s):** Open on the visible public outcome (e.g., stepping onto a `#3` bronze podium or `#1` trophy stage). Switch OFF surrounding spotlights so rivals fade to dark grey and ONLY the hero stays lit.
2. **Vertical Shaft Dive:** Crack open a vertical ladder shaft directly beneath the hero with small crumbling stone/dust particles, then glide the camera smoothly down underground.
3. **Serpentine Whip-Pan S-Curve Traversal (8–24s):** Whip-pan horizontally and vertically between 5–7 distinct rounded-corner struggle chambers connected by ladders. Apply **subtle directional SVG motion blur** (`feGaussianBlur stdDeviation="10,0"` on horizontal pans, `"0,10"` on vertical dives) proportional to camera velocity so fast moves feel genuinely kinetic and cinematic.
4. **Massive Continuous Zoom-Out Payoff (24–35s):** Pull the camera smoothly all the way out (`scale: 1.0 -> 0.27`) to reveal the **entire multi-story underground grid of 12–16+ simultaneously looping struggle rooms** stacked directly beneath the tiny surface podium/outcome.

## Biomechanical Stickman Physics & Blocking Standards

Never animate stiff robotic rotations. Drive every movement from **center of gravity (CoG), weight transfer, natural grips/releases, and secondary reaction**:
- **Squats & Deadlifts:** Hips hinge backward as knees flex so the barbell stays vertically over midfoot; spine maintains rigid incline; subtle shoulder strain near bottom dead-center.
- **Treadmill / Running Cycle:** Torso leans forward `12–18°`, rear heel lifts airborne on push-off, opposite arms pump with bent elbows, and tiny sweat streaks fly backward off the head.
- **Push-Ups & Floor Recovery:** Rigid straight-line plank from shoulders through hips to flexed ankles; elbows flare cleanly as chest nears mat; slow emotional recovery goes from collapsed on hands & knees (tiny falling tears) -> pause -> deliberate push-up to standing.
- **Boxing & Prop Recoil:** Tight defensive guard, hip-driven jab extension into heavy bag; bag swings on a damped pendulum (`sin(t) * exp(-d*t)`) on impact with brief white motion-impact arcs.
- **Pull-Ups & Climbing:** Hands lock strictly onto bar/ladder rungs (solve IK from locked hand anchor back to shoulder so hands never slip); knees tuck cleanly as chin clears bar.
- **Real Contact, Weight & Tool Precision:** Hands plant directly on crate faces while pushing (with floor dust puffs); two-handed knee-bend lifts carry crates with reduced ground shadows; crouch -> parabolic gravity jump (`4 * u * (1 - u) * height`) -> knee-bend landing compression; exact hand-to-tool-tip coordinates with zero floating gaps.
- **Hazard Clipping Discipline:** Clip moving hydraulic walls, rising water, or debris cleanly to chamber bounds (`<clipPath>`) so nothing clips skylights, lamps, or upper cutaway levels.

## Stickman Typography, Subtitles & Safe-Zone Rules (ZERO Progress Bars, ZERO Slop Boxes)

Top-performing stickman Shorts **never** clutter the bottom with progress bars or wrap titles/dialogue in floating UI pills, SaaS cards, left-accent boxes, or decorative hairlines:

- **No Bottom Progress Bars:** Do not add bottom chapter progress tracks or segmented bars on stickman Shorts—keep the lower safe zone clean for live subtitles (when narrated) or unobstructed artwork (when silent).
- **Measured YouTube Shorts Blocked Zones (`1080 × 1920` — NEVER place text, logos, or key action here):**
  - **Top-Right (`x = 840..1080, y = 0..160`):** Search & `...` menu buttons.
  - **Right Action Column (`x = 900..1080, y = 1020..1920`):** Like, Comment, Bookmark, Share, Remix, Audio thumbnail.
  - **Bottom Channel & Title Bar (`x = 0..860, y = 1580..1920`):** Channel avatar (`@handle` head starts `y ≈ 1605`), `Subscribe` pill, and title text.
- **Official Channel Logo Placement (*The Better You*):** Copy `stickman-skills/assets/the-better-you-logo.png` into each project as `brand-logo.png` and place it in the **bottom-left safe zone directly above the YouTube Shorts channel head**: `<image id="brandLogo" href="brand-logo.png" x="36" y="1468" width="144" height="119" opacity="0.50" preserveAspectRatio="xMidYMid meet" pointer-events="none"/>` (`x = 36..180, y = 1468..1587`, staying strictly above the channel avatar and strictly left of centered subtitles).
- **Live Word-by-Word Slide-Up Subtitles (Mandatory for Narrated Stickman Shorts — see `docs/subtitle-rules-en.md` & `tools/sync_captions.py`):**
  - **English Sans-Serif Font & Calibrated Word Spacing:** `'Helvetica Neue', Helvetica, Arial, sans-serif`, `48px`, `font-weight: 700` (normal) / `800` (keyword pill) with calibrated per-character width metrics (`ilIj!.,':;` = `0.30`, `tfr` = `0.40`, lowercase = `0.575`, uppercase = `0.68`, `mwMW—` = `0.86`, `SPACE = 16px`) so word spacing is crisp and natural with zero abnormal gaps.
  - **Fixed-Slot Pre-Centered Row Layout (CRITICAL — Exact `reels/` Style):** Compute each line's `fullLineW` from **all words in that line** and pre-center `startX = 540 - fullLineW / 2` from frame 1 so every word keeps a **fixed, permanent X-coordinate** and slides up cleanly in place—**never** recompute `lineW` from only visible words (which causes earlier words to jump/shift left as new words appear!).
  - **Placement & Width Lock:** Centered at `x = 540`, `y = 1455` (single line) or `y = 1418 / 1486` (2 lines) over a soft bottom gradient scrim, with **strict `maxLineW = 685–700px` auto-fit scaling (`x = 190..890`)** so lines never touch the right `Share/Bookmark` column (`x >= 900`) or the bottom-left logo (`x <= 180`).
  - **Normal Words:** Warm white `#FAF7F2` with subtle dark outline (`#0E1018`, `stroke-width: 7px`, `paint-order: stroke fill`) and soft drop shadow.
  - **Yellow Keyword Box (`#FFE047 → #FFD026`, `rx = 16`, `height = 64–68px`, `pad = 16–20px`, `#111111` text, NO dark border stroke):** Apply **ONLY to 1 major emphasis word (or tight 2-word phrase)** per caption chunk—never box every word, and never use a yellow box in the top title.
  - **Slide-Up Word-by-Word Entry (`0.20s easeOutCubic`):** Never show unspoken words ahead of the voice. Each word slides up individually **in its fixed slot** (`translateY(+24px) → 0`, `opacity: 0 → 1`, normal `scale(0.94 → 1.0)`, yellow keyword `scale(0.90 → 1.04)`) at its exact voiceover onset time measured via `tools/sync_captions.py`, with a crisp `0.14s` fade-out at chunk end.
  - **Visual-Quantity & Story Sync:** Always sync visible props, counts, and numbers to the exact spoken word (e.g., show 1 nail on *"hammer a nail"*, multiply to 37 on *"thirty-seven nails"*), and weave concrete visual time/progress props plus a visceral pattern-interrupt **Symbolic Dark-Void Metaphor Cutaway** (e.g., verbal knife scar, crushing slabs turning into golden stairs, matching golden empathy rings).
- **Visual-First Option (Zero Title / Zero VO):** For pure Simply Animated continuous-camera parables, omit top titles and narration entirely—let lighting, camera dives, and biomechanics tell 100% of the story, using at most a single tilted bold diegetic reaction (`HA HA HA`).
- **True Canvas Centering (`x = 540`) Inside Universal Safe Zone:** Whenever titles or closing punchlines ARE used, center them dead-center at `x = 540` with horizontal span inside `x = 180..900` (vertical `y = 270..1450`).
- **Top Section Title — Theme 3 Editorial Rule · Boxless (UPGRADED — Never a Boring Plain All-Caps Line):**
  - **Eyebrow Kicker (`y = 276`):** `23px`, `font-weight: 700`, `letter-spacing: 4`, tracked uppercase in soft teal (`#5EEAD4`) or warm amber (`#FDE68A`) with `4.5px` dark stroke (e.g., `STORY OF EMPATHY · PART 01`, `THE HIDDEN TRUTH`).
  - **Main Display Headline (`y = 336`):** `'Avenir Next Condensed', 'Helvetica Neue', Arial, sans-serif`, `60px`, `font-weight: 800`, title-case pure white (`#FFFFFF`) with `7.5px` dark outer stroke (`paint-order: stroke fill`)—no pill, no box.
  - **Animated Accent Underline Rule (`y = 362`):** Centered horizontal bar (`width: 136px`, `height: 6px`, `rx: 3`, `#2DD4BF` teal or `#F59E0B` amber) expanding `scaleX(0 → 1)` as the header gently slides down (`translateY(-14px → 0)`) on each scene transition.
- **Character Conversations — Talking Clouds + Speaker Zoom (MANDATORY, ZERO BLANK CLOUDS):** Whenever characters speak in conversation, display their spoken words inside an expressive **talking cloud (speech bubble)** with a pointer tail aimed directly at the speaker (soft puffy cloud for normal/warm speech, jagged crimson cloud for shouting/anger), smoothly **zoom the camera (`~1.30x–1.42x`) onto the speaking character/subject** during their line, and **hide/suppress bottom subtitles** for the duration of the spoken dialogue so the screen stays focused and uncluttered.
  - **Anti-Blank Cloud Rule (CRITICAL):** Never render an empty or mostly blank white cloud waiting for words! Start the cloud on the exact first spoken word, keep spoken words bold and upcoming words softly pre-visible inside the cloud (or fit cloud width smoothly) so every frame of the cloud looks intentional and readable—and keep clouds strictly inside `x = 170..895, y = 370..1080` clear of both the top chapter stamp and character heads.
  - Reserve bottom subtitles strictly for narration, balance 2-line chunks so single orphan words (`"so"`, `"was"`, `"The"`) never sit alone on line 2, and keep short exit fade (`0.14s`) so dim grey ghost words never linger.
- **Zero-Collision Framing & Node Renderer Compatibility (CRITICAL):**
  - Keep top chapter stamps (`y = 308–322`) strictly clear of tall character heads and floating counters; keep every world-space text label (`screenX = 540 + (wx - fx)*s`) strictly inside `x = 185..895` with zero edge clipping or characters overlapping text.
  - Always clear dynamic SVG groups with `node.innerHTML = ''` and expose `window.setTime = setTime` so `tools/render_svg_local.py` matches Chrome 1:1.
- **Very Simple, Everyday Script Words (MANDATORY):** Write every script in easy, natural, everyday English — avoid stiff, formal, or fancy vocabulary so viewers stay hooked and never get annoyed by the narration.
- **Single-Take Consistent Voice (MANDATORY):** Always pass the entire 35–55s Short script as **one single paragraph (zero blank lines)** in a single `gen_voice_gemini.py` call so the same actor, vocal tone, and style stay 100% consistent from start to finish — never chunk into separate paragraph API calls or splice a different voice clip onto the ending.
- **Smooth Scene Transitions (MANDATORY):** Never hard-cut abruptly between scenes or into the ending advice. Apply a smooth cinematic transition (`0.26–0.34s` dip-to-dark veil or soft crossfade + eased camera settle) across every scene boundary so the entire reel flows seamlessly.
- **Balanced, Concise Ending Advice (MANDATORY):** Deliver the final advice in the exact same continuous voice and natural balanced pace as the rest of the story — skip long filler intros like *"So here is what this story really teaches us."* Keep the advice tight (~4–5.5s, 2 short everyday sentences in simple words) over a steady visual tied directly to the story, ending cleanly ~1s after the final word.

## Audio, SFX & Rising Music Strategy for Stickman Shorts

- **Silent-Storytelling / Pure-Visual Parables (Simply Animated Iceberg Style — Zero VO):**
  - **Diegetic Room-by-Room SFX:** Sync crisp foley to every visual beat and whip-pan (footsteps, spotlight switch-off, stone crumble, whip-pan whooshes, barbell clank, treadmill cadence, mocking laughter, leather punch + bag chain, pull-up exhale, quiet room tone).
  - **Rising Cinematic Score:** Start sparse and moody -> layer pulsing tension through whip-pans -> dip briefly on the breakdown beat -> swell to an anthemic peak on the massive zoom-out reveal.
- **Narrative Parables (Single-Hero Story With VO):** Mix a mastered `audio_master.mp3` playable in the HTML preview combining cinematic Voiceover (Gemini 3.8 Flash TTS, `-14 LUFS`), continuous ambient BG score, frame-synced studio SFX, and word-by-word subtitles.
- **Split-Screen Comparison Shorts:** Can remain zero-VO / sound-optional (music + synced SFX only) OR narrated with tight split-screen contrast beats.

## The 6 Proven Viral Archetypes

1. **Split-Screen Atmospheric Parable (Top/Bottom Contrast)**
2. **Multi-Chapter Minimalist Stick-Figure Micro-Parables (4-Beat Anthology)**
3. **2.5D Survival / Cutaway Simulation (`@SimplyAnimatedVisuals` Style)**
4. **Continuous-Camera Cinematic Parable (Sisyphus Arc)**
5. **Vertical Left/Right Split-Screen Time-Lapse (Environmental Storytelling + Twist)**
6. **Continuous Underground-Cutaway "Iceberg" Reveal (Surface Outcome -> Spotlight Isolation -> Whip-Pan Struggle Labyrinth -> Massive Multi-Room Zoom-Out)**

## Packaging & Delivery Checklist
- Always deliver an interactive HTML preview first (quiet dark browser controls, Safe zones toggle) without auto-rendering MP4.
- Always include an executable double-clickable `render.command` (`chmod +x`) inside the project folder wired to the latest `tools/render_svg_local.py` with automatic `audio_master.mp3` detection.
- Always visually inspect 3–6 sample frames (`tools/render_svg_local.py --samples`) before finishing and delete temporary PNGs afterward.
