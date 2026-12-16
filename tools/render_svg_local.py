#!/usr/bin/env python3
"""
Sandbox-safe, zero-browser local 9:16 SVG Reel Renderer.
Runs reel.js in Node.js with a lightweight SVG DOM shim (supporting stroke-draw
animations, style mutations, and accurate Bengali/Latin text metrics), rasterizes
each frame with librsvg (rsvg-convert, Pango/HarfBuzz native Bengali shaping)
across CPU cores, and muxes vo_full.mp3 + real ElevenLabs studio SFX clips
(media/library/sfx/clips/*.mp3) into a 1080x1920 30fps MP4 via ffmpeg.
"""
from __future__ import annotations

import argparse
import concurrent.futures
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from render_reel import synth_sfx_wav  # noqa: E402
except ImportError:
    def synth_sfx_wav(sfx_plan, total_duration, out_wav):
        return False

NODE_DRIVER = r"""
const fs = require('fs');
const path = require('path');

const [htmlPath, outDir, fpsStr, sampleTimesJson] = process.argv.slice(2);
const fps = parseFloat(fpsStr || '30');
const html = fs.readFileSync(htmlPath, 'utf8');
const reelDir = path.dirname(htmlPath);

const svgMatch = html.match(/<svg\b[^>]*id=["']reel["'][^>]*>[\s\S]*?<\/svg>/i);
if (!svgMatch) {
  console.error('ERROR: <svg id="reel"> not found in', htmlPath);
  process.exit(1);
}

// Inline local <image href="..."> as base64 data URIs so rsvg-convert always resolves them
let svgRaw = svgMatch[0].replace(/<image\b([^>]*?)href=["']([^"']+)["']([^>]*?)>/g, (m, pre, href, post) => {
  if (href.startsWith('data:') || href.startsWith('http')) return m;
  const imgFile = path.resolve(reelDir, href);
  if (!fs.existsSync(imgFile)) return m;
  const ext = path.extname(imgFile).toLowerCase().replace('.', '') || 'png';
  const mime = ext === 'jpg' ? 'jpeg' : ext;
  const b64 = fs.readFileSync(imgFile).toString('base64');
  return `<image${pre}href="data:image/${mime};base64,${b64}"${post}>`;
});

function estimatePathLength(tag, attrs) {
  if (tag === 'line') {
    const x1 = parseFloat(attrs.x1 || 0), y1 = parseFloat(attrs.y1 || 0);
    const x2 = parseFloat(attrs.x2 || 0), y2 = parseFloat(attrs.y2 || 0);
    return Math.hypot(x2 - x1, y2 - y1);
  }
  if (tag === 'circle') {
    return 2 * Math.PI * parseFloat(attrs.r || 0);
  }
  if (tag === 'rect') {
    return 2 * (parseFloat(attrs.width || 0) + parseFloat(attrs.height || 0));
  }
  if (tag === 'path' && attrs.d) {
    // Parse M/L/H/V/Q/C/Z coordinates to estimate polyline length accurately
    const tokens = attrs.d.match(/[a-zA-Z]|-?\d*\.?\d+/g) || [];
    let cx = 0, cy = 0, sx = 0, sy = 0, len = 0, i = 0, cmd = '';
    const num = () => parseFloat(tokens[i++] || 0);
    while (i < tokens.length) {
      if (/^[a-zA-Z]$/.test(tokens[i])) cmd = tokens[i++];
      if (cmd === 'M') { cx = sx = num(); cy = sy = num(); cmd = 'L'; }
      else if (cmd === 'm') { cx += num(); cy += num(); sx = cx; sy = cy; cmd = 'l'; }
      else if (cmd === 'L') { const nx = num(), ny = num(); len += Math.hypot(nx - cx, ny - cy); cx = nx; cy = ny; }
      else if (cmd === 'l') { const dx = num(), dy = num(); len += Math.hypot(dx, dy); cx += dx; cy += dy; }
      else if (cmd === 'H') { const nx = num(); len += Math.abs(nx - cx); cx = nx; }
      else if (cmd === 'h') { const dx = num(); len += Math.abs(dx); cx += dx; }
      else if (cmd === 'V') { const ny = num(); len += Math.abs(ny - cy); cy = ny; }
      else if (cmd === 'v') { const dy = num(); len += Math.abs(dy); cy += dy; }
      else if (cmd === 'Q') { const qx = num(), qy = num(), nx = num(), ny = num(); len += 0.5 * (Math.hypot(nx - cx, ny - cy) + Math.hypot(qx - cx, qy - cy) + Math.hypot(nx - qx, ny - qy)); cx = nx; cy = ny; }
      else if (cmd === 'C') { const c1x = num(), c1y = num(), c2x = num(), c2y = num(), nx = num(), ny = num(); len += Math.hypot(nx - cx, ny - cy) * 1.15; cx = nx; cy = ny; }
      else if (cmd === 'A') { const rx = num(), ry = num(); num(); num(); num(); const nx = num(), ny = num(); len += Math.max(Math.hypot(nx - cx, ny - cy), Math.PI * (rx + ry) * 0.5); cx = nx; cy = ny; }
      else if (cmd === 'Z' || cmd === 'z') { len += Math.hypot(sx - cx, sy - cy); cx = sx; cy = sy; }
      else { i++; }
    }
    return Math.max(10, len);
  }
  return 600;
}

class Node {
  constructor(tag, attrs = {}) {
    this.tag = tag;
    this.attrs = { ...attrs };
    this.children = [];
    this.text = null;
    this.classList = { add() {}, remove() {}, toggle() {}, contains() { return false; } };
    this.dataset = {};
    this.value = 0;
    this.paused = true;
    this.ended = false;
    this.readyState = 0;
    this.currentTime = 0;
    const self = this;
    this.style = new Proxy({}, {
      set(target, prop, val) {
        target[prop] = String(val);
        if (prop === 'display') self.attrs['display'] = String(val);
        else if (prop === 'opacity') self.attrs['opacity'] = String(val);
        else if (prop === 'strokeDasharray') self.attrs['stroke-dasharray'] = String(val);
        else if (prop === 'strokeDashoffset') self.attrs['stroke-dashoffset'] = String(val);
        return true;
      },
      get(target, prop) { return target[prop] || ''; }
    });
    if (attrs.style) {
      const m = attrs.style.match(/display\s*:\s*([^;]+)/i);
      if (m) this.attrs.display = m[1].trim();
    }
  }
  get id() { return this.attrs.id || ''; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return this.attrs[k]; }
  appendChild(child) { this.children.push(child); return child; }
  addEventListener() {}
  play() { return Promise.resolve(); }
  pause() {}
  getTotalLength() { return estimatePathLength(this.tag, this.attrs); }
  set innerHTML(val) {
    this.children = [];
    this.text = val ? String(val) : null;
  }
  get innerHTML() { return ''; }
  set textContent(val) {
    this.children = [];
    this.text = String(val);
  }
  get textContent() { return this.text || ''; }
  getComputedTextLength() {
    const s = String(this.text || '');
    const fs = parseFloat(this.attrs['font-size'] || '48');
    const scale = fs / 48.0;
    let w = 0;
    for (const ch of s) {
      const code = ch.codePointAt(0);
      if (ch === ' ') w += 13;
      else if ('.,!?:;\'\"।—–-()'.includes(ch)) w += 15;
      else if (code >= 0x09BE && code <= 0x09CD) w += 8;
      else if (code === 0x0981 || code === 0x0982 || code === 0x0983) w += 11;
      else if (code >= 0x0980 && code <= 0x09FF) w += 29;
      else if (code >= 0x30 && code <= 0x39) w += 28;
      else if (code >= 0x41 && code <= 0x5A) w += 31;
      else w += 26;
    }
    return w * scale;
  }
  toXML() {
    if (this.tag === '#text') return escapeXml(this.text || '');
    if (this.attrs.visibility === 'hidden' || this.attrs.display === 'none') return '';
    let attrStr = '';
    for (const [k, v] of Object.entries(this.attrs)) {
      if (k === 'style' && v.includes('display:none')) continue;
      attrStr += ` ${k}="${escapeXml(v)}"`;
    }
    if (this.children.length === 0 && (this.text === null || this.text === '')) {
      return `<${this.tag}${attrStr}/>`;
    }
    let inner = '';
    if (this.text !== null && this.children.length === 0) {
      inner = escapeXml(this.text);
    } else {
      for (const c of this.children) inner += c.toXML();
    }
    return `<${this.tag}${attrStr}>${inner}</${this.tag}>`;
  }
}

function escapeXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function unescapeXml(s) {
  return String(s).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function parseSvg(xml) {
  xml = xml.replace(/<!--[\s\S]*?-->/g, '');
  const root = new Node('#root');
  const stack = [root];
  const byId = new Map();
  const tokenRe = /<(\/?)([a-zA-Z0-9:_-]+)([^>]*?)(\/?)>|([^<]+)/g;
  let match;
  while ((match = tokenRe.exec(xml)) !== null) {
    if (match[5] !== undefined) {
      const txt = match[5];
      if (txt.trim() !== '') {
        const tnode = new Node('#text');
        tnode.text = unescapeXml(txt);
        stack[stack.length - 1].appendChild(tnode);
      }
      continue;
    }
    const isClose = match[1] === '/';
    const tag = match[2];
    const attrRaw = match[3] || '';
    const isSelf = match[4] === '/';
    if (isClose) {
      if (stack.length > 1) stack.pop();
      continue;
    }
    const attrs = {};
    const attrRe = /([a-zA-Z0-9:_-]+)\s*=\s*"([^"]*)"/g;
    let am;
    while ((am = attrRe.exec(attrRaw)) !== null) attrs[am[1]] = unescapeXml(am[2]);
    const node = new Node(tag, attrs);
    if (attrs.id) byId.set(attrs.id, node);
    stack[stack.length - 1].appendChild(node);
    if (!isSelf) stack.push(node);
  }
  return { svgNode: root.children[0], byId };
}

const { svgNode, byId } = parseSvg(svgRaw);
const dummyNode = new Node('div');
global.window = { location: { search: '?rec=1' }, TOTAL_DURATION: 35.0, SFX_PLAN: [] };
global.location = global.window.location;
global.document = {
  body: new Node('body'),
  getElementById(id) { return byId.get(id) || dummyNode; },
  createElementNS(ns, tag) { return new Node(tag); },
  querySelectorAll() { return []; },
};
global.URLSearchParams = URLSearchParams;
global.requestAnimationFrame = () => {};

const scriptMatches = [...html.matchAll(/<script\b[^>]*src=["']([^"']+)["'][^>]*>/gi)];
if (scriptMatches.length === 0) {
  console.error('ERROR: No external <script src="..."> found in', htmlPath);
  process.exit(1);
}
for (const m of scriptMatches) {
  const src = m[1];
  if (src.startsWith('http://') || src.startsWith('https://')) continue;
  const jsPath = path.resolve(reelDir, src);
  eval(fs.readFileSync(jsPath, 'utf8'));
}

const totalDuration = Number(global.window.TOTAL_DURATION || 35.0);
const sfxPlan = global.window.SFX_PLAN || [];
fs.writeFileSync(path.join(outDir, 'meta.json'), JSON.stringify({ total_duration: totalDuration, sfx_plan: sfxPlan }));

if (sampleTimesJson && sampleTimesJson !== 'ALL') {
  const times = JSON.parse(sampleTimesJson);
  times.forEach((t, idx) => {
    global.window.setTime(t);
    fs.writeFileSync(path.join(outDir, `sample_${idx}.svg`), svgNode.toXML());
  });
} else {
  const totalFrames = Math.round(totalDuration * fps);
  for (let i = 0; i < totalFrames; i++) {
    global.window.setTime(i / fps);
    fs.writeFileSync(path.join(outDir, `frame_${String(i).padStart(5, '0')}.svg`), svgNode.toXML());
  }
  console.log(`Generated ${totalFrames} SVG frames (${totalDuration.toFixed(2)}s @ ${fps}fps)`);
}
"""


def render_svg_to_png(args: tuple[Path, Path, int, int, str]) -> Path:
    svg_path, png_path, width, height, rsvg_bin = args
    subprocess.run(
        [rsvg_bin, "-w", str(width), "-h", str(height), str(svg_path), "-o", str(png_path)],
        check=True,
    )
    svg_path.unlink(missing_ok=True)
    return png_path


def resolve_sfx_clip(clip_name: str, sfx_dir: Path) -> Path | None:
    if not sfx_dir.exists():
        return None
    name = clip_name.strip().lower()
    aliases = {
        "pop": "pop-reveal.mp3",
        "whoosh": "whoosh-soft.mp3",
        "chime": "chime-magic.mp3",
        "clack": "impact-soft.mp3",
        "click": "ui-click-soft.mp3",
        "slash": "chalk-slash-cut.mp3",
    }
    candidates = [
        sfx_dir / f"{name}.mp3",
        sfx_dir / name,
    ]
    if name in aliases:
        candidates.append(sfx_dir / aliases[name])
    for c in candidates:
        if c.exists():
            return c
    return None


def build_real_sfx_wav(sfx_plan: list, total_duration: float, out_wav: Path, sfx_dir: Path, ffmpeg_bin: str) -> bool:
    """Mix real studio ElevenLabs SFX clips via ffmpeg adelay + amix."""
    valid_events = []
    for item in sfx_plan:
        clip = resolve_sfx_clip(str(item.get("clip", "")), sfx_dir)
        if clip:
            valid_events.append((float(item.get("t", 0.0)), float(item.get("vol", 0.24)), clip))
    if not valid_events:
        return synth_sfx_wav(sfx_plan, total_duration, out_wav)

    cmd = [ffmpeg_bin, "-y", "-loglevel", "error", "-f", "lavfi", "-i", f"anullsrc=r=48000:cl=stereo:d={total_duration + 0.5:.3f}"]
    filters = []
    mix_labels = ["[0:a]"]
    for idx, (t, vol, clip) in enumerate(valid_events, start=1):
        cmd += ["-i", str(clip)]
        ms = max(0, int(round(t * 1000)))
        filters.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol:.3f},adelay={ms}|{ms}[s{idx}]")
        mix_labels.append(f"[s{idx}]")

    filters.append(f"{''.join(mix_labels)}amix=inputs={len(mix_labels)}:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[out]")
    cmd += ["-filter_complex", ";".join(filters), "-map", "[out]", "-c:a", "pcm_s16le", str(out_wav)]
    subprocess.run(cmd, check=True)
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description="Sandbox-safe local SVG reel renderer (Node + rsvg-convert + ffmpeg).")
    parser.add_argument("html", type=Path, help="Path to reel index.html")
    parser.add_argument("--audio", type=Path, default=None, help="Path to vo_full.mp3")
    parser.add_argument("--out", type=Path, default=None, help="Output MP4 path")
    parser.add_argument("--fps", type=int, default=30)
    parser.add_argument("--fast", action="store_true", help="Fast 15fps draft render (~2x faster for motion review)")
    parser.add_argument("--width", type=int, default=1080)
    parser.add_argument("--height", type=int, default=1920)
    parser.add_argument("--workers", type=int, default=8)
    parser.add_argument("--samples", type=str, default=None, help="JSON list of timestamps to render as preview PNGs only")
    args = parser.parse_args()
    if args.fast:
        args.fps = 15

    html_path = args.html.resolve()
    default_audio = html_path.parent / "audio_master.mp3"
    if not default_audio.exists():
        default_audio = html_path.parent / "vo_full.mp3"
    audio_path = args.audio.resolve() if args.audio else default_audio
    out_path = args.out.resolve() if args.out else (html_path.parent / f"{html_path.parent.name}_final.mp4")
    _root = Path(__file__).resolve().parent.parent
    sfx_dir = _root / "sfx" / "clips"
    if not sfx_dir.exists():
        sfx_dir = _root / "media" / "library" / "sfx" / "clips"

    node_bin = shutil.which("node") or "/opt/homebrew/bin/node"
    rsvg_bin = shutil.which("rsvg-convert") or "/opt/homebrew/bin/rsvg-convert"
    ffmpeg_bin = shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"

    with tempfile.TemporaryDirectory(prefix="svg_reel_") as tmp:
        tmp_dir = Path(tmp)
        driver_js = tmp_dir / "driver.js"
        driver_js.write_text(NODE_DRIVER, encoding="utf-8")

        sample_arg = args.samples if args.samples else "ALL"
        subprocess.run(
            [node_bin, str(driver_js), str(html_path), str(tmp_dir), str(args.fps), sample_arg],
            check=True,
        )

        meta = json.loads((tmp_dir / "meta.json").read_text(encoding="utf-8"))
        total_duration = float(meta["total_duration"])
        sfx_plan = meta.get("sfx_plan", [])

        if args.samples:
            svgs = sorted(tmp_dir.glob("sample_*.svg"))
            out_dir = out_path.parent
            out_dir.mkdir(parents=True, exist_ok=True)
            for idx, s in enumerate(svgs):
                png = out_dir / f"preview_sample_{idx}.png"
                subprocess.run([rsvg_bin, "-w", str(args.width), "-h", str(args.height), str(s), "-o", str(png)], check=True)
                print(f"Preview saved: {png}")
            return 0

        svgs = sorted(tmp_dir.glob("frame_*.svg"))
        total_frames = len(svgs)
        print(f"Rasterizing {total_frames} frames with {args.workers} parallel rsvg-convert workers...", flush=True)

        tasks = [(s, s.with_suffix(".png"), args.width, args.height, rsvg_bin) for s in svgs]
        done = 0
        with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
            for _ in pool.map(render_svg_to_png, tasks):
                done += 1
                if done % 150 == 0 or done == total_frames:
                    print(f"  Rasterized {done}/{total_frames} frames", flush=True)

        video_only = tmp_dir / "video_only.mp4"
        subprocess.run(
            [
                ffmpeg_bin, "-y", "-loglevel", "error",
                "-framerate", str(args.fps),
                "-i", str(tmp_dir / "frame_%05d.png"),
                "-c:v", "libx264",
                "-preset", "fast",
                "-crf", "17",
                "-pix_fmt", "yuv420p",
                str(video_only),
            ],
            check=True,
        )

        sfx_wav = tmp_dir / "sfx.wav"
        has_sfx = build_real_sfx_wav(sfx_plan, total_duration, sfx_wav, sfx_dir, ffmpeg_bin)

        mux_cmd = [ffmpeg_bin, "-y", "-loglevel", "error", "-i", str(video_only)]
        if audio_path.exists() and has_sfx:
            mux_cmd += [
                "-i", str(audio_path),
                "-i", str(sfx_wav),
                "-filter_complex",
                "[1:a]aresample=48000,aformat=channel_layouts=stereo[vo];"
                "[2:a]aresample=48000,volume=0.85[sfx];"
                "[vo][sfx]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[aout]",
                "-map", "0:v:0",
                "-map", "[aout]",
                "-c:v", "copy",
                "-c:a", "aac",
                "-ar", "48000",
                "-ac", "2",
                "-b:a", "192k",
            ]
        elif audio_path.exists():
            mux_cmd += [
                "-i", str(audio_path),
                "-map", "0:v:0",
                "-map", "1:a:0",
                "-c:v", "copy",
                "-c:a", "aac",
                "-ar", "48000",
                "-ac", "2",
                "-b:a", "192k",
            ]
        else:
            mux_cmd += ["-c:v", "copy"]

        mux_cmd += [
            "-metadata", f"title={html_path.parent.name}",
            "-metadata", "artist=The Better You",
            "-movflags", "+faststart",
            "-shortest",
            str(out_path),
        ]
        subprocess.run(mux_cmd, check=True)

    size_mb = os.path.getsize(out_path) / (1024 * 1024)
    print(f"Done: {out_path} ({size_mb:.2f} MB, {args.fps}fps)", flush=True)

    # Automatic post-render audio check (volumedetect) so silent or clipped exports are caught immediately
    if audio_path.exists():
        vd = subprocess.run(
            [ffmpeg_bin, "-hide_banner", "-i", str(out_path), "-af", "volumedetect", "-f", "null", "-"],
            capture_output=True, text=True,
        )
        mean_v, max_v = None, None
        for line in vd.stderr.splitlines():
            if "mean_volume:" in line:
                mean_v = line.split("mean_volume:", 1)[1].strip()
            elif "max_volume:" in line:
                max_v = line.split("max_volume:", 1)[1].strip()
        if mean_v or max_v:
            print(f"Audio QC: mean={mean_v or '?'} | max={max_v or '?'}", flush=True)
            if max_v and max_v.startswith("-9"):
                print("WARNING: Output audio appears silent — check audio_master.mp3!", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
