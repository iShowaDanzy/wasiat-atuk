import * as THREE from 'three';
import type { Look, Prop } from '../content/types';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { art } from '../game/Art';
import { pattern, spriteSheet, triplanar, SPRITE_H, SPRITE_W, type Pattern } from './Pixel';

// Shared low-poly building kit. Every state builds its diorama from these.
// Add a new PropKind here when a state needs one (e.g. 'longhouse' for Sarawak).

export interface Collider { x: number; z: number; r: number }
/** roofs fade out when the player stands inside `footprint` (half-extents). */
export interface Rect { x: [number, number]; z: [number, number] }
/** Raised walkable floor at height y. */
export interface Platform extends Rect { y: number }
/** Slope along z: height y0 at z[0] to y1 at z[1]. */
export interface Ramp extends Rect { y0: number; y1: number }
/** platforms/ramps/blocks are translated with the prop but NOT rotated or scaled: place such props with rot 0. */
export interface Built {
  object: THREE.Object3D; colliders: Collider[]; bob?: boolean; roofs?: THREE.Mesh[]; footprint?: [number, number];
  platforms?: Platform[]; ramps?: Ramp[]; blocks?: Rect[];
  lights?: { x: number; y: number; z: number; color: string; intensity: number; flicker?: boolean }[];
}

const mats = new Map<string, THREE.MeshStandardMaterial>();
/** Kit palette: each colour maps to a pixel pattern, so pieces get textures without extra code. */
const PALETTE: Record<string, Pattern> = {};
const fill = (p: Pattern, cs: string[]) => cs.forEach((c) => (PALETTE[c.toUpperCase()] = p));
fill('planks', ['#5A3A20', '#6B4226', '#8A5A33', '#9A6A3F', '#A0673A', '#B98A5A', '#A97A4C', '#C8955E', '#9C6B3E', '#7A4B2A', '#B9773F', '#C86B3C', '#8A6A3A', '#3A2412', '#2A1A0C', '#C8553D', '#FFD9A0', '#E8C58A']);
fill('bark', ['#6B4A2A', '#8A6A44', '#9C7A50', '#6B4A26']);
fill('shingle', ['#D9682B', '#B9461F', '#7A3B22', '#6E2F1C']);
fill('thatch', ['#6E5A3A']);
fill('leaf', ['#4E9F3D', '#63B54A', '#3FA34D', '#56B85A', '#3F8F3A', '#4FA348', '#2F6B2C', '#3E7A35', '#8CC85A', '#7DBA4A', '#6AA83E', '#3F8A35', '#D9B94A', '#C8A83A']);
fill('stone', ['#9A9488', '#7A746C', '#E8DCC0']);
fill('sand', ['#F2D99A']);
fill('cloth', ['#8E1F3A', '#7A2A1C', '#FFF4DC', '#E9C55A']);
fill('metal', ['#C9A227', '#2D2852', '#DDF2FA', '#BFE4F2']);

export function mat(color: string, opts: Partial<THREE.MeshStandardMaterialParameters> = {}, pat?: Pattern): THREE.MeshStandardMaterial {
  const p = pat ?? PALETTE[color.toUpperCase()] ?? 'plaster';
  const key = color + p + JSON.stringify(opts);
  let m = mats.get(key);
  if (!m) { m = triplanar(new THREE.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true, map: pattern(p), ...opts })); mats.set(key, m); }
  return m;
}
/** A fresh, fade-able material (roofs and awnings that turn see-through). */
export function ownMat(color: string, pat: Pattern): THREE.MeshStandardMaterial {
  return triplanar(new THREE.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true, transparent: true, map: pattern(pat) }));
}
export function disposeKit(): void { mats.forEach((m) => m.dispose()); mats.clear(); }

function mesh(geo: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, opts?: Partial<THREE.MeshStandardMaterialParameters>, pat?: Pattern): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat(color, opts, pat));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
const box = (w: number, h: number, d: number, color: string, x = 0, y = 0, z = 0, opts?: Partial<THREE.MeshStandardMaterialParameters>, pat?: Pattern) => mesh(new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, opts, pat);
const cyl = (rt: number, rb: number, h: number, color: string, x = 0, y = 0, z = 0, seg = 7) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), color, x, y + h / 2, z);

/** Gable roof prism: width along x, depth along z, ridge along z. */
function gable(w: number, h: number, d: number, color: string): THREE.Mesh {
  const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
  g.translate(0, 0, -d / 2);
  return mesh(g, color);
}

/** Text on a board, for signs. */
export function textTexture(text: string, bg = '#FFD24A', fg = '#160F2B', w = 512, h = 128): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  g.fillStyle = fg;
  g.font = `600 ${Math.round(h * 0.5)}px Fredoka, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function board(text: string, w: number, h: number, bg?: string): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: textTexture(text, bg), toneMapped: false }));
  return m;
}

// ------------------------------------------------------------------ props
type Builder = (p: Prop) => Built;

const B: Record<string, Builder> = {
  marketHall: (p) => {
    const g = new THREE.Group();
    const W = 16, D = 10.5;
    g.add(box(W, 0.2, D, '#E8DCC0'));
    const cols: Collider[] = [];
    for (const x of [-7.6, -2.6, 2.6, 7.6]) for (const z of [-5, 5]) {
      g.add(cyl(0.26, 0.3, 4.2, '#F2EEE2', x, 0, z, 8));
      cols.push({ x, z, r: 0.45 });
    }
    for (const z of [-5, 5]) g.add(box(W + 0.4, 0.5, 0.5, '#C8553D', 0, 4.1, z));
    for (const x of [-7.6, 7.6]) g.add(box(0.5, 0.5, D + 0.4, '#C8553D', x, 4.1, 0));
    // two-tier roof
    const own = (c: string) => ownMat(c, c === '#FFF4DC' ? 'plaster' : c === '#C8553D' ? 'planks' : 'shingle');
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 4, 1), p.color ? ownMat(p.color, 'shingle') : own('#D9682B'));
    roof1.scale.set(W * 0.78, 2.4, D * 0.78); roof1.rotation.y = Math.PI / 4; roof1.position.y = 5.55;
    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 4, 1), p.color ? ownMat(p.color, 'shingle') : own('#B9461F'));
    roof2.scale.set(W * 0.38, 2.2, D * 0.38); roof2.rotation.y = Math.PI / 4; roof2.position.y = 7.4;
    const band = new THREE.Mesh(new THREE.BoxGeometry(W * 0.56, 0.9, D * 0.55), own('#FFF4DC'));
    band.position.y = 6.55;
    const beams = [...g.children.filter((c) => c.position.y > 4)] as THREE.Mesh[];
    for (const r of [roof1, roof2, band]) { r.castShadow = true; g.add(r); }
    const roofs: THREE.Mesh[] = [roof1, roof2, band];
    for (const b of beams) { b.material = own('#C8553D'); roofs.push(b); }
    if (p.label) { const s = board(p.label, 6, 1.2); s.position.set(0, 4.6, 5.32); (s.material as THREE.Material).transparent = true; g.add(s); roofs.push(s); }
    return { object: g, colliders: cols, roofs, footprint: [W / 2 + 0.6, D / 2 + 0.6] };
  },

  stall: (p) => {
    const g = new THREE.Group();
    const c = p.color ?? '#FF7B22';
    g.add(box(2.8, 0.95, 1.1, '#9A6A3F'));
    g.add(box(2.9, 0.1, 1.2, '#C8955E', 0, 0.95, 0));
    const goods = ['#FFD24A', '#F25AA2', '#25C773', '#FF7B22', '#ECE9FA'];
    for (let i = 0; i < 5; i++) {
      const gm = i % 2 ? mesh(new THREE.SphereGeometry(0.2, 6, 4), goods[i], -1.1 + i * 0.55, 1.2, 0) : box(0.42, 0.3, 0.42, goods[i], -1.1 + i * 0.55, 1.05, 0);
      g.add(gm);
    }
    for (const x of [-1.35, 1.35]) for (const z of [-0.5, 0.5]) g.add(cyl(0.05, 0.05, 2.5, '#5A3A20', x, 0, z, 5));
    const own = (col: string) => ownMat(col, 'cloth');
    const roofs: THREE.Mesh[] = [];
    const awn = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.12, 1.7), own(c));
    awn.position.set(0, 2.55, 0.15);
    awn.rotation.x = 0.18;
    awn.castShadow = true;
    g.add(awn); roofs.push(awn);
    for (let i = 0; i < 6; i++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.06), own(i % 2 ? '#FFFFFF' : c));
      st.position.set(-1.25 + i * 0.5, 2.27, 0.98);
      g.add(st); roofs.push(st);
    }
    if (p.label) { const s = board(p.label, 2.8, 0.55, '#FFF4DC'); s.position.set(0, 2.95, 0.72); s.rotation.x = -0.25; (s.material as THREE.Material).transparent = true; g.add(s); roofs.push(s); }
    return { object: g, colliders: [{ x: -0.8, z: 0, r: 0.8 }, { x: 0.8, z: 0, r: 0.8 }], roofs, footprint: [2.4, 3.4] };
  },

  stiltHouse: (p) => {
    const g = new THREE.Group();
    const wall = p.color ?? '#B9773F';
    for (const x of [-2.2, 0, 2.2]) for (const z of [-1.6, 0, 1.6]) g.add(cyl(0.14, 0.16, 1.3, '#5A3A20', x, 0, z, 6));
    g.add(box(5, 0.2, 3.8, '#8A5A33', 0, 1.3, 0));
    g.add(box(4.6, 1.9, 3.3, wall, 0, 1.5, 0));
    for (const x of [-1.2, 1.2]) g.add(box(0.8, 0.8, 0.05, '#3A2412', x, 2.3, 1.67));
    g.add(box(0.9, 1.4, 0.05, '#5A3A20', 0, 1.5, 1.67));
    const r = gable(5.8, 2.1, 4.6, '#7A3B22'); r.position.y = 3.4; r.rotation.y = Math.PI / 2; g.add(r);
    for (let i = 0; i < 4; i++) g.add(box(1, 0.12, 0.35, '#8A5A33', 0, 0.3 * i + 0.1, 2.2 + 0.32 * (3 - i)));
    return { object: g, colliders: [{ x: 0, z: 0, r: 2.9 }] };
  },

  rumah12: () => {
    const g = new THREE.Group();
    for (const x of [-3, -1, 1, 3]) for (const z of [-2, 0, 2]) g.add(cyl(0.18, 0.2, 1.8, '#6B4226', x, 0, z, 6));
    g.add(box(7.2, 0.25, 5, '#8A5A33', 0, 1.8, 0));
    g.add(box(6.8, 2.2, 4.6, '#A0673A', 0, 2.05, 0));
    for (let i = 0; i < 9; i++) g.add(box(0.06, 2.1, 0.06, '#6B4226', -3.2 + i * 0.8, 2.1, 2.32));
    for (const x of [-2.2, 0.2, 2.2]) g.add(box(0.9, 1, 0.06, '#2A1A0C', x, 2.6, 2.34));
    g.add(box(7.4, 0.25, 0.6, '#C8955E', 0, 2, 2.7));
    const r = gable(5.6, 3.2, 8.2, '#6E2F1C'); r.position.y = 4.2; r.rotation.y = Math.PI / 2; g.add(r);
    // papan pemeleh: carved crossed gable boards at each end
    for (const x of [-4.1, 4.1]) {
      for (const s of [-1, 1]) {
        const b = box(0.12, 0.35, 3.6, '#FFD9A0');
        b.position.set(x, 5.75, s * 1.3);
        b.rotation.x = s * -0.86;
        g.add(b);
      }
      const tip = mesh(new THREE.ConeGeometry(0.18, 0.7, 4), '#FFD9A0', x, 7.6, 0);
      g.add(tip);
    }
    for (let i = 0; i < 6; i++) g.add(box(1.4, 0.14, 0.4, '#8A5A33', 0, 0.3 * i + 0.1, 3.0 + 0.36 * (5 - i)));
    return { object: g, colliders: [{ x: -2.2, z: 0, r: 2.5 }, { x: 2.2, z: 0, r: 2.5 }] };
  },

  jetty: () => {
    const g = new THREE.Group();
    const L = 16;
    for (let i = 0; i < L; i++) g.add(box(3.2, 0.14, 0.92, i % 2 ? '#B98A5A' : '#A97A4C', 0, 0.06, -i - 0.5));
    for (let i = 0; i <= L; i += 2) for (const x of [-1.55, 1.55]) g.add(cyl(0.12, 0.12, 2, '#5A3A20', x, -1.4, -i, 6));
    g.add(box(4.5, 0.14, 3, '#A97A4C', 0.6, 0.06, -L - 1));
    return { object: g, colliders: [] };
  },

  boat: (p) => {
    const g = new THREE.Group();
    const c = p.color ?? '#3D93F0';
    const hullShape = new THREE.Shape([new THREE.Vector2(-2.4, 0.6), new THREE.Vector2(-1.8, -0.2), new THREE.Vector2(1.8, -0.2), new THREE.Vector2(2.6, 0.8), new THREE.Vector2(2.2, 0.7), new THREE.Vector2(-2.2, 0.55)]);
    const hg = new THREE.ExtrudeGeometry(hullShape, { depth: 1.5, bevelEnabled: false });
    hg.translate(0, 0, -0.75);
    g.add(mesh(hg, c, 0, 0, 0, undefined, 'planks'));
    g.add(box(4.2, 0.08, 1.3, '#FFF4DC', 0, 0.5, 0));
    g.add(box(4.6, 0.16, 0.08, '#FFD24A', 0, 0.55, 0.78));
    if (p.label) {
      g.add(box(1.4, 1, 1.1, '#FFFFFF', -0.6, 0.55, 0));
      g.add(box(1.6, 0.12, 1.3, c, -0.6, 1.55, 0));
      const s = board(p.label, 2.6, 0.6); s.position.set(0, 2.3, 0); g.add(s);
    }
    return { object: g, colliders: [], bob: true };
  },

  palm: (p) => {
    const g = new THREE.Group();
    const lean = (p.rot ?? (p.at[0] * 0.37) % 1) * 0.4;
    let y = 0, x = 0;
    for (let i = 0; i < 6; i++) {
      const seg = mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.9, 6), i % 2 ? '#8A6A44' : '#9C7A50', x, y + 0.45, 0);
      seg.rotation.z = -lean * 0.4;
      g.add(seg);
      y += 0.85; x += lean * 0.18 * (i + 1) * 0.3;
    }
    for (let i = 0; i < 7; i++) {
      const leaf = mesh(new THREE.ConeGeometry(0.4, 2.6, 4), i % 2 ? '#3FA34D' : '#56B85A', 0, 0, 0);
      leaf.scale.z = 0.25;
      leaf.position.set(x, y, 0);
      const a = (i / 7) * Math.PI * 2;
      leaf.rotation.set(0, a, 0);
      leaf.rotateX(Math.PI / 2 + 0.55);
      leaf.translateY(1.1);
      g.add(leaf);
    }
    for (let i = 0; i < 3; i++) g.add(mesh(new THREE.SphereGeometry(0.17, 5, 4), '#6B4A26', x + Math.cos(i * 2) * 0.25, y - 0.25, Math.sin(i * 2) * 0.25));
    return { object: g, colliders: [{ x: 0, z: 0, r: 0.45 }] };
  },

  tree: () => {
    const g = new THREE.Group();
    g.add(cyl(0.22, 0.3, 1.6, '#6B4A2A'));
    g.add(mesh(new THREE.IcosahedronGeometry(1.4, 0), '#4E9F3D', 0, 2.4, 0));
    g.add(mesh(new THREE.IcosahedronGeometry(1, 0), '#63B54A', 0.5, 3.1, 0.3));
    return { object: g, colliders: [{ x: 0, z: 0, r: 0.6 }] };
  },

  rock: (p) => {
    const g = new THREE.Group();
    const r = mesh(new THREE.DodecahedronGeometry(0.8 * (p.scale ?? 1), 0), '#9A9488', 0, 0.3, 0);
    r.scale.y = 0.6;
    g.add(r);
    return { object: g, colliders: [{ x: 0, z: 0, r: 0.8 }] };
  },

  island: () => {
    const g = new THREE.Group();
    const sand = mesh(new THREE.CylinderGeometry(7.5, 8.5, 1, 9), '#F2D99A', 0, -0.2, 0);
    const hill = mesh(new THREE.ConeGeometry(6, 5, 8), '#3F8F3A', 0, 2.6, 0);
    const hill2 = mesh(new THREE.ConeGeometry(4, 3.4, 7), '#4FA348', 3, 1.8, 2);
    g.add(sand, hill, hill2);
    return { object: g, colliders: [] };
  },

  mosque: () => {
    const g = new THREE.Group();
    g.add(mesh(new THREE.CylinderGeometry(4.5, 5, 0.6, 10), '#F2D99A', 0, -0.1, 0));
    g.add(box(4.2, 2.4, 4.2, '#BFE4F2', 0, 0.2, 0));
    g.add(mesh(new THREE.SphereGeometry(1.7, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#8FD0EA', 0, 2.6, 0, { metalness: 0.5, roughness: 0.2 }));
    for (const [x, z] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) {
      g.add(cyl(0.3, 0.35, 5, '#DDF2FA', x, 0.2, z, 8));
      g.add(mesh(new THREE.ConeGeometry(0.42, 0.9, 8), '#8FD0EA', x, 5.6, z));
    }
    return { object: g, colliders: [] };
  },

  loom: (p) => {
    const g = new THREE.Group();
    for (const x of [-0.9, 0.9]) for (const z of [-0.5, 0.5]) g.add(cyl(0.07, 0.07, 1.4, '#6B4226', x, 0, z, 5));
    g.add(box(1.9, 0.08, 1.1, '#8A5A33', 0, 0.75, 0));
    const cloth = box(1.5, 0.04, 0.9, p.color ?? '#8E1F3A', 0, 0.8, 0);
    g.add(cloth);
    for (let i = 0; i < 5; i++) g.add(box(1.5, 0.05, 0.06, '#FFD24A', 0, 0.82, -0.36 + i * 0.18));
    g.add(box(0.9, 0.45, 0.6, '#8A5A33', 0, 0, 1));
    return { object: g, colliders: [{ x: 0, z: 0, r: 1 }] };
  },

  lamp: () => {
    const g = new THREE.Group();
    g.add(cyl(0.08, 0.1, 3, '#2D2852'));
    g.add(mesh(new THREE.SphereGeometry(0.28, 8, 6), '#FFE8A0', 0, 3.1, 0, { emissive: '#FFD24A', emissiveIntensity: 2.2 }));
    return { object: g, colliders: [{ x: 0, z: 0, r: 0.25 }], lights: [{ x: 0, y: 3, z: 0, color: '#FFC870', intensity: 6 }] };
  },

  crate: () => {
    const g = new THREE.Group();
    g.add(box(0.8, 0.7, 0.8, '#B98A5A'));
    g.add(box(0.84, 0.1, 0.84, '#8A5A33', 0, 0.35, 0));
    return { object: g, colliders: [{ x: 0, z: 0, r: 0.55 }] };
  },

  umbrella: (p) => {
    const g = new THREE.Group();
    g.add(cyl(0.05, 0.05, 2.4, '#ECE9FA'));
    g.add(mesh(new THREE.ConeGeometry(1.6, 0.7, 8), p.color ?? '#FF7B22', 0, 2.55, 0));
    g.add(cyl(0.7, 0.7, 0.08, '#FFFFFF', 0, 0.8, 0, 10));
    g.add(cyl(0.06, 0.06, 0.8, '#ECE9FA'));
    for (const a of [0, 2.1, 4.2]) g.add(cyl(0.22, 0.22, 0.45, '#9A6A3F', Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1, 8));
    return { object: g, colliders: [{ x: 0, z: 0, r: 1 }] };
  },

  car: () => {
    const g = new THREE.Group();
    g.add(box(2.1, 0.75, 1.3, '#D7263D', 0, 0.35, 0));
    g.add(box(1.25, 0.6, 1.2, '#D7263D', -0.2, 1.1, 0));
    g.add(box(1.15, 0.45, 1.24, '#A8E0FF', -0.2, 1.17, 0));
    for (const x of [-0.7, 0.7]) for (const z of [-0.66, 0.66]) {
      const w = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 10), '#222', x, 0.3, z);
      w.rotation.x = Math.PI / 2;
      g.add(w);
    }
    g.add(box(0.1, 0.18, 0.3, '#FFF4C2', 1.06, 0.6, 0.4), box(0.1, 0.18, 0.3, '#FFF4C2', 1.06, 0.6, -0.4));
    return { object: g, colliders: [{ x: -0.6, z: 0, r: 0.8 }, { x: 0.6, z: 0, r: 0.8 }] };
  },

  fence: () => {
    const g = new THREE.Group();
    for (let i = 0; i < 8; i++) g.add(box(0.14, 0.9, 0.14, '#ECE9FA', -3.5 + i, 0, 0));
    g.add(box(7.2, 0.1, 0.08, '#ECE9FA', 0, 0.65, 0));
    return { object: g, colliders: [-3, -1, 1, 3].map((x) => ({ x, z: 0, r: 0.5 })) };
  },

  flowers: () => {
    const g = new THREE.Group();
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9;
      g.add(cyl(0.03, 0.03, 0.5, '#3F8F3A', Math.cos(a) * 0.6, 0, Math.sin(a) * 0.5, 4));
      g.add(mesh(new THREE.IcosahedronGeometry(0.17, 0), i % 3 ? '#E6233F' : '#FF9ACD', Math.cos(a) * 0.6, 0.55, Math.sin(a) * 0.5));
    }
    return { object: g, colliders: [] };
  },

  sign: (p) => {
    const g = new THREE.Group();
    g.add(cyl(0.08, 0.08, 1.8, '#5A3A20', -1, 0, 0), cyl(0.08, 0.08, 1.8, '#5A3A20', 1, 0, 0));
    const s = board(p.label ?? '', 2.8, 0.75);
    s.position.set(0, 1.6, 0.06);
    g.add(box(3, 0.85, 0.08, '#160F2B', 0, 1.18, 0), s);
    return { object: g, colliders: [{ x: 0, z: 0, r: 0.6 }] };
  },

  drying: () => {
    const g = new THREE.Group();
    for (const x of [-1.2, 1.2]) g.add(cyl(0.06, 0.06, 1, '#5A3A20', x, 0, 0, 5));
    g.add(box(2.6, 0.06, 1.2, '#C8955E', 0, 1, 0));
    for (let i = 0; i < 12; i++) g.add(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 8), '#E8C58A', -1 + (i % 6) * 0.4, 1.06, -0.3 + Math.floor(i / 6) * 0.6));
    return { object: g, colliders: [{ x: 0, z: 0, r: 1.2 }] };
  },

  // ---------------------------------------------------------------- Borneo
  longhouse: () => {
    // Iban rumah panjai: bilik (family rooms) behind, ruai (shared covered gallery), tanju (open deck), notched-log ladder.
    const g = new THREE.Group();
    const L = 34, H = 1.8;
    const zB0 = -5, zRuai = -1.2, zTanju = 2.6, zEnd = 4.6;
    for (let x = -L / 2 + 0.4; x <= L / 2; x += 2.4) for (const z of [zB0 + 0.2, zRuai, zTanju, zEnd - 0.2]) g.add(cyl(0.13, 0.16, z === zEnd - 0.2 ? H - 0.1 : H, '#5A3A20', x, 0, z, 6));
    const floor = box(L, 0.22, zTanju - zB0, '#9C6B3E', 0, H - 0.22, (zB0 + zTanju) / 2);
    g.add(floor);
    const tanju = new THREE.Mesh(new THREE.BoxGeometry(L, 0.16, zEnd - zTanju), new THREE.MeshStandardMaterial({ map: stripes('#C9A66B', '#A9864E', 48), roughness: 0.9 }));
    tanju.position.set(0, H - 0.18, (zTanju + zEnd) / 2);
    tanju.receiveShadow = true; tanju.castShadow = true;
    g.add(tanju);
    // bilik wall facing the ruai, with one door per family
    g.add(box(L, 2.5, 0.16, '#8A5A33', 0, H, zRuai));
    g.add(box(L, 2.5, 0.16, '#7A4B2A', 0, H, zB0));
    for (const x of [-L / 2, L / 2]) g.add(box(0.16, 2.5, zRuai - zB0, '#7A4B2A', x, H, (zB0 + zRuai) / 2));
    const doors = 12;
    for (let i = 0; i < doors; i++) {
      const x = -L / 2 + (i + 0.5) * (L / doors);
      g.add(box(0.95, 1.9, 0.06, '#3A2412', x, H, zRuai + 0.1));
      g.add(box(1.15, 0.12, 0.08, '#C8955E', x, H + 1.9, zRuai + 0.11));
      if (i % 3 === 1) {
        const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), new THREE.MeshStandardMaterial({ map: puaTexture(), roughness: 1 }));
        cloth.position.set(x + L / doors / 2, H + 1.15, zRuai + 0.1);
        g.add(cloth);
      }
    }
    // padi mats drying on the tanju
    for (const x of [-12, -6.5, 11]) g.add(box(2.4, 0.05, 1.2, '#E9C55A', x, H - 0.08, 3.6));
    // long roof over bilik + ruai (fades when you stand under it)
    const own = (c: string) => ownMat(c, 'thatch');
    const shape = new THREE.Shape([new THREE.Vector2(-(zTanju - zB0 + 1.4) / 2, 0), new THREE.Vector2((zTanju - zB0 + 1.4) / 2, 0), new THREE.Vector2(0, 2.8)]);
    const rg = new THREE.ExtrudeGeometry(shape, { depth: L + 1.2, bevelEnabled: false });
    rg.translate(0, 0, -(L + 1.2) / 2);
    const roof = new THREE.Mesh(rg, own('#6E5A3A'));
    roof.rotation.y = Math.PI / 2;
    roof.position.set(0, H + 2.5, (zB0 + zTanju) / 2);
    roof.castShadow = true;
    g.add(roof);
    // notched-log ladder (tangga) from the tanju down to the ground
    const log = mesh(new THREE.CylinderGeometry(0.22, 0.26, 3.2, 7), '#7A4B2A');
    log.rotation.x = Math.atan2(2.6, H) ; log.position.set(0, H / 2 - 0.05, zEnd + 1.3);
    g.add(log);
    for (let i = 0; i < 5; i++) g.add(box(0.7, 0.08, 0.32, '#9C6B3E', 0, H - 0.3 - i * 0.36, zEnd + 0.35 + i * 0.5));
    return {
      object: g, colliders: [],
      roofs: [roof], footprint: [L / 2 + 0.6, 5.2],
      platforms: [{ x: [-L / 2, L / 2], z: [zRuai + 0.25, zTanju], y: H }, { x: [-L / 2, L / 2], z: [zTanju, zEnd], y: H - 0.1 }],
      ramps: [{ x: [-0.75, 0.75], z: [zEnd, zEnd + 2.7], y0: H - 0.1, y1: 0 }],
      blocks: [{ x: [-L / 2 - 0.3, L / 2 + 0.3], z: [zB0 - 0.3, zRuai + 0.25] }],
    };
  },

  forestBank: () => {
    const g = new THREE.Group();
    g.add(box(140, 1.2, 14, '#3E7A35', 0, -0.4, 0));
    g.add(box(140, 0.6, 2, '#8A6A44', 0, -0.6, 7.2));
    for (let i = 0; i < 26; i++) {
      const x = -66 + i * 5.2 + ((i * 37) % 5) - 2;
      const z = -3 + ((i * 53) % 7) - 3;
      const h = 4 + ((i * 29) % 4);
      g.add(cyl(0.3, 0.45, h, '#6B4A2A', x, 0, z));
      g.add(mesh(new THREE.IcosahedronGeometry(2 + ((i * 13) % 3) * 0.6, 0), i % 3 ? '#2F6B2C' : '#3F8A35', x, h + 1, z));
    }
    return { object: g, colliders: [] };
  },

  bamboo: () => {
    const g = new THREE.Group();
    for (let i = 0; i < 9; i++) {
      const a = i * 0.7, r = 0.25 + (i % 3) * 0.25;
      const c = cyl(0.1, 0.12, 4 + (i % 4) * 0.8, i % 2 ? '#7DBA4A' : '#6AA83E', Math.cos(a) * r, 0, Math.sin(a) * r, 6);
      c.rotation.z = Math.cos(a) * 0.12; c.rotation.x = Math.sin(a) * 0.12;
      g.add(c);
    }
    g.add(mesh(new THREE.IcosahedronGeometry(1.4, 0), '#8CC85A', 0, 4.8, 0));
    return { object: g, colliders: [{ x: 0, z: 0, r: 0.9 }] };
  },

  firepit: () => {
    const g = new THREE.Group();
    for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; g.add(mesh(new THREE.DodecahedronGeometry(0.22, 0), '#7A746C', Math.cos(a) * 0.7, 0.12, Math.sin(a) * 0.7)); }
    g.add(mesh(new THREE.ConeGeometry(0.45, 0.8, 6), '#FF9E3D', 0, 0.4, 0, { emissive: '#FF7B22', emissiveIntensity: 3 }));
    // bamboo tubes of manok pansoh leaning over the fire
    for (const x of [-0.35, 0, 0.35]) { const b = cyl(0.11, 0.11, 1.5, '#7DBA4A', x, 0, -0.3, 6); b.rotation.x = 0.5; g.add(b); }
    return { object: g, colliders: [{ x: 0, z: 0, r: 0.9 }], lights: [{ x: 0, y: 1, z: 0, color: '#FF9A40', intensity: 14, flicker: true }] };
  },

  padi: () => {
    const g = new THREE.Group();
    g.add(box(12, 0.1, 7, '#8A6A3A', 0, 0, 0));
    for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) {
      g.add(mesh(new THREE.ConeGeometry(0.28, 0.9, 5), (r + c) % 3 ? '#D9B94A' : '#C8A83A', -5.4 + c * 1.2, 0.55, -2.8 + r * 1.1));
    }
    return { object: g, colliders: [], blocks: [{ x: [-6, 6], z: [-3.5, 3.5] }] };
  },

  bush: (p) => {
    const g = new THREE.Group();
    const c = p.color ?? '#3F8A35';
    const k = 0.9 + (Math.abs(p.at[0] * 7.3 + p.at[1] * 3.1) % 1) * 0.6;
    g.add(mesh(new THREE.IcosahedronGeometry(1.2 * k, 1), c, 0, 0.9 * k, 0));
    g.add(mesh(new THREE.IcosahedronGeometry(0.9 * k, 1), '#56B85A', 0.9 * k, 0.7 * k, 0.3));
    g.add(mesh(new THREE.IcosahedronGeometry(0.8 * k, 1), '#2F6B2C', -0.9 * k, 0.6 * k, -0.2));
    if (p.label === 'flowering') for (let i = 0; i < 6; i++) g.add(mesh(new THREE.IcosahedronGeometry(0.16, 0), i % 2 ? '#FFD24A' : '#E6233F', Math.cos(i) * 1.1 * k, 1.2 * k + (i % 3) * 0.2, Math.sin(i) * 0.9 * k + 0.4));
    return { object: g, colliders: [{ x: 0, z: 0, r: 1.1 * k }] };
  },

  wau: (p) => {
    // wau bulan: wide wings, slim waist, crescent-moon tail; label 'flying' = up in the sky on a string
    const g = new THREE.Group();
    const geo = new THREE.ShapeGeometry(new THREE.Shape(wauOutline().map(([x, y]) => new THREE.Vector2(x, y))));
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: wauTexture(p.color ?? '#E6233F'), side: THREE.DoubleSide, roughness: 0.8, emissive: '#ffffff', emissiveMap: wauTexture(p.color ?? '#E6233F'), emissiveIntensity: 0.25 }));
    m.castShadow = true;
    const busur = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.035, 4, 16, Math.PI), mat('#C8955E'));
    busur.position.y = 1.05;
    g.add(m, busur);
    const flying = p.label === 'flying';
    if (flying) {
      g.rotation.x = -0.35;
      const line = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, (p.y ?? 8) * 1.6, 3), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.6 }));
      line.position.set(0, -(p.y ?? 8) * 0.7, (p.y ?? 8) * 0.35);
      line.rotation.x = 0.45;
      g.add(line);
    } else {
      g.add(cyl(0.05, 0.05, 1.4, '#5A3A20', 0, -1.9, 0, 5));
    }
    return { object: g, colliders: flying ? [] : [{ x: 0, z: 0, r: 0.5 }], bob: flying };
  },

  wakaf: () => {
    // open pavilion / stage for dikir barat; the floor is a raised platform
    const g = new THREE.Group();
    const H = 0.7;
    g.add(box(6.4, H, 4.6, '#9C6B3E'));
    for (const x of [-2.9, 2.9]) for (const z of [-2, 2]) g.add(cyl(0.14, 0.16, 3.2, '#6B4226', x, H, z, 6));
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 4, 1), ownMat('#7A3B22', 'shingle'));
    roof.scale.set(5.2, 2, 4); roof.rotation.y = Math.PI / 4; roof.position.y = H + 4.1; roof.castShadow = true;
    g.add(roof);
    for (let i = 0; i < 3; i++) g.add(cyl(0.32, 0.32, 0.3, '#8E1F3A', -1.5 + i * 1.5, H, -1.6, 12));
    return { object: g, colliders: [], roofs: [roof], footprint: [3.6, 2.7], platforms: [{ x: [-3.2, 3.2], z: [-2.3, 2.3], y: H }], blocks: [{ x: [-3.2, 3.2], z: [-2.3, 2.3] }] };
  },

  bunting: (p) => {
    const g = new THREE.Group();
    const L = p.scale ? 12 : 12;
    for (const x of [-L / 2, L / 2]) g.add(cyl(0.07, 0.08, 3.4, '#ECE9FA', x, 0, 0, 6));
    const cols = ['#E6233F', '#FFD24A', '#18B5C6', '#25C773', '#9257F2', '#FF7B22'];
    const n = 18;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = -L / 2 + t * L, y = 3.2 - Math.sin(t * Math.PI) * 0.7;
      if (p.label === 'lantern') {
        if (i % 3) continue;
        const lan = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), mat('#E6233F', { emissive: '#E6233F', emissiveIntensity: 0.8 }, 'cloth'));
        lan.position.set(x, y - 0.4, 0); lan.scale.y = 1.25;
        g.add(lan);
        continue;
      }
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 3), mat(cols[i % cols.length], {}, 'cloth'));
      f.position.set(x, y - 0.22, 0); f.rotation.z = Math.PI; f.scale.z = 0.15;
      g.add(f);
    }
    return { object: g, colliders: [{ x: -L / 2, z: 0, r: 0.3 }, { x: L / 2, z: 0, r: 0.3 }] };
  },

  gasing: () => {
    const g = new THREE.Group();
    g.add(box(2.2, 0.12, 2.2, '#C8955E'));
    for (const [x, z, c] of [[-0.5, -0.4, '#E6233F'], [0.5, 0.2, '#3D93F0'], [-0.2, 0.6, '#FFD24A']] as const) {
      const top = mesh(new THREE.ConeGeometry(0.28, 0.32, 10), c, x, 0.32, z);
      top.rotation.x = Math.PI;
      g.add(top, cyl(0.29, 0.29, 0.1, c, x, 0.42, z, 10));
    }
    return { object: g, colliders: [{ x: 0, z: 0, r: 1.3 }] };
  },

  rakit: (p) => {
    // floating restaurant on the river: a raft deck with a roof and tables
    const g = new THREE.Group();
    const W = 9, D = 6;
    for (let i = 0; i < 6; i++) { const b = cyl(0.35, 0.35, W, '#7A6A4A', 0, -0.35, -D / 2 + 0.5 + i * 1.0, 8); b.rotation.z = Math.PI / 2; b.position.x = 0; g.add(b); }
    g.add(box(W, 0.14, D, '#B98A5A', 0, 0.02, 0));
    for (const x of [-W / 2 + 0.3, W / 2 - 0.3]) for (const z of [-D / 2 + 0.3, D / 2 - 0.3]) g.add(cyl(0.1, 0.1, 2.6, '#6B4226', x, 0.15, z, 6));
    const roof = ownMat(p.color ?? '#6E2F1C', 'shingle');
    const shape = new THREE.Shape([new THREE.Vector2(-D / 2 - 0.6, 0), new THREE.Vector2(D / 2 + 0.6, 0), new THREE.Vector2(0, 1.8)]);
    const rg = new THREE.ExtrudeGeometry(shape, { depth: W + 1, bevelEnabled: false });
    rg.translate(0, 0, -(W + 1) / 2);
    const r = new THREE.Mesh(rg, roof);
    r.rotation.y = Math.PI / 2; r.position.y = 2.75; r.castShadow = true;
    g.add(r);
    for (const [x, z] of [[-2.6, 1], [0, 1], [2.6, 1]]) {
      g.add(cyl(0.6, 0.6, 0.08, '#C8955E', x, 0.85, z, 10), cyl(0.07, 0.07, 0.7, '#6B4226', x, 0.15, z, 5));
      for (const dx of [-0.8, 0.8]) g.add(box(0.4, 0.45, 0.4, '#9A6A3F', x + dx, 0.15, z));
    }
    const roofs: THREE.Mesh[] = [r];
    if (p.label) { const sgn = board(p.label, 4, 0.7); sgn.position.set(0, 3.1, D / 2 + 0.4); (sgn.material as THREE.Material).transparent = true; g.add(sgn); roofs.push(sgn); }
    return { object: g, colliders: [-2.6, 0, 2.6].map((x) => ({ x, z: 1, r: 1.1 })), roofs, footprint: [W / 2 + 0.5, D / 2 + 0.5], platforms: [{ x: [-W / 2, W / 2], z: [-D / 2, D / 2], y: 0.15 }] };
  },

  tallTree: (p) => {
    // rainforest emergent: straight pale trunk, buttress roots, umbrella crown
    const g = new THREE.Group();
    const h = 9 + (Math.abs(p.at[0] * 3.7 + p.at[1]) % 4);
    g.add(cyl(0.45, 0.7, h, '#B8AE98', 0, 0, 0, 8));
    for (let i = 0; i < 4; i++) {
      const b = box(0.18, 1.6, 1.3, '#A89E88');
      b.position.set(Math.cos(i * 1.57) * 0.7, 0.8, Math.sin(i * 1.57) * 0.7);
      b.rotation.y = -i * 1.57;
      g.add(b);
    }
    g.add(mesh(new THREE.IcosahedronGeometry(3.2, 1), '#2F6B2C', 0, h + 0.8, 0));
    g.add(mesh(new THREE.IcosahedronGeometry(2.4, 1), '#3F8A35', 1.8, h + 0.3, 0.8));
    g.add(mesh(new THREE.IcosahedronGeometry(2.2, 1), '#4E9F3D', -1.7, h + 0.4, -0.6));
    return { object: g, colliders: [{ x: 0, z: 0, r: 1.1 }] };
  },

  canopy: () => {
    // a rope-and-plank walkway strung between two giant trees, high in the canopy
    const g = new THREE.Group();
    const L = 12, Y = 7.5;
    for (const x of [-L / 2, L / 2]) {
      g.add(cyl(0.55, 0.8, 12, '#B8AE98', x, 0, 0, 8));
      g.add(box(2.2, 0.15, 2.2, '#8A5A33', x, Y - 0.1, 0));
      g.add(mesh(new THREE.IcosahedronGeometry(3, 1), '#2F6B2C', x, 12.5, 0));
    }
    const n = 24;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, x = -L / 2 + 1 + t * (L - 2), sag = Math.sin(t * Math.PI) * 0.9;
      g.add(box(0.36, 0.06, 0.8, '#B98A5A', x, Y - sag, 0));
    }
    for (const z of [-0.45, 0.45]) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(new THREE.Vector3(-L / 2 + 1 + t * (L - 2), Y + 0.9 - Math.sin(t * Math.PI) * 0.9, z)); }
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.03, 4), mat('#E8C58A')));
    }
    return { object: g, colliders: [{ x: -L / 2, z: 0, r: 1.1 }, { x: L / 2, z: 0, r: 1.1 }] };
  },

  shophouse: (p) => {
    // Peranakan shophouse: pastel facade, upper floor over a five-foot way, shutters, lanterns
    const g = new THREE.Group();
    const c = p.color ?? '#9CD8C8';
    const W = 5;
    g.add(box(W, 3, 4, c, 0, 0, -1));
    g.add(box(W - 0.6, 2.2, 0.08, '#6B4226', 0, 0, 1.02));
    g.add(box(1.2, 2, 0.1, '#3A2412', 0, 0, 1.06));
    const roofs: THREE.Mesh[] = [];
    const upper = new THREE.Mesh(new THREE.BoxGeometry(W, 2.6, 5.4), ownMat(c, 'plaster'));
    upper.position.set(0, 4.3, -0.3); upper.castShadow = true;
    g.add(upper); roofs.push(upper);
    for (const x of [-1.4, 0, 1.4]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.3, 0.1), ownMat('#2D7A6A', 'planks'));
      win.position.set(x, 4.4, 2.42); g.add(win); roofs.push(win);
    }
    const shape = new THREE.Shape([new THREE.Vector2(-3.2, 0), new THREE.Vector2(3.2, 0), new THREE.Vector2(0, 1.6)]);
    const rg = new THREE.ExtrudeGeometry(shape, { depth: W + 0.3, bevelEnabled: false });
    rg.translate(0, 0, -(W + 0.3) / 2);
    const roof = new THREE.Mesh(rg, ownMat('#B9461F', 'shingle'));
    roof.rotation.y = Math.PI / 2; roof.position.set(0, 5.6, -0.3); roof.castShadow = true;
    g.add(roof); roofs.push(roof);
    for (const x of [-W / 2 + 0.2, W / 2 - 0.2]) g.add(cyl(0.16, 0.16, 3, '#ECE9FA', x, 0, 2.3, 8));
    for (const x of [-1.3, 1.3]) {
      const lan = mesh(new THREE.SphereGeometry(0.28, 10, 8), '#E6233F', x, 2.6, 2.3, { emissive: '#E6233F', emissiveIntensity: 0.6 });
      lan.scale.y = 1.25; g.add(lan);
    }
    if (p.label) { const sg = board(p.label, 3.6, 0.6, '#160F2B'); (sg.material as THREE.MeshBasicMaterial).map = textTexture(p.label, '#160F2B', '#FFD24A'); sg.position.set(0, 3.25, 2.36); (sg.material as THREE.Material).transparent = true; g.add(sg); roofs.push(sg); }
    return { object: g, colliders: [{ x: -W / 2 + 0.2, z: 2.3, r: 0.3 }, { x: W / 2 - 0.2, z: 2.3, r: 0.3 }], roofs, footprint: [W / 2, 3.2], blocks: [{ x: [-W / 2, W / 2], z: [-3, 1.1] }] };
  },

  redBuilding: () => {
    // Dutch-era red town hall with a clock tower in front
    const g = new THREE.Group();
    const R = '#B5442F', R2 = '#9A3626';
    g.add(box(14, 6, 6, R));
    for (let i = 0; i < 7; i++) for (const y of [1.2, 3.9]) g.add(box(0.9, 1.4, 0.1, '#3A2412', -5.4 + i * 1.8, y, 3.02));
    g.add(box(14.4, 0.3, 6.4, R2, 0, 6, 0));
    const shape = new THREE.Shape([new THREE.Vector2(-3.4, 0), new THREE.Vector2(3.4, 0), new THREE.Vector2(0, 2.4)]);
    const rg = new THREE.ExtrudeGeometry(shape, { depth: 14.6, bevelEnabled: false });
    rg.translate(0, 0, -7.3);
    const roof = mesh(rg, '#7A3B22', 0, 0, 0, undefined, 'shingle');
    roof.rotation.y = Math.PI / 2; roof.position.y = 6.3;
    g.add(roof);
    // clock tower
    g.add(box(2.2, 8, 2.2, R, -9.5, 0, 4));
    g.add(box(2.6, 0.4, 2.6, R2, -9.5, 8, 4));
    const spire = mesh(new THREE.ConeGeometry(1.5, 2, 4), '#7A3B22', -9.5, 9.4, 4, undefined, 'shingle');
    spire.rotation.y = Math.PI / 4; g.add(spire);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.7, 20), new THREE.MeshStandardMaterial({ color: '#FFF4DC', emissive: '#FFF4DC', emissiveIntensity: 0.3 }));
    face.position.set(-9.5, 6.6, 5.12); g.add(face);
    g.add(box(0.06, 0.5, 0.04, '#160F2B', -9.5, 6.6, 5.15), box(0.4, 0.06, 0.04, '#160F2B', -9.3, 6.6, 5.15));
    return { object: g, colliders: [{ x: -9.5, z: 4, r: 1.6 }], blocks: [{ x: [-7.2, 7.2], z: [-3.2, 3.2] }] };
  },

  rumahMelaka: () => {
    // Malay Melaka house: raised on posts, with the famous tiled front staircase
    const g = new THREE.Group();
    for (const x of [-3, -1, 1, 3]) for (const z of [-2, 0, 2]) g.add(cyl(0.16, 0.2, 1.6, '#6B4226', x, 0, z, 6));
    g.add(box(7, 0.25, 5, '#8A5A33', 0, 1.6, 0));
    g.add(box(6.6, 2.2, 4.6, '#C8955E', 0, 1.85, 0));
    for (const x of [-2, 0.6, 2.4]) g.add(box(0.9, 1.1, 0.06, '#2D7A6A', x, 2.3, 2.33));
    const shape = new THREE.Shape([new THREE.Vector2(-3.1, 0), new THREE.Vector2(3.1, 0), new THREE.Vector2(0, 2.6)]);
    const rg = new THREE.ExtrudeGeometry(shape, { depth: 7.6, bevelEnabled: false });
    rg.translate(0, 0, -3.8);
    const roof = mesh(rg, '#6E2F1C', 0, 0, 0, undefined, 'shingle');
    roof.rotation.y = Math.PI / 2; roof.position.y = 4.05; g.add(roof);
    // tiled staircase (tangga batu berjubin)
    const tile = new THREE.MeshStandardMaterial({ map: tileTexture(), roughness: 0.6 });
    for (let i = 0; i < 5; i++) {
      const tread = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.32, 0.5), tile);
      tread.position.set(-1.6, 0.16 + i * 0.32, 4.05 - i * 0.5);
      tread.castShadow = true; tread.receiveShadow = true;
      g.add(tread);
    }
    for (const x of [-2.55, -0.65]) g.add(box(0.15, 1.9, 2.5, '#ECE9FA', x, 0, 3.05));
    return { object: g, colliders: [{ x: -1.6, z: 3.4, r: 1.1 }], blocks: [{ x: [-3.6, 3.6], z: [-2.6, 2.6] }] };
  },

  beca: (p) => {
    // Melaka trishaw, decorated with flowers
    const g = new THREE.Group();
    const c = p.color ?? '#E6233F';
    for (const [x, z] of [[-0.55, 0.5], [0.55, 0.5], [0, -1]]) {
      const w = mesh(new THREE.TorusGeometry(0.38, 0.05, 6, 14), '#2D2852', x, 0.38, z);
      w.rotation.y = Math.PI / 2; g.add(w);
    }
    g.add(box(1.4, 0.5, 0.9, c, 0, 0.55, 0.5));
    g.add(box(1.4, 0.7, 0.15, c, 0, 1.05, 0.05));
    const canopy = mesh(new THREE.SphereGeometry(0.85, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#FFD24A', 0, 1.55, 0.4);
    canopy.scale.set(1, 0.6, 0.8); g.add(canopy);
    const cols = ['#E6233F', '#FF9ACD', '#FFD24A', '#25C773', '#3D93F0', '#FFFFFF'];
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; g.add(mesh(new THREE.IcosahedronGeometry(0.13, 0), cols[i % cols.length], Math.cos(a) * 0.8, 1.55 + Math.sin(i) * 0.15, 0.4 + Math.sin(a) * 0.65, { emissive: cols[i % cols.length], emissiveIntensity: 0.35 })); }
    g.add(cyl(0.04, 0.04, 1, '#2D2852', 0, 0.5, -1));
    g.add(box(0.4, 0.06, 0.3, '#2D2852', 0, 1, -1));
    return { object: g, colliders: [{ x: 0, z: 0, r: 1 }] };
  },

  fortGate: () => {
    // a lone fortress gate of old laterite stone
    const g = new THREE.Group();
    const S = '#A8705A';
    for (const x of [-2.4, 2.4]) g.add(box(2, 4.5, 2.4, S, x, 0, 0, undefined, 'stone'));
    g.add(box(6.8, 1.4, 2.4, S, 0, 4.5, 0, undefined, 'stone'));
    g.add(box(2.4, 1, 0.3, '#ECE9FA', 0, 4.7, 1.25));
    const cannon = cyl(0.18, 0.24, 1.6, '#2D2852', 4.6, 0.3, 1.8, 10); cannon.rotation.x = Math.PI / 2 - 0.2; g.add(cannon);
    return { object: g, colliders: [{ x: -2.4, z: 0, r: 1.5 }, { x: 2.4, z: 0, r: 1.5 }] };
  },

  // ---------------------------------------------------------------- Johor
  rumahLimas: (p) => {
    // Johor limas house: raised on posts, four-sided pyramid (limas) roof, front serambi with steps
    const g = new THREE.Group();
    const wall = p.color ?? '#C8955E';
    for (const x of [-3, -1, 1, 3]) for (const z of [-2, 0, 2]) g.add(cyl(0.16, 0.2, 1.5, '#6B4226', x, 0, z, 6));
    g.add(box(7, 0.25, 5, '#8A5A33', 0, 1.5, 0));
    g.add(box(6.6, 2.3, 4.6, wall, 0, 1.75, 0));
    for (const x of [-2.2, 2.2]) g.add(box(0.9, 1.1, 0.06, '#2D7A6A', x, 2.3, 2.33));
    g.add(box(1, 1.7, 0.06, '#3A2412', 0, 1.75, 2.33));
    // limas roof + white carved fascia (lebah bergantung)
    const roof = mesh(new THREE.ConeGeometry(1, 1, 4, 1), '#6E2F1C', 0, 0, 0, undefined, 'shingle');
    roof.scale.set(5.9, 3, 4.6); roof.rotation.y = Math.PI / 4; roof.position.y = 5.55;
    g.add(roof);
    for (const z of [-2.75, 2.75]) for (let i = 0; i < 14; i++) g.add(box(0.22, 0.3, 0.06, '#FFF4DC', -3.6 + i * 0.55, 3.75, z));
    for (const x of [-3.85, 3.85]) for (let i = 0; i < 9; i++) g.add(box(0.06, 0.3, 0.22, '#FFF4DC', x, 3.75, -2.2 + i * 0.55));
    // serambi (front porch) with a lean-to roof
    g.add(box(3.4, 0.2, 1.6, '#8A5A33', 0, 1.4, 3.25));
    for (const x of [-1.6, 1.6]) g.add(cyl(0.08, 0.08, 2.2, '#6B4226', x, 1.5, 3.95, 6));
    const porch = box(3.9, 0.12, 2, '#7A3B22', 0, 3.6, 3.3, undefined, 'shingle');
    porch.rotation.x = 0.3; g.add(porch);
    for (let i = 0; i < 4; i++) g.add(box(1.3, 0.12, 0.38, '#9A6A3F', 0, 0.3 * i + 0.1, 5.2 - 0.36 * i));
    return { object: g, colliders: [{ x: -1.2, z: 3.3, r: 0.5 }, { x: 1.2, z: 3.3, r: 0.5 }], blocks: [{ x: [-3.6, 3.6], z: [-2.6, 2.9] }] };
  },

  masjidJohor: () => {
    // Victorian-era Johor state mosque: white halls, blue-grey hipped roofs, square corner towers like clock towers
    const g = new THREE.Group();
    const Wl = '#F4F1E8', Rf = '#6E8FB8';
    g.add(box(15, 0.4, 9, '#E8DCC0'));
    g.add(box(12, 4, 6.4, Wl, 0, 0.4, 0));
    for (let i = 0; i < 6; i++) {
      const x = -5 + i * 2;
      g.add(box(0.9, 2, 0.08, '#2D5A7A', x, 1.2, 3.22));
      g.add(mesh(new THREE.CircleGeometry(0.45, 10, 0, Math.PI), '#2D5A7A', x, 3.2, 3.25));
    }
    g.add(box(12.6, 0.35, 7, '#E0D8C8', 0, 4.4, 0));
    const r1 = mesh(new THREE.ConeGeometry(1, 1, 4, 1), Rf, 0, 0, 0, undefined, 'shingle');
    r1.scale.set(9.6, 1.8, 5.4); r1.rotation.y = Math.PI / 4; r1.position.y = 5.65; g.add(r1);
    g.add(box(5.6, 1.6, 3.4, Wl, 0, 5.8, 0));
    const r2 = mesh(new THREE.ConeGeometry(1, 1, 4, 1), Rf, 0, 0, 0, undefined, 'shingle');
    r2.scale.set(4.6, 1.5, 2.9); r2.rotation.y = Math.PI / 4; r2.position.y = 8.15; g.add(r2);
    for (const [x, z] of [[-6.6, -3.6], [6.6, -3.6], [-6.6, 3.6], [6.6, 3.6]]) {
      g.add(box(1.4, 7, 1.4, Wl, x, 0.4, z));
      g.add(box(1.7, 0.3, 1.7, '#E0D8C8', x, 7.4, z));
      g.add(box(1.1, 1.2, 1.1, Wl, x, 7.7, z));
      g.add(mesh(new THREE.SphereGeometry(0.62, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), Rf, x, 8.9, z, undefined, 'shingle'));
      g.add(mesh(new THREE.ConeGeometry(0.12, 0.7, 6), '#FFD24A', x, 9.8, z));
    }
    // tall central tower with a clock face
    g.add(box(2, 11, 2, Wl, 0, 0.4, -3.4));
    g.add(box(2.4, 0.35, 2.4, '#E0D8C8', 0, 11.4, -3.4));
    const cap = mesh(new THREE.ConeGeometry(1.5, 2, 4), Rf, 0, 12.75, -3.4, undefined, 'shingle'); cap.rotation.y = Math.PI / 4; g.add(cap);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.6, 20), new THREE.MeshStandardMaterial({ color: '#FFF4DC', emissive: '#FFF4DC', emissiveIntensity: 0.3 }));
    face.position.set(0, 10, -2.38); g.add(face);
    return { object: g, colliders: [], blocks: [{ x: [-7.6, 7.6], z: [-4.6, 4.6] }] };
  },

  nanas: (p) => {
    // pineapple field: rows of spiky rosettes, merged into two meshes so it stays cheap
    const g = new THREE.Group();
    const Wd = 10, Dp = 6;
    g.add(box(Wd, 0.1, Dp, '#8A6A3A'));
    const leaves: THREE.BufferGeometry[] = [], fruit: THREE.BufferGeometry[] = [];
    const leaf = new THREE.ConeGeometry(0.09, 0.9, 3);
    leaf.translate(0, 0.45, 0);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    let n = 0;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) {
      const x = -Wd / 2 + 0.7 + c * 1.07 + (r % 2) * 0.3, z = -Dp / 2 + 0.7 + r * 1.15;
      for (let k = 0; k < 7; k++) {
        e.set(0.75 + (k % 2) * 0.25, (k / 7) * Math.PI * 2 + n, 0, 'YXZ');
        q.setFromEuler(e);
        m4.compose(new THREE.Vector3(x, 0.08, z), q, new THREE.Vector3(1, 0.8 + (k % 3) * 0.15, 1));
        leaves.push(leaf.clone().applyMatrix4(m4));
      }
      if ((r * 9 + c) % 3 !== 1) {
        const f = new THREE.SphereGeometry(0.2, 7, 5); f.scale(1, 1.35, 1); f.translate(x, 0.42, z); fruit.push(f);
        const crown = new THREE.ConeGeometry(0.12, 0.3, 4); crown.translate(x, 0.8, z); leaves.push(crown);
      }
      n += 1.3;
    }
    const lm = new THREE.Mesh(mergeGeometries(leaves), mat(p.color ?? '#4FA348', {}, 'leaf'));
    const fm = new THREE.Mesh(mergeGeometries(fruit), mat('#E0A030', {}, 'stone'));
    for (const o of [lm, fm]) { o.castShadow = true; o.receiveShadow = true; g.add(o); }
    return { object: g, colliders: [], blocks: [{ x: [-Wd / 2, Wd / 2], z: [-Dp / 2, Dp / 2] }] };
  },

  kudaKepang: () => {
    // woven bamboo horses (kuda kepang) leaning on a rack, ready for the show
    const g = new THREE.Group();
    for (const x of [-3.2, 3.2]) g.add(cyl(0.07, 0.08, 1.3, '#5A3A20', x, 0, -0.4, 5));
    g.add(box(6.6, 0.1, 0.1, '#5A3A20', 0, 1.25, -0.4));
    const shape = new THREE.Shape([[-1.0, -0.15], [-0.85, -0.4], [0.7, -0.35], [0.75, 0.2], [0.85, 0.55], [1.15, 0.58], [1.15, 0.78], [0.75, 0.95], [0.62, 1.08], [0.55, 0.85], [0.35, 0.2], [-0.2, 0.12], [-1.0, 0.1]].map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: false });
    const cols = ['#E6233F', '#160F2B', '#FFD24A'];
    cols.forEach((c, i) => {
      const tex = weaveTexture(c);
      const h = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide }));
      h.scale.setScalar(1.15);
      h.position.set(-2.2 + i * 2.2, 0.75 + (i % 2) * 0.15, 0.5 - (i % 2) * 0.6); h.rotation.set(0.3, 0.3 * (i - 1), 0.08 * (1 - i));
      h.castShadow = true;
      g.add(h);
    });
    return { object: g, colliders: [{ x: -2, z: 0, r: 0.9 }, { x: 0, z: 0, r: 0.9 }, { x: 2, z: 0, r: 0.9 }] };
  },

  grill: () => {
    // otak-otak grill: charcoal trough, wire rack and leaf-wrapped fish parcels
    const g = new THREE.Group();
    for (const x of [-1, 1]) for (const z of [-0.3, 0.3]) g.add(cyl(0.05, 0.05, 0.8, '#2D2852', x, 0, z, 5));
    g.add(box(2.4, 0.3, 0.8, '#5A5A62', 0, 0.8, 0, undefined, 'metal'));
    for (let i = 0; i < 9; i++) g.add(box(0.2, 0.08, 0.15, '#FF7B22', -0.95 + i * 0.24, 1.02, -0.1 + (i % 2) * 0.2, { emissive: '#FF5A1A', emissiveIntensity: 2.4 }));
    for (let i = 0; i < 8; i++) g.add(box(0.2, 0.06, 0.62, i % 3 ? '#7DBA4A' : '#6AA83E', -0.9 + i * 0.26, 1.16, 0));
    return { object: g, colliders: [{ x: 0, z: 0, r: 1.1 }], lights: [{ x: 0, y: 1.4, z: 0, color: '#FF9A40', intensity: 8, flicker: true }] };
  },

  gong: () => {
    const g = new THREE.Group();
    g.add(box(1.6, 0.6, 0.5, '#5A3A20'));
    for (const x of [-0.45, 0.05, 0.55]) { const d = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 12), '#C9A227', x, 0.72, 0, { metalness: 0.6, roughness: 0.35 }); g.add(d); }
    const drum = cyl(0.25, 0.3, 0.8, '#8E1F3A', -1.1, 0, 0.2, 10);
    g.add(drum);
    return { object: g, colliders: [{ x: 0, z: 0, r: 0.8 }] };
  },
};

export function buildProp(p: Prop): Built {
  const builder = B[p.kind];
  if (!builder) throw new Error(`No kit piece for "${p.kind}"`);
  const built = builder(p);
  const o = built.object;
  o.position.set(p.at[0], p.y ?? 0, p.at[1]);
  const rot = p.kind === 'palm' ? 0 : p.rot ?? 0;
  o.rotation.y = rot;
  if (p.scale) o.scale.setScalar(p.scale);
  const c = Math.cos(rot), s = Math.sin(rot), k = p.scale ?? 1;
  built.colliders = built.colliders.map((col) => ({
    x: p.at[0] + (col.x * c + col.z * s) * k,
    z: p.at[1] + (-col.x * s + col.z * c) * k,
    r: col.r * k,
  }));
  const tx = (r: Rect) => ({ x: [r.x[0] + p.at[0], r.x[1] + p.at[0]] as [number, number], z: [r.z[0] + p.at[1], r.z[1] + p.at[1]] as [number, number] });
  built.platforms = built.platforms?.map((r) => ({ ...tx(r), y: r.y }));
  built.ramps = built.ramps?.map((r) => ({ ...tx(r), y0: r.y0, y1: r.y1 }));
  built.blocks = built.blocks?.map(tx);
  return built;
}

/** Half-outline of a wau bulan, mirrored into a full silhouette (x right, y up, about 2.6 wide). */
export function wauOutline(): [number, number][] {
  const R: [number, number][] = [[0, 1.3], [0.25, 1.0], [1.3, 0.75], [1.05, 0.45], [0.2, 0.45], [0.14, 0.05], [0.55, -0.05], [0.42, -0.25], [0.12, -0.28], [0.1, -0.5], [0.8, -0.6], [0.95, -0.85], [0.55, -0.78], [0, -0.9]];
  const L = R.slice(1, -1).reverse().map(([x, y]) => [-x, y] as [number, number]);
  return [...R, ...L];
}

const wauTex = new Map<string, THREE.CanvasTexture>();
function wauTexture(color: string): THREE.CanvasTexture {
  let t = wauTex.get(color);
  if (t) return t;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const g = c.getContext('2d')!;
  g.fillStyle = color; g.fillRect(0, 0, 64, 64);
  g.fillStyle = '#FFD24A';
  for (let y = 4; y < 64; y += 12) for (let x = (y / 12) % 2 ? 6 : 0; x < 64; x += 12) { g.fillRect(x, y, 4, 4); g.fillRect(x + 1, y - 2, 2, 8); g.fillRect(x - 2, y + 1, 8, 2); }
  g.fillStyle = '#1A1226';
  g.fillRect(31, 0, 2, 64);
  g.fillStyle = '#FFFFFF';
  for (let i = 0; i < 64; i += 8) g.fillRect(i, 30, 4, 2);
  t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(0.4, 0.4);
  wauTex.set(color, t);
  return t;
}

let tileTex: THREE.CanvasTexture | null = null;
/** Colourful floral tiles for Melaka staircases. */
function tileTexture(): THREE.CanvasTexture {
  if (tileTex) return tileTex;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 16;
  const g = c.getContext('2d')!;
  const cols = ['#3D93F0', '#25C773', '#F25AA2', '#FFB224'];
  for (let i = 0; i < 4; i++) {
    const x = i * 16;
    g.fillStyle = '#FFF4DC'; g.fillRect(x, 0, 16, 16);
    g.fillStyle = cols[i]; g.fillRect(x + 1, 1, 14, 14);
    g.fillStyle = '#FFF4DC'; g.fillRect(x + 6, 3, 4, 10); g.fillRect(x + 3, 6, 10, 4);
    g.fillStyle = '#E6233F'; g.fillRect(x + 7, 7, 2, 2);
  }
  tileTex = new THREE.CanvasTexture(c);
  tileTex.colorSpace = THREE.SRGBColorSpace;
  tileTex.magFilter = THREE.NearestFilter;
  return tileTex;
}

function stripes(a: string, b: string, n: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 16;
  const g = c.getContext('2d')!;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect((i * 512) / n, 0, 512 / n, 16); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let puaTex: THREE.CanvasTexture | null = null;
/** Pua kumbu-style cloth: rust, black and cream diamonds. */
/** Plaited bamboo (kepang) with a painted colour band, for the kuda kepang horses. */
const weaveTex = new Map<string, THREE.CanvasTexture>();
function weaveTexture(color: string): THREE.CanvasTexture {
  let t = weaveTex.get(color);
  if (t) return t;
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d')!;
  for (let y = 0; y < 32; y += 4) for (let x = 0; x < 32; x += 4) { g.fillStyle = ((x + y) / 4) % 2 ? '#E8D2A6' : '#C8A36A'; g.fillRect(x, y, 4, 4); }
  g.fillStyle = color; g.fillRect(0, 10, 32, 6);
  g.fillStyle = '#FFFFFF'; for (let x = 2; x < 32; x += 8) g.fillRect(x, 12, 3, 2);
  t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.5, 1.5);
  weaveTex.set(color, t);
  return t;
}

function puaTexture(): THREE.CanvasTexture {
  if (puaTex) return puaTex;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 160;
  const g = c.getContext('2d')!;
  g.fillStyle = '#7A2A1C'; g.fillRect(0, 0, 128, 160);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++) {
    const cx = 16 + x * 32, cy = 16 + y * 32;
    g.fillStyle = (x + y) % 2 ? '#F1E2C2' : '#1E120C';
    g.beginPath(); g.moveTo(cx, cy - 13); g.lineTo(cx + 13, cy); g.lineTo(cx, cy + 13); g.lineTo(cx - 13, cy); g.closePath(); g.fill();
    g.fillStyle = '#C8553D'; g.fillRect(cx - 3, cy - 3, 6, 6);
  }
  g.fillStyle = '#1E120C'; g.fillRect(0, 0, 128, 6); g.fillRect(0, 154, 128, 6);
  puaTex = new THREE.CanvasTexture(c);
  puaTex.colorSpace = THREE.SRGBColorSpace;
  return puaTex;
}

// ------------------------------------------------------------------ characters
// HD-2D style: pixel-art sprite billboards standing in the 3D world.
export interface Character { group: THREE.Group; sprite: THREE.Mesh; tex: THREE.CanvasTexture; height: number; cols: number; rows: number }

const blobGeo = new THREE.CircleGeometry(0.42, 16);
blobGeo.rotateX(-Math.PI / 2);
const blobMat = new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.28, depthWrite: false });

/** artId = speaker id; if drop-in art exists for it (public/characters), that replaces the generated sprite. */
export function buildCharacter(look: Look, artId?: string): Character {
  const k = look.height ?? 1;
  const custom = artId ? art.sheets.get(artId) : undefined;
  const h = (custom ? 2.2 : 2.05) * k;
  const w = custom ? (h * custom.cellW) / custom.cellH : (h * SPRITE_W) / SPRITE_H;
  const g = new THREE.Group();
  let tex: THREE.CanvasTexture;
  if (custom) {
    tex = new THREE.CanvasTexture(custom.canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.repeat.set(1 / custom.cols, 1 / custom.rows);
  } else tex = spriteSheet(look);
  const cols = custom?.cols ?? 3, rows = custom?.rows ?? 4;
  const geo = new THREE.PlaneGeometry(w, h);
  geo.translate(0, h / 2, 0);
  const m = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.22 });
  const sprite = new THREE.Mesh(geo, m);
  sprite.castShadow = true;
  sprite.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
  const blob = new THREE.Mesh(blobGeo, blobMat);
  blob.position.y = 0.03;
  blob.scale.setScalar(k);
  g.add(blob, sprite);
  const c: Character = { group: g, sprite, tex, height: h, cols, rows };
  setFrame(c, 0, 0);
  return c;
}

function setFrame(c: Character, row: number, frame: number): void {
  if (c.rows === 1) { c.tex.offset.set(0, 0); return; }
  c.tex.offset.set(Math.min(frame, c.cols - 1) / c.cols, 1 - (Math.min(row, c.rows - 1) + 1) / c.rows);
}

/** Facing comes from group.rotation.y (0 = towards the camera); the sprite itself always faces the camera. */
export function animateCharacter(c: Character, speed: number, t: number): void {
  let yaw = c.group.rotation.y % (Math.PI * 2);
  if (yaw > Math.PI) yaw -= Math.PI * 2;
  if (yaw < -Math.PI) yaw += Math.PI * 2;
  c.sprite.rotation.y = -c.group.rotation.y;
  const a = Math.abs(yaw);
  const row = a < Math.PI / 4 ? 0 : a > (3 * Math.PI) / 4 ? 3 : yaw > 0 ? 2 : 1;
  const frame = speed > 0.6 ? [1, 0, 2, 0][Math.floor(t * (5 + speed)) % 4] : 0;
  setFrame(c, row, frame);
  if (c.rows === 1) c.sprite.scale.x = row === 1 ? -1 : 1; // single-pose art: mirror when walking left
  c.sprite.position.y = speed > 0.6 ? 0 : Math.max(0, Math.sin(t * 2.4)) * 0.02;
}
