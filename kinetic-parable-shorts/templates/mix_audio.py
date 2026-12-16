#!/usr/bin/env python3
"""Portable -14 LUFS audio_master.mp3 mixer template (VO + piano chords + synced SFX)."""
from pathlib import Path
import shutil
import subprocess

ROOT = Path(__file__).resolve().parent
FFMPEG = shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"

# Auto-locate bundled stickman-skills/sfx/clips from any project folder
SFX_CANDIDATES = [
    ROOT / "sfx" / "clips",
    ROOT.parent / "stickman-skills" / "sfx" / "clips",
    ROOT.parent.parent / "stickman-skills" / "sfx" / "clips",
    Path(__file__).resolve().parents[2] / "sfx" / "clips",
]
SFX_DIR = next((p for p in SFX_CANDIDATES if p.exists()), SFX_CANDIDATES[0])

TOTAL_DUR = 35.0
VO_START_MS = 500
vo_wav = ROOT / "vo_master.wav"

# Format: (clip_filename, start_seconds, volume, optional_ffmpeg_filter)
events = [
    ("wind-soft.mp3", 0.0, 0.07, "atrim=0:15.0,afade=t=in:st=0:d=1.0,afade=t=out:st=13.0:d=2.0"),
    ("piano-a-min.mp3", 0.5, 0.17, "afade=t=in:st=0:d=0.4,afade=t=out:st=3.6:d=1.2"),
    ("whoosh-soft.mp3", 5.0, 0.22, ""),
]


def main() -> None:
    cmd = [
        FFMPEG, "-y", "-loglevel", "error",
        "-f", "lavfi", "-i", f"anullsrc=r=48000:cl=stereo:d={TOTAL_DUR:.2f}",
    ]
    filters = []
    mix_labels = ["[0:a]"]
    idx = 1

    if vo_wav.exists():
        cmd += ["-i", str(vo_wav)]
        filters.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.08,adelay={VO_START_MS}|{VO_START_MS}[vo]")
        mix_labels.append("[vo]")
        idx += 1

    for fname, start_s, vol, extra in events:
        clip = SFX_DIR / fname
        if not clip.exists():
            print(f"WARN missing clip: {clip}")
            continue
        cmd += ["-i", str(clip)]
        ms = max(0, int(round(start_s * 1000)))
        chain = f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo"
        if extra:
            chain += f",{extra}"
        chain += f",volume={vol:.3f},adelay={ms}|{ms}[s{idx}]"
        filters.append(chain)
        mix_labels.append(f"[s{idx}]")
        idx += 1

    filters.append(
        f"{''.join(mix_labels)}amix=inputs={len(mix_labels)}:duration=first:dropout_transition=0:normalize=0,"
        "alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=11[out]"
    )
    out_mp3 = ROOT / "audio_master.mp3"
    cmd += ["-filter_complex", ";".join(filters), "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "192k", str(out_mp3)]
    subprocess.run(cmd, check=True)
    print(f"Mastered: {out_mp3} ({out_mp3.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
