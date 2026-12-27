---
name: realistic-gemini-voice
description: Generate ultra-realistic, single-take English narration for 2D Stickman Shorts using tools/gen_voice_gemini.py (Gemini 3.8 Flash TTS, default Puck, --speed 1.03, --fx clean, and -14 LUFS mastering).
author: Tanvir Fuad Sunny (@nobitaaa565)
homepage: https://github.com/nobitaaa565
license: MIT
---
# Realistic English Stickman Voice Synthesis Skill (Gemini 3.8 Flash TTS)

Follow these exact rules whenever generating narration with `tools/gen_voice_gemini.py` so every Short has the **exact same warm, heartfelt, cinematic English narrator (`Puck`)** from start to finish.

## 1. Exact Default Command (Copy-Paste Standard)

```bash
python3 tools/gen_voice_gemini.py \
  --file <project>/vo_script.txt \
  --mp3 \
  --out <project>/vo
```

Out of the box, `tools/gen_voice_gemini.py` now defaults to:
- **Voice:** `--character narrator` → **`Puck` (`en-US`)**
- **Model:** `gemini-3.8-flash-tts` (never use `flash-lite` for final audio)
- **Speed:** `--speed 1.03` (warm, grounded, never rushed)
- **DSP:** `--fx clean` (prevents `--style` keywords like *"little boy"* from accidentally pitch-shifting the narrator!)
- **Loudness:** `-14 LUFS` (`TP -1.5 dB`, 48 kHz) in `vo_master.wav` + `vo_master.mp3`

## 2. Golden Rules for Consistent Human Storytelling

1. **Single-Take `vo_script.txt` (Zero Blank Lines — MANDATORY):**
   - Put the entire `35–46s` script (`110–130` everyday English words) in **one single continuous paragraph** with zero blank lines.
   - Calling Gemini TTS once guarantees 100% consistent actor identity, vocal tone, and emotional arc from the opening hook to the final word — never splice separate takes!
2. **Use Story-Matched English `--style` Prompts:**
   - **Heartfelt / Empathy Parable (Default):**
     `"speaking as a warm, heartfelt, grounded English storyteller narrating a cinematic short parable—natural human cadence, subtle emotional shifts for dialogue, clear pauses on the twist, never robotic or rushed"`
   - **Dramatic / War / Courage Parable:**
     `"speaking as a grounded, gripping cinematic English storyteller narrating an emotional parable—urgent tension during conflict, stern intensity for confrontation, deep quiet warmth on the final words, never robotic or rushed"`
   - **Contrast / Comparison Short:**
     `"speaking as a crisp, engaging English narrator contrasting two opposite paths—punchy rhythm, clear contrast stress, calm weight before the twist, never flat"`
3. **Never Leave `--fx auto` on Narrator Prompts:**
   - Always keep `--fx clean` (the default) for narrators. Only pass `--fx deep` or `--fx kid_boy` / `--fx kid_girl` when intentionally synthesizing a standalone deep bass or cartoon-kid character line.

## 3. Available English Presets (`--character`)

| Preset | Voice | Best For |
|---|---|---|
| `narrator` *(default)* | `Puck` | Warm, heartfelt, engaging English stickman storyteller |
| `storyteller` | `Orus` | Calm, reflective, authoritative visual narration |
| `narrator_female` | `Aoede` | Expressive, melodic female storyteller |
| `deep` | `Charon` + `deep` FX | Deep baritone documentary / stoic parables |
| `kid_boy` / `kid_girl` | `Puck` / `Leda` + kid FX | Standalone child character lines |
