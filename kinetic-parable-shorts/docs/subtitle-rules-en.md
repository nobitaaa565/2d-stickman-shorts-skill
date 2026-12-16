---
trigger: model_decision
description: Apply the finalized Live Word-by-Word Yellow-Box Subtitle style (English Sans-Serif) whenever building or updating narrated 9:16 2D stickman Shorts.
---

# English Live Subtitle Rules (9:16 Stickman Shorts)

Adapted from the Reel Production Studio live subtitle system into clean **English sans-serif** for 2D/2.5D stickman parables and motivational Shorts.

- **Color Separation Rule:** Bright yellow (`#FFE047 → #FFD026`) belongs **exclusively** to the bottom live subtitle keyword highlight. **Never** put a yellow pill or box in the top title or chapter stamp.
- **Font Family (English Sans-Serif):** `'Inter', 'Plus Jakarta Sans', 'SF Pro Display', 'Helvetica Neue', Helvetica, Arial, sans-serif`

---

## 1. Bottom Subtitles — Live Word-by-Word Slide-Up + Yellow Keyword Box

- **Placement (`1080×1920` stage):** Bottom safe zone centered at `x = 540`, single line at `y = 1455` or 2 lines at `y = 1418 / 1488` (cleanly above YouTube Shorts / Reels / Facebook Reels UI chrome), over a soft bottom gradient scrim (`y = 1320` to `1920`: `rgba(10,12,20,0)` → `rgba(10,12,20,0.58)` → `rgba(10,12,20,0.86)`).
- **Normal Words:**
  - Fill: `#FAF7F2` (pure warm white), `font-size: 48–52px`, `font-weight: 700`
  - Subtle dark outline: `stroke: #0E1018`, `stroke-width: 7px` (visually ~3.5px outer edge with `paint-order: stroke fill`), `stroke-linejoin: round`
  - Soft drop shadow: `0 4px 12px rgba(0, 0, 0, 0.72)`
- **Highlighted Major Keyword (ONLY 1 major word or tight 2-word phrase per caption chunk — never box every word):**
  - Rounded pill background: `linear-gradient(180deg, #FFE047 0%, #FFD026 100%)`, `rx = 16`, horizontal padding `20–24px`, height `68–70px`, **no dark border stroke**, soft drop shadow `0 6px 18px rgba(0, 0, 0, 0.38)`
  - Text color: `#111111`, `font-weight: 800`, **no text stroke**, subtle emphasis pop `scale(0.88 → 1.03)`
- **Live Word-by-Word Slide-Up Animation (Required — never show unspoken words ahead of the voice):**
  - Each word enters individually from below as it is spoken:
    - Normal word: `translateY(+26px) scale(0.94)` → `translateY(0) scale(1.00)`, `opacity: 0 → 1`
    - Highlighted major word: `translateY(+26px) scale(0.88)` → `translateY(0) scale(1.03)`, `opacity: 0 → 1`
    - Duration: `~0.24s` using `easeOutCubic` (`1 - (1 - u)^3`)
  - Smooth chunk exit fade: fade opacity out over the final `0.22s` of each caption chunk.
  - Keep max 2 balanced centered lines per caption chunk (`4–8 words` total) and center visible spoken words cleanly around `x = 540`.

---

## 2. Exact 10ms Acoustic Voiceover Sync (`tools/sync_captions.py`)

Never guess subtitle timestamps by hand or omit spoken words from the captions.

1. Measure exact speech-island start/end times from the mastered voiceover using `tools/sync_captions.py` (10ms RMS energy detection via `ffmpeg` + `numpy`).
2. Keep every spoken word verbatim in the caption chunks, marking only the major emphasis word(s) with `[word]` brackets (e.g., `"Day one: [thirty-seven] nails."`).
3. Distribute per-word `t0` reveal times proportionally to English syllable/character weight (plus punctuation pauses for `. , ? ! — :`) inside each measured speech island.
4. Lock `renderSubtitles(t)` directly to `<audio>.currentTime` (and deterministic `window.setTime(t)` for offline rendering) so subtitles, voiceover, visual numbers/quantities, and SFX stay frame-locked.
