# 🎬 2D Stickman Shorts Studio (Self-Contained Skill Kit)

A complete, **100% self-contained, zero-pip-dependency** AI agent skill & production kit for creating **2D/2.5D 9:16 stickman parable Shorts** in HTML/SVG — bundling **Visuals & Storyboarding**, **34 Studio SFX & Piano Clips**, **Gemini 3.8 Flash TTS Voiceover (`-14 LUFS`)**, **10ms Acoustic English Subtitles**, and **Offline `1080×1920` MP4 Rendering**.

Built for **Antigravity** and compatible AI coding agents — works out of the box from **Script → Interactive HTML Preview → Visual QC → Double-Click MP4 Export**.

---

## ✨ What's Inside

- ⚙️ **Universal Zero-Barrier Engine (`engine/`):**
  - `engine/stickman-engine.js` — shared `window.StickmanEngine` locking only fragile universal primitives (faceless 2.5D puppets with open prop hooks, reaction icons, fixed-slot `Helvetica Neue` subtitles, anti-blank talking clouds, Theme 3 editorial top titles, camera/transitions, preview controls) so **Antigravity, Gemini App, and any AI agent** produce zero-glitch output with 100% creative freedom for custom scenes & Logic Screens
- 🎭 **2D/2.5D Stickman Playbook (`kinetic-parable-shorts/`):**
  - `SKILL.md` — thick-outlined 2.5D multi-segment capsule puppets, biomechanical physics, **Symbolic Dark-Void Metaphor Cutaway ("Logic Screen")**, **Theme 3 Editorial Rule Top Titles**, anti-blank talking clouds + speaker zoom, dynamic beat-driven camera zoom (`0.60x–1.84x`), and universal 9:16 safe zones
  - `docs/visual-and-storyboard-workflow.md` — multi-scene storyboarding (4–6 scenes per Short), exact quantity/number visual sync, zero-UI-slop & visual QC rules
  - `docs/subtitle-rules-en.md` — calibrated `Helvetica Neue` Bold **fixed-slot pre-centered** word-by-word slide-up subtitles (zero horizontal re-centering/gaps) + borderless yellow highlight pill (`#FFE047 → #FFD026`) + Theme 3 Editorial Top Header (`Avenir Next Condensed` + kicker + animated accent rule)
  - `references/camera-zoom-and-physics.md` — reusable puppet rig, zoom evaluator, impact shake & dust helpers
  - `templates/starter.html`, `templates/mix_audio.py`, & `templates/render.command` — open 9:16 studio scaffold, portable `-14 LUFS` audio mixer & double-clickable MP4 exporter
- 🧠 **Supporting Helper Skills (`helpers/`):**
  - `motivational-shorts-scriptwriter` — Single-Man Parables & Two-Man Comparison Shorts, 3-second hooks, pacing, and emotional reframe endings
  - `realistic-gemini-voice` — Gemini 3.8 Flash TTS narration (default English voice: `Puck`, `-14 LUFS`)
  - `video-editing-choreography` — 7 studio editing pillars + YouTube/Instagram/Facebook 9:16 safe-zone discipline
  - `watch` — reference video analysis via `yt-dlp` + `ffmpeg` + Gemini
- 🎙️ **Zero-Pip Production Tools (`tools/`):**
  - `gen_voice_gemini.py` + `gemini_keys.py` — Gemini 3.8 Flash TTS generator with automatic multi-key quota rotation & `-14 LUFS` mastering
  - `sync_captions.py` — 10ms acoustic speech-island detector & English word-timing aligner
  - `render_svg_local.py` — standalone `1080×1920 @ 30fps` SVG → MP4, `--fast` (15fps draft), `--samples` visual QC, and automatic `volumedetect` audio verification
- 🎨 **Bundled Assets (`assets/`):**
  - `assets/the-better-you-logo.png` — official channel watermark
  - `assets/fonts/Inter-Black.otf` *(SIL OFL)* — bundled cross-platform heavy display font
- 🔊 **34 Bundled Studio SFX & Piano Clips (`sfx/`):**
  - `sfx/clips/*.mp3` + `sfx/catalog.json` — knocks, impacts, whooshes, chimes, wind, typing, and emotional piano chords ready for instant mixing

---

## 📦 1. Prerequisites

- **Python 3.9+** *(zero `pip install` required — 100% Python stdlib!)*
- **Node.js**, **librsvg (`rsvg-convert`)**, and **FFmpeg** on your `PATH`:

| OS | Install Command |
| :--- | :--- |
| 🍎 **macOS** | `brew install node librsvg ffmpeg` |
| 🐧 **Linux (Ubuntu / Debian)** | `sudo apt update && sudo apt install -y nodejs librsvg2-bin ffmpeg` |
| 🪟 **Windows** | `winget install OpenJS.NodeJS.LTS Gyan.FFmpeg` *(plus `rsvg-convert` via MSYS2/Chocolatey, then restart terminal)* |

- **Google AI Studio API Key(s)** from [Google AI Studio](https://aistudio.google.com/)

> [!TIP]
> **Use multiple API keys from different Google accounts!**  
> `gemini-3.8-flash-tts` has a free-tier rate limit (~3 requests/min per key). Adding `GEMINI_API_KEY` + `GEMINI_API_KEY_1..3` from different Google accounts in `.env` lets `tools/gemini_keys.py` rotate automatically so long scripts never stop midway.

---

## ⚡ 2. Quick Setup (Plug-and-Play)

### Option A — 🤖 Setup Using an AI Coding Agent *(Recommended)*

1. Clone this repository into your workspace:

   ```bash
   git clone https://github.com/nobitaaa565/2d-stickman-shorts-skill.git
   ```

2. **Paste this prompt into your AI agent** *(Antigravity, Cursor, Claude Code, Codex, etc.)*:

   > *"Set up the `2d-stickman-shorts-skill` kit in this project: verify `node`, `rsvg-convert`, `ffmpeg`, and `ffprobe` are installed (install any missing binaries for my OS), copy `.env.example` to `.env` if needed, and run `python3 tools/gen_voice_gemini.py --doctor` and `python3 tools/sync_captions.py --doctor` to confirm everything is ready."*

---

### Option B — 🛠️ Manual Setup

```bash
git clone https://github.com/nobitaaa565/2d-stickman-shorts-skill.git
cd 2d-stickman-shorts-skill

cp .env.example .env   # Paste your GEMINI_API_KEY (and optional GEMINI_API_KEY_1..3)

python3 tools/gen_voice_gemini.py --doctor
python3 tools/sync_captions.py --doctor
python3 tools/render_svg_local.py --help
```

---

## 🚀 3. How Production Works

1. **📝 Script & Storyboard:** Pick a Single-Man Parable or Two-Man Comparison engine (`helpers/motivational-shorts-scriptwriter/SKILL.md`) and break it into 4–6 distinct visual scenes with exact quantity sync.
2. **🎙️ Generate English Voice & Mix Audio:** Synthesize natural paragraphs with `tools/gen_voice_gemini.py` (default `--voice Puck`, `-14 LUFS`), detect exact 10ms word timings via `tools/sync_captions.py`, and mix piano + studio SFX (`sfx/clips/`) using `templates/mix_audio.py`.
3. **👀 HTML Preview & Visual QC First:** Open `index.html` in Chrome (with Play, Mute, Scrubber, and **Safe zones** toggle) and inspect sample frames via:

   ```bash
   python3 tools/render_svg_local.py path/to/index.html --samples '[1.0, 5.0, 12.0, 20.0]'
   ```

4. **🎞️ Export Final `1080×1920` MP4:** Double-click `render.command` inside the project folder (or run `tools/render_svg_local.py` directly) when you are happy with the preview.

---

## 📁 4. Folder Structure

```text
2d-stickman-shorts-skill/
├── README.md
├── .env.example                                   # Copy to .env and add your GEMINI_API_KEY(s)
├── .gitignore                                     # Keeps .env, raw WAVs, temp PNGs & MP4s out of Git
├── engine/                                        # Universal zero-barrier JS engine
│   └── stickman-engine.js                         # Shared puppets, subtitles, clouds, titles & preview
├── kinetic-parable-shorts/                        # Primary 2D/2.5D stickman playbook
│   ├── SKILL.md                                   # Puppets, camera zoom, physics & safe zones
│   ├── docs/
│   │   ├── visual-and-storyboard-workflow.md      # Multi-scene storyboarding & exact quantity sync
│   │   └── subtitle-rules-en.md                   # English word-by-word slide-up + yellow keyword pill
│   ├── references/
│   │   └── camera-zoom-and-physics.md             # Puppet rig, zoom evaluator, impact shake helpers
│   └── templates/
│       ├── starter.html                           # Open 9:16 scaffold with locked HUD & #scenesRoot
│       ├── mix_audio.py                           # Portable -14 LUFS VO + piano + SFX mixer
│       └── render.command                         # Double-clickable MP4 exporter
├── helpers/                                       # Supporting skills
│   ├── motivational-shorts-scriptwriter/SKILL.md  # Parable & comparison scripting + 3s hooks
│   ├── realistic-gemini-voice/SKILL.md            # Gemini 3.8 Flash TTS narration guide
│   ├── video-editing-choreography/SKILL.md        # 7 studio pillars + 9:16 safe-zone rules
│   └── watch/SKILL.md                             # Reference video analyzer
├── tools/                                         # Zero-pip Python 3 production CLI tools
│   ├── gen_voice_gemini.py                        # Gemini 3.8 Flash TTS + -14 LUFS mastering
│   ├── gemini_keys.py                             # Multi-key automatic failover loader
│   ├── sync_captions.py                           # 10ms acoustic English subtitle syncer
│   └── render_svg_local.py                        # Offline 1080×1920 SVG -> MP4 & --samples QC
└── sfx/
    ├── catalog.json                               # Mood & usage index for all 34 clips
    └── clips/                                     # 34 studio SFX & piano chord MP3s
```

---

## 📄 Credits, Author & License

- **Author:** **Tanvir Fuad Sunny** ([@nobitaaa565](https://github.com/nobitaaa565)) — Creator of **The Better You**.
- **License:** Original engine, skills, templates, rulebooks, and Python tools are released under the **MIT License** — see [LICENSE](LICENSE) (`Copyright (c) 2026 Tanvir Fuad Sunny (@nobitaaa565)`).
- **Third-Party & Brand Asset Notes:**
  - `assets/fonts/Inter-Black.otf` is licensed under the SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).
  - `assets/the-better-you-logo.png` is a channel brand asset for **The Better You** (All Rights Reserved).
  - `helpers/watch/SKILL.md` integrates with the third-party `claude-video` toolkit; visual direction draws inspiration from `@SimplyAnimatedVisuals` and `doorlessai/stickman-video-director`.
- **Voice Engine:** Powered by **Google Gemini 3.8 Flash TTS** (`gemini-3.8-flash-tts`) via [Google AI Studio](https://aistudio.google.com/). Users supply their own API key(s) under Google's Gemini API Terms of Service.
- **Rendering & Audio Stack:** Built on **Node.js**, **librsvg (`rsvg-convert`)**, **FFmpeg**, and zero-dependency **Python 3**.
