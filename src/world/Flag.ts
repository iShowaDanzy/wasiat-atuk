import * as THREE from 'three';
import { FLAGS } from '../content/flags';

// A cloth flag on a pole. The cloth is a segmented plane whose vertices wave in
// update(); the texture is the state's flag image from public/flags/.

const loader = new THREE.TextureLoader();
const cache = new Map<string, THREE.Texture>();

export function flagTexture(id: string): THREE.Texture | null {
  const t = FLAGS[id];
  if (!t) return null;
  let tex = cache.get(id);
  if (!tex) {
    tex = loader.load(t.file);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    cache.set(id, tex);
  }
  return tex;
}

export interface Flagpole {
  group: THREE.Group;
  update: (t: number) => void;
  dispose: () => void;
}

/** height = pole height; width = cloth width (cloth is 2:1). */
export function buildFlagpole(id: string, opts: { height?: number; width?: number; base?: boolean; seed?: number } = {}): Flagpole | null {
  const tex = flagTexture(id);
  if (!tex) return null;
  const H = opts.height ?? 4.2, W = opts.width ?? 1.8, FH = W / 2;
  const seed = opts.seed ?? Math.random() * 10;
  const group = new THREE.Group();
  const owned: (THREE.BufferGeometry | THREE.Material)[] = [];
  const own = <T extends THREE.BufferGeometry | THREE.Material>(x: T) => { owned.push(x); return x; };

  const metal = own(new THREE.MeshStandardMaterial({ color: '#E9E6F2', metalness: 0.55, roughness: 0.35 }));
  const pole = new THREE.Mesh(own(new THREE.CylinderGeometry(W * 0.028, W * 0.04, H, 8)), metal);
  pole.position.y = H / 2;
  pole.castShadow = true;
  const knob = new THREE.Mesh(own(new THREE.SphereGeometry(W * 0.07, 10, 8)), own(new THREE.MeshStandardMaterial({ color: '#FFD24A', metalness: 0.6, roughness: 0.3, emissive: '#B06B00', emissiveIntensity: 0.15 })));
  knob.position.y = H + W * 0.05;
  group.add(pole, knob);
  if (opts.base !== false) {
    const stone = own(new THREE.MeshStandardMaterial({ color: '#CFC6B4', roughness: 0.9, flatShading: true }));
    const b1 = new THREE.Mesh(own(new THREE.CylinderGeometry(W * 0.34, W * 0.42, W * 0.16, 8)), stone);
    b1.position.y = W * 0.08;
    const b2 = new THREE.Mesh(own(new THREE.CylinderGeometry(W * 0.2, W * 0.26, W * 0.14, 8)), stone);
    b2.position.y = W * 0.23;
    b1.castShadow = b1.receiveShadow = b2.castShadow = true;
    group.add(b1, b2);
  }

  const SX = 16, SY = 6;
  const geo = own(new THREE.PlaneGeometry(W, FH, SX, SY));
  geo.translate(W / 2, 0, 0);
  const rest = Float32Array.from(geo.attributes.position.array as Float32Array);
  const cloth = new THREE.Mesh(geo, own(new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8 })));
  cloth.position.set(W * 0.03, H - FH / 2 - W * 0.04, 0);
  cloth.castShadow = true;
  group.add(cloth);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const update = (t: number) => {
    for (let i = 0; i < pos.count; i++) {
      const x = rest[i * 3], y = rest[i * 3 + 1];
      const k = x / W;                               // 0 at the pole, 1 at the fly end
      const w = Math.sin(x * 3.2 / W * Math.PI - t * 4.2 + seed) * 0.11 * W * k
              + Math.sin(y * 4 / FH - t * 2.6 + seed) * 0.03 * W * k;
      pos.setZ(i, w);
      pos.setY(i, y - k * k * 0.06 * W);           // fly end droops a little
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  };
  update(0);
  return { group, update, dispose: () => owned.forEach((x) => x.dispose()) };
}
