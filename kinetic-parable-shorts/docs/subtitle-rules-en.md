---
trigger: model_decision
description: Apply the finalized Live Word-by-Word Yellow-Box Subtitle style (English Sans-Serif) whenever building or updating narrated 9:16 2D stickman Shorts.
---

# English Live Subtitle Rules (9:16 Stickman Shorts)

Adapted from the Reel Production Studio live subtitle system into clean **English sans-serif** for 2D/2.5D stickman parables and motivational Shorts.

- **Color Separation Rule:** Bright yellow (`#FFE047 → #FFD026`) belongs **exclusively** to the bottom live subtitle keyword highlight. **Never** put a yellow pill or box in the top title or chapter stamp.
- **Font Family (Verified Installed on macOS & Cross-Platform Bundled Font):**
  - **Subtitles (Default):** `'Helvetica Neue', Helvetica, Arial, sans-serif` (`48px`, `font-weight: 700` normal / `800` keyword pill) with calibrated per-character width metrics (`ilIj!.,':;` = `0.30`, `tfr` = `0.40`, lowercase = `0.575`, uppercase = `0.68`, `mwMW—` = `0.86`, `SPACE = 16px`) so word spacing is crisp and natural with zero abnormal gaps.
  - **Bundled Cross-Platform Display Font (`assets/fonts/Inter-Black.otf`, SIL OFL):** Included in the repo for consistent heavy display rendering across macOS, Linux, and Windows if desired.
  - **Top Section Title (Theme 3 — Editorial Rule · Boxless):** Never use a plain static all-caps line! Pair a tracked eyebrow kicker (`23px`, `#5EEAD4` teal or `#FDE68A` amber, `y = 276`), a bold title-case display headline (`'Avenir Next Condensed', 'Helvetica Neue'`, `60px`, `font-weight: 800`, `#FFFFFF`, `y = 336`), and an animated centered accent underline rule (`width: 136px`, `height: 6px`, `rx: 3`, `#2DD4BF` / `#F59E0B`, `y = 362`, expanding `scaleX(0 → 1)` on each scene entry).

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
- **Live Word-by-Word Slide-Up Animation (Fixed-Slot Pre-Centered Rows — Exact `reels/` Style):**
  - **CRITICAL — Pre-Center Full Row Width From Frame 1 (NEVER Re-Center On Visible Words):** Compute each line's `fullLineW` from **all words in that line** and center `startX = 540 - fullLineW / 2` up front so every word owns a **fixed, permanent X-coordinate** from the start of the chunk. Never recompute `lineW` from only the currently visible words (which causes earlier words to jump/shift left every time a new word appears!).
  - Each word enters individually from below **in its fixed slot** as it is spoken:
    - Normal word: `translateY(+24px) scale(0.94)` → `translateY(0) scale(1.00)`, `opacity: 0 → 1`
    - Highlighted major word: `translateY(+24px) scale(0.90)` → `translateY(0) scale(1.04)`, `opacity: 0 → 1`
    - Duration: `~0.20s` using `easeOutCubic` (`1 - (1 - u)^3`)
  - Smooth chunk exit fade: fade opacity out over the final `0.14s` of each caption chunk.
  - Keep max 2 balanced centered lines per caption chunk (`4–8 words` total) so words never jump lines or shift horizontally mid-reveal.

---

## 2. Exact 10ms Acoustic Voiceover Sync (`tools/sync_captions.py`)

Never guess subtitle timestamps by hand or omit spoken words from the captions.

1. Measure exact speech-island start/end times from the mastered voiceover using `tools/sync_captions.py` (10ms RMS energy detection via `ffmpeg` + `numpy`).
2. Keep every spoken word verbatim in the caption chunks, marking only the major emphasis word(s) with `[word]` brackets (e.g., `"Day one: [thirty-seven] nails."`).
3. Distribute per-word `t0` reveal times proportionally to English syllable/character weight (plus punctuation pauses for `. , ? ! — :`) inside each measured speech island.
4. Lock `renderSubtitles(t)` directly to `<audio>.currentTime` (and deterministic `window.setTime(t)` for offline rendering) so subtitles, voiceover, visual numbers/quantities, and SFX stay frame-locked.
