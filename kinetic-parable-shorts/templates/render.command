#!/bin/bash
set -euo pipefail
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$DIR/../.." && pwd)"
SLUG="$(basename "$DIR")"

echo "=========================================="
echo "  2D Stickman Reel Renderer: $SLUG"
echo "=========================================="
echo ""

# Auto-detect Python (.venv or system python3)
if [ -x "$ROOT/.venv/bin/python" ]; then
  PY="$ROOT/.venv/bin/python"
else
  PY="$(command -v python3)"
fi

# Auto-detect portable render_svg_local.py (workspace tools/ or bundled stickman-skills/tools/)
if [ -f "$ROOT/stickman-skills/tools/render_svg_local.py" ]; then
  RENDERER="$ROOT/stickman-skills/tools/render_svg_local.py"
elif [ -f "$ROOT/tools/render_svg_local.py" ]; then
  RENDERER="$ROOT/tools/render_svg_local.py"
else
  echo "ERROR: render_svg_local.py not found in $ROOT/stickman-skills/tools or $ROOT/tools"
  exit 1
fi

AUDIO_ARG=()
if [ -f "$DIR/audio_master.mp3" ]; then
  AUDIO_ARG=(--audio "$DIR/audio_master.mp3")
elif [ -f "$DIR/vo_full.mp3" ]; then
  AUDIO_ARG=(--audio "$DIR/vo_full.mp3")
fi

"$PY" "$RENDERER" "$DIR/index.html" "${AUDIO_ARG[@]}" --out "$DIR/${SLUG}_final.mp4"

OUT="$DIR/${SLUG}_final.mp4"
echo ""
if [ -f "$OUT" ]; then
  echo "Ready: $OUT"
  command -v open >/dev/null 2>&1 && open -R "$OUT" || true
fi

echo ""
read -n 1 -s -r -p "Press any key to close..."
echo ""
