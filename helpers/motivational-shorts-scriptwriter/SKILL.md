---
name: motivational-shorts-scriptwriter
description: Upgraded short-form scriptwriting and scene-breaking engine for 2D/2.5D motivational stickman Shorts (both Single-Man Parables and Two-Person Comparison Shorts). Covers rewriting raw fables into 3-second paradox hooks, simple everyday English, 2-3 talking-cloud dialogue beats, single-take VO formatting, deep visual-metaphor thinking, and scene-by-scene storyboarding.
author: Tanvir Fuad Sunny (@nobitaaa565)
homepage: https://github.com/nobitaaa565
license: MIT
---
# Motivational Stickman Shorts Scriptwriter & Scene-Breaking Engine

Engineered specifically for **high-retention 35–46 second motivational stickman Shorts** — supporting both **Single-Man Parables** and **Comparison (Split-Screen / Two-Runner) Shorts**.

---

## 1. The 6 Non-Negotiable Storytelling Laws

1. **The First 3 Seconds Decide Everything (Visual + Verbal Paradox Hook):** Open immediately on a visual contrast, tension, or counter-intuitive action (`0.0–3.5s`). **Never** open with slow fairy-tale setup (*"There once was a little boy..."*, *"One day, a man went to..."*).
   - *Weak:* "A boy went to a pet store to buy a puppy. Four were priced at $50."
   - *Strong:* "Four healthy puppies sat together for fifty dollars—yet the little boy walked straight past them, to the one sitting alone in the dark corner."
2. **Simple, Everyday Spoken English:** Use warm, natural, everyday words (`110–130 words` total for `36–46s`). Cut stiff, formal, or literary phrasing so it sounds like a real human telling a gripping story.
3. **Show-Don't-Tell Physical Lock:** Every spoken clause must drive a visible physical action, prop reveal, or emotional posture change—zero abstract lecturing over idle frames.
4. **Weave 2–3 Crisp Spoken Character Quotes (for Talking Clouds + Speaker Zoom):** Turn key emotional turns into short, punchy direct quotes (e.g., *"Don't buy that one. He's missing a leg."*, *"Why pay full price for a broken puppy?"*, *"Because I know how he feels."*) so the video shifts dynamically between narration and intimate speaker close-ups.
5. **Rhythm & Strategic Pauses:** Write in short spoken clauses (`5–11 words`). Use em-dashes (`—`) and brief pauses right before twists (`"Slowly, the boy lifted his pant leg—"`) so the viewer feels the emotional weight.
6. **2-Line Emotional Reframe Over Cheesy CTAs:** Never end with *"Like and subscribe!"* Close on a crisp 2-line everyday truth (e.g., *"The world sees what's missing. Real empathy sees who's worth it."*) that triggers organic saves and shares. Put hashtags/CTAs only in the posting caption.

---

## 2. How to Rewrite Any Raw Story or Fable (5-Step Distillation)

When given a long raw story (200–400 words), **never read it word-for-word**. Rewrite it through this 5-step filter:
1. **Find the Emotional Twist & Core Truth:** Identify the exact moment that flips the viewer's understanding (e.g., lifting the pant leg to reveal the steel brace; kneeling to point at the 37 permanent holes).
2. **Compress Exposition Into a 3-Second Visual Paradox:** Fold the setup directly into the opening sentence so the viewer immediately asks *"Wait—why?"*
3. **Cut Redundant Sub-Steps:** Remove filler logistics (e.g., running home to ask mom for $30 extra) unless they carry visual drama; replace with one bold visual gesture (*"Right then, the boy emptied his pocket—putting all fifty dollars on the counter."*).
4. **Keep 2–3 High-Emotion Direct Quotes:** Convert indirect speech (*"the owner asked why he would pay..."*) into live spoken quotes for expressive talking clouds.
5. **Lock Single-Take `vo_script.txt` (Zero Blank Lines):** Format the final `vo_script.txt` as **one single continuous paragraph (zero blank lines)** (`110–130 words`) so `tools/gen_voice_gemini.py --voice Puck` generates the entire Short in **one single take** with 100% consistent vocal tone and actor identity from start to finish.

---

## 3. How to Break the Story Into Scenes & Think Deeply for Visuals

Before writing any HTML/SVG/JS, break the script into **4–5 visual scenes (2–3 distinct physical 2.5D locations + 1 Symbolic Dark-Void Metaphor Cutaway + wide finale)** and answer these **5 Deep Visual Director Questions**:

1. **Spatial & Lighting Contrast (Tell the Conflict Before a Word Is Read):**
   - How do warm vs. cold light cones immediately separate the two worlds? *(e.g., warm tungsten spotlight over 4 healthy puppies vs. dim cool shadowed alcove over 1 lone 3-legged puppy; dark twilight backyard → golden sunrise → stark cold twilight on the scars).*
2. **Hero Props & Tiny Illustrated Details (Never Bare Geometric Boxes):**
   - Pick 2–3 signature props and design them with real tactile craft: cedar wood grain & knots, vintage brass cash register, riveted steel & dark-leather leg brace with metallic specular glint, flying cedar splinters, hanging wooden `$50 EACH` sign.
3. **Biomechanical Emotion (Make Posture Sell the Feeling):**
   - Replace generic standing poses with human body language: kneeling on one knee, slow head drop in shame/realization, fist-shaking rage with red sparks, calm blue exhale mist, comforting arm on a shoulder, puppy tail wag + hop + cheek lick + heart spark.
4. **The Separate "Logic Screen" (Symbolic Dark-Void Metaphor Cutaway — MANDATORY):**
   - Ask: *"What invisible psychological truth sits underneath this literal scene?"*
   - Cut cleanly (`0.28s` dip-to-dark veil) into a **stark dark-void spotlight canvas (`#06080f`)** for `4–6s` to visualize that pure logic using **1–2 luminous vector symbols** (NEVER SaaS dashboard cards, tables, or progress bars!):
     - *Anger/Words:* White silhouette + `ANGER` knife stabbing & pulling out → glowing red X-scar.
     - *Empathy/Worth:* `"BROKEN"` cracking into `PRICELESS` while glowing golden silhouettes of the boy (brace pulse) & 3-legged puppy (leg pulse) send interlocking golden rings forming one radiant heart.
     - *Resilience:* Falling dirt turning into glowing golden steps (`REJECTION`, `FAILURE`, `DOUBT`).
     - *Time vs. Money:* Dimmed `$20` bill (`COMES BACK`) vs. luminous golden hourglass (`NEVER DOES`).
5. **Camera Emotion Curve (`0.60x–1.84x` Inside Every Scene):**
   - Open wide (`0.78x–0.85x`) → push in on action (`1.18x–1.30x`) → speaker zoom on talking clouds (`1.34x–1.42x`) → **tight macro close-up on the twist (`1.68x–1.84x`)** → sweeping grand pull-out (`0.60x–0.66x`) at the finale.

---

## 4. Proven Motivational Story Engines

- **Single-Man / Heartfelt Parables:** *The Hidden Burden* (dropping weights), *The Iceberg / Unseen Reps* (underground compounding), *The Hidden Twist / Empathy* (unexpected reveal flipping judgment), *Visible Scars / Consequences* (permanent impact of anger/choices), *Three Feet From Gold* (quitting threshold).
- **Two-Man / Comparison Shorts:** *Easy Now vs. Hard Later* (path inversion), *Fast Start vs. Never Stops* (talent vs. consistency), *Same Storm, Two Reactions* (excuses vs. ownership), *Chasing 5 Doors vs. Breaking 1* (noise vs. focus).

---

## 5. Standard Pre-Production Blueprint (`script.md`)

Before coding `index.html` and `reel.js`, write `script.md` with:
1. **Gate-1 Multi-Scene Storyboard Table** (Beat | Spoken Idea | Visual Location | Hero Props & Deep Visual Logic | Camera Zoom Range).
2. **Final Single-Take `vo_script.txt`** (`110–130 words`, 1 continuous paragraph, zero blank lines, everyday English, 2–3 crisp dialogue quotes).
3. **2 Alternative 3-Second Hooks** so the strongest opener is chosen before TTS generation.
4. **Ready-to-Post Caption & 5–7 Hashtags** (all CTAs stay in the caption, never inside the video).
