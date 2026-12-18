// Pixel-art kit for the canvas mini-games (2026-12-04). Scenes are drawn at
// 240 x 135 and scaled x3 with no smoothing, so every shape is a crisp pixel block.
// Costumes and props follow real reference photos (see README "Mini-games v3").

export const LW = 240, LH = 135, PS = 3;

export class Pix {
  readonly c = document.createElement('canvas');
  readonly g: CanvasRenderingContext2D;
  constructor() {
    this.c.width = LW; this.c.height = LH;
    this.g = this.c.getContext('2d')!;
    this.g.imageSmoothingEnabled = false;
  }
  r(x: number, y: number, w: number, h: number, col: string): void {
    this.g.fillStyle = col;
    this.g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  }
  /** Filled pixel circle / ellipse. */
  e(cx: number, cy: number, rx: number, ry: number, col: string): void {
    this.g.fillStyle = col;
    const y0 = Math.round(cy - ry), y1 = Math.round(cy + ry);
    for (let y = y0; y <= y1; y++) {
      const k = (y - cy) / ry;
      if (Math.abs(k) > 1) continue;
      const w = Math.round(rx * Math.sqrt(1 - k * k));
      this.g.fillRect(Math.round(cx - w), y, w * 2 + 1, 1);
    }
  }
  /** Banded vertical gradient: hard steps between colours, the pixel-art way. */
  bands(y: number, h: number, cols: string[]): void {
    const step = h / cols.length;
    cols.forEach((c, i) => this.r(0, y + i * step, LW, Math.ceil(step) + 1, c));
  }
  /** One-pixel line (Bresenham). */
  line(x0: number, y0: number, x1: number, y1: number, col: string): void {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    this.g.fillStyle = col;
    for (let n = 0; n < 600; n++) {
      this.g.fillRect(x0, y0, 1, 1);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }
  /** Sprite from text rows; '.' is transparent, other chars index the palette. */
  spr(rows: string[], pal: Record<string, string>, x: number, y: number, flip = false): void {
    const w = rows[0].length;
    rows.forEach((row, j) => {
      for (let i = 0; i < w; i++) {
        const ch = row[flip ? w - 1 - i : i];
        if (ch === '.' || ch === ' ') continue;
        this.g.fillStyle = pal[ch] ?? '#f0f';
        this.g.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1);
      }
    });
  }
  /** Draw fn at s-times pixel size, anchored at (ax, ay) (e.g. a dancer's feet). */
  zoom(ax: number, ay: number, s: number, fn: () => void): void {
    this.g.save(); this.g.translate(ax, ay); this.g.scale(s, s); this.g.translate(-ax, -ay); fn(); this.g.restore();
  }
  /** Diamond (lozenge) outline of radius r. */
  diamond(cx: number, cy: number, r: number, col: string): void {
    for (let d = 0; d <= r; d++) { this.r(cx - r + d, cy - d, 1, 1, col); this.r(cx + r - d, cy - d, 1, 1, col); this.r(cx - r + d, cy + d, 1, 1, col); this.r(cx + r - d, cy + d, 1, 1, col); }
  }
  present(g: CanvasRenderingContext2D): void {
    g.imageSmoothingEnabled = false;
    g.drawImage(this.c, 0, 0, LW * PS, LH * PS);
  }
}

export const OUT = '#160F2B';

export interface Look {
  skin: string; top: string; accent?: string; bottom: string; feet?: string;
  skirt?: string; skirtStripe?: string; vest?: string; sash?: string;
  head: 'songkok' | 'tengkolok' | 'feathers' | 'hat' | 'scarf' | 'tudung' | 'hair' | 'silverCrown';
  headCol?: string; hair?: string;
}
export type Pose = 'idle' | 'stepL' | 'stepR' | 'lift' | 'back' | 'up' | 'clap' | 'swayL' | 'swayR' | 'crouch' | 'sit' | 'sitClap' | 'sitSwayL' | 'sitSwayR' | 'play';

/** A small pixel person, feet centred on (x, y). About 14 x 30 px. */
export function person(p: Pix, x: number, y: number, L: Look, pose: Pose = 'idle', flip = false): void {
  const R = (dx: number, dy: number, w: number, h: number, c: string) => p.r(flip ? x - dx - w : x + dx, y + dy, w, h, c);
  const sit = pose.startsWith('sit') || pose === 'play';
  const crouch = pose === 'crouch';
  const sway = pose === 'swayL' || pose === 'sitSwayL' ? -1 : pose === 'swayR' || pose === 'sitSwayR' ? 1 : 0;
  const top = sit ? -5 : crouch ? -4 : 0;          // how far the body drops
  const sx = sway;                                   // upper body leans
  // legs
  const feet = L.feet ?? OUT;
  if (sit) {
    // cross-legged: wide folded legs with knees out
    R(-8, -4, 16, 4, L.bottom); R(-8, -4, 3, 1, L.skirt ?? L.bottom); R(5, -4, 3, 1, L.skirt ?? L.bottom);
    R(-8, -1, 16, 1, 'rgba(0,0,0,.25)');
  } else if (crouch) {
    R(-6, -5, 3, 5, L.bottom); R(3, -5, 3, 5, L.bottom); R(-4, -6, 8, 2, L.bottom);
    R(-7, -1, 3, 1, feet); R(4, -1, 3, 1, feet);
  } else {
    let la = 0, ra = 0, lh = 0, rh = 0;
    if (pose === 'stepL') { la = -3; ra = 2; }
    if (pose === 'stepR') { la = -2; ra = 3; }
    if (pose === 'back') { la = 2; ra = -1; }
    if (pose === 'lift') { rh = 4; ra = 2; }
    R(-3 + la, -9, 2, 9 - lh, L.bottom); R(1 + ra, -9 - rh, 2, 9, L.bottom);
    R(-4 + la, -1, 3, 1, feet); R(1 + ra, -1 - rh, 3, 1, feet);
  }
  const by = y + top;                                // body base
  const RB = (dx: number, dy: number, w: number, h: number, c: string) => p.r(flip ? x - (dx + sx) - w : x + dx + sx, by + dy, w, h, c);
  // skirt / samping
  if (L.skirt) {
    const wide = pose === 'swayL' || pose === 'swayR' || pose === 'stepL' || pose === 'stepR' ? 1 : 0;
    RB(-5 - wide, -14, 10 + wide * 2, sit ? 5 : 7, L.skirt);
    if (L.skirtStripe) for (let k = 0; k < 3; k++) RB(-5 - wide, -12 + k * 2, 10 + wide * 2, 1, L.skirtStripe);
  }
  // torso
  RB(-4, -20, 8, 8, L.top);
  if (L.vest) { RB(-4, -20, 2, 7, L.vest); RB(2, -20, 2, 7, L.vest); }
  if (L.accent) RB(-4, -14, 8, 1, L.accent);
  if (L.sash) { RB(-4, -13, 8, 2, L.sash); RB(3, -12, 2, 4, L.sash); }
  // arms
  const arm = L.top, hand = L.skin;
  const armPose = (side: -1 | 1, kind: 'down' | 'up' | 'out' | 'in' | 'fwd') => {
    const ax = side < 0 ? -6 : 4;
    if (kind === 'down') { RB(ax, -19, 2, 6, arm); RB(ax, -13, 2, 1, hand); }
    if (kind === 'up') { RB(ax, -25, 2, 6, arm); RB(ax, -26, 2, 1, hand); }
    if (kind === 'out') { RB(side < 0 ? -9 : 4, -19, 5, 2, arm); RB(side < 0 ? -10 : 9, -19, 1, 2, hand); }
    if (kind === 'in') { RB(side < 0 ? -5 : 2, -17, 3, 2, arm); RB(side < 0 ? -2 : 1, -17, 1, 2, hand); }
    if (kind === 'fwd') { RB(ax, -19, 2, 3, arm); RB(side < 0 ? -8 : 6, -17, 3, 2, arm); RB(side < 0 ? -9 : 9, -17, 1, 2, hand); }
  };
  if (pose === 'up') { armPose(-1, 'up'); armPose(1, 'up'); }
  else if (pose === 'clap' || pose === 'sitClap') { armPose(-1, 'in'); armPose(1, 'in'); RB(-1, -19, 2, 2, hand); }
  else if (pose === 'stepL' || pose === 'stepR' || pose === 'lift' || pose === 'back') { armPose(-1, 'out'); armPose(1, pose === 'lift' ? 'up' : 'out'); }
  else if (pose === 'swayL' || pose === 'sitSwayL') { armPose(-1, 'out'); armPose(1, 'in'); }
  else if (pose === 'swayR' || pose === 'sitSwayR') { armPose(-1, 'in'); armPose(1, 'out'); }
  else if (pose === 'crouch' || pose === 'play') { armPose(-1, 'fwd'); armPose(1, 'fwd'); }
  else { armPose(-1, 'down'); armPose(1, 'down'); }
  // head
  RB(-3, -26, 6, 6, L.skin);
  RB(1, -24, 1, 1, OUT);                                     // eye (faces right)
  const hc = L.headCol ?? OUT, hair = L.hair ?? '#2A1A10';
  switch (L.head) {
    case 'songkok': RB(-3, -28, 6, 2, hc); RB(-3, -26, 1, 2, hair); break;
    case 'tengkolok': RB(-4, -28, 8, 2, hc); RB(-2, -30, 4, 2, hc); RB(2, -31, 2, 1, L.accent ?? '#FFD24A'); RB(-3, -26, 1, 2, hair); break;
    case 'hat': RB(-5, -27, 10, 1, hc); RB(-3, -30, 6, 3, hc); RB(-3, -28, 6, 1, L.accent ?? '#E6233F'); break;
    case 'scarf': RB(-3, -28, 6, 2, hc); RB(-4, -26, 1, 3, hc); RB(-5, -24, 2, 2, hc); RB(-3, -26, 1, 4, hair); break;
    case 'tudung': RB(-4, -28, 8, 3, hc); RB(-4, -25, 1, 6, hc); RB(-4, -20, 8, 2, hc); RB(-3, -26, 1, 0, hc); break;
    case 'hair': RB(-3, -28, 6, 2, hair); RB(-4, -27, 1, 5, hair); break;
    case 'silverCrown': RB(-4, -28, 8, 2, '#D9D9E6'); RB(-3, -31, 1, 3, '#D9D9E6'); RB(0, -32, 1, 4, '#D9D9E6'); RB(2, -31, 1, 3, '#D9D9E6'); break;
    case 'feathers': {
      RB(-4, -28, 8, 2, L.headCol ?? '#E6233F');
      // long black-and-white barred hornbill feathers fanning up
      const fs: [number, number][] = [[-4, -1], [-2, 0], [0, 0], [2, 0], [4, 1]];
      fs.forEach(([fx, lean], i) => {
        for (let k = 0; k < 11 - Math.abs(i - 2) * 2; k++) RB(fx + Math.round(lean * k * 0.4), -29 - k, 1, 1, k % 3 === 2 ? '#FFFFFF' : OUT);
      });
      break;
    }
  }
}

/** Short pixel label above something, drawn on the full-size canvas afterwards. */
export const PAL = {
  ink: OUT, white: '#FFFFFF', gold: '#FFD24A', goldD: '#C9A227', red: '#E6233F', redD: '#8E1F3A',
  wood: '#8A5A33', woodD: '#5A3A20', woodL: '#B98A5A', skin: '#C68B5E', skinL: '#D9A27A', skinD: '#A5704A',
  green: '#25C773', greenD: '#12804A', sea: '#18A0C6', night: '#0B0A24',
};
