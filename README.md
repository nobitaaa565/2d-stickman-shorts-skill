# 2D Stickman Video Skills (Self-Contained Portable Kit)

Dedicated, **100% self-contained, zero-pip-dependency** skill and production kit strictly for **2D/2.5D 9:16 SVG stickman parable Shorts** — bundling **Visuals & Storyboarding, 34 Studio SFX & Piano Clips, Gemini 3.8 Flash TTS Voiceover, 10ms Acoustic English Subtitles, and Offline 1080×1920 MP4 Rendering**.

Kept completely separate from 3D Three.js Shorts and ChintaBox Bengali educational math/ICT mascot reels.

## Folder Structure

```text
stickman-skills/
├── README.md
├── .gitignore                                     # Keeps .env, raw WAVs, temp PNGs & MP4s out of Git
├── .env.example                                   # Copy to .env and add your GEMINI_API_KEY
├── kinetic-parable-shorts/                        # Primary 2D/2.5D stickman visual & directing playbook
│   ├── SKILL.md                                   # Puppet design, storytelling, zoom choreography, safe zones
│   ├── docs/
│   │   ├── visual-and-storyboard-workflow.md      # Multi-scene storyboarding, exact quantity/number sync & QC
│   │   └── subtitle-rules-en.md                   # English sans-serif word-by-word slide-up + yellow keyword box
│   ├── references/
│   │   └── camera-zoom-and-physics.md             # Reusable puppet rig, zoom evaluator, impact shake & dust helpers
│   └── templates/
│       ├── mix_audio.py                           # Portable -14 LUFS VO + piano + SFX mixer template
│       └── render.command                         # Double-clickable executable MP4 renderer
├── helpers/                                       # Supporting helper skills for 2D stickman production
│   ├── motivational-shorts-scriptwriter/SKILL.md  # Single-Man & Comparison storytelling, 3s hooks & pacing
│   ├── realistic-gemini-voice/SKILL.md            # Gemini 3.8 Flash TTS narration (default English voice: Puck)
│   ├── video-editing-choreography/SKILL.md        # 7 studio editing pillars + universal 9:16 safe-zone discipline
│   └── watch/SKILL.md                             # Reference video analysis via yt-dlp + ffmpeg + Gemini
├── tools/                                         # Zero-pip-dependency Python 3 production tools
│   ├── gen_voice_gemini.py                        # Gemini 3.8 Flash TTS voiceover generator + -14 LUFS mastering
│   ├── gemini_keys.py                             # Automatic multi-key quota rotation loader (.env stdlib fallback)
│   ├── sync_captions.py                           # 10ms acoustic speech-island detector & English word-timing aligner
│   └── render_svg_local.py                        # Standalone 9:16 SVG -> MP4 & --samples QC renderer
└── sfx/
    ├── catalog.json                               # Mood & usage catalog for all 34 bundled audio clips
    └── clips/                                     # 34 studio SFX & emotional piano MP3 clips
```

## Setup on a New PC (2 Quick Steps)

Clone this repository, then:

1. **Install system binaries** (`node`, `rsvg-convert`, `ffmpeg`):
   - **macOS:** `brew install node librsvg ffmpeg`
   - **Ubuntu/Debian:** `sudo apt install nodejs librsvg2-bin ffmpeg`
2. **Add your Gemini API key:**
   - Copy `.env.example` to `.env` inside `stickman-skills/` and add `GEMINI_API_KEY=...` (supports `GEMINI_API_KEY_1`, `GEMINI_API_KEY_2`, etc. for automatic failover).
   - Verify everything with:
     ```bash
     python3 tools/gen_voice_gemini.py --doctor
     python3 tools/sync_captions.py --doctor
     python3 tools/render_svg_local.py --help
     ```

## Core Standards Included

- **Multi-Scene Visuals & Exact Quantity Sync:** Every narrative beat uses a distinct, relatable visual setting (4–6 scenes per Short) with exact visual counts/numbers synced to the voiceover (e.g., 1 nail on *"a nail"*, 37 nails on *"thirty-seven nails"*).
- **Voice & SFX:** Default English narrator `--voice Puck` (`gemini-3.8-flash-tts` / `gemini-3.8-flash-lite-tts`, `-14 LUFS`), paired with 34 bundled studio SFX & piano clips (`sfx/clips/` + `sfx/catalog.json`) and `templates/mix_audio.py`.
- **English Live Subtitles:** Clean sans-serif `50px` warm-white (`#FAF7F2`) words sliding up word-by-word (`0.24s easeOutCubic`, synced via `tools/sync_captions.py`), with the borderless yellow highlight pill (`#FFE047 → #FFD026`, `#111111` text) applied **only to major emphasis words**.
- **HTML Preview First + Double-Click Export:** Always preview in Chrome (`index.html`), visually QC sample frames via `tools/render_svg_local.py --samples`, and double-click `render.command` to export the 1080×1920 MP4.
