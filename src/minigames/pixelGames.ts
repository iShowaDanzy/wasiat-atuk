// Pixel-art rhythm, timing, fishing and diving games (2026-12-04).
// Each scene is drawn at 240x135 (pixel.ts) from real reference photos of the
// tradition, then scaled x3. Text and HUD are drawn crisp on top at full size.
import type { MinigameDef } from '../content/types';
import { el, esc, sfx, slab } from '../ui/dom';
import { H, stage, text, W } from './canvasGames';
import type { MgCtx } from './index';
import { LH, LW, OUT, Pix, person, type Look, type Pose } from './pixel';

type Def<K extends MinigameDef['kind']> = Extract<MinigameDef, { kind: K }>;
const K = 3; // full-res px per pixel

// ================================================================== RHYTHM
type Act = { key: 'L' | 'P' | ''; on: boolean; t: number; beat: number; flips: number };
interface DanceScene {
  draw: (p: Pix, a: Act) => void;
  win: string; lose: string;
  laneCol: [string, string];
}

const dither = (p: Pix, x: number, y: number, w: number, h: number, a: string, b: string) => {
  p.r(x, y, w, h, a);
  for (let j = 0; j < h; j++) for (let i = (j % 2); i < w; i += 2) if ((i + j) % 4 === 0) p.r(x + i, y + j, 1, 1, b);
};

function lamp(p: Pix, x: number, y: number, t: number, col = '#FFD24A'): void {
  p.r(x, y, 1, 4, OUT);
  p.e(x, y + 6, 2, 2, (Math.sin(t * 5 + x) > -0.6) ? col : '#C9A227');
}

const DANCES: Record<string, DanceScene> = {
  // Sarawak: Iban ngajat on the ruai of a longhouse, gong and gendang beside.
  ngajat: {
    laneCol: ['#7CC8FF', '#FFD24A'],
    win: 'langkah ngajat yang gagah! Semua orang di ruai bersorak.',
    lose: 'Dengar bunyi tawak (gong) dan gendang, tekan tepat bila bulatan sampai ke garis.',
    draw: (p, a) => {
      // back wall of belian planks
      p.r(0, 0, LW, 70, '#4A2E1A');
      for (let x = 0; x < LW; x += 9) p.r(x, 0, 1, 70, '#3A2414');
      // pua kumbu cloths hung on the wall
      for (const cx of [26, 120, 214]) {
        p.r(cx - 14, 6, 28, 36, '#7A2A1C'); p.r(cx - 14, 6, 28, 1, OUT); p.r(cx - 14, 41, 28, 1, OUT);
        for (let k = 0; k < 3; k++) { const cy = 14 + k * 10; p.diamond(cx, cy, 6, '#F1E2C2'); p.diamond(cx, cy, 4, '#1E120C'); p.diamond(cx, cy, 2, '#F1E2C2'); p.r(cx, cy, 1, 1, '#1E120C'); p.r(cx - 12, cy, 3, 1, '#F1E2C2'); p.r(cx + 10, cy, 3, 1, '#F1E2C2'); }
      }
      lamp(p, 70, 2, a.t); lamp(p, 170, 2, a.t);
      // rattan mat floor
      p.r(0, 70, LW, 22, '#C9A25A');
      for (let y = 72; y < 92; y += 3) p.r(0, y, LW, 1, '#B08A44');
      for (let x = 0; x < LW; x += 6) p.r(x, 70, 1, 22, 'rgba(120,80,30,.25)');
      // musicians: tawak gong on a frame + gendang drum
      p.r(196, 50, 2, 36, '#5A3A20'); p.r(226, 50, 2, 36, '#5A3A20'); p.r(196, 50, 32, 2, '#5A3A20');
      const gr = a.key === 'L' && a.on ? 1 : 0;
      p.e(212, 64, 9 + gr, 9 + gr, '#C9A227'); p.e(212, 64, 3, 3, '#FFE07A');
      person(p, 200, 90, { skin: '#B07A55', top: '#1E120C', bottom: '#7A2A1C', head: 'hair' }, a.key === 'L' && a.on ? 'play' : 'sit');
      p.r(218, 80, 10, 8, '#8A5A33'); p.r(218, 80, 10, 1, '#E8D2A6');
      person(p, 232, 90, { skin: '#B07A55', top: '#1E120C', bottom: '#7A2A1C', head: 'hair' }, a.key === 'P' && a.on ? 'play' : 'sit', true);
      // the ngajat dancer: hornbill-feather headdress, beaded vest, terabai shield
      const L: Look = { skin: '#B07A55', top: '#B02A2A', vest: OUT, accent: '#FFD24A', bottom: '#E8E0D0', skirt: '#B02A2A', skirtStripe: '#F1E2C2', head: 'feathers', headCol: '#E6233F' };
      const pose: Pose = !a.on ? (a.beat > 0 ? 'crouch' : 'stepL') : a.key === 'L' ? 'stepR' : 'up';
      const flip = a.key === 'P' && a.on ? a.flips % 2 === 1 : false;
      p.zoom(118, 90, 2, () => {
        person(p, 118, 90, L, pose, flip);
        // terabai shield (tall, carved, painted)
        const sx = flip ? 106 : 124, sy = pose === 'crouch' ? 70 : 66;
        p.r(sx, sy, 6, 20, '#F1E2C2'); p.r(sx, sy, 6, 1, OUT); p.r(sx, sy + 19, 6, 1, OUT); p.r(sx, sy, 1, 20, OUT); p.r(sx + 5, sy, 1, 20, OUT);
        p.r(sx + 2, sy + 3, 2, 2, '#B02A2A'); p.r(sx + 1, sy + 7, 4, 1, OUT); p.r(sx + 2, sy + 10, 2, 5, '#B02A2A'); p.r(sx + 1, sy + 16, 4, 1, OUT);
      });
    },
  },
  // Kelantan: dikir barat, rows of performers seated, Tok Juara standing with the mic.
  dikir: {
    laneCol: ['#7CC8FF', '#FFD24A'],
    win: 'tepukan dan lenggok yang serentak! Penonton bersorak "Hoi!"',
    lose: 'Dengar rebana dan Tok Juara, tepuk tepat bila bulatan sampai ke garis.',
    draw: (p, a) => {
      p.bands(0, 50, ['#160F2B', '#1F1B3D', '#2D2852']);
      for (let i = 0; i < 18; i++) p.r((i * 53) % LW, (i * 17) % 40, 1, 1, Math.sin(a.t * 2 + i) > 0 ? '#FFFFFF' : '#8A80D6');
      // stage arch with curtains and gold trim
      p.r(0, 8, LW, 4, '#C9A227'); p.r(0, 12, 14, 70, '#8E1F3A'); p.r(LW - 14, 12, 14, 70, '#8E1F3A');
      for (let x = 14; x < LW - 14; x += 12) p.e(x + 6, 12, 6, 3, '#8E1F3A');
      // spotlights
      p.g.fillStyle = 'rgba(255,240,180,.10)';
      p.g.beginPath(); p.g.moveTo(60, 12); p.g.lineTo(30, 92); p.g.lineTo(110, 92); p.g.fill();
      p.g.beginPath(); p.g.moveTo(180, 12); p.g.lineTo(130, 92); p.g.lineTo(210, 92); p.g.fill();
      p.r(14, 76, LW - 28, 16, '#6B4226'); for (let x = 14; x < LW - 14; x += 10) p.r(x, 76, 1, 16, '#5A3A20');
      // two rows of the chorus (awok-awok) copying the player
      const L: Look = { skin: '#C68B5E', top: '#F07A1A', accent: '#FFD24A', bottom: '#B0181E', skirt: '#FFD24A', skirtStripe: '#C9A227', head: 'tengkolok', headCol: '#B0181E' };
      const sway: Pose = a.flips % 2 ? 'sitSwayL' : 'sitSwayR';
      const pose: Pose = !a.on ? (a.beat > 0 ? 'sitSwayL' : 'sitSwayR') : a.key === 'L' ? 'sitClap' : sway;
      for (let i = 0; i < 7; i++) person(p, 60 + i * 23, 70, { ...L, top: i % 2 ? '#F07A1A' : '#E8551A' }, pose);
      for (let i = 0; i < 8; i++) person(p, 50 + i * 23, 90, L, pose);
      // Tok Juara: gold baju, standing with the mic
      p.zoom(30, 92, 2, () => {
        person(p, 30, 92, { skin: '#C68B5E', top: '#FFD24A', accent: '#C9A227', bottom: '#160F2B', skirt: '#8E1F3A', head: 'tengkolok', headCol: '#160F2B' }, a.on ? 'up' : 'idle');
        p.r(37, 73, 1, 3, '#9A9AA6'); p.r(36, 71, 3, 2, OUT);
      });
      // rebana players at the far right
      for (const [x, y] of [[214, 90], [228, 90]] as const) { person(p, x, y, { ...L, top: '#160F2B' }, 'play', true); p.e(x - 6, y - 9, 4, 4, '#E8D2A6'); }
    },
  },
  // Pahang: Gamelan Melayu in the palace hall: hanging gongs, saron, bonang, joget dancers.
  gamelan: {
    laneCol: ['#FFD24A', '#7CC8FF'],
    win: 'pukulan gong dan saron yang lembut, macam di istana Pekan!',
    lose: 'Dengar gong besar dulu, kemudian saron. Tekan tepat bila bulatan sampai ke garis.',
    draw: (p, a) => {
      p.r(0, 0, LW, 70, '#F2E2C0');
      // carved gold-on-red border at the top, pillars
      p.r(0, 0, LW, 10, '#8E1F3A'); for (let x = 0; x < LW; x += 8) { p.r(x + 2, 3, 4, 4, '#C9A227'); p.r(x + 3, 4, 2, 2, '#FFE07A'); }
      for (const x of [4, 116, 230]) { p.r(x, 10, 6, 60, '#8E1F3A'); p.r(x + 2, 10, 2, 60, '#C9A227'); }
      // joget gamelan dancers in the back (right)
      const dl: Look = { skin: '#D9A27A', top: '#E8A0B8', accent: '#C9A227', bottom: '#E8A0B8', skirt: '#C9A227', skirtStripe: '#8E1F3A', head: 'hair', hair: '#1E120C' };
      const dp: Pose = Math.sin(a.t * 1.6) > 0 ? 'swayL' : 'swayR';
      person(p, 186, 68, dl, dp); person(p, 204, 68, dl, dp, true); person(p, 222, 68, dl, dp);
      // red carpet
      p.r(0, 70, LW, 22, '#8E1F3A'); p.r(0, 72, LW, 1, '#C9A227'); p.r(0, 89, LW, 1, '#C9A227');
      // hanging gongs on a carved frame (left)
      p.r(8, 24, 3, 48, '#8E1F3A'); p.r(70, 24, 3, 48, '#8E1F3A'); p.r(6, 22, 70, 4, '#8E1F3A'); p.r(8, 20, 66, 2, '#C9A227');
      const ring = a.key === 'L' && a.on ? (a.t * 40) % 10 : -1;
      for (const gx of [26, 54]) {
        p.r(gx, 26, 1, 8, OUT);
        p.e(gx, 44, 11, 11, '#C9A227'); p.e(gx, 44, 8, 8, '#E8C25A'); p.e(gx, 44, 3, 3, '#FFE07A');
        if (ring >= 0) { p.g.strokeStyle = 'rgba(255,224,122,.8)'; p.g.lineWidth = 1; p.g.beginPath(); p.g.arc(gx, 44, 12 + ring, 0, Math.PI * 2); p.g.stroke(); }
      }
      const pl: Look = { skin: '#C68B5E', top: '#FFD24A', accent: '#8E1F3A', bottom: '#8E1F3A', skirt: '#8E1F3A', head: 'tengkolok', headCol: '#8E1F3A' };
      p.zoom(40, 92, 2, () => {
        person(p, 40, 92, pl, a.key === 'L' && a.on ? 'play' : 'sit');
        p.r(46, 78, 6, 1, '#8A5A33'); p.e(52, 78, 2, 2, '#E8D2A6'); // gong beater
      });
      // the saron: bronze bars on a carved box, player behind it (centre, large)
      p.zoom(122, 92, 2, () => {
        person(p, 122, 84, { ...pl, top: '#F2C230' }, a.key === 'P' && a.on ? 'play' : 'sit');
        p.r(104, 82, 36, 10, '#8E1F3A'); p.r(104, 82, 36, 2, '#C9A227'); p.r(106, 86, 32, 1, '#C9A227');
        for (let i = 0; i < 6; i++) p.r(106 + i * 5 + 1, 79, 4, 3, a.key === 'P' && a.on && i === (a.flips % 6) ? '#FFFFFF' : '#E8C25A');
        if (a.key === 'P' && a.on) p.r(106 + (a.flips % 6) * 5 + 2, 74, 2, 4, '#8A5A33');
      });
    },
  },
  // Melaka: branyo of the Portuguese Settlement by the sea, violin and guitar.
  branyo: {
    laneCol: ['#7CC8FF', '#FF9ACD'],
    win: 'langkah branyo yang riang! Aunty Maria dan Uncle Joe bertepuk tangan.',
    lose: 'Dengar biola, melangkah tepat bila bulatan sampai ke garis.',
    draw: (p, a) => {
      p.bands(0, 46, ['#F7B267', '#F79D65', '#F4845F', '#F27059']);
      p.e(188, 40, 10, 10, '#FFE7A0');
      p.bands(46, 16, ['#2F7FB8', '#2A6EA2', '#235E8C']);
      for (let x = 0; x < LW; x += 14) p.r(x + Math.round(Math.sin(a.t + x) * 2), 50, 5, 1, '#9CD3F2');
      // bunting across the top
      for (let x = 0; x < LW; x += 10) { const c = ['#E6233F', '#FFD24A', '#25C773', '#FFFFFF'][(x / 10) % 4]; p.r(x, 6, 10, 1, OUT); for (let k = 0; k < 4; k++) p.r(x + 2 + k * 0.5, 7 + k, 6 - k, 1, c); }
      // sea wall and the dance floor
      p.r(0, 62, LW, 4, '#C8B89A'); p.r(0, 66, LW, 26, '#D9B98A');
      for (let x = 0; x < LW; x += 12) p.r(x, 66, 1, 26, '#C49A60');
      // musicians: violin and guitar
      person(p, 206, 88, { skin: '#C99068', top: '#FFFFFF', vest: OUT, bottom: OUT, sash: '#E6233F', head: 'hat', headCol: OUT }, 'play', true);
      p.r(196, 70, 6, 2, '#8A5A33'); p.r(201, 68, 1, 6, '#5A3A20');
      person(p, 226, 88, { skin: '#C99068', top: '#FFFFFF', vest: OUT, bottom: OUT, sash: '#E6233F', head: 'hat', headCol: OUT }, 'play', true);
      p.e(219, 76, 4, 3, '#B98A5A'); p.r(214, 74, 8, 1, '#5A3A20');
      // the couple
      const woman: Look = { skin: '#C99068', top: '#FFFFFF', vest: OUT, bottom: '#C99068', skirt: '#C81E2E', skirtStripe: '#25A065', head: 'scarf', headCol: '#C81E2E', feet: OUT };
      const man: Look = { skin: '#B98060', top: '#FFFFFF', vest: OUT, bottom: OUT, sash: '#E6233F', head: 'hat', headCol: OUT };
      const dir = a.on ? (a.key === 'L' ? -1 : 1) : 0;
      const hop = a.on ? 3 * dir : Math.round(Math.sin(a.t * 3) * 2);
      const pose: Pose = a.on ? (a.key === 'L' ? 'stepL' : 'stepR') : a.beat > 0 ? 'swayL' : 'swayR';
      p.zoom(110 + hop, 90, 2, () => {
        person(p, 102 + hop, 90, man, pose, dir < 0);
        person(p, 118 + hop, 90, woman, a.on ? 'up' : pose, dir < 0);
      });
    },
  },
  // Johor: zapin, a pair of dancers in baju Melayu and samping, gambus and marwas behind.
  zapin: {
    laneCol: ['#7BF5A6', '#FFD24A'],
    win: 'langkah zapin ikut gambus dan marwas. Cikgu Hamid kata kamu boleh masuk pertandingan!',
    lose: 'Dengar marwas, melangkah tepat bila bulatan sampai ke garis.',
    draw: (p, a) => {
      // rumah limas facade backdrop
      p.r(0, 0, LW, 70, '#E8D2A6');
      p.r(0, 0, LW, 8, '#6B4226'); for (let x = 0; x < LW; x += 6) p.r(x, 8, 3, 3, '#FFFFFF');
      for (const wx of [20, 92, 164]) { p.r(wx, 18, 36, 30, '#2D7A6A'); p.r(wx + 2, 20, 15, 26, '#6B4226'); p.r(wx + 19, 20, 15, 26, '#6B4226'); p.r(wx + 17, 20, 2, 26, '#2D7A6A'); p.r(wx, 16, 36, 2, '#FFD24A'); }
      lamp(p, 76, 10, a.t); lamp(p, 148, 10, a.t);
      p.r(0, 70, LW, 22, '#B98A5A'); for (let y = 72; y < 92; y += 4) p.r(0, y, LW, 1, '#A0743F');
      // musicians: gambus and two marwas
      const mus: Look = { skin: '#C68B5E', top: '#ECE9FA', bottom: '#2D2852', skirt: '#2D7A6A', head: 'songkok', headCol: OUT };
      person(p, 196, 72, mus, 'play', true); p.e(188, 62, 4, 3, '#8A5A33'); p.r(180, 60, 9, 1, '#5A3A20');
      person(p, 214, 72, mus, a.key && a.on ? 'play' : 'sit', true); p.e(206, 64, 3, 3, '#E8C58A');
      person(p, 230, 72, mus, a.key && a.on ? 'sit' : 'play', true); p.e(222, 64, 3, 3, '#E8C58A');
      // the zapin pair: baju Melayu Teluk Belanga, samping songket, songkok
      const L: Look = { skin: '#C68B5E', top: '#1E9E8E', accent: '#FFD24A', bottom: '#1E9E8E', skirt: '#8E1F3A', skirtStripe: '#FFD24A', head: 'songkok', headCol: OUT };
      const L2: Look = { ...L, top: '#F2C230', bottom: '#F2C230' };
      const pose: Pose = !a.on ? (a.beat > 0 ? 'stepL' : 'idle') : a.key === 'L' ? 'lift' : 'back';
      const dx = a.on ? (a.key === 'L' ? 3 : -3) : 0;
      p.zoom(100 + dx, 90, 2, () => {
        person(p, 90 + dx, 90, L, pose);
        person(p, 110 + dx, 90, L2, pose);
      });
    },
  },
};

export function rhythmGame(def: Def<'rhythm'>, ctx: MgCtx): void {
  const s = stage(ctx);
  const pix = new Pix();
  const row = el('div', 'mg-controls');
  const bA = slab(`◀ ${esc(def.keys[0])} (F / ←)`, 'info', () => hit('L'), 'big');
  const bB = slab(`${esc(def.keys[1])} ▶ (J / →)`, 'premium', () => hit('P'), 'big');
  row.append(bA, bB);
  ctx.stage.append(row);
  for (const k of ['KeyF', 'ArrowLeft']) s.onKey(k, () => hit('L'));
  for (const k of ['KeyJ', 'ArrowRight']) s.onKey(k, () => hit('P'));

  const scene = DANCES[def.dancer] ?? DANCES.ngajat;
  const step = 60 / def.bpm / 2;
  const lead = 2.4;
  type Note = { t: number; k: 'L' | 'P'; state: 0 | 1 | 2; played: boolean };
  const notes: Note[] = [];
  [...def.pattern].forEach((c, i) => { if (c === 'L' || c === 'P') notes.push({ t: lead + i * step, k: c, state: 0, played: false }); });
  const end = lead + def.pattern.length * step + 1;
  const need = Math.ceil(def.pass * notes.length);
  let time = 0, hits = 0, perfect = 0, combo = 0, key: 'L' | 'P' | '' = '', keyT = 0, flips = 0, flash = '', flashT = 0, ended = false;
  const sparks: { x: number; y: number; vx: number; vy: number; life: number; c: string }[] = [];
  const status = () => { ctx.hud.innerHTML = `<span class="lf-pill">Kena: ${hits} / ${notes.length}</span><span class="lf-pill">Perlu: ${need}</span>${combo > 2 ? `<span class="lf-pill gold">🔥 ${combo} berturut</span>` : ''}`; };
  status();

  const HX = 22, LANE = { L: 104, P: 122 } as const, SPEED = 70;  // pixel units
  function hit(k: 'L' | 'P') {
    if (ended) return;
    key = k; keyT = 0.28; flips++;
    const n = notes.filter((x) => x.state === 0 && x.k === k && Math.abs(x.t - time) < 0.22).sort((a, b) => Math.abs(a.t - time) - Math.abs(b.t - time))[0];
    if (n) {
      n.state = 1; hits++; combo++;
      const exact = Math.abs(n.t - time) < 0.08;
      if (exact) perfect++;
      flash = exact ? 'TEPAT!' : 'BAGUS'; flashT = 0.45;
      for (let i = 0; i < 8; i++) sparks.push({ x: HX, y: LANE[k], vx: (Math.random() * 2 - 0.5) * 40, vy: (Math.random() * 2 - 1) * 30, life: 0.4, c: scene.laneCol[k === 'L' ? 0 : 1] });
      status();
    } else { flash = 'AWAL!'; flashT = 0.3; combo = 0; status(); }
  }

  s.loop((dt, t) => {
    const g = s.g, p = pix;
    time += dt;
    keyT = Math.max(0, keyT - dt); flashT = Math.max(0, flashT - dt);
    for (const n of notes) {
      if (!n.played && time >= n.t) { n.played = true; sfx(n.k === 'L' ? 'gong' : 'drum'); }
      if (n.state === 0 && time - n.t > 0.24) { n.state = 2; combo = 0; status(); }
    }
    if (!ended && time > end) {
      ended = true;
      const ok = hits >= need;
      ctx.finish(ok, ok ? `${hits} daripada ${notes.length}: ${scene.win}` : `${hits} daripada ${notes.length}. ${scene.lose}`, ok ? (hits >= notes.length * 0.95 ? 3 : hits >= notes.length * 0.8 ? 2 : 1) : undefined);
      return;
    }
    const beat = Math.sin(t * Math.PI * def.bpm / 60);
    scene.draw(p, { key, on: keyT > 0, t, beat, flips });
    // note highway
    p.r(0, 92, LW, LH - 92, '#1F1B3D'); p.r(0, 92, LW, 1, OUT);
    for (const k of ['L', 'P'] as const) {
      p.r(0, LANE[k] - 6, LW, 12, '#2D2852');
      for (let x = (Math.floor(-time * SPEED) % 12 + 12) % 12; x < LW; x += 12) p.r(x, LANE[k], 2, 1, '#3B3566');
    }
    // hit target
    for (const k of ['L', 'P'] as const) {
      const lit = key === k && keyT > 0;
      p.e(HX, LANE[k], 6, 6, lit ? scene.laneCol[k === 'L' ? 0 : 1] : '#4A437A');
      p.e(HX, LANE[k], 4, 4, '#1F1B3D');
    }
    for (const n of notes) {
      if (n.state === 1) continue;
      const x = HX + (n.t - time) * SPEED;
      if (x < -8 || x > LW + 8) continue;
      const c = n.state === 2 ? '#4F4980' : scene.laneCol[n.k === 'L' ? 0 : 1];
      p.e(x, LANE[n.k], 5, 5, OUT); p.e(x, LANE[n.k], 4, 4, c); p.r(x - 1, LANE[n.k] - 2, 2, 1, '#FFFFFF');
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i]; sp.life -= dt; sp.x += sp.vx * dt; sp.y += sp.vy * dt;
      if (sp.life <= 0) sparks.splice(i, 1); else p.r(sp.x, sp.y, 1, 1, sp.c);
    }
    p.present(g);
    text(g, def.keys[0], (HX + 10) * K, LANE.L * K, 14, scene.laneCol[0], 'left');
    text(g, def.keys[1], (HX + 10) * K, LANE.P * K, 14, scene.laneCol[1], 'left');
    if (flashT > 0) text(g, flash, W / 2, 36, 30, flash === 'AWAL!' ? '#FF7A98' : '#7BF5A6');
    if (time < lead) text(g, time < lead - 1 ? 'Sedia…' : 'Mula!', W / 2, 150, 34, '#FFFFFF');
  });
}

// ================================================================== TIMING (keropok lekor / otak-otak)
const ING_ICON: [RegExp, string][] = [[/tenggiri|ikan/i, '🐟'], [/sagu|gandum|tepung/i, '🌾'], [/garam/i, '🧂'], [/santan/i, '🥥'], [/gula/i, '🍬'], [/cili|rempah/i, '🌶️'], [/ayam/i, '🍗'], [/telur/i, '🥚']];
const ingIcon = (s: string) => ING_ICON.find(([re]) => re.test(s))?.[1] ?? '🥄';

export function timingGame(def: Def<'timing'>, ctx: MgCtx): void {
  const picked = new Set<number>();
  let pickMistakes = 0;
  const pickPhase = () => {
    ctx.hud.innerHTML = `<span class="lf-pill">Langkah 1: pilih ${def.pick} bahan</span>`;
    ctx.stage.innerHTML = '';
    const shelf = el('div', 'cook-shelf');
    const fb = el('div', 'feedback');
    def.ingredients.forEach((ing, k) => {
      const b = el('button', 'cook-card');
      b.type = 'button';
      b.innerHTML = `<span class="ic">${ingIcon(ing.name)}</span><span class="tx">${esc(ing.name)}</span>`;
      b.addEventListener('click', () => {
        sfx('click');
        if (picked.has(k)) picked.delete(k); else if (picked.size < def.pick) picked.add(k);
        b.classList.toggle('picked', picked.has(k));
        go.classList.toggle('locked', picked.size !== def.pick);
        go.classList.toggle('go', picked.size === def.pick);
      });
      shelf.append(b);
    });
    const go = slab(def.mixLabel ?? 'ULI ADUNAN ▸', 'locked', () => {
      if (picked.size !== def.pick) return;
      const wrong = [...picked].filter((k) => !def.ingredients[k].ok);
      if (wrong.length) {
        sfx('bad'); pickMistakes++;
        fb.className = 'feedback bad';
        fb.textContent = `${def.ingredients[wrong[0]].name} bukan bahan ${def.product}. ${def.cook ?? 'Tukang masak'} geleng kepala. Cuba lagi.`;
        return;
      }
      sfx('ok');
      cookPhase();
    });
    const row = el('div', 'mg-controls');
    row.append(go);
    ctx.stage.append(el('div', 'lf-section', `<span>Pilih bahan ${esc(def.product)}</span>`), shelf, fb, row);
  };

  const cookPhase = () => {
    ctx.stage.innerHTML = '';
    const s = stage(ctx);
    const pix = new Pix();
    const grill = def.style === 'grill';
    const row = el('div', 'mg-controls');
    row.append(slab(`${def.verb}! (SPACE)`, 'go', () => press(), 'big'));
    ctx.stage.append(row);
    s.onKey('Space', () => press());
    s.canvas.addEventListener('pointerdown', () => press());
    let marker = 0, dir = 1, good = 0, tries = 0, flash = 0, flashOk = false, ended = false;
    const maxTries = def.reps + 4;
    const done: boolean[] = [];
    const zone = () => 0.26 - good * 0.02;
    const status = () => { ctx.hud.innerHTML = `<span class="lf-pill">${esc(def.product)}: ${good} / ${def.reps}</span><span class="lf-pill">Cubaan tinggal: ${maxTries - tries}</span>`; };
    status();
    function press() {
      if (ended) return;
      tries++;
      const ok = Math.abs(marker - 0.5) < zone() / 2;
      flash = 0.6; flashOk = ok; done.push(ok);
      if (ok) { good++; sfx('ok'); } else sfx('bad');
      status();
      if (good >= def.reps) { ended = true; setTimeout(() => ctx.finish(true, def.winText ?? `${good} ${def.product} yang cantik!`, tries - good + pickMistakes === 0 ? 3 : tries - good + pickMistakes <= 2 ? 2 : 1), 700); }
      else if (tries >= maxTries) { ended = true; setTimeout(() => ctx.finish(false, def.loseText ?? 'Tekan bila penanda betul-betul dalam zon hijau.'), 700); }
    }
    s.loop((dt, t) => {
      const g = s.g, p = pix;
      marker += dir * dt * (0.6 + good * 0.08);
      if (marker > 1) { marker = 1; dir = -1; } if (marker < 0) { marker = 0; dir = 1; }
      flash = Math.max(0, flash - dt);
      if (grill) drawGrill(p, t, marker, done); else drawLekor(p, t, marker, done, flash > 0 && flashOk);
      // meter
      const mx = 30, my = 118, mw = 180;
      p.r(mx - 1, my - 1, mw + 2, 10, OUT); p.r(mx, my, mw, 8, '#2D2852');
      if (grill) { p.r(mx, my, mw * 0.33, 8, '#4FA04A'); p.r(mx + mw * 0.67, my, mw * 0.33, 8, '#3A2A20'); }
      p.r(mx + mw * (0.5 - zone() / 2), my, mw * zone(), 8, '#25C773');
      p.r(mx + mw * marker - 1, my - 3, 3, 14, '#FFD24A'); p.r(mx + mw * marker - 1, my - 3, 3, 1, OUT);
      p.present(g);
      if (grill) text(g, 'OTAK-OTAK MUAR', 120 * K, 19 * K, 18, '#FFFFFF');
      if (grill) { text(g, 'MENTAH', mx * K, my * K - 14, 13, '#B6F0A0', 'left'); text(g, 'HANGUS', (mx + mw) * K, my * K - 14, 13, '#FF9A7A', 'right'); }
      if (flash > 0) text(g, flashOk ? 'CANTIK!' : grill ? (marker > 0.5 ? 'HANGUS!' : 'MENTAH!') : 'BENGKOK!', W / 2, 46, 36, flashOk ? '#7BF5A6' : '#FF7A98');
    });
  };
  pickPhase();
}

/** Terengganu roadside keropok lekor stall by the beach. */
function drawLekor(p: Pix, t: number, marker: number, done: boolean[], happy: boolean): void {
  p.bands(0, 30, ['#7CC8FF', '#9AD8FF', '#BDE7FF']);
  p.bands(30, 8, ['#2F96CF', '#3BA5D8']);
  p.r(0, 38, LW, 6, '#F2D99A');
  // perahu on the beach, painted Terengganu style
  p.r(170, 34, 40, 5, '#3D93F0'); p.r(172, 33, 36, 1, '#FFD24A'); p.r(168, 33, 4, 2, '#E6233F'); p.r(208, 33, 4, 2, '#E6233F');
  // stall roof + posts
  p.r(0, 0, LW, 6, '#8E1F3A'); for (let x = 0; x < LW; x += 8) p.r(x, 6, 4, 3, '#8E1F3A');
  p.r(6, 9, 3, 40, '#6B4226'); p.r(230, 9, 3, 40, '#6B4226');
  // Kak Yah behind the table (tudung, apron), leaning in to roll
  p.zoom(120, 86, 2, () => person(p, 120, 86, { skin: '#C68B5E', top: '#E8A0D8', accent: '#2D2852', bottom: '#2D2852', head: 'tudung', headCol: '#8E5AC8' }, 'crouch'));
  // the table
  p.r(0, 44, LW, 60, '#B98A5A'); for (let y = 48; y < 104; y += 7) p.r(0, y, LW, 1, '#A0743F');
  p.r(0, 44, LW, 2, '#8A5A33');
  // flour dust + dough mound
  dither(p, 18, 58, 44, 18, '#B98A5A', '#EDE3CF');
  p.e(40, 66, 18, 8, '#B8AE9C'); p.e(36, 63, 9, 3, '#C9C0AE');
  // the log being rolled + two hands
  const roll = Math.sin(t * 9) * 2;
  const len = 40 + marker * 50, lx = 120 - len / 2;
  p.e(lx + len / 2, 74, len / 2 + 1, 8, OUT); p.e(lx + len / 2, 74, len / 2, 7, '#B0A592'); p.r(lx + 4, 69, len - 8, 2, '#C9C0AE');
  for (let i = 0; i < len; i += 5) p.r(lx + i + (Math.round(t * 20) % 5), 77, 1, 1, '#8E8472');
  // two hands rolling the log back and forth
  for (const [hx, d] of [[lx + len * 0.3, 1], [lx + len * 0.7, -1]] as const) { p.e(hx + roll * d, 66, 7, 4, OUT); p.e(hx + roll * d, 66, 6, 3, '#C68B5E'); p.r(hx + roll * d - 3, 56, 6, 8, '#E8A0D8'); }
  // pot of boiling water (lekor is boiled first)
  p.r(186, 56, 40, 26, '#4A4A52'); p.r(184, 54, 44, 4, '#6E6E78'); p.r(188, 58, 36, 4, '#9AD8FF');
  for (let i = 0; i < 4; i++) p.e(194 + i * 9, 57 - ((t * 20 + i * 6) % 8), 1, 1, '#FFFFFF');
  // finished logs on a tray + chilli sauce
  p.r(18, 88, 96, 12, '#E8D2A6'); p.r(18, 88, 96, 1, '#B98A5A');
  done.forEach((ok, k) => {
    if (k > 8) return;
    const x = 22 + k * 10;
    if (ok) { p.r(x, 90, 4, 9, '#B0A592'); p.r(x + 1, 90, 1, 9, '#C9C0AE'); }
    else { p.r(x, 92, 4, 3, '#8E8472'); p.r(x + 3, 94, 4, 3, '#8E8472'); }
  });
  p.e(134, 94, 8, 4, '#FFFFFF'); p.e(134, 93, 6, 2, '#D9482B');
  if (happy) for (let i = 0; i < 5; i++) p.r(110 + i * 6, 52 - (i % 2) * 3, 2, 2, '#FFD24A');
}

/** Muar otak-otak: coconut-leaf parcels on a charcoal grill at a night stall. */
function drawGrill(p: Pix, t: number, marker: number, done: boolean[]): void {
  p.bands(0, 40, ['#0B0A24', '#160F2B', '#1F1B3D']);
  for (let x = 6; x < LW; x += 16) { p.r(x, 6 + Math.round(Math.sin(x) * 2), 1, 1, OUT); p.e(x, 9 + Math.round(Math.sin(x) * 2), 2, 2, Math.sin(t * 4 + x) > -0.5 ? '#FFD24A' : '#C9A227'); }
  // stall sign + Kak Ton behind the grill (orange tudung, green baju)
  p.r(70, 12, 100, 14, '#E6233F'); p.r(70, 12, 100, 2, '#FFD24A'); p.r(70, 24, 100, 2, '#FFD24A');
  p.r(0, 40, LW, 64, '#3A2412');
  p.zoom(200, 90, 2, () => person(p, 200, 90, { skin: '#C68B5E', top: '#3F8A4A', bottom: '#2D2852', head: 'tudung', headCol: '#FF9E3D' }, 'crouch', true));
  // grill box with glowing coals
  p.r(20, 56, 200, 44, '#2A2A30'); p.r(20, 56, 200, 2, '#5A5A62');
  for (let i = 0; i < 60; i++) {
    const x = 24 + (i * 37) % 192, y = 82 + (i * 13) % 14, k = Math.sin(t * 6 + i * 1.7);
    p.r(x, y, 3, 2, k > 0.3 ? '#FFB224' : k > -0.4 ? '#E8551A' : '#7A2A10');
  }
  for (let x = 22; x < 218; x += 5) p.r(x, 60, 1, 22, '#9A9AA6');
  p.r(20, 70, 200, 1, '#9A9AA6');
  // smoke
  for (let i = 0; i < 6; i++) { const y = 50 - ((t * 14 + i * 9) % 46); dither(p, 60 + i * 24 + Math.sin(t + i) * 4, y, 8, 5, 'rgba(0,0,0,0)', 'rgba(220,220,230,.5)'); }
  // finished parcels lined up on the grill edge
  done.forEach((ok, k) => {
    if (k > 10) return;
    const x = 26 + k * 17;
    p.r(x, 62, 12, 4, ok ? '#5E7A30' : '#1A1410'); p.r(x, 63, 12, 1, ok ? '#8E5A20' : '#0A0806');
  });
  // the parcel being grilled: colour follows the marker (raw green → charred → burnt)
  const c = marker < 0.35 ? '#4FA04A' : marker < 0.65 ? '#6E7A2E' : marker < 0.85 ? '#3E3A1C' : '#1A1410';
  const roll = Math.round(Math.sin(t * 6));
  p.r(78, 70 + roll, 84, 12, OUT); p.r(79, 71 + roll, 82, 10, c);
  for (let i = 0; i < 6; i++) p.r(80, 72 + roll + i * 2 - (i > 3 ? 1 : 0), 80, 1, marker < 0.65 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.3)');
  p.r(84, 75 + roll, 72, 2, '#E8551A'); // orange fish paste peeking out
  p.r(76, 69 + roll, 2, 14, '#E8D2A6'); p.r(162, 69 + roll, 2, 14, '#E8D2A6'); // lidi pins
  // tongs
  p.r(150, 40, 2, 30, '#9A9AA6'); p.r(154, 40, 2, 30, '#9A9AA6');
}

// ================================================================== FISHING (candat sotong)
const SQUID = [
  '....aa......',
  '..aabbaaaa..',
  '.abbcbbbbbad',
  'abbbbbbbbbbd',
  '.abbcbbbbbad',
  '..aabbaaaa..',
  '....aa......',
];
export function fishingGame(def: Def<'fishing'>, ctx: MgCtx): void {
  const s = stage(ctx);
  const pix = new Pix();
  const row = el('div', 'mg-controls');
  let upHeld = false, downHeld = false;
  const hold = (b: HTMLButtonElement, set: (v: boolean) => void) => {
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); set(true); });
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => set(false));
  };
  const up = slab('▲ NAIK', 'neutral'); hold(up, (v) => (upHeld = v));
  const down = slab('▼ TURUN', 'neutral'); hold(down, (v) => (downHeld = v));
  const jig = slab('RENTAP! (SPACE)', 'go', () => jerk(), 'big');
  row.append(up, jig, down);
  ctx.stage.append(row);
  s.onKey('Space', () => jerk());

  const lineX = 120;                     // pixel units
  let lureY = 70, caught = 0, misses = 0, time = def.seconds, jerkT = 0, msg = '', msgT = 0, ended = false;
  type Squid = { x: number; y: number; vx: number; t: number; hooked: number };
  const squids: Squid[] = [];
  const spawn = () => { const left = Math.random() < 0.5; squids.push({ x: left ? -14 : LW + 14, y: 62 + Math.random() * 60, vx: (left ? 1 : -1) * (12 + Math.random() * 12), t: Math.random() * 6, hooked: 0 }); };
  for (let i = 0; i < 5; i++) spawn();
  const status = () => { ctx.hud.innerHTML = `<span class="lf-pill">🦑 ${esc(def.catchName)}: ${caught} / ${def.target}</span><span class="lf-pill">⏱ ${Math.ceil(time)} s</span>`; };
  function jerk() {
    if (ended || jerkT > 0) return;
    jerkT = 0.35;
    const hit = squids.find((q) => !q.hooked && Math.hypot(q.x - lineX, q.y - lureY) < 15);
    if (hit) { hit.hooked = 1; caught++; sfx('catch'); msg = 'DAPAT!'; msgT = 0.8; }
    else { sfx('splash'); misses++; msg = 'Terlepas...'; msgT = 0.5; }
    status();
    if (caught >= def.target) { ended = true; setTimeout(() => ctx.finish(true, `${caught} ekor sotong dalam baldi! Pak Mat gelak besar: "Mung ni nelayan sejati!"`, misses <= 2 ? 3 : misses <= 5 ? 2 : 1), 700); }
  }
  status();
  let acc = 0;
  s.loop((dt, t) => {
    const g = s.g, p = pix;
    if (!ended) {
      time -= dt; acc += dt;
      if (acc > 1) { acc = 0; status(); }
      if (time <= 0) { ended = true; ctx.finish(false, `Dapat ${caught} ekor. Sotong datang ke lampu hijau: tunggu dia dekat candat, baru rentap.`); return; }
    }
    if (s.keys.has('ArrowUp') || s.keys.has('KeyW') || upHeld) lureY -= 55 * dt;
    if (s.keys.has('ArrowDown') || s.keys.has('KeyS') || downHeld) lureY += 55 * dt;
    if (s.pointer.down) lureY += (s.pointer.y / K - lureY) * Math.min(1, dt * 8);
    lureY = Math.max(48, Math.min(128, lureY));
    jerkT = Math.max(0, jerkT - dt); msgT = Math.max(0, msgT - dt);
    const ly = lureY - (jerkT > 0 ? Math.sin((jerkT / 0.35) * Math.PI) * 9 : 0);

    // night sky
    p.bands(0, 34, ['#06061A', '#0B0A24', '#14123A', '#1F1B3D']);
    for (let i = 0; i < 22; i++) p.r((i * 47) % LW, (i * 13) % 28, 1, 1, Math.sin(t + i) > -0.3 ? '#FFFFFF' : '#6E66B3');
    p.e(206, 10, 5, 5, '#FFF6DE'); p.e(208, 9, 4, 4, '#0B0A24');
    // other boats on the horizon with green lamps
    for (const bx of [24, 70, 196]) { p.r(bx, 32, 14, 2, '#1F1B3D'); p.r(bx + 3, 30, 8, 1, Math.sin(t * 3 + bx) > 0 ? '#7BFF8A' : '#4FD060'); }
    // sea, lit green under the boat (candat lamps are green)
    p.bands(34, LH - 34, ['#10204A', '#0C1A3E', '#0A1534', '#08102A', '#060C20']);
    p.g.fillStyle = 'rgba(90,255,120,.22)'; p.g.beginPath(); p.g.moveTo(100, 36); p.g.lineTo(140, 36); p.g.lineTo(190, LH); p.g.lineTo(50, LH); p.g.fill();
    p.g.fillStyle = 'rgba(140,255,150,.18)'; p.g.beginPath(); p.g.ellipse(120, 60, 50, 22, 0, 0, Math.PI * 2); p.g.fill();
    for (let i = 0; i < 30; i++) p.r((i * 37 + t * 4) % LW, 36 + (i * 11) % 96, 1, 1, 'rgba(200,255,210,.35)');
    // the boat: Terengganu perahu with a rack of green lamps
    p.r(70, 26, 100, 8, '#2F6FC0'); p.r(70, 26, 100, 2, '#FFD24A'); p.r(70, 28, 100, 1, '#E6233F');
    p.r(64, 24, 8, 6, '#2F6FC0'); p.r(168, 22, 8, 8, '#2F6FC0'); p.r(70, 33, 100, 1, OUT);
    p.r(140, 14, 22, 12, '#ECE9FA'); p.r(142, 16, 6, 4, '#7CC8FF'); p.r(138, 12, 26, 2, '#E6233F');
    p.r(80, 8, 70, 1, '#9A9AA6');
    for (let i = 0; i < 6; i++) { p.r(84 + i * 11, 9, 1, 3, '#9A9AA6'); p.e(84 + i * 11, 13, 2, 2, Math.sin(t * 7 + i) > -0.8 ? '#8CFF96' : '#5AD86A'); }
    // squid drying on a line
    for (let i = 0; i < 4; i++) p.r(96 + i * 6, 18, 3, 5, '#F2E6FF');
    // Pak Mat with the hand line
    person(p, 112, 26, { skin: '#A5704A', top: '#E8551A', bottom: '#2D2852', head: 'hat', headCol: '#C9A25A', accent: '#C9A25A' }, 'crouch');
    // bucket with the catch
    p.r(124, 18, 10, 8, '#7CC8FF'); p.r(124, 18, 10, 1, '#FFFFFF');
    for (let i = 0; i < Math.min(caught, 6); i++) p.r(125 + (i % 3) * 3, 16 - Math.floor(i / 3) * 2, 2, 2, '#F2E6FF');
    // line + candat jig
    p.line(118, 22, lineX, ly - 4, 'rgba(255,255,255,.8)');
    p.r(lineX - 1, ly - 4, 3, 6, '#FF7A98'); p.r(lineX - 1, ly - 4, 3, 1, '#FFD24A');
    for (let k = -2; k <= 2; k++) p.r(lineX + k, ly + 2 + Math.abs(k) % 2, 1, 2, '#FFE07A');
    // squid
    for (const q of squids) {
      q.t += dt;
      if (q.hooked) { q.x += (lineX - q.x) * dt * 6; q.y -= 60 * dt; q.hooked += dt; }
      else {
        const lightPull = Math.max(0, 1 - Math.hypot(q.x - 120, q.y - 70) / 90);
        q.x += q.vx * dt + (lineX - q.x) * lightPull * dt * 0.9;
        q.y += Math.sin(q.t * 2) * 4 * dt + (ly - q.y) * lightPull * dt * 0.7;
      }
      const flipped = q.vx < 0;
      const pal = { a: '#C8A0D8', b: '#F6E7FF', c: '#B03A6A', d: '#E8C8F0' };
      const qx = Math.round(q.x), qy = Math.round(q.y);
      p.zoom(qx, qy, 2, () => {
        p.spr(SQUID, pal, qx - 6, qy - 3, flipped);
        for (let k = 0; k < 3; k++) p.r(flipped ? qx + 6 : qx - 9, qy - 2 + k * 2 + Math.round(Math.sin(q.t * 8 + k)), 3, 1, '#E8C8F0');
      });
    }
    for (let k = squids.length - 1; k >= 0; k--) { const q = squids[k]; if (q.y < 30 || q.x < -20 || q.x > LW + 20) { squids.splice(k, 1); spawn(); } }
    const near = squids.some((q) => !q.hooked && Math.hypot(q.x - lineX, q.y - ly) < 15);
    if (near) { p.g.strokeStyle = '#7BF5A6'; p.g.lineWidth = 1; p.g.strokeRect(lineX - 8, ly - 8, 16, 16); }
    p.present(g);
    if (near) text(g, 'RENTAP SEKARANG!', lineX * K, ly * K - 40, 20, '#7BF5A6');
    if (msgT > 0) text(g, msg, W / 2, 150, 32, msg === 'DAPAT!' ? '#FFD24A' : '#B0A9DD');
    text(g, 'Seret / ▲▼ untuk gerak candat', 14, H - 16, 14, '#D6D0F5', 'left');
  });
}

// ================================================================== DIVE (Pulau Redang)
const TURTLE = [
  '.....ff.........',
  '....fff..ssss...',
  '...ff..sSSsSSs..',
  '.hh...sSsSSsSSs.',
  'hhhh.sSSsSSsSSs.',
  'hehh.sSsSSsSSsss',
  'hhhh.sSSsSSsSSs.',
  '.hh...sSsSSsSSs.',
  '...ff..sSSsSSs..',
  '....fff..ssss...',
  '.....ff.........',
];
export function diveGame(def: Def<'dive'>, ctx: MgCtx): void {
  const s = stage(ctx);
  const pix = new Pix();
  const row = el('div', 'mg-controls');
  row.append(slab('📷 AMBIL GAMBAR (SPACE)', 'info', () => photo(), 'big'));
  ctx.stage.append(row);
  s.onKey('Space', () => photo());

  const diver = { x: 30, y: 60, vx: 0, vy: 0 };
  const litter = Array.from({ length: def.litter }, (_, k) => ({ x: 60 + ((k * 46) % 160), y: 38 + ((k * 30) % 70), got: false, t: k, bottle: k % 2 === 1 }));
  const turtles = Array.from({ length: 4 }, (_, k) => ({ x: 40 + k * 52, y: 46 + (k % 2) * 44, vx: (k % 2 ? -1 : 1) * 8, t: k * 2, shot: false }));
  const paper = { x: 214, y: 112, got: false };
  const fish = Array.from({ length: 10 }, (_, k) => ({ x: (k * 29) % LW, y: 30 + (k * 17) % 60, v: 10 + (k % 3) * 4, c: ['#FFD24A', '#7CC8FF', '#FF9E3D'][k % 3] }));
  let oxygen = def.seconds, shots = 0, touches = 0, msg = '', msgT = 0, ended = false, touchCool = 0;
  const status = () => {
    ctx.hud.innerHTML = `<span class="lf-pill">🗑️ Plastik ${litter.filter((l) => l.got).length}/${def.litter}</span><span class="lf-pill">📷 ${esc(def.creature)} ${shots}/${def.watch}</span><span class="lf-pill">📜 ${paper.got ? '✔' : '?'}</span><span class="lf-pill">🫧 ${Math.ceil(oxygen)} s</span>`;
  };
  function photo() {
    if (ended) return;
    const tt = turtles.find((q) => !q.shot && Math.hypot(q.x - diver.x, q.y - diver.y) < 48 && Math.hypot(q.x - diver.x, q.y - diver.y) > 12);
    if (tt) { tt.shot = true; shots++; sfx('snap'); msg = 'Gambar cantik! 📸'; msgT = 1; }
    else { sfx('click'); msg = 'Dekati penyu (bulatan putih), tapi jangan sentuh'; msgT = 1; }
    status(); check();
  }
  function check() {
    if (!ended && shots >= def.watch && paper.got && litter.every((l) => l.got)) {
      ended = true;
      setTimeout(() => ctx.finish(true, `Laut Redang bersih, ${shots} penyu diambil gambar tanpa disentuh, dan ${def.treasure} dijumpai!`, touches === 0 ? 3 : touches === 1 ? 2 : 1), 600);
    }
  }
  status();
  let acc = 0;
  s.loop((dt, t) => {
    const g = s.g, p = pix;
    if (!ended) {
      oxygen -= dt; acc += dt;
      if (acc > 0.5) { acc = 0; status(); }
      if (oxygen <= 0) { ended = true; ctx.finish(false, 'Oksigen habis! Naik dulu, tarik nafas, dan cuba lagi.'); return; }
    }
    let ax = 0, ay = 0;
    if (s.keys.has('ArrowLeft') || s.keys.has('KeyA')) ax -= 1;
    if (s.keys.has('ArrowRight') || s.keys.has('KeyD')) ax += 1;
    if (s.keys.has('ArrowUp') || s.keys.has('KeyW')) ay -= 1;
    if (s.keys.has('ArrowDown') || s.keys.has('KeyS')) ay += 1;
    if (s.pointer.down) { const dx = s.pointer.x / K - diver.x, dy = s.pointer.y / K - diver.y, d = Math.hypot(dx, dy); if (d > 3) { ax = dx / d; ay = dy / d; } }
    diver.vx += (ax * 58 - diver.vx) * Math.min(1, dt * 4);
    diver.vy += (ay * 58 - diver.vy) * Math.min(1, dt * 4);
    diver.x = Math.max(10, Math.min(LW - 10, diver.x + diver.vx * dt));
    diver.y = Math.max(20, Math.min(LH - 12, diver.y + diver.vy * dt));
    touchCool = Math.max(0, touchCool - dt); msgT = Math.max(0, msgT - dt);

    // Redang water: turquoise shallows to deep blue, light rays, surface
    p.bands(0, LH, ['#7FE6E0', '#5DD6DA', '#3CC2D4', '#25AACB', '#1B92BE', '#167BAA', '#126796']);
    p.r(0, 0, LW, 2, '#C8FFF8'); for (let x = 0; x < LW; x += 8) p.r(x + Math.round(Math.sin(t * 2 + x) * 2), 2, 4, 1, '#C8FFF8');
    p.g.fillStyle = 'rgba(255,255,255,.08)';
    for (let i = 0; i < 5; i++) { const x = i * 50 + Math.sin(t * 0.5 + i) * 6; p.g.beginPath(); p.g.moveTo(x, 0); p.g.lineTo(x + 14, 0); p.g.lineTo(x - 20, LH); p.g.lineTo(x - 34, LH); p.g.fill(); }
    // sand + corals (red soft coral, orange sea fan, brain coral, staghorn) + anemone
    p.r(0, 120, LW, 15, '#F2D99A'); for (let x = 0; x < LW; x += 6) p.r(x, 120 + (x % 12 === 0 ? 0 : 1), 3, 1, '#E8C98A');
    const softCoral = (x: number, c: string) => { for (let k = 0; k < 5; k++) p.e(x + (k - 2) * 4, 116 - (k % 2) * 5 - Math.abs(k - 2) * 2, 3, 4, c); p.r(x - 1, 114, 2, 7, c); };
    softCoral(22, '#E8403A'); softCoral(150, '#E8403A'); softCoral(206, '#F2705A');
    for (let k = 0; k < 7; k++) p.line(70, 120, 62 + k * 3, 98 + Math.abs(k - 3) * 3, '#FF9E3D');
    p.e(108, 117, 9, 6, '#8CB85A'); for (let k = -7; k <= 7; k += 3) p.r(108 + k, 113, 1, 7, '#6E9A40');
    for (const bx of [178, 186]) { p.r(bx, 104, 2, 16, '#D9C7A0'); p.r(bx - 4, 108, 4, 2, '#D9C7A0'); p.r(bx + 2, 111, 4, 2, '#D9C7A0'); }
    for (let k = 0; k < 6; k++) p.r(128 + k * 2, 112 + Math.round(Math.sin(t * 3 + k)), 1, 8, '#CF9BFF');
    p.spr(['.wooow.', 'ooowooo', '.wooow.'], { o: '#FF7B22', w: '#FFFFFF' }, 130 + Math.round(Math.sin(t * 2) * 3), 108);
    // reef fish
    for (const f of fish) { f.x = (f.x + f.v * dt) % (LW + 10); p.r(f.x, f.y + Math.sin(t * 2 + f.y) * 2, 3, 2, f.c); p.r(f.x - 1, f.y + Math.sin(t * 2 + f.y) * 2, 1, 2, f.c); }
    // recipe paper
    if (!paper.got) {
      const py = paper.y - 4 + Math.sin(t * 2);
      p.r(paper.x - 4, py - 5, 8, 10, '#FFF6DE'); p.r(paper.x - 4, py - 5, 8, 1, '#B06B00'); for (let k = 0; k < 3; k++) p.r(paper.x - 2, py - 2 + k * 2, 4, 1, '#B06B00');
      if (Math.hypot(paper.x - diver.x, py - diver.y) < 16) { paper.got = true; sfx('card'); msg = 'Kertas resepi Tok Ali!'; msgT = 1.4; status(); check(); }
    }
    // litter: plastic bags and bottles
    for (const l of litter) {
      if (l.got) continue;
      l.t += dt;
      const lx = l.x + Math.sin(l.t) * 3, ly = l.y + Math.cos(l.t * 0.8) * 3;
      if (l.bottle) { p.r(lx - 2, ly - 4, 4, 8, 'rgba(200,240,255,.85)'); p.r(lx - 1, ly - 6, 2, 2, '#3D93F0'); }
      else { p.e(lx, ly, 4, 4, 'rgba(255,255,255,.75)'); p.r(lx - 3, ly - 5, 2, 2, 'rgba(255,255,255,.75)'); p.r(lx + 1, ly - 5, 2, 2, 'rgba(255,255,255,.75)'); }
      if (Math.hypot(lx - diver.x, ly - diver.y) < 14) { l.got = true; sfx('ok'); status(); check(); }
    }
    // green turtles
    for (const q of turtles) {
      q.t += dt;
      q.x += q.vx * dt; q.y += Math.sin(q.t * 0.7) * 3 * dt;
      if (q.x < 14 || q.x > LW - 14) q.vx *= -1;
      const d = Math.hypot(q.x - diver.x, q.y - diver.y);
      if (d < 12 && touchCool <= 0) { touchCool = 1.5; touches++; oxygen -= 5; sfx('bad'); msg = 'Jangan sentuh penyu! −5 s'; msgT = 1.2; q.vx = Math.sign(q.x - diver.x || 1) * 18; }
      const flap = Math.sin(q.t * 3) > 0;
      const rows = flap ? TURTLE : TURTLE.map((r) => r.replace(/f/g, '.'));
      p.spr(rows, { f: '#7FA86A', h: '#8FB87A', e: OUT, s: '#5E4A2A', S: '#8A6A3A' }, q.x - 8, q.y - 5, q.vx > 0);
      if (!flap) { p.r(q.x - 3, q.y - 7, 4, 2, '#7FA86A'); p.r(q.x - 3, q.y + 5, 4, 2, '#7FA86A'); }
      if (q.shot) p.r(q.x - 1, q.y - 10, 3, 3, '#7BF5A6');
      else if (d < 48 && d > 12) { p.g.strokeStyle = 'rgba(255,255,255,.85)'; p.g.lineWidth = 1; p.g.beginPath(); p.g.arc(Math.round(q.x), Math.round(q.y), 11, 0, Math.PI * 2); p.g.stroke(); }
    }
    // the diver: mask, orange vest, fins
    const fl = diver.vx < -2;
    const dx = Math.round(diver.x), dy = Math.round(diver.y), kick = Math.round(Math.sin(t * 10) * 2);
    const R = (x: number, y: number, w: number, h: number, c: string) => p.r(fl ? dx - x - w : dx + x, dy + y, w, h, c);
    p.zoom(dx, dy, 2, () => {
      R(-12, -2 + kick, 4, 2, '#3D93F0'); R(-12, 1 - kick, 4, 2, '#3D93F0');
      R(-9, -2, 5, 4, '#2D2852');
      R(-5, -3, 9, 6, '#FF7B22'); R(-5, -3, 9, 1, '#FFD24A');
      R(4, -4, 5, 5, '#C68B5E'); R(6, -4, 3, 2, '#9AE6FF'); R(4, -5, 5, 1, '#1E120C');
      R(2, -8, 1, 4, '#FFD24A');
    });
    for (let b = 0; b < 3; b++) p.r(dx + (fl ? -4 : 4) + Math.round(Math.sin(t * 3 + b) * 1), dy - 10 - ((t * 20 + b * 8) % 24), 1, 1, '#E8FFFF');
    p.present(g);
    if (msgT > 0) text(g, msg, W / 2, 40, 24, '#FFD24A');
    text(g, 'Gerak: anak panah / WASD / seret', 14, H - 14, 14, '#ECE9FA', 'left');
  });
}
