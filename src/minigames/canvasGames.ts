import type { MinigameDef } from '../content/types';
import { el, sfx, slab } from '../ui/dom';
import { wauOutline } from '../world/Kit';

import type { MgCtx } from './index';

type Def<K extends MinigameDef['kind']> = Extract<MinigameDef, { kind: K }>;
export const W = 720, H = 405;
export const INK = '#160F2B';

export interface Stage {
  g: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  pointer: { x: number; y: number; down: boolean; active: boolean };
  keys: Set<string>;
  loop: (fn: (dt: number, t: number) => void) => void;
  onKey: (code: string, fn: () => void) => void;
}

export function stage(ctx: MgCtx): Stage {
  const box = el('div', 'mg-stage');
  const canvas = el('canvas');
  canvas.width = W; canvas.height = H;
  box.append(canvas);
  ctx.stage.append(box);
  const g = canvas.getContext('2d')!;
  const pointer = { x: W / 2, y: H / 2, down: false, active: false };
  const keys = new Set<string>();
  const binds = new Map<string, () => void>();
  const pos = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * W;
    pointer.y = ((e.clientY - r.top) / r.height) * H;
  };
  canvas.addEventListener('pointerdown', (e) => { pointer.down = true; pointer.active = true; pos(e); try { canvas.setPointerCapture(e.pointerId); } catch { /* */ } });
  canvas.addEventListener('pointermove', (e) => { pos(e); if (e.pointerType === 'mouse') pointer.active = true; });
  canvas.addEventListener('pointerup', () => { pointer.down = false; });
  canvas.addEventListener('pointercancel', () => { pointer.down = false; });
  const kd = (e: KeyboardEvent) => {
    keys.add(e.code);
    const fn = binds.get(e.code);
    if (fn && !e.repeat) { e.preventDefault(); fn(); }
    if (['ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) e.preventDefault();
  };
  const ku = (e: KeyboardEvent) => keys.delete(e.code);
  window.addEventListener('keydown', kd);
  window.addEventListener('keyup', ku);
  ctx.win.closed.then(() => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });
  let raf = 0;
  return {
    g, canvas, pointer, keys,
    onKey: (code, fn) => binds.set(code, fn),
    loop: (fn) => {
      let last = performance.now();
      const start = last;
      const tick = (now: number) => {
        if (!ctx.alive() || !canvas.isConnected) return;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        fn(dt, (now - start) / 1000);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      ctx.win.closed.then(() => cancelAnimationFrame(raf));
    },
  };
}

export function text(g: CanvasRenderingContext2D, s: string, x: number, y: number, size = 22, color = '#fff', align: CanvasTextAlign = 'center'): void {
  g.font = `600 ${size}px Fredoka, sans-serif`;
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  g.lineWidth = size * 0.22;
  g.strokeStyle = INK;
  g.strokeText(s, x, y);
  g.fillStyle = color;
  g.fillText(s, x, y);
}
export function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  g.beginPath(); g.roundRect(x, y, w, h, r);
}

// ------------------------------------------------------------------ shared scenery helpers (2026-12-01)
/** Chibi kid seen from the side. arms: 'walk' | 'up' (holding a kite string). */
function drawKid(g: CanvasRenderingContext2D, x: number, y: number, k: number, t: number, walking: boolean, arms: 'walk' | 'up' = 'walk'): void {
  g.save(); g.translate(x, y); g.scale(k, k);
  g.lineWidth = 3; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round';
  const st = walking ? Math.sin(t * 9) * 6 : 0;
  // legs
  g.fillStyle = '#2D3A6B';
  rr(g, -9 + st * 0.6, -26, 8, 26, 3); g.fill(); g.stroke();
  rr(g, 1 - st * 0.6, -26, 8, 26, 3); g.fill(); g.stroke();
  g.fillStyle = '#FFFFFF'; rr(g, -11 + st * 0.6, -4, 11, 6, 3); g.fill(); g.stroke(); rr(g, -1 - st * 0.6, -4, 11, 6, 3); g.fill(); g.stroke();
  // backpack
  g.fillStyle = '#FF9E3D'; rr(g, -19, -52, 10, 22, 4); g.fill(); g.stroke();
  // body
  g.fillStyle = '#25C773'; rr(g, -12, -56, 24, 32, 8); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.25)'; rr(g, -9, -53, 8, 12, 4); g.fill();
  // arm
  g.strokeStyle = '#C68B5E'; g.lineWidth = 6;
  g.beginPath();
  if (arms === 'up') { g.moveTo(4, -50); g.lineTo(14, -66); } else { g.moveTo(2, -50); g.lineTo(6 - st * 0.8, -32); }
  g.stroke();
  g.strokeStyle = INK; g.lineWidth = 3;
  // head
  g.fillStyle = '#C68B5E'; g.beginPath(); g.arc(2, -70, 14, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(9, -72, 2.2, 0, Math.PI * 2); g.fill();
  // cap
  g.fillStyle = '#EE3D66'; g.beginPath(); g.arc(2, -73, 14, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
  rr(g, 8, -76, 14, 5, 2); g.fill(); g.stroke();
  g.restore();
}

function palm(g: CanvasRenderingContext2D, x: number, y: number, h: number, t: number, flip = 1): void {
  g.save(); g.translate(x, y); g.scale(flip, 1);
  g.strokeStyle = '#6B4226'; g.lineWidth = 9; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(18, -h * 0.5, 8, -h); g.stroke();
  const sway = Math.sin(t * 1.3) * 0.06;
  g.fillStyle = '#2F8A3C'; g.strokeStyle = INK; g.lineWidth = 2.5;
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.55 + sway;
    g.save(); g.translate(8, -h); g.rotate(a);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, -14, 62, 10); g.quadraticCurveTo(30, 0, 0, 0); g.fill(); g.stroke();
    g.restore();
  }
  g.fillStyle = '#7A4B2A'; g.beginPath(); g.arc(10, -h + 6, 5, 0, Math.PI * 2); g.arc(3, -h + 8, 5, 0, Math.PI * 2); g.fill();
  g.restore();
}

function drawWau(g: CanvasRenderingContext2D, outline: [number, number][], x: number, y: number, size: number, rot: number, body: string, t: number, tail = true): void {
  g.save(); g.translate(x, y); g.rotate(rot);
  if (tail) {
    g.strokeStyle = '#FFD24A'; g.lineWidth = 4;
    for (const off of [-0.25, 0.25]) {
      g.beginPath(); g.moveTo(off * size, size * 0.85);
      for (let i = 1; i <= 8; i++) g.lineTo(off * size + Math.sin(t * 5 + i * 0.9) * 7, size * 0.85 + i * size * 0.22);
      g.stroke();
    }
  }
  const path = (k: number) => { g.beginPath(); outline.forEach(([px, py], i) => (i ? g.lineTo(px * size * k, -py * size * k) : g.moveTo(px * size * k, -py * size * k))); g.closePath(); };
  path(1); g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = 3.5; g.strokeStyle = INK; g.stroke();
  path(0.86); g.fillStyle = body; g.fill();
  path(0.62); g.fillStyle = '#FFD24A'; g.fill();
  path(0.4); g.fillStyle = '#25A065'; g.fill();
  g.fillStyle = INK; g.fillRect(-1.5, -size * 1.3, 3, size * 2.2);
  // bow (busur) that hums
  g.strokeStyle = '#8A5A33'; g.lineWidth = 3;
  g.beginPath(); g.arc(0, -size * 1.05, size * 0.75, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
  g.restore();
}

// ================================================================== KITE (wau bulan) — forgiving, 2026-12-01
export function kiteGame(def: Def<'kite'>, ctx: MgCtx): void {
  const s = stage(ctx);
  const row = el('div', 'mg-controls');
  let held = false;
  const pull = slab('🪁 TAHAN UNTUK NAIK (SPACE)', 'go', undefined, 'big');
  pull.addEventListener('pointerdown', (e) => { e.preventDefault(); held = true; pull.classList.add('pressed'); });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) pull.addEventListener(ev, () => { held = false; pull.classList.remove('pressed'); });
  row.append(pull);
  ctx.stage.append(row);

  const ZONE: [number, number] = [0.42, 0.78];
  const target = Math.min(def.target, 8);
  let alt = 0.18, vel = 0, time = def.seconds, inZone = 0, ended = false, wasIn = false;
  let gustT = 5, gust = 0, gustDir = 0, msg = '', msgT = 0, acc = 0;
  const outline = wauOutline();
  const others = [{ x: 140, y: 90, c: '#3D93F0', s: 13, p: 0 }, { x: 600, y: 70, c: '#F25AA2', s: 11, p: 2 }, { x: 520, y: 150, c: '#FF9E3D', s: 9, p: 4 }];
  const status = () => { ctx.hud.innerHTML = `<span class="lf-pill">⭐ Dalam zon: ${inZone.toFixed(1)} / ${target} s</span><span class="lf-pill">⏱ ${Math.ceil(time)} s</span>`; };
  status();
  const horizon = H - 118;
  const top = 40, bot = horizon - 20;
  const yOf = (a: number) => bot - a * (bot - top);

  s.loop((dt, t) => {
    const g = s.g;
    if (ended) return;
    const pulling = held || s.keys.has('Space') || s.keys.has('ArrowUp') || s.pointer.down;
    time -= dt; acc += dt; msgT = Math.max(0, msgT - dt);
    // smooth, predictable: hold = rise, let go = glide down. Gusts are small and announced.
    vel += ((pulling ? 0.36 : -0.2) - vel) * Math.min(1, dt * 3.5);
    gustT -= dt;
    if (gustT <= 0) { gustDir = Math.random() < 0.5 ? -1 : 1; gust = 1.4; gustT = 5 + Math.random() * 3; msg = gustDir > 0 ? '🌬️ Angin tolak naik!' : '🌬️ Angin tolak turun!'; msgT = 1.4; }
    gust = Math.max(0, gust - dt);
    alt = Math.max(0.05, Math.min(0.97, alt + (vel + gustDir * 0.1 * Math.min(1, gust)) * dt));
    const isIn = alt >= ZONE[0] && alt <= ZONE[1];
    if (isIn) { inZone += dt; if (!wasIn) sfx('ok'); }
    wasIn = isIn;
    if (acc > 0.2) { acc = 0; status(); }
    if (inZone >= target) { ended = true; status(); sfx('win'); setTimeout(() => ctx.finish(true, 'Wau bulan kamu terbang tinggi! Busurnya berdengung "ngung-ngung" di langit pantai.', time > def.seconds * 0.5 ? 3 : time > def.seconds * 0.25 ? 2 : 1), 300); return; }
    if (time <= 0) { ended = true; ctx.finish(false, `${inZone.toFixed(1)} saat dalam zon. Tahan untuk naik, lepas untuk turun. Duduk dalam jalur hijau!`); return; }

    // sky + sun
    const sky = g.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, '#5AB8F2'); sky.addColorStop(0.7, '#BDE7FF'); sky.addColorStop(1, '#FFE6B8');
    g.fillStyle = sky; g.fillRect(0, 0, W, horizon);
    const sun = g.createRadialGradient(610, 70, 10, 610, 70, 90);
    sun.addColorStop(0, 'rgba(255,248,210,1)'); sun.addColorStop(0.3, 'rgba(255,230,150,.8)'); sun.addColorStop(1, 'rgba(255,230,150,0)');
    g.fillStyle = sun; g.fillRect(500, 0, 220, 180);
    g.fillStyle = 'rgba(255,255,255,.9)';
    for (let i = 0; i < 5; i++) {
      const cx = ((i * 190 + t * (8 + i * 2)) % (W + 240)) - 120, cy = 50 + (i % 3) * 40;
      g.beginPath(); g.ellipse(cx, cy, 46, 13, 0, 0, Math.PI * 2); g.ellipse(cx + 26, cy - 8, 26, 12, 0, 0, Math.PI * 2); g.ellipse(cx - 24, cy - 4, 22, 10, 0, 0, Math.PI * 2); g.fill();
    }
    // other kites far away
    for (const o of others) {
      const ox = o.x + Math.sin(t * 0.7 + o.p) * 14, oy = o.y + Math.sin(t * 1.1 + o.p) * 8;
      g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(ox, oy + o.s); g.lineTo(ox - 60, horizon); g.stroke();
      g.globalAlpha = 0.75; drawWau(g, outline, ox, oy, o.s, Math.sin(t + o.p) * 0.1, o.c, t, false); g.globalAlpha = 1;
    }
    // flying zone band
    const zy1 = yOf(ZONE[1]), zy0 = yOf(ZONE[0]);
    g.fillStyle = isIn ? 'rgba(123,245,166,.32)' : 'rgba(123,245,166,.18)';
    g.fillRect(0, zy1, W, zy0 - zy1);
    g.setLineDash([12, 10]); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, zy1); g.lineTo(W, zy1); g.moveTo(0, zy0); g.lineTo(W, zy0); g.stroke(); g.setLineDash([]);
    text(g, 'ZON TERBANG', 16, zy1 + 16, 15, '#FFFFFF', 'left');
    // sea
    g.fillStyle = '#2F96CF'; g.fillRect(0, horizon, W, 50);
    g.fillStyle = '#56C2E0'; g.fillRect(0, horizon + 30, W, 30);
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2.5;
    for (let r = 0; r < 3; r++) {
      g.beginPath();
      for (let x = 0; x <= W; x += 12) g.lineTo(x, horizon + 12 + r * 14 + Math.sin(x * 0.04 + t * (1.5 + r * 0.4) + r) * 2.5);
      g.stroke();
    }
    // beach
    g.fillStyle = '#E9C98A'; g.beginPath(); g.moveTo(0, H - 58); for (let x = 0; x <= W; x += 20) g.lineTo(x, H - 60 + Math.sin(x * 0.02) * 6); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    g.fillStyle = '#F6DFA4'; g.beginPath(); g.moveTo(0, H - 48); for (let x = 0; x <= W; x += 20) g.lineTo(x, H - 50 + Math.sin(x * 0.03 + 1) * 5); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    palm(g, 40, H - 40, 150, t);
    palm(g, W - 30, H - 36, 170, t + 1, -1);
    // kid + string + our wau
    const fx = 190, fy = H - 22;
    const kx = 420 + Math.sin(t * 0.9) * 40 * (1 - alt * 0.4), ky = yOf(alt);
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(fx + 14 * 1.1, fy - 66 * 1.1); g.quadraticCurveTo((fx + kx) / 2, Math.max(ky, fy - 60) + (pulling ? 10 : 50), kx, ky + 22); g.stroke();
    drawKid(g, fx, fy, 1.1, t, false, 'up');
    if (isIn) { g.globalAlpha = 0.5 + Math.sin(t * 8) * 0.3; g.strokeStyle = '#FFFFFF'; g.lineWidth = 2; for (const r of [44, 56]) { g.beginPath(); g.arc(kx, ky - 34, r, -2.4, -0.7); g.stroke(); } g.globalAlpha = 1; }
    drawWau(g, outline, kx, ky, 30, Math.sin(t * 2) * 0.1 + vel * 0.4, '#E6233F', t);
    if (isIn) text(g, '♪ ngung-ngung ♪', kx + 70, Math.max(52, ky - 40), 16, '#FFFFFF');
    // progress bar
    g.fillStyle = 'rgba(22,15,43,.6)'; rr(g, W / 2 - 150, 12, 300, 22, 11); g.fill();
    g.fillStyle = '#FFD24A'; rr(g, W / 2 - 147, 15, Math.max(14, 294 * (inZone / target)), 16, 8); g.fill();
    text(g, `${Math.floor((inZone / target) * 100)}%`, W / 2, 23, 14);
    // coaching
    const tip = alt < ZONE[0] ? '▲ TAHAN untuk naik' : alt > ZONE[1] ? '▼ LEPAS sikit' : 'Bagus! Kekalkan…';
    text(g, msgT > 0 ? msg : tip, W / 2, H - 22, 20, msgT > 0 ? '#FFD24A' : isIn ? '#7BF5A6' : '#FFFFFF');
  });
}

// ================================================================== CANOPY BRIDGE — forgiving, 2026-12-01
export function balanceGame(def: Def<'balance'>, ctx: MgCtx): void {
  const s = stage(ctx);
  const row = el('div', 'mg-controls');
  const hold = (b: HTMLButtonElement, on: (v: boolean) => void) => {
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); on(true); b.classList.add('pressed'); });
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => { on(false); b.classList.remove('pressed'); });
  };
  let bL = false, bR = false;
  const left = slab('◀ (A)', 'neutral', undefined, 'big'); hold(left, (v) => (bL = v));
  const snap = slab('📷 GAMBAR (C)', 'info', () => photo(), 'big');
  const right = slab('(D) ▶', 'neutral', undefined, 'big'); hold(right, (v) => (bR = v));
  row.append(left, snap, right);
  ctx.stage.append(row);
  s.onKey('KeyC', () => photo());
  s.onKey('Space', () => photo());

  let prog = 0, tilt = 0, tv = 0, time = def.seconds, freeze = 0, msg = '', msgT = 0, ended = false, falls = 0;
  let gust = 0, gustT = 3, warnT = 0, nextGust = 0;
  const got = new Set<string>();
  // each animal waits at its own point on the bridge; the walker stops until you snap it
  const stops = def.spots.map((name, k) => ({ name, at: (k + 1) / (def.spots.length + 1) }));
  let spot: { name: string; t: number } | null = null;
  const status = () => { ctx.hud.innerHTML = `<span class="lf-pill">🌉 ${Math.round(prog * 100)}%</span><span class="lf-pill">📷 ${got.size} / ${def.need}</span><span class="lf-pill">⏱ ${Math.ceil(time)} s</span>`; };
  status();
  function photo() {
    if (ended) return;
    if (spot && !got.has(spot.name)) { got.add(spot.name); sfx('snap'); msg = `📷 ${spot.name}!`; msgT = 1.4; flash = 1; setTimeout(() => { spot = null; }, 500); }
    else { sfx('click'); msg = 'Belum ada haiwan. Terus berjalan!'; msgT = 0.9; }
    status();
  }
  let flash = 0, acc = 0;
  s.canvas.addEventListener('pointerdown', () => { if (spot) photo(); });
  const sx = 70, ex = W - 70, by = 268;

  s.loop((dt, t) => {
    const g = s.g;
    if (ended) return;
    time -= dt; acc += dt; msgT = Math.max(0, msgT - dt); flash = Math.max(0, flash - dt * 3);
    const lean = ((bR || s.keys.has('KeyD') || s.keys.has('ArrowRight')) ? 1 : 0) - ((bL || s.keys.has('KeyA') || s.keys.has('ArrowLeft')) ? 1 : 0);
    const nextStop = stops.find((st) => !got.has(st.name) && prog >= st.at - 0.001);
    if (nextStop && !spot) { spot = { name: nextStop.name, t: 0 }; sfx('ok'); }
    if (spot) spot.t += dt;
    const walking = freeze <= 0 && !spot;
    // gusts are announced 1 s ahead, and are gentle
    gustT -= dt;
    if (gustT <= 0 && warnT <= 0) { nextGust = Math.random() < 0.5 ? -1 : 1; warnT = 1; }
    if (warnT > 0) { warnT -= dt; if (warnT <= 0) { gust = nextGust; gustT = 2.5 + Math.random() * 2; setTimeout(() => { gust = 0; }, 1200); } }
    if (freeze > 0) { freeze -= dt; tilt *= 0.85; tv = 0; }
    else {
      tv += (gust * 0.55 + tilt * 0.25 + lean * 1.4) * dt;
      tv *= Math.pow(0.2, dt);
      tilt += tv * dt * 1.3;
      tilt *= 1 - dt * 0.25; // the bridge settles on its own
      if (walking) prog = Math.min(1, prog + dt / 20);
      if (Math.abs(tilt) > 1) { freeze = 0.8; falls++; tilt = 0; msg = 'Hup! Pegang tali…'; msgT = 1; sfx('bad'); }
    }
    if (acc > 0.25) { acc = 0; status(); }
    if (prog >= 1 && got.size >= Math.min(def.need, stops.length)) { ended = true; status(); sfx('win'); setTimeout(() => ctx.finish(true, `Kamu melintas jambatan kanopi dan merakam ${got.size} haiwan hutan. Hebat!`, falls === 0 ? 3 : falls <= 2 ? 2 : 1), 300); return; }
    if (time <= 0) { ended = true; ctx.finish(false, 'Masa tamat. Condong ke arah bertentangan angin supaya tak jatuh!'); return; }

    // rainforest backdrop
    const sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#E6F7D8'); sky.addColorStop(0.5, '#A8D69A'); sky.addColorStop(1, '#3C7A3A');
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,230,.18)';
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(80 + i * 150, 0); g.lineTo(140 + i * 150, 0); g.lineTo(40 + i * 150 + 200, H); g.lineTo(i * 150 + 160, H); g.fill(); }
    const layers = [['#B5DCA0', 120, 0.15], ['#86C072', 175, 0.35], ['#5A9E4B', 235, 0.6]] as const;
    for (const [col, yy, par] of layers) {
      g.fillStyle = col; g.beginPath(); g.moveTo(0, H);
      for (let x = -20; x <= W + 20; x += 34) { const xx = x - ((prog * 300 * par) % 34); g.lineTo(xx, yy - 18 - Math.abs(Math.sin(x * 0.13 + yy)) * 26); }
      g.lineTo(W, H); g.fill();
      g.fillStyle = 'rgba(230,247,216,.25)'; g.fillRect(0, yy, W, 30);
    }
    // giant trees with platforms
    for (const [tx, dir] of [[0, 1], [W, -1]] as const) {
      g.fillStyle = '#6B4A2E'; g.strokeStyle = INK; g.lineWidth = 3;
      g.fillRect(tx - (dir < 0 ? 60 : 0), 0, 60, H); g.strokeRect(tx - (dir < 0 ? 60 : 0), -4, 60, H + 8);
      g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2;
      for (let y = 20; y < H; y += 46) { g.beginPath(); g.moveTo(tx + dir * 12, y); g.lineTo(tx + dir * 34, y + 22); g.stroke(); }
      g.fillStyle = '#A0743F'; g.strokeStyle = INK; g.lineWidth = 3;
      rr(g, dir > 0 ? 0 : W - 86, by - 4, 86, 14, 4); g.fill(); g.stroke();
    }
    // hanging vines
    g.strokeStyle = '#2E6B2A'; g.lineWidth = 3;
    for (const vx of [150, 330, 520]) { g.beginPath(); g.moveTo(vx, 0); g.quadraticCurveTo(vx + Math.sin(t + vx) * 14, 60, vx + Math.sin(t * 0.8 + vx) * 8, 110); g.stroke(); g.fillStyle = '#4FA04A'; g.beginPath(); g.ellipse(vx + Math.sin(t * 0.8 + vx) * 8, 112, 7, 4, 0.5, 0, Math.PI * 2); g.fill(); }
    // bridge
    const sway = Math.sin(t * 1.6) * 3 + tilt * 6;
    const yAt = (x: number) => by + Math.sin(((x - sx) / (ex - sx)) * Math.PI) * (24 + sway);
    g.strokeStyle = '#D9B57A'; g.lineWidth = 3;
    g.beginPath(); for (let x = sx; x <= ex; x += 8) g.lineTo(x, yAt(x) - 52); g.stroke();
    for (let x = sx; x <= ex; x += 18) {
      g.fillStyle = '#B98A5A'; g.strokeStyle = INK; g.lineWidth = 2;
      g.fillRect(x, yAt(x), 15, 8); g.strokeRect(x, yAt(x), 15, 8);
    }
    // walker
    const wx = sx + 26 + prog * (ex - sx - 70), wy = yAt(wx);
    g.save(); g.translate(wx, wy); g.rotate(tilt * 0.55); drawKid(g, 0, 0, 0.85, t, walking); g.restore();
    // front netting
    g.strokeStyle = 'rgba(232,197,138,.9)'; g.lineWidth = 2;
    g.beginPath(); for (let x = sx; x <= ex; x += 8) g.lineTo(x, yAt(x) - 40); g.stroke();
    for (let x = sx; x <= ex; x += 18) { g.beginPath(); g.moveTo(x, yAt(x)); g.lineTo(x + 9, yAt(x) - 40); g.moveTo(x + 18, yAt(x)); g.lineTo(x + 9, yAt(x) - 40); g.stroke(); }
    // mist
    const mist = g.createLinearGradient(0, H - 90, 0, H);
    mist.addColorStop(0, 'rgba(230,247,216,0)'); mist.addColorStop(1, 'rgba(230,247,216,.75)');
    g.fillStyle = mist; g.fillRect(0, H - 90, W, 90);
    // gust warning
    if (warnT > 0 || gust !== 0) {
      const d = warnT > 0 ? nextGust : gust;
      g.globalAlpha = warnT > 0 ? 0.6 + Math.sin(t * 20) * 0.3 : 0.9;
      text(g, d > 0 ? '💨 ANGIN DARI KIRI → condong ◀' : 'condong ▶ ← ANGIN DARI KANAN 💨', W / 2, 92, 20, '#FFFFFF');
      g.globalAlpha = 1;
    }
    // balance gauge
    const gx = W / 2, gy = 66;
    g.lineWidth = 14; g.lineCap = 'round';
    g.strokeStyle = 'rgba(22,15,43,.55)'; g.beginPath(); g.arc(gx, gy, 46, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
    g.strokeStyle = '#25C773'; g.beginPath(); g.arc(gx, gy, 46, Math.PI * 1.32, Math.PI * 1.68); g.stroke();
    g.lineCap = 'butt';
    const na = Math.PI * 1.5 + tilt * Math.PI * 0.4;
    g.strokeStyle = Math.abs(tilt) > 0.65 ? '#FF7A98' : '#FFD24A'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + Math.cos(na) * 50, gy + Math.sin(na) * 50); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(gx, gy, 6, 0, Math.PI * 2); g.fill();
    // animal
    if (spot) {
      const a = Math.min(1, spot.t * 3);
      g.globalAlpha = a;
      const ground = /tenuk|tapir|kuang/i.test(spot.name);
      const x = Math.min(W - 140, wx + 150), y = ground ? 336 : 150 + Math.sin(spot.t * 2.5) * 6;
      if (ground) { // forest floor below the bridge: earth, leaf litter, ferns
        g.fillStyle = '#4A3A22'; g.beginPath(); g.ellipse(x, y + 30, 120, 22, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#3F7F3A'; for (const fx of [-96, -70, 70, 98]) { g.beginPath(); g.ellipse(x + fx, y + 18, 18, 7, fx > 0 ? -0.5 : 0.5, 0, Math.PI * 2); g.fill(); }
      } else { g.strokeStyle = '#5A3A20'; g.lineWidth = 8; g.beginPath(); g.moveTo(x - 70, y + 40); g.lineTo(x + 80, y + 30); g.stroke(); }
      drawAnimal(g, spot.name, x, y, spot.t);
      text(g, spot.name, x, y - 52, 17, got.has(spot.name) ? '#7BF5A6' : '#FFFFFF');
      if (!got.has(spot.name)) { g.globalAlpha = a * (0.6 + Math.sin(t * 8) * 0.4); text(g, '📷 Tekan C atau ketik haiwan!', x, y + 68, 16, '#FFD24A'); }
      g.globalAlpha = 1;
    }
    if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash * 0.7})`; g.fillRect(0, 0, W, H); }
    if (msgT > 0) text(g, msg, W / 2, 130, 22, '#FFD24A');
    text(g, 'Jalan sendiri · ◀ ▶ untuk seimbang · 📷 bila haiwan muncul', 14, H - 14, 13, '#ECE9FA', 'left');
  });
}

export function drawAnimal(g: CanvasRenderingContext2D, name: string, x: number, y: number, t: number): void {
  g.lineWidth = 3; g.strokeStyle = INK;
  if (/tenuk|tapir/i.test(name)) {
    // Malayan tapir: black front and back, white saddle, short trunk (Taman Negara)
    const step = Math.sin(t * 4) * 3;
    g.fillStyle = '#141414';
    for (const [lx, ph] of [[-26, 1], [-14, -1], [16, 1], [28, -1]] as const) { rr(g, x + lx, y + 10, 8, 22 + ph * step * 0.3, 3); g.fill(); g.stroke(); }
    g.fillStyle = '#141414'; g.beginPath(); g.ellipse(x, y, 40, 20, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.save(); g.beginPath(); g.ellipse(x, y, 39, 19, 0, 0, Math.PI * 2); g.clip(); g.fillStyle = '#ECE9F2'; g.fillRect(x - 18, y - 22, 34, 44); g.restore();
    g.fillStyle = '#141414'; g.beginPath(); g.ellipse(x + 40, y - 6, 15, 12, 0.2, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(x + 50, y - 4); g.quadraticCurveTo(x + 64, y - 2, x + 62, y + 10); g.lineTo(x + 56, y + 8); g.quadraticCurveTo(x + 56, y + 2, x + 48, y + 4); g.fill();
    g.fillStyle = '#ECE9F2'; g.beginPath(); g.ellipse(x + 34, y - 18, 4, 5, -0.4, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x + 44, y - 9, 2, 0, Math.PI * 2); g.fill();
  } else if (/kuang/i.test(name)) {
    // great argus (kuang raya): speckled brown body, blue bare head, very long tail
    g.strokeStyle = '#6B4A2E'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 20, y); g.quadraticCurveTo(x - 70, y - 10 + Math.sin(t * 2) * 3, x - 110, y + 6); g.stroke();
    g.beginPath(); g.moveTo(x - 20, y + 4); g.quadraticCurveTo(x - 64, y + 4, x - 100, y + 16); g.stroke();
    g.lineCap = 'butt'; g.lineWidth = 3; g.strokeStyle = INK;
    g.fillStyle = '#7A5A38'; g.beginPath(); g.ellipse(x, y, 28, 18, -0.1, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#E8D2A6'; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(x - 18 + (k % 5) * 9, y - 6 + Math.floor(k / 5) * 9, 1.8, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = '#4A6FC0'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 18, y - 8); g.quadraticCurveTo(x + 26, y - 24, x + 30, y - 32); g.stroke();
    g.lineWidth = 3; g.strokeStyle = INK;
    g.fillStyle = '#4A6FC0'; g.beginPath(); g.arc(x + 32, y - 36, 8, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#1E120C'; g.fillRect(x + 28, y - 44, 6, 4);
    g.fillStyle = '#E8C58A'; g.beginPath(); g.moveTo(x + 39, y - 38); g.lineTo(x + 46, y - 35); g.lineTo(x + 39, y - 33); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x + 34, y - 38, 1.8, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#B07A4A'; g.lineWidth = 3; for (const lx of [-6, 6]) { g.beginPath(); g.moveTo(x + lx, y + 16); g.lineTo(x + lx, y + 30); g.stroke(); }
  } else if (/enggang/i.test(name)) {
    g.fillStyle = '#1E120C'; g.beginPath(); g.ellipse(x, y + 4, 34, 18, -0.15, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#FFFFFF'; rr(g, x - 50, y + 6, 22, 10, 4); g.fill(); g.stroke();
    g.fillStyle = '#1E120C'; g.beginPath(); g.arc(x + 26, y - 12, 13, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#FFB224'; g.beginPath(); g.moveTo(x + 36, y - 16); g.quadraticCurveTo(x + 70, y - 12, x + 76, y + 2); g.lineTo(x + 36, y - 4); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#E6233F'; g.beginPath(); g.moveTo(x + 32, y - 22); g.quadraticCurveTo(x + 58, y - 34, x + 62, y - 18); g.lineTo(x + 38, y - 16); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x + 29, y - 14, 3, 0, Math.PI * 2); g.fill();
  } else if (/lotong/i.test(name)) {
    g.strokeStyle = '#4A4A52'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 14, y + 30); g.quadraticCurveTo(x + 40, y + 50, x + 30 + Math.sin(t * 2) * 6, y + 80); g.stroke();
    g.lineWidth = 3; g.strokeStyle = INK;
    g.fillStyle = '#4A4A52'; g.beginPath(); g.ellipse(x, y + 18, 20, 24, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.arc(x, y - 14, 18, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#ECE9FA'; g.beginPath(); g.arc(x - 7, y - 16, 6, 0, Math.PI * 2); g.arc(x + 7, y - 16, 6, 0, Math.PI * 2); g.fill();
    g.fillStyle = INK; g.beginPath(); g.arc(x - 7, y - 16, 2.5, 0, Math.PI * 2); g.arc(x + 7, y - 16, 2.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#B8B4C8'; g.beginPath(); g.ellipse(x, y - 6, 7, 5, 0, 0, Math.PI * 2); g.fill();
  } else {
    const f = 0.35 + Math.abs(Math.sin(t * 10)) * 0.65;
    for (const side of [-1, 1]) {
      g.fillStyle = '#141414'; g.beginPath(); g.ellipse(x + side * 22 * f, y - 6, 24 * f + 3, 16, side * 0.3, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#2FD27A'; g.beginPath(); g.ellipse(x + side * 22 * f, y - 6, 14 * f + 2, 5, side * 0.3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#141414'; g.beginPath(); g.ellipse(x + side * 14 * f, y + 14, 12 * f + 2, 10, -side * 0.4, 0, Math.PI * 2); g.fill(); g.stroke();
    }
    g.fillStyle = '#E6233F'; rr(g, x - 3, y - 18, 6, 36, 3); g.fill(); g.stroke();
  }
}
