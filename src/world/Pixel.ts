import * as THREE from 'three';
import type { Look } from '../content/types';

// HD-2D style helpers: procedural pixel textures mapped in world space (even
// texel density everywhere), and pixel-art character sprite sheets.

export type Pattern = 'plaster' | 'planks' | 'shingle' | 'thatch' | 'stone' | 'grass' | 'dirt' | 'sand' | 'leaf' | 'bark' | 'cloth' | 'metal';

const N = 32;
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

function makePattern(kind: Pattern): THREE.CanvasTexture {
  seed = kind.length * 977 + 13;
  const c = document.createElement('canvas');
  c.width = N; c.height = N;
  const g = c.getContext('2d')!;
  const img = g.createImageData(N, N);
  const set = (x: number, y: number, v: number) => {
    const i = (((y + N) % N) * N + ((x + N) % N)) * 4;
    const k = Math.max(0, Math.min(255, Math.round(v * 255)));
    img.data[i] = k; img.data[i + 1] = k; img.data[i + 2] = k; img.data[i + 3] = 255;
  };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let v = 0.92 + rnd() * 0.08;
    switch (kind) {
      case 'planks': {
        const row = Math.floor(y / 8);
        const split = (row * 13) % N;
        v = 0.8 + ((row * 37) % 5) * 0.04 + rnd() * 0.06 + (Math.sin(x * 0.9 + row) > 0.85 ? -0.08 : 0);
        if (y % 8 === 0) v = 0.52;
        if (y % 8 === 1) v += 0.08;
        if (x === split) v = 0.58;
        break;
      }
      case 'shingle': {
        const row = Math.floor(y / 6);
        const off = row % 2 ? 4 : 0;
        const lx = (x + off) % 8, ly = y % 6;
        v = 0.86 + rnd() * 0.06 - ly * 0.025;
        if (ly === 5) v = 0.5;
        if (lx === 0) v = 0.62;
        if (ly === 0) v += 0.1;
        break;
      }
      case 'thatch': {
        const band = Math.floor(y / 10);
        v = 0.7 + ((x * 7 + band * 3) % 5) * 0.06 + rnd() * 0.05;
        if (y % 10 === 9) v = 0.5;
        if (y % 10 === 0) v += 0.08;
        break;
      }
      case 'stone': {
        const row = Math.floor(y / 8);
        const off = row % 2 ? 8 : 0;
        const lx = (x + off) % 16, ly = y % 8;
        v = 0.82 + ((Math.floor((x + off) / 16) * 7 + row * 3) % 4) * 0.04 + rnd() * 0.06;
        if (ly === 0 || lx === 0) v = 0.55;
        if (ly === 1 && lx > 0) v += 0.06;
        break;
      }
      case 'grass': {
        v = 0.86 + rnd() * 0.1;
        if (rnd() < 0.08) v = 0.7;
        if (rnd() < 0.05) v = 1.05;
        break;
      }
      case 'dirt': {
        v = 0.85 + rnd() * 0.1;
        if (rnd() < 0.04) v = 0.68;
        if (rnd() < 0.03) v = 1.04;
        break;
      }
      case 'sand': v = 0.92 + rnd() * 0.07; if (rnd() < 0.03) v = 0.82; break;
      case 'leaf': {
        const blob = Math.sin(x * 0.7) * Math.sin(y * 0.8) + Math.sin(x * 0.31 + y * 0.45);
        v = 0.8 + blob * 0.1 + rnd() * 0.08;
        if (blob > 1.2) v = 1.05;
        if (blob < -1.1) v = 0.6;
        break;
      }
      case 'bark': v = 0.75 + ((x * 5) % 4) * 0.05 + rnd() * 0.06 + (y % 9 === 0 ? -0.1 : 0); break;
      case 'cloth': v = 0.9 + ((x + y) % 2) * 0.05 + rnd() * 0.03; break;
      case 'metal': v = 0.85 + (y / N) * 0.15 + rnd() * 0.03; break;
      default: v = 0.9 + rnd() * 0.08; if (rnd() < 0.02) v = 0.78;
    }
    set(x, y, v);
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.anisotropy = 4;
  return t;
}

const patterns = new Map<Pattern, THREE.CanvasTexture>();
export function pattern(kind: Pattern): THREE.CanvasTexture {
  let t = patterns.get(kind);
  if (!t) { t = makePattern(kind); patterns.set(kind, t); }
  return t;
}

/** Patch a standard material to sample its map in world space (triplanar): same pixel size on every surface. */
export function triplanar(m: THREE.MeshStandardMaterial, texelsPerUnit = 16): THREE.MeshStandardMaterial {
  const scale = texelsPerUnit / N;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTri = { value: scale };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTriPos;\nvarying vec3 vTriN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 triW = modelMatrix * vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\ntriW = modelMatrix * instanceMatrix * vec4(transformed, 1.0);\n#endif\nvTriPos = triW.xyz;\nvTriN = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTriPos;\nvarying vec3 vTriN;\nuniform float uTri;')
      .replace('#include <map_fragment>', `
        vec3 tb = pow(abs(vTriN), vec3(6.0)); tb /= (tb.x + tb.y + tb.z + 1e-5);
        vec4 tcx = texture2D(map, vTriPos.zy * uTri);
        vec4 tcy = texture2D(map, vTriPos.xz * uTri);
        vec4 tcz = texture2D(map, vTriPos.xy * uTri);
        diffuseColor *= tcx * tb.x + tcy * tb.y + tcz * tb.z;`);
  };
  m.customProgramCacheKey = () => `tri${scale}`;
  return m;
}

// ------------------------------------------------------------------ sprites
export const SPRITE_W = 20, SPRITE_H = 32;
const OUTLINE = '#1A1226';

function shade(hex: string, k: number): string {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(k >= 1 ? v + (255 - v) * (k - 1) : v * k)));
  return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

type Dir = 'down' | 'side' | 'up';

/** Draws one 20x32 cell. side = facing right. frame 0 idle, 1/2 walk. */
function drawCell(look: Look, dir: Dir, frame: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = SPRITE_W; c.height = SPRITE_H;
  const g = c.getContext('2d')!;
  const px = (x: number, y: number, w: number, h: number, col: string) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const skin = look.skin, shirt = look.shirt, pants = look.pants;
  const hatC = look.hatColor ?? '#2A1A10';
  const hair = '#2A1A10';
  const dress = look.hat === 'tudung';
  const step = frame === 0 ? 0 : frame === 1 ? 1 : -1;
  const bob = frame === 0 ? 0 : 1;

  // legs + shoes
  const legTop = 24 + bob;
  if (dir === 'side') {
    px(8 + step * 2, legTop, 3, 7 - bob, shade(pants, 0.85));
    px(9 - step * 2, legTop, 3, 7 - bob, pants);
    px(8 + step * 2, 30, 4, 2, '#2D2238');
    px(9 - step * 2, 30, 4, 2, '#3A2E48');
  } else {
    const l = step === 1 ? 1 : 0, r = step === -1 ? 1 : 0;
    px(6, legTop, 3, 7 - bob - l, pants);
    px(11, legTop, 3, 7 - bob - r, shade(pants, 0.85));
    px(6, 30 - l, 3, 2, '#2D2238');
    px(11, 30 - r, 3, 2, '#2D2238');
  }
  // torso
  const tTop = 15 + bob, tBot = dress ? 27 : 24;
  const tw = dress ? 12 : 10, tx = dress ? 4 : 5;
  if (dir === 'side') {
    px(6, tTop, 8, tBot - tTop + bob, shirt);
    px(12, tTop, 2, tBot - tTop + bob, shade(shirt, 0.78));
    px(6, tTop, 1, tBot - tTop, shade(shirt, 1.18));
  } else {
    px(tx, tTop, tw, tBot - tTop + bob, shirt);
    px(tx + tw - 2, tTop, 2, tBot - tTop + bob, shade(shirt, 0.78));
    px(tx, tTop, 1, tBot - tTop + bob, shade(shirt, 1.15));
    if (!dress) px(tx, tBot - 1 + bob, tw, 1, shade(pants, 0.7));
  }
  // arms
  const swing = frame === 0 ? 0 : step;
  if (dir === 'side') {
    px(9 + swing * 2, tTop + 1, 3, 7, shade(shirt, 0.9));
    px(9 + swing * 2, tTop + 8, 3, 2, skin);
  } else {
    px(3, tTop + 1 + Math.max(0, swing), 2, 7, shade(shirt, 0.95));
    px(15, tTop + 1 + Math.max(0, -swing), 2, 7, shade(shirt, 0.8));
    px(3, tTop + 8 + Math.max(0, swing), 2, 2, skin);
    px(15, tTop + 8 + Math.max(0, -swing), 2, 2, shade(skin, 0.9));
  }
  // head
  const hy = 4 + bob;
  px(5, hy + 1, 10, 9, skin);
  px(6, hy, 8, 11, skin);
  px(13, hy + 1, 2, 9, shade(skin, 0.85));
  if (dir === 'down') {
    px(7, hy + 6, 1, 2, OUTLINE); px(12, hy + 6, 1, 2, OUTLINE);
    px(6, hy + 8, 2, 1, shade(skin, 0.88)); px(12, hy + 8, 2, 1, shade(skin, 0.88));
    px(9, hy + 9, 2, 1, shade(skin, 0.6));
    if (look.shades) px(6, hy + 5, 8, 2, OUTLINE);
  } else if (dir === 'side') {
    px(12, hy + 6, 1, 2, OUTLINE);
    px(15, hy + 6, 1, 2, skin);
    if (look.shades) px(10, hy + 5, 5, 2, OUTLINE);
  }
  // hair / headwear
  const hat = look.hat ?? 'none';
  const hairCap = (col: string) => {
    if (dir === 'up') { px(5, hy, 10, 10, col); px(6, hy - 1, 8, 1, col); }
    else if (dir === 'side') { px(5, hy - 1, 9, 4, col); px(5, hy, 4, 8, col); }
    else { px(5, hy - 1, 10, 4, col); px(5, hy, 1, 6, col); px(14, hy, 1, 6, col); }
  };
  switch (hat) {
    case 'songkok': hairCap(hair); px(5, hy - 3, 10, 5, hatC); px(5, hy - 3, 10, 1, shade(hatC, 1.4)); break;
    case 'kopiah': hairCap(hair); px(5, hy - 2, 10, 3, hatC); break;
    case 'cap':
      hairCap(hair); px(5, hy - 2, 10, 4, hatC); px(6, hy - 3, 8, 1, hatC);
      if (dir === 'down') px(4, hy + 2, 12, 1, shade(hatC, 0.75));
      if (dir === 'side') px(12, hy + 1, 5, 2, shade(hatC, 0.75));
      break;
    case 'straw': hairCap(hair); px(1, hy + 1, 18, 2, hatC); px(5, hy - 3, 10, 4, shade(hatC, 1.1)); px(5, hy - 1, 10, 1, '#8E1F3A'); break;
    case 'tudung': {
      const col = hatC;
      px(4, hy - 1, 12, 4, col);
      if (dir === 'up') { px(4, hy, 12, 15, col); }
      else if (dir === 'side') { px(4, hy, 7, 15, col); px(4, hy - 1, 11, 4, col); }
      else { px(4, hy, 2, 12, col); px(14, hy, 2, 12, col); px(4, hy + 10, 12, 5, col); px(7, hy + 10, 6, 1, shade(col, 0.8)); }
      px(4, hy - 1, 12, 1, shade(col, 1.25));
      break;
    }
    case 'feather':
      hairCap(hair); px(5, hy - 1, 10, 3, hatC);
      for (let i = 0; i < 5; i++) px(5 + i * 2, hy - 5 + Math.abs(i - 2), 1, 4 - Math.abs(i - 2) + 1, i % 2 ? '#FFFFFF' : OUTLINE);
      break;
    case 'bun':
      hairCap(hatC);
      if (dir === 'up' || dir === 'side') px(dir === 'side' ? 3 : 8, hy - 2, 4, 4, hatC); else px(8, hy - 3, 4, 2, hatC);
      break;
    default: hairCap(hair);
  }
  // 1px outline around the silhouette
  const data = g.getImageData(0, 0, SPRITE_W, SPRITE_H);
  const a = (x: number, y: number) => x >= 0 && y >= 0 && x < SPRITE_W && y < SPRITE_H && data.data[(y * SPRITE_W + x) * 4 + 3] > 0;
  g.fillStyle = OUTLINE;
  for (let y = 0; y < SPRITE_H; y++) for (let x = 0; x < SPRITE_W; x++) {
    if (a(x, y)) continue;
    if (a(x - 1, y) || a(x + 1, y) || a(x, y - 1) || a(x, y + 1)) g.fillRect(x, y, 1, 1);
  }
  return c;
}

/** Sprite sheet: 3 frames x 4 rows (down, left, right, up). */
export function spriteSheet(look: Look): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = SPRITE_W * 3; c.height = SPRITE_H * 4;
  const g = c.getContext('2d')!;
  g.imageSmoothingEnabled = false;
  for (let f = 0; f < 3; f++) {
    g.drawImage(drawCell(look, 'down', f), f * SPRITE_W, 0);
    const side = drawCell(look, 'side', f);
    g.save(); g.translate(f * SPRITE_W + SPRITE_W, SPRITE_H); g.scale(-1, 1); g.drawImage(side, 0, 0); g.restore();
    g.drawImage(side, f * SPRITE_W, SPRITE_H * 2);
    g.drawImage(drawCell(look, 'up', f), f * SPRITE_W, SPRITE_H * 3);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.repeat.set(1 / 3, 1 / 4);
  return t;
}

/** Small alpha sprites for grass tufts and flowers. */
export function tuftTexture(kind: 'grass' | 'flower'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 16; c.height = 16;
  const g = c.getContext('2d')!;
  seed = kind === 'grass' ? 99 : 199;
  if (kind === 'grass') {
    const greens = ['#3F8F3A', '#56A846', '#6FBF52', '#2F6B2C'];
    for (let i = 0; i < 9; i++) {
      const x = 1 + Math.floor(rnd() * 14), h = 5 + Math.floor(rnd() * 9);
      g.fillStyle = greens[i % 4];
      for (let y = 0; y < h; y++) g.fillRect(x + Math.round((y / h) * (rnd() - 0.5) * 3), 15 - y, 1, 1);
    }
  } else {
    const cols = ['#E6233F', '#FFD24A', '#FFFFFF', '#FF9ACD', '#9C94DB'];
    for (let i = 0; i < 4; i++) {
      const x = 2 + Math.floor(rnd() * 11), h = 4 + Math.floor(rnd() * 6);
      g.fillStyle = '#3F8F3A'; g.fillRect(x, 15 - h, 1, h);
      g.fillStyle = cols[i % cols.length]; g.fillRect(x - 1, 14 - h, 3, 2); g.fillRect(x, 13 - h, 1, 1);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  return t;
}
