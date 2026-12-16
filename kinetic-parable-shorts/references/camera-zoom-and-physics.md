# Camera Zoom Choreography & Biomechanical Puppet Reference

Reusable building blocks for 9:16 (`1080x1920`) SVG stickman parable Shorts.

## 1. Continuous World-Space Camera + Dynamic Zoom Evaluator

Always map a world focus point `(fx, fy)` to canvas center `(540, 960)` at scale `s`:

```js
const CAM_KEYS = [
  { t: 0.0,  fx: 250,  fy: 1180, s: 0.78 }, // Wide establishing shot
  { t: 2.8,  fx: 245,  fy: 1125, s: 1.24 }, // Push-in onto hero
  { t: 5.8,  fx: 350,  fy: 1055, s: 1.62 }, // Tight detail close-up
  { t: 8.6,  fx: 445,  fy: 1015, s: 1.76 }, // Macro focus beat
  { t: 13.4, fx: 720,  fy: 985,  s: 0.86 }, // Sweeping obstacle reveal pull-out
  { t: 16.05,fx: 640,  fy: 1085, s: 1.30 }, // Heavy slam zoom-punch + shake
  { t: 21.5, fx: 625,  fy: 1045, s: 1.68 }, // Intimate emotional close-up
  { t: 30.6, fx: 930,  fy: 855,  s: 0.59 }  // Grand finale zoom-out reveal
];

function evalCam(t) {
  if (t <= CAM_KEYS[0].t) return CAM_KEYS[0];
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    const a = CAM_KEYS[i], b = CAM_KEYS[i + 1];
    if (t >= a.t && t <= b.t) {
      const p = easeInOut((t - a.t) / Math.max(0.001, b.t - a.t));
      return { fx: lerp(a.fx, b.fx, p), fy: lerp(a.fy, b.fy, p), s: lerp(a.s, b.s, p) };
    }
  }
  return CAM_KEYS[CAM_KEYS.length - 1];
}
```

Apply to `<g id="cam-world">` with optional impact shake `(sx, sy)`:

```js
$('cam-world').setAttribute(
  'transform',
  `translate(${(540 + sx).toFixed(1)},${(960 + sy).toFixed(1)}) scale(${cam.s.toFixed(4)}) translate(${(-cam.fx).toFixed(1)},${(-cam.fy).toFixed(1)})`
);
```

### Safe-Zone Math Check for Tight Zooms (`1.5x–1.8x`)
Any world coordinate `(wx, wy)` lands on screen at:
- `screenX = 540 + (wx - fx) * s` (keep primary subject inside `180..900`)
- `screenY = 960 + (wy - fy) * s` (keep primary subject inside `360..1360`, clear of top title at `y = 318` and bottom subtitles at `y = 1446`)

## 2. Multi-Segment `@SimplyAnimatedVisuals` Puppet Pattern

- Separate outer charcoal stroke (`#0e1118`, `19–28px`) and inner light fill (`10–17px`) for back limbs (`#b8c0cc`), torso (`#eef2f7`), and front limbs (`#ffffff`).
- Grounded elliptical shadow (`opacity: 0.48–0.52` when planted, `0.10–0.14` when airborne).
- Parabolic jump arc: `y = yGround - 4 * u * (1 - u) * jumpHeight` preceded by a 0.35–0.45s crouch (`hipY: -46 -> -28`) and followed by landing compression + impact dust puff.
