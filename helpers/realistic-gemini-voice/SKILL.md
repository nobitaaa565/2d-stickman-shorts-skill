---
name: realistic-gemini-voice
description: Generate ultra-realistic, human-sounding Bengali and English voiceovers using Gemini 3.8 Flash TTS (tools/gen_voice_gemini.py), paragraph-chunked synthesis, lively conversational style prompts, and -14 LUFS FFmpeg mastering.
---
# Realistic Gemini Voice Synthesis Skill

Follow these exact rules whenever generating narration or character voices with `tools/gen_voice_gemini.py` so the output sounds like a **warm, expressive human storyteller or teacher** — never flat or robotic.

## 1. Golden Rules for Ultra-Realistic Human Voices
1. **Always use `gemini-3.8-flash-tts`** (the default in `gen_voice_gemini.py`). Never use `gemini-3.8-flash-lite-tts` for final video audio.
2. **Synthesize Natural Paragraphs (2–5 sentences per call — NEVER 1-sentence micro-chops):**
   - Single-sentence chopping causes unnatural pitch/tone resets between lines.
   - Use punctuation (`—` em-dash, `,` comma, `?` question mark) to create natural human breathing and emphasis.
3. **Always Pass a Rich, Conversational `--style` Prompt:**
   - Good human storyteller prompt:
     `"speaking as a warm, calm, grounded cinematic narrator telling a short parable—natural human cadence, subtle emotional emphasis, never robotic or flat"`
   - Never leave style vague or flat.
4. **Keep Loudness Locked at `-14 LUFS`:**
   - `tools/gen_voice_gemini.py` automatically trims dead silence, applies high-pass clarity, and normalizes to `-14 LUFS` (`TP -1.5 dB`) in `*_master.wav`. Always use the `*_master.wav` file, not `*_raw.wav`.

## 2. Special Voice Modes (Child & Very Deep Voices)
Gemini's prebuilt voices are adult voices. To get a **child voice** or a **very deep bass voice**, use the exact trigger keywords in `--style` (or pass `--fx`):
- **Child Boy Voice:** Include `"child"`, `"kid"`, or `"young boy"` in `--style` (or use `--character tanim` / `--fx kid_boy`) → applies `1.24x` formant/pitch lift + clarity EQ.
- **Child Girl Voice:** Include `"little girl"`, `"cartoon girl"`, or `"young girl"` in `--style` (or use `--character mitu` / `--fx kid_girl`) → applies `1.28x` formant/pitch lift + clarity EQ.
- **Very Deep Voice:** Include `"very deep"`, `"deep bass"`, or `"baritone"` in `--style` (or use `--character deep` / `--fx deep`) → applies `0.87x` resonant pitch drop + warm chest-bass EQ (`120 Hz`).

## 3. Recommended Voice Picks
Preview English voices in `voices-en.html` (`media/library/voices/auditions-en/`) or Bengali voices in `voices.html`, then pass `--voice <Name>` or `--character <Preset>`:
- **Default English Stickman Narrator (User Preferred):** `--voice Puck` (punchy, lively, engaging storytelling)
- **Alternative Storyteller / Reel Narrator:** `--character storyteller` (`Orus`) or `--voice Aoede`
- **Deep Documentary / Parable:** `--character deep` (`Charon` + deep bass FX) or `--voice Charon`
- **Female Mentor / Narrator:** `--character teacher_female` (`Leda`) or `--character lecturer` (`Despina`)
- **Child Boy / Girl:** `--character tanim` / `--character mitu`
