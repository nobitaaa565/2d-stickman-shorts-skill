/**
 * stickman-engine.js — Universal, Zero-Barrier 2D/2.5D Stickman Shorts Engine
 *
 * Locks ONLY the universal, error-prone studio primitives (faceless 2.5D puppets,
 * minimalist reaction icons, fixed-slot Helvetica Neue subtitles, anti-blank
 * talking clouds, Theme 3 editorial top titles, smooth camera/transitions, and
 * preview controls) while leaving 100% creative freedom for custom scenes, props,
 * lighting, animals, vehicles, and Dark-Void Logic Screens in reel.js.
 *
 * Compatible with Chrome AND offline Node + rsvg-convert (tools/render_svg_local.py).
 */
(() => {
  const NS = 'http://www.w3.org/2000/svg';

  const $ = (id) => document.getElementById(id);
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const prog = (t, t0, t1) => clamp((t - t0) / Math.max(0.001, t1 - t0), 0, 1);
  const easeInOut = (t) => {
    t = clamp(t);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  };
  const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const easeIn = (t) => Math.pow(clamp(t), 3);
  const easeOutBack = (t) => {
    t = clamp(t);
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  function clear(node) {
    if (node) node.innerHTML = '';
  }

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    if (parent) parent.appendChild(node);
    return node;
  }

  function limb2(root, a1, len1, a2, len2) {
    const mid = { x: root.x + Math.cos(a1) * len1, y: root.y + Math.sin(a1) * len1 };
    const end = { x: mid.x + Math.cos(a2) * len2, y: mid.y + Math.sin(a2) * len2 };
    return [mid, end];
  }

  function evalCam(keys, t) {
    if (!keys || !keys.length) return { fx: 540, fy: 960, s: 1 };
    if (t <= keys[0].t) return keys[0];
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i], b = keys[i + 1];
      if (t >= a.t && t <= b.t) {
        const p = easeInOut((t - a.t) / Math.max(0.001, b.t - a.t));
        return { fx: lerp(a.fx, b.fx, p), fy: lerp(a.fy, b.fy, p), s: lerp(a.s, b.s, p) };
      }
    }
    return keys[keys.length - 1];
  }

  function applyCam(worldEl, fx, fy, s, sx = 0, sy = 0) {
    if (!worldEl) return;
    worldEl.setAttribute(
      'transform',
      `translate(${(540 + sx).toFixed(1)},${(960 + sy).toFixed(1)}) scale(${s.toFixed(4)}) translate(${(-fx).toFixed(1)},${(-fy).toFixed(1)})`
    );
  }

  // ─── 1. Universal Seamless 2.5D Vector Puppet (Zero Exposed Joint Seams) ─────
  // STRICT FACELESS CONTRACT: Zero eyes, zero mouths. Uses two-pass outline-then-fill
  // continuous limb & torso geometry so knees, elbows, hips, ankles, and shoulders
  // merge seamlessly like studio 2D animation (no mannequin rings or segmented cuts).
  function drawCapsule(parent, x1, y1, x2, y2, thickness, fill, outline = '#12151c') {
    const outer = thickness + Math.max(4, thickness * 0.45);
    el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: outline, 'stroke-width': outer.toFixed(1), 'stroke-linecap': 'round' }, parent);
    el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: fill, 'stroke-width': thickness.toFixed(1), 'stroke-linecap': 'round' }, parent);
  }

  function footPathD(ax, ay, dir, s) {
    const fx = ax + dir * 20 * s;
    const fy = ay + 5.5 * s;
    return `M ${(ax - dir * 5.5 * s).toFixed(1)},${(ay - 3.5 * s).toFixed(1)} L ${(ax + dir * 7 * s).toFixed(1)},${(ay - 3.5 * s).toFixed(1)} Q ${(fx + dir * 2 * s).toFixed(1)},${(ay + 1 * s).toFixed(1)} ${fx.toFixed(1)},${fy.toFixed(1)} L ${(ax - dir * 6.5 * s).toFixed(1)},${fy.toFixed(1)} Z`;
  }

  function drawFoot(parent, ax, ay, dir, s, fill, outline = '#12151c') {
    el('path', { d: footPathD(ax, ay, dir, s), fill, stroke: outline, 'stroke-width': (4.6 * s).toFixed(1), 'stroke-linejoin': 'round' }, parent);
  }

  function drawContinuousLimb(parent, p0, p1, p2, w, outW, fill, outline, footOpts = null) {
    const d = `M ${p0.x.toFixed(1)},${p0.y.toFixed(1)} L ${p1.x.toFixed(1)},${p1.y.toFixed(1)} L ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    // Pass 1: Continuous outer silhouette stroke (zero internal joint seams)
    el('path', { d, fill: 'none', stroke: outline, 'stroke-width': (w + outW * 2).toFixed(1), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
    if (footOpts) {
      el('path', { d: footPathD(p2.x, p2.y, footOpts.dir, footOpts.s), fill: outline, stroke: outline, 'stroke-width': (outW * 2).toFixed(1), 'stroke-linejoin': 'round' }, parent);
    }
    // Pass 2: Seamless inner body fill
    el('path', { d, fill: 'none', stroke: fill, 'stroke-width': w.toFixed(1), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
    if (footOpts) {
      el('path', { d: footPathD(p2.x, p2.y, footOpts.dir, footOpts.s), fill, stroke: 'none' }, parent);
    }
  }

  function drawPuppet(container, pose) {
    if (!pose.append) clear(container);
    const s = pose.scale || 1.0;
    const dir = pose.dir || 1;
    const goldMode = !!pose.goldMode;
    const dimMode = !!pose.dimMode;
    const outline = pose.outline || (goldMode ? '#f59e0b' : '#12151c');
    const backCol = pose.backFill || (goldMode ? '#fde68a' : (dimMode ? '#6f7784' : '#c4ccd8'));
    const torsoCol = pose.torsoFill || (goldMode ? '#fef9c3' : (dimMode ? '#8a93a2' : '#f4f7fb'));
    const frontCol = pose.frontFill || (goldMode ? '#ffffff' : (dimMode ? '#9aa3b2' : '#ffffff'));
    const outW = Math.max(2.2, 4.4 * s);

    const { hip, shoulder, neck, head, lKnee, lAnkle, rKnee, rAnkle, lElbow, lHand, rElbow, rHand } = pose;

    if (!pose.noShadow) {
      el('ellipse', {
        cx: hip.x.toFixed(1), cy: (pose.groundY || 1232).toFixed(1),
        rx: (46 * s).toFixed(1), ry: (10 * s).toFixed(1),
        fill: '#04060b', opacity: '0.45'
      }, container);
    }

    // 1. Back leg & back arm (each is one continuous outlined limb: zero knee/elbow/ankle seams)
    drawContinuousLimb(container, hip, lKnee, lAnkle, 13.5 * s, outW, backCol, outline, { dir, s });
    drawContinuousLimb(container, shoulder, lElbow, lHand, 11.5 * s, outW, backCol, outline);

    // 2. Torso + Neck (unified two-pass so neck flows cleanly into torso with crisp outer outline)
    const ta = Math.atan2(shoulder.y - hip.y, shoulder.x - hip.x);
    const nx = -Math.sin(ta), ny = Math.cos(ta);
    const shW = 18 * s, hipW = 13.5 * s;
    const torsoD = [
      `M ${(shoulder.x + nx * shW).toFixed(1)},${(shoulder.y + ny * shW).toFixed(1)}`,
      `L ${(hip.x + nx * hipW).toFixed(1)},${(hip.y + ny * hipW).toFixed(1)}`,
      `Q ${hip.x.toFixed(1)},${(hip.y + 11 * s).toFixed(1)} ${(hip.x - nx * hipW).toFixed(1)},${(hip.y - ny * hipW).toFixed(1)}`,
      `L ${(shoulder.x - nx * shW).toFixed(1)},${(shoulder.y - ny * shW).toFixed(1)}`,
      `Q ${shoulder.x.toFixed(1)},${(shoulder.y - 13 * s).toFixed(1)} ${(shoulder.x + nx * shW).toFixed(1)},${(shoulder.y + ny * shW).toFixed(1)} Z`
    ].join(' ');
    const neckD = `M ${shoulder.x.toFixed(1)},${shoulder.y.toFixed(1)} L ${neck.x.toFixed(1)},${neck.y.toFixed(1)}`;

    el('path', { d: neckD, fill: 'none', stroke: outline, 'stroke-width': (10.5 * s + outW * 2).toFixed(1), 'stroke-linecap': 'round' }, container);
    el('path', { d: torsoD, fill: outline, stroke: outline, 'stroke-width': (outW * 2).toFixed(1), 'stroke-linejoin': 'round' }, container);
    el('path', { d: neckD, fill: 'none', stroke: torsoCol, 'stroke-width': (10.5 * s).toFixed(1), 'stroke-linecap': 'round' }, container);
    el('path', { d: torsoD, fill: torsoCol, stroke: 'none' }, container);

    // Optional built-in torso accents (apron, tie) OR open custom callback
    if (pose.apron) {
      const aD = `M ${(shoulder.x - nx * 12 * s).toFixed(1)},${(shoulder.y + 22 * s).toFixed(1)} L ${(shoulder.x + nx * 12 * s).toFixed(1)},${(shoulder.y + 22 * s).toFixed(1)} L ${(hip.x + nx * 15 * s).toFixed(1)},${(hip.y + 28 * s).toFixed(1)} L ${(hip.x - nx * 15 * s).toFixed(1)},${(hip.y + 28 * s).toFixed(1)} Z`;
      el('path', { d: aD, fill: typeof pose.apron === 'string' ? pose.apron : '#3b6e5c', stroke: outline, 'stroke-width': (3.4 * s).toFixed(1), 'stroke-linejoin': 'round' }, container);
    }
    if (pose.tie) {
      const tCol = typeof pose.tie === 'string' ? pose.tie : '#dc2626';
      el('path', {
        d: `M ${(shoulder.x + dir * 4 * s).toFixed(1)},${(shoulder.y + 8 * s).toFixed(1)} L ${(shoulder.x + dir * 11 * s).toFixed(1)},${(shoulder.y + 44 * s).toFixed(1)} L ${(shoulder.x + dir * 5 * s).toFixed(1)},${(shoulder.y + 56 * s).toFixed(1)} L ${(shoulder.x - dir * 1 * s).toFixed(1)},${(shoulder.y + 44 * s).toFixed(1)} Z`,
        fill: tCol, stroke: outline, 'stroke-width': (2.6 * s).toFixed(1), 'stroke-linejoin': 'round'
      }, container);
    }
    if (typeof pose.onTorso === 'function') pose.onTorso(container, pose);

    // 3. Clean Faceless Head (ZERO eyes, ZERO mouths!)
    const headR = 25 * s;
    el('circle', { cx: head.x.toFixed(1), cy: head.y.toFixed(1), r: headR.toFixed(1), fill: frontCol, stroke: outline, 'stroke-width': (outW * 1.15).toFixed(1) }, container);
    if (pose.rimColor && !goldMode) {
      el('path', {
        d: `M ${(head.x + dir * 4 * s).toFixed(1)},${(head.y - headR + 4 * s).toFixed(1)} A ${headR - 3 * s},${headR - 3 * s} 0 0 ${dir > 0 ? 1 : 0} ${(head.x + dir * (headR - 5 * s)).toFixed(1)},${(head.y + 8 * s).toFixed(1)}`,
        fill: 'none', stroke: pose.rimColor, 'stroke-width': (3.0 * s).toFixed(1), 'stroke-linecap': 'round', opacity: '0.78'
      }, container);
    }
    if (typeof pose.onHead === 'function') pose.onHead(container, head, headR, pose);

    // 4. Front leg (full leg outline visible, ZERO knee or ankle joint seam!)
    drawContinuousLimb(container, hip, rKnee, rAnkle, 14.0 * s, outW, frontCol, outline, { dir, s });
    if (typeof pose.onFrontLeg === 'function') pose.onFrontLeg(container, pose);

    // Custom held props behind front arm
    if (typeof pose.onHeldProp === 'function') pose.onHeldProp(container, pose);

    // 5. Front arm (full shoulder-to-hand outline visible over torso, ZERO elbow/knuckle seam & NO shoulder circle!)
    drawContinuousLimb(container, shoulder, rElbow, rHand, 12.0 * s, outW, frontCol, outline);
  }

  // ─── 2. Universal Minimalist Faceless Reaction Icons ─────────────────────────
  function drawReactionIcon(parent, kind, x, y, op = 1, scale = 1) {
    if (!parent || op <= 0.02) return;
    const g = el('g', {
      transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${scale.toFixed(3)})`,
      opacity: op.toFixed(2)
    }, parent);
    if (kind === '!' || kind === '?') {
      const t = el('text', {
        x: 0, y: 12, 'text-anchor': 'middle', 'font-size': 44, 'font-weight': '900',
        fill: kind === '!' ? '#fde047' : '#38bdf8', stroke: '#090b10', 'stroke-width': 6, 'paint-order': 'stroke fill'
      }, g);
      t.textContent = kind;
    } else if (kind === 'sweat' || kind === 'teardrop') {
      const col = kind === 'sweat' ? '#7dd3fc' : '#60a5fa';
      el('path', { d: 'M 0,-14 Q 10,2 0,10 Q -10,2 0,-14 Z', fill: col, stroke: '#090b10', 'stroke-width': 2.8 }, g);
    } else if (kind === 'anger') {
      el('polyline', { points: '-24,8 -36,-12 -22,-14 -34,-34', fill: 'none', stroke: '#ef4444', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
      el('polyline', { points: '24,8 36,-12 22,-14 34,-34', fill: 'none', stroke: '#f87171', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    } else if (kind === 'heart') {
      el('path', { d: 'M 0,14 C -24,-4 -20,-24 0,-10 C 20,-24 24,-4 0,14 Z', fill: '#fb7185', stroke: '#12151c', 'stroke-width': 3.5 }, g);
    } else if (kind === 'sparkle') {
      el('path', { d: 'M 0,-18 L 5,-5 L 18,0 L 5,5 L 0,18 L -5,5 L -18,0 L -5,-5 Z', fill: '#fef08a', stroke: '#090b10', 'stroke-width': 2.5 }, g);
    } else if (kind === 'breath') {
      el('circle', { cx: 0, cy: 0, r: 12, fill: '#7dd3fc', opacity: '0.45' }, g);
      el('circle', { cx: 16, cy: -6, r: 9, fill: '#bae6fd', opacity: '0.35' }, g);
    }
  }

  // ─── 3. Calibrated Helvetica Neue Bold Word-Width Metrics ────────────────────
  function measureWordW(word, fs) {
    let u = 0;
    for (const ch of word) {
      if ("ilIj!.,':;".includes(ch)) u += 0.30;
      else if ('tfr'.includes(ch)) u += 0.40;
      else if ('mwMW—'.includes(ch)) u += 0.86;
      else if (ch >= 'A' && ch <= 'Z') u += 0.68;
      else u += 0.575;
    }
    return u * fs;
  }

  // ─── 4. Universal Fixed-Slot Pre-Centered Subtitles (Exact Reels Style) ──────
  function buildSubChunks(specs) {
    return specs.map(([start, end, text, majorWords]) => {
      const majors = new Set((majorWords || []).map((w) => w.toLowerCase()));
      const raw = text.split(' ');
      const weights = raw.map((w) => Math.max(2, w.length) + (/[.,!?—:]/.test(w) ? 1.5 : 0));
      const sumW = weights.reduce((a, b) => a + b, 0);
      let cursor = start;
      const words = raw.map((w, i) => {
        const dur = ((end - start) * weights[i]) / sumW;
        const clean = w.replace(/[^a-zA-Z0-9'$]/g, '').toLowerCase();
        const item = { w, t0: cursor, t1: cursor + dur, isMajor: majors.has(clean) };
        cursor += dur;
        return item;
      });
      return { start, end, hold: end + 0.14, words };
    });
  }

  function renderSubtitles(layer, chunks, t, suppress = false, opts = {}) {
    clear(layer);
    if (suppress || !chunks) return;
    const chunk = chunks.find((c) => t >= c.start && t <= c.hold);
    if (!chunk) return;

    const FS = opts.fontSize || 48;
    const SPACE = opts.space || 16;
    const MAX_W = opts.maxW || 685;
    const exitOp = clamp((chunk.hold - t) / 0.14, 0, 1);
    const grp = el('g', { opacity: exitOp.toFixed(3) }, layer);

    const items = chunk.words.map((it) => {
      const ww = measureWordW(it.w, FS);
      const pad = it.isMajor ? 16 : 0;
      return { ...it, ww, pad, itemW: ww + pad * 2 };
    });

    const totalAll = items.reduce((s, it, i) => s + it.itemW + (i > 0 ? SPACE : 0), 0);
    const lines = [];
    if (totalAll <= MAX_W) {
      lines.push(items);
    } else {
      let bestSplit = Math.ceil(items.length / 2);
      let bestDiff = 1e9;
      for (let sp = 2; sp <= items.length - 2; sp++) {
        const w1 = items.slice(0, sp).reduce((s, it, i) => s + it.itemW + (i > 0 ? SPACE : 0), 0);
        const w2 = items.slice(sp).reduce((s, it, i) => s + it.itemW + (i > 0 ? SPACE : 0), 0);
        if (w1 <= MAX_W + 40 && w2 <= MAX_W + 40 && Math.abs(w1 - w2) < bestDiff) {
          bestDiff = Math.abs(w1 - w2);
          bestSplit = sp;
        }
      }
      lines.push(items.slice(0, bestSplit), items.slice(bestSplit));
    }

    const baseY = lines.length === 1 ? 1455 : 1418;
    lines.forEach((lineItems, li) => {
      // Pre-center FULL row width from frame 1 so words never shift horizontally mid-line!
      const fullLineW = lineItems.reduce((s, it, i) => s + it.itemW + (i > 0 ? SPACE : 0), 0);
      const scaleX = fullLineW > MAX_W ? MAX_W / fullLineW : 1;
      let curX = 540 - (fullLineW * scaleX) / 2;
      const y = baseY + li * 68;

      lineItems.forEach((it) => {
        const cx = curX + (it.itemW * scaleX) / 2;
        curX += (it.itemW + SPACE) * scaleX;
        if (t < it.t0) return;

        const e = easeOut(prog(t, it.t0, it.t0 + 0.20));
        const sc = (it.isMajor ? lerp(0.90, 1.04, e) : lerp(0.94, 1.0, e)) * scaleX;
        const dy = 24 * (1 - e);

        const wg = el('g', {
          transform: `translate(${cx.toFixed(1)},${(y + dy).toFixed(1)}) scale(${sc.toFixed(3)})`,
          opacity: e.toFixed(3)
        }, grp);

        if (it.isMajor) {
          el('rect', { x: (-it.itemW / 2).toFixed(1), y: -46, width: it.itemW.toFixed(1), height: 64, rx: 16, fill: 'url(#goldPillGrad)' }, wg);
          const txt = el('text', { x: 0, y: 0, 'text-anchor': 'middle', 'font-size': FS, 'font-weight': '800', fill: '#111111' }, wg);
          txt.textContent = it.w;
        } else {
          const txt = el('text', {
            x: 0, y: 0, 'text-anchor': 'middle', 'font-size': FS, 'font-weight': '700',
            fill: '#FAF7F2', stroke: '#0E1018', 'stroke-width': 7, 'stroke-linejoin': 'round', 'paint-order': 'stroke fill'
          }, wg);
          txt.textContent = it.w;
        }
      });
    });
  }

  // ─── 5. Universal Anti-Blank Talking Clouds (Character Dialogue Only) ────────
  function renderTalkingCloud(layer, clouds, t) {
    clear(layer);
    if (!clouds) return false;
    const dlg = clouds.find((d) => t >= d.start && t <= d.end);
    if (!dlg) return false;

    const popU = easeOutBack(prog(t, dlg.start, dlg.start + 0.16));
    const exitU = t > dlg.end - 0.12 ? clamp((dlg.end - t) / 0.12) : 1;
    const sc = lerp(0.86, 1.0, popU);

    const fs = 39;
    const gap = 15;
    const lineH = 54;
    const padX = 42;
    const padY = 28;

    let maxLinePx = 0;
    const measured = dlg.lines.map((line) => {
      const items = line.map(([w, t0, hl]) => {
        const tw = measureWordW(w, fs);
        const boxW = hl ? tw + 20 : tw;
        return { w, t0, hl: !!hl, tw, boxW };
      });
      const totalW = items.reduce((a, it) => a + it.boxW, 0) + gap * (items.length - 1);
      if (totalW > maxLinePx) maxLinePx = totalW;
      return { items, totalW };
    });

    const maxContentW = 590;
    const textScale = maxLinePx > maxContentW ? maxContentW / maxLinePx : 1;
    const cloudW = Math.max(300, Math.min(685, maxLinePx * textScale + padX * 2));
    const cloudH = dlg.lines.length * lineH + padY * 2;
    const rx = cloudW / 2, ry = cloudH / 2;

    const pal = {
      stern:  { fill: '#f8fafc', stroke: '#1e293b', text: '#0f172a', dim: '#94a3b8', hlBg: '#FFE047', hlText: '#111111' },
      warm:   { fill: '#fffbeb', stroke: '#f59e0b', text: '#1c1917', dim: '#a8a29e', hlBg: '#FFE047', hlText: '#111111' },
      urgent: { fill: '#fffbeb', stroke: '#f59e0b', text: '#1c1917', dim: '#a8a29e', hlBg: '#FFE047', hlText: '#111111' },
      angry:  { fill: '#fef2f2', stroke: '#dc2626', text: '#450a0a', dim: '#fca5a5', hlBg: '#dc2626', hlText: '#ffffff' },
      gold:   { fill: '#fffbeb', stroke: '#f59e0b', text: '#1c1917', dim: '#a8a29e', hlBg: '#FFE047', hlText: '#111111' }
    }[dlg.style || 'stern'];

    const shakeX = dlg.style === 'angry' ? Math.sin(t * 50) * 4 : 0;
    const shakeY = dlg.style === 'angry' ? Math.cos(t * 42) * 3 : 0;
    const cx = clamp(dlg.cx, 175 + rx, 895 - rx) + shakeX;
    const cy = clamp(dlg.cy, 410 + ry, 920) + shakeY;

    const root = el('g', {
      transform: `translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${sc.toFixed(3)})`,
      opacity: exitU.toFixed(3)
    }, layer);

    const tx = dlg.tailX - cx;
    const ty = clamp(dlg.tailY - cy, ry + 30, ry + 140);
    const bx = clamp(tx * 0.48, -rx * 0.45, rx * 0.45);
    const tailD = `M ${(bx - 20).toFixed(1)},${(ry - 6).toFixed(1)} Q ${(bx - 4).toFixed(1)},${(ry + (ty - ry) * 0.55).toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)} Q ${(bx + 14).toFixed(1)},${(ry + (ty - ry) * 0.45).toFixed(1)} ${(bx + 22).toFixed(1)},${(ry - 6).toFixed(1)} Z`;

    el('path', { d: tailD, fill: pal.fill, stroke: pal.stroke, 'stroke-width': 6, 'stroke-linejoin': 'round' }, root);
    if (dlg.style === 'angry') {
      const pts = [];
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const b = i % 2 === 0 ? 1.07 : 0.96;
        pts.push(`${(Math.cos(a) * (rx + 10) * b).toFixed(1)},${(Math.sin(a) * (ry + 10) * b).toFixed(1)}`);
      }
      el('polygon', { points: pts.join(' '), fill: pal.fill, stroke: pal.stroke, 'stroke-width': 6, 'stroke-linejoin': 'round' }, root);
    } else {
      el('rect', { x: (-rx).toFixed(1), y: (-ry).toFixed(1), width: cloudW.toFixed(1), height: cloudH.toFixed(1), rx: 34, fill: pal.fill, stroke: pal.stroke, 'stroke-width': 6 }, root);
      el('path', { d: tailD, fill: pal.fill }, root);
    }

    const startY = -((dlg.lines.length - 1) * lineH) / 2 + 13;
    measured.forEach((line, li) => {
      const ly = startY + li * lineH;
      let curX = -(line.totalW * textScale) / 2;
      line.items.forEach((it) => {
        const wScaled = it.boxW * textScale;
        const wx = curX + wScaled / 2;
        curX += wScaled + gap * textScale;
        const spoken = t >= it.t0;
        const e = spoken ? easeOut(prog(t, it.t0, it.t0 + 0.14)) : 0;

        if (it.hl && spoken) {
          el('rect', {
            x: (wx - wScaled / 2).toFixed(1), y: (ly - 35 * textScale).toFixed(1),
            width: wScaled.toFixed(1), height: (48 * textScale).toFixed(1),
            rx: 12, fill: pal.hlBg, opacity: e.toFixed(2)
          }, root);
        }
        const txt = el('text', {
          x: wx.toFixed(1), y: ly.toFixed(1), 'text-anchor': 'middle',
          'font-size': (fs * textScale).toFixed(1), 'font-weight': spoken ? '800' : '700',
          fill: spoken ? (it.hl ? pal.hlText : pal.text) : pal.dim,
          opacity: spoken ? '1' : '0.45'
        }, root);
        txt.textContent = it.w;
      });
    });

    return true;
  }

  // ─── 6. Universal Theme 3 Editorial Top Title + Transition Veil + Closing ────
  function renderTopTitle(t, chapters) {
    const wrap = $('topTitleWrap');
    const kickerEl = $('topKickerText');
    const titleEl = $('topTitleText');
    const ruleEl = $('topAccentRule');
    if (!wrap || !chapters || !chapters.length) return;

    let active = chapters[0];
    for (const ch of chapters) {
      if (t >= ch.t) active = ch;
    }
    const warm = active.tone === 'amber' || active.tone === 'gold';
    const hIn = easeOut(prog(t, active.t, active.t + 0.32));
    const ruleIn = easeOut(prog(t, active.t + 0.04, active.t + 0.38));
    kickerEl.textContent = active.kicker || '';
    kickerEl.setAttribute('fill', warm ? '#FDE68A' : '#5EEAD4');
    titleEl.textContent = active.title || '';
    ruleEl.setAttribute('fill', warm ? '#F59E0B' : '#2DD4BF');
    const rw = 136 * ruleIn;
    ruleEl.setAttribute('x', (540 - rw / 2).toFixed(1));
    ruleEl.setAttribute('width', rw.toFixed(1));
    wrap.setAttribute('opacity', hIn.toFixed(3));
    wrap.setAttribute('transform', `translate(0,${(-14 * (1 - hIn)).toFixed(1)})`);
  }

  function renderTransitionVeil(t, cutTimes, halfDur = 0.16) {
    const veil = $('transitionVeil');
    if (!veil || !cutTimes) return;
    let op = 0;
    for (const c of cutTimes) {
      const dist = Math.abs(t - c);
      if (dist < halfDur) op = Math.max(op, 1 - dist / halfDur);
    }
    veil.setAttribute('opacity', (op * 0.92).toFixed(3));
  }

  function renderClosingPunchline(t, startT, line1, line2) {
    const wrap = $('closingPunchline');
    if (!wrap) return false;
    const l1 = $('closingLine1'), l2 = $('closingLine2');
    if (l1 && line1) l1.textContent = line1;
    if (l2 && line2) l2.textContent = line2;
    if (t >= startT) {
      const pp = easeOut(prog(t, startT, startT + 0.48));
      wrap.setAttribute('opacity', pp.toFixed(2));
      wrap.setAttribute('transform', `translate(0,${((1 - pp) * 16).toFixed(1)})`);
      return true;
    }
    wrap.setAttribute('opacity', '0');
    return false;
  }

  // ─── 7. Universal Browser Preview Controls + ?rec=1 Headless Hook ────────────
  function initPreview(totalDuration, onFrame) {
    window.TOTAL_DURATION = totalDuration;
    window.setTime = onFrame;
    window.renderFrame = onFrame;

    const isRec = typeof location !== 'undefined' && location.search && location.search.includes('rec=1');
    if (isRec) {
      const ov = $('start-overlay'); if (ov) ov.style.display = 'none';
      const cb = $('controls-bar'); if (cb) cb.style.display = 'none';
      const sz = $('safe-zone-overlay'); if (sz) sz.setAttribute('display', 'none');
      onFrame(0);
      return;
    }

    const audio = $('audio-track');
    const overlay = $('start-overlay');
    const btnPlay = $('btn-play');
    const btnMute = $('btn-mute');
    const btnSafe = $('btn-safe');
    const scrubber = $('scrubber');
    const readout = $('time-readout');
    const safeOverlay = $('safe-zone-overlay');

    if (scrubber) scrubber.max = totalDuration.toFixed(2);
    let playing = false, curT = 0, lastWall = 0;

    function syncUI(t) {
      if (scrubber) scrubber.value = t.toFixed(2);
      if (readout) readout.textContent = `${t.toFixed(2)} / ${totalDuration.toFixed(2)}s`;
      onFrame(t);
    }

    function tick(now) {
      if (!playing) return;
      if (audio && !audio.paused && !audio.ended && audio.readyState >= 2) {
        curT = audio.currentTime;
      } else {
        curT += Math.min(0.05, (now - lastWall) / 1000);
      }
      lastWall = now;
      if (curT >= totalDuration) {
        curT = totalDuration;
        playing = false;
        if (btnPlay) btnPlay.textContent = 'Replay';
        syncUI(curT);
        return;
      }
      syncUI(curT);
      requestAnimationFrame(tick);
    }

    function startPlay() {
      if (overlay) overlay.classList.add('hidden');
      if (curT >= totalDuration - 0.05) curT = 0;
      playing = true;
      lastWall = performance.now();
      if (btnPlay) btnPlay.textContent = 'Pause';
      if (audio) { audio.currentTime = curT; audio.play().catch(() => {}); }
      requestAnimationFrame(tick);
    }

    function pausePlay() {
      playing = false;
      if (btnPlay) btnPlay.textContent = 'Play';
      if (audio) audio.pause();
    }

    if (overlay) overlay.addEventListener('click', startPlay);
    if (btnPlay) btnPlay.addEventListener('click', () => (playing ? pausePlay() : startPlay()));
    if (btnMute) {
      btnMute.addEventListener('click', () => {
        if (!audio) return;
        audio.muted = !audio.muted;
        btnMute.textContent = audio.muted ? 'Unmute' : 'Mute';
        btnMute.classList.toggle('active', audio.muted);
      });
    }
    if (btnSafe && safeOverlay) {
      btnSafe.addEventListener('click', () => {
        const showing = safeOverlay.getAttribute('display') !== 'none';
        safeOverlay.setAttribute('display', showing ? 'none' : 'inline');
        btnSafe.classList.toggle('active', !showing);
      });
    }
    if (scrubber) {
      scrubber.addEventListener('input', () => {
        curT = parseFloat(scrubber.value);
        if (audio && audio.readyState >= 1) audio.currentTime = curT;
        syncUI(curT);
      });
    }

    syncUI(0);
  }

  window.StickmanEngine = {
    NS, $, clamp, lerp, prog, easeInOut, easeOut, easeIn, easeOutBack,
    clear, el, limb2, evalCam, applyCam,
    drawCapsule, drawFoot, drawPuppet, drawReactionIcon,
    measureWordW, buildSubChunks, renderSubtitles, renderTalkingCloud,
    renderTopTitle, renderTransitionVeil, renderClosingPunchline, initPreview
  };
})();
