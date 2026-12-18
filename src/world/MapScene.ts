import * as THREE from 'three';
import { FLAGS, tileColor } from '../content/flags';
import { BORNEO_SHIFT, MAP_ENTRIES, STATE_SHAPES } from '../content/global';
import type { MapEntry } from '../content/types';
import type { Progress } from '../game/Progress';
import { el, esc, sfx, slab, toast, uiRoot } from '../ui/dom';
import { buildFlagpole, type Flagpole } from './Flag';
import type { GameScene } from './GameScene';

const K = 2.1;               // world units per degree
const CX = 106.9, CY = 4.0;  // map centre (after Borneo shift)
const TOP = 0.42;            // extrude height

const toXZ = (lon: number, lat: number, region: string) =>
  new THREE.Vector2((lon + (region === 'Borneo' ? BORNEO_SHIFT : 0) - CX) * K, -(lat - CY) * K);

interface StateMesh { entry: MapEntry; group: THREE.Group; top: THREE.MeshStandardMaterial; base: THREE.Color; lift: number; label: HTMLDivElement; center: THREE.Vector3 }

export class MapScene implements GameScene {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(34, 1, 0.1, 400);
  private states: StateMesh[] = [];
  private pins: Flagpole[] = [];
  private ray = new THREE.Raycaster();
  private ndc = new THREE.Vector2(9, 9);
  private hover: StateMesh | null = null;
  private selected: StateMesh | null = null;
  private ui = el('div');
  private card = el('div');
  private sea: THREE.ShaderMaterial;
  private clouds: THREE.Group[] = [];
  private marker = new THREE.Group();
  private camBase = new THREE.Vector3();
  private camLook = new THREE.Vector3(0, 0, 0.6);
  private diving: { t: number; from: THREE.Vector3; to: THREE.Vector3; look0: THREE.Vector3; look1: THREE.Vector3; done: () => void } | null = null;
  private time = 0;
  private panX = 0;
  private panMin = 0;
  private panMax = 0;
  private drag: { x: number; pan: number; moved: boolean } | null = null;

  constructor(
    private canvas: HTMLCanvasElement,
    private progress: Progress,
    private onEnter: (id: string) => void,
    private onJournal: (stateId: string) => void,
  ) {
    this.scene.background = new THREE.Color('#9FD8F5');
    this.scene.fog = new THREE.Fog('#9FD8F5', 70, 140);

    const hemi = new THREE.HemisphereLight('#FFF4DC', '#3D6E8F', 1.5);
    const sun = new THREE.DirectionalLight('#FFF1D0', 2.2);
    sun.position.set(-14, 26, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 16, bottom: -16, near: 1, far: 70 });
    sun.shadow.bias = -0.0008;
    this.scene.add(hemi, sun);

    // sea
    this.sea = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `uniform float uTime; varying vec2 vUv; varying vec3 vW;
        void main(){ float d=length(vW.xz)/60.; vec3 deep=vec3(.16,.47,.72); vec3 shallow=vec3(.36,.78,.86);
        vec3 c=mix(shallow,deep,smoothstep(.05,.9,d));
        float w=sin(vW.x*1.3+uTime*1.1)*sin(vW.z*1.1-uTime*.8); c+=smoothstep(.82,1.,w)*.08;
        gl_FragColor=vec4(c,1.); }`,
    });
    const seaMesh = new THREE.Mesh(new THREE.PlaneGeometry(260, 160), this.sea);
    seaMesh.rotation.x = -Math.PI / 2;
    seaMesh.position.y = -0.02;
    this.scene.add(seaMesh);
    const shadowCatcher = new THREE.Mesh(new THREE.PlaneGeometry(80, 50), new THREE.ShadowMaterial({ opacity: 0.18 }));
    shadowCatcher.rotation.x = -Math.PI / 2;
    shadowCatcher.receiveShadow = true;
    this.scene.add(shadowCatcher);

    this.buildStates();
    this.buildClouds();
    this.buildMarker();
    this.buildUi();

    canvas.addEventListener('pointermove', this.onMove);
    canvas.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointerup', this.onUp);
    canvas.addEventListener('pointerleave', this.onLeave);
  }

  private buildStates(): void {
    for (const entry of MAP_ENTRIES) {
      const rings = STATE_SHAPES[entry.id];
      const group = new THREE.Group();
      const done = this.progress.state(entry.id).tasks.includes('riddle');
      const base = new THREE.Color(tileColor(entry.id, entry.playable));
      const top = new THREE.MeshStandardMaterial({ color: base.clone(), roughness: 0.85, flatShading: true });
      const side = new THREE.MeshStandardMaterial({ color: base.clone().multiplyScalar(0.62), roughness: 0.9 });
      const center = new THREE.Vector3();
      let count = 0;
      if (rings) {
        for (const ring of rings) {
          const pts = ring.map(([lo, la]) => { const v = toXZ(lo, la, entry.region); return new THREE.Vector2(v.x, -v.y); });
          const shape = new THREE.Shape(pts);
          const geo = new THREE.ExtrudeGeometry(shape, { depth: TOP, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 1 });
          geo.rotateX(-Math.PI / 2);
          const mesh = new THREE.Mesh(geo, [top, side]);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          mesh.userData.stateId = entry.id;
          group.add(mesh);
          for (const p of pts) { center.x += p.x; center.z += -p.y; count++; }
          // outline
          const line = new THREE.LineLoop(
            new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(p.x, TOP + 0.075, -p.y))),
            new THREE.LineBasicMaterial({ color: '#160F2B', transparent: true, opacity: 0.55 }),
          );
          group.add(line);
        }
      }
      if (count) center.divideScalar(count);
      const lab = toXZ(entry.label[0], entry.label[1], entry.region);
      center.set(lab.x, TOP, lab.y);
      const pin = buildFlagpole(entry.id, { height: entry.playable ? 2.0 : 1.7, width: entry.playable ? 1.05 : 0.85, base: false, seed: center.x * 3 });
      if (pin) {
        pin.group.position.set(center.x - (entry.id === 'kl' ? -0.3 : 0.1), TOP, center.z - 0.55);
        group.add(pin.group);
        this.pins.push(pin);
      }
      this.scene.add(group);
      const label = el('div', `map-label st-${entry.id} ${entry.playable ? 'playable' : ''} ${done ? 'done' : ''}`,
        `<span class="n">${entry.playable ? '' : '🔒 '}${esc(entry.name)}</span>`);
      this.ui.append(label);
      this.states.push({ entry, group, top, base, lift: 0, label, center });
    }
    // KL sits inside Selangor: a small raised disc so it can be picked.
    const kl = this.states.find((s) => s.entry.id === 'kl')!;
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.3, 10), [kl.top, kl.top, kl.top]);
    disc.position.set(kl.center.x, TOP + 0.12, kl.center.z);
    disc.userData.stateId = 'kl';
    disc.castShadow = true;
    kl.group.add(disc);
    const towers = new THREE.Group();
    for (const dx of [-0.08, 0.08]) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.7, 6), new THREE.MeshStandardMaterial({ color: '#E6EEF5', metalness: 0.4, roughness: 0.3 }));
      t.position.set(kl.center.x + dx, TOP + 0.6, kl.center.z);
      t.userData.stateId = 'kl';
      towers.add(t);
    }
    kl.group.add(towers);
  }

  private buildClouds(): void {
    const mat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 1, flatShading: true, transparent: true, opacity: 0.92 });
    for (let i = 0; i < 9; i++) {
      const g = new THREE.Group();
      for (let j = 0; j < 4; j++) {
        const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6 + Math.random() * 0.5, 0), mat);
        m.position.set(j * 0.75 - 1.1, Math.random() * 0.3, Math.random() * 0.5);
        g.add(m);
      }
      g.position.set(-34 + i * 8.5, 4 + Math.random() * 2, -12 + Math.random() * 22);
      g.userData.speed = 0.25 + Math.random() * 0.3;
      g.castShadow = true;
      g.traverse((o) => { (o as THREE.Mesh).castShadow = true; });
      this.clouds.push(g);
      this.scene.add(g);
    }
  }

  private buildMarker(): void {
    const gold = new THREE.MeshStandardMaterial({ color: '#FFD24A', emissive: '#FFB224', emissiveIntensity: 0.35, flatShading: true });
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), gold);
    gem.scale.y = 1.4;
    this.marker.add(gem);
    const target = this.states.find((s) => s.entry.playable && !this.progress.state(s.entry.id).tasks.includes('riddle'));
    if (target) this.marker.position.set(target.center.x, 2.4, target.center.z);
    else this.marker.visible = false;
    this.scene.add(this.marker);
  }

  private buildUi(): void {
    this.ui.id = 'map-ui';
    const pieces = this.progress.deedPieces();
    const title = el('div', 'map-title passthru', `<div class="lf-display">Peta Malaysia</div><div class="text-mid">Tekan negeri untuk pergi. Kumpul 14 kepingan geran Atuk.</div>`);
    const right = el('div');
    right.style.cssText = 'position:fixed;top:max(14px,env(safe-area-inset-top));right:max(14px,env(safe-area-inset-right))';
    right.append(slab('📔 BUKU ATUK', 'premium', () => this.onJournal(this.selected?.entry.playable ? this.selected.entry.id : MAP_ENTRIES.find((e) => e.playable)!.id)));
    const deed = el('div');
    deed.id = 'map-deed';
    deed.innerHTML = `<div class="lf-card" style="box-shadow:0 6px 0 0 var(--dusk-sunken),0 6px 0 3px var(--ink)"><div class="ink" style="font-size:17px;margin-bottom:8px">Geran Tanah Atuk</div>
      <div class="lf-progress"><i style="width:${(pieces / 14) * 100}%"></i><b class="ink">${pieces} / 14</b></div></div>`;
    this.card.id = 'map-card';
    this.ui.append(title, right, deed, this.card);
    uiRoot.append(this.ui);
    const first = this.states.find((s) => s.entry.playable && !this.progress.state(s.entry.id).tasks.includes('riddle')) ?? this.states.find((s) => s.entry.playable)!;
    this.select(first, false);
  }

  private select(s: StateMesh, sound = true): void {
    if (sound) sfx('click');
    this.selected = s;
    const e = s.entry;
    const p = this.progress.state(e.id);
    const done = p.tasks.includes('riddle');
    const def = e.playable;
    this.card.innerHTML = '';
    const c = el('div', 'lf-card');
    c.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="lf-pill">${esc(e.region)}</span>${done ? '<span class="lf-pill gold">★ SELESAI</span>' : ''}</div>
      <h3 class="ink"><img class="flag-chip" src="${FLAGS[e.id]?.file ?? ''}" alt="">${esc(e.name)}</h3><div class="text-mid" style="font-size:16px;margin-bottom:10px">"${esc(e.tagline)}"</div>`;
    const btn = def
      ? slab(p.visited ? 'SAMBUNG ▸' : 'PERGI ▸', 'go', () => this.dive(s), 'big')
      : slab('🔒 AKAN DATANG', 'locked', undefined, 'big');
    btn.style.width = '100%';
    c.append(btn);
    this.card.append(c);
  }

  private pick(): StateMesh | null {
    this.ray.setFromCamera(this.ndc, this.camera);
    const hits = this.ray.intersectObjects(this.states.map((s) => s.group), true);
    const hit = hits.find((h) => h.object.userData.stateId);
    return hit ? this.states.find((s) => s.entry.id === hit.object.userData.stateId) ?? null : null;
  }

  private setNdc(e: PointerEvent): void {
    const r = this.canvas.getBoundingClientRect();
    this.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  }

  private onMove = (e: PointerEvent) => {
    if (this.drag && !this.diving) {
      const dx = e.clientX - this.drag.x;
      if (Math.abs(dx) > 6) this.drag.moved = true;
      if (this.drag.moved) {
        const unitsPerPx = (this.camera.position.distanceTo(this.camLook) * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * 2) / this.canvas.clientHeight;
        this.panX = THREE.MathUtils.clamp(this.drag.pan - dx * unitsPerPx, this.panMin, this.panMax);
        this.applyCam();
      }
      return;
    }
    if (e.pointerType !== 'mouse' || this.diving) return;
    this.setNdc(e);
    this.hover = this.pick();
    this.canvas.style.cursor = this.hover ? 'pointer' : 'default';
  };
  private onLeave = () => { this.hover = null; };
  private onDown = (e: PointerEvent) => {
    if (this.diving) return;
    this.drag = { x: e.clientX, pan: this.panX, moved: false };
  };
  private onUp = (e: PointerEvent) => {
    const d = this.drag;
    this.drag = null;
    if (!d || d.moved || this.diving) return;
    this.setNdc(e);
    const s = this.pick();
    if (!s) return;
    if (this.selected === s && s.entry.playable) { this.dive(s); return; }
    this.select(s);
    if (!s.entry.playable) toast('🔒', `${s.entry.name}: akan datang!`);
  };

  private dive(s: StateMesh): void {
    if (this.diving) return;
    sfx('ok');
    this.ui.style.transition = 'opacity .3s';
    this.ui.style.opacity = '0';
    this.diving = {
      t: 0,
      from: this.camera.position.clone(),
      to: new THREE.Vector3(s.center.x, 3.2, s.center.z + 3.4),
      look0: this.camLook.clone(),
      look1: s.center.clone(),
      done: () => this.onEnter(s.entry.id),
    };
  }

  resize(w: number, h: number): void {
    const aspect = w / h;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    const vHalf = THREE.MathUtils.degToRad(this.camera.fov / 2);
    const portrait = aspect < 1.05;
    // portrait phones frame the peninsula; drag sideways to reach Borneo
    const frameW = portrait ? 13.5 : 31;
    const needW = frameW / 2 / (Math.tan(vHalf) * aspect);
    const needH = (portrait ? 13 : 19) / 2 / Math.tan(vHalf);
    const dist = Math.max(needW, needH);
    const tilt = THREE.MathUtils.degToRad(56);
    this.camBase.set(0, Math.sin(tilt) * dist, Math.cos(tilt) * dist + 0.6);
    const viewHalfW = Math.tan(vHalf) * aspect * dist;
    const mapHalf = 15.5;
    this.panMin = Math.min(0, -mapHalf + viewHalfW);
    this.panMax = Math.max(0, mapHalf - viewHalfW);
    if (portrait) {
      const pen = this.states.find((x) => x.entry.id === 'pahang')!.center.x;
      this.panX = THREE.MathUtils.clamp(this.selected?.entry.region === 'Borneo' ? this.selected.center.x : pen, this.panMin, this.panMax);
    } else this.panX = 0;
    if (!this.diving) this.applyCam();
  }

  private applyCam(): void {
    this.camera.position.copy(this.camBase).add(new THREE.Vector3(this.panX, 0, 0));
    this.camLook.set(this.panX, 0, 0.6);
    this.camera.lookAt(this.camLook);
  }

  update(dt: number): void {
    this.time += dt;
    this.sea.uniforms.uTime.value = this.time;
    for (const c of this.clouds) {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 38) c.position.x = -38;
    }
    for (const p of this.pins) p.update(this.time);
    this.marker.position.y = 2.2 + Math.sin(this.time * 2.4) * 0.25;
    this.marker.rotation.y += dt * 1.4;

    for (const s of this.states) {
      const want = s === this.hover || s === this.selected ? 0.32 : 0;
      s.lift += (want - s.lift) * Math.min(1, dt * 12);
      s.group.position.y = s.lift;
      s.top.emissive.copy(s.base).multiplyScalar(s === this.hover ? 0.22 : s === this.selected ? 0.12 : 0);
    }

    if (this.diving) {
      const d = this.diving;
      d.t = Math.min(1, d.t + dt / 1.25);
      const k = d.t < 0.5 ? 4 * d.t ** 3 : 1 - (-2 * d.t + 2) ** 3 / 2;
      this.camera.position.lerpVectors(d.from, d.to, k);
      this.camLook.lerpVectors(d.look0, d.look1, k);
      this.camera.lookAt(this.camLook);
      if (d.t >= 1) { const done = d.done; d.done = () => {}; done(); }
    }
    this.placeLabels();
  }

  private v = new THREE.Vector3();
  private placeLabels(): void {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    for (const s of this.states) {
      this.v.set(s.center.x, TOP + s.lift + 0.15, s.center.z).project(this.camera);
      s.label.style.left = `${(this.v.x * 0.5 + 0.5) * w}px`;
      s.label.style.top = `${(-this.v.y * 0.5 + 0.5) * h}px`;
      s.label.classList.toggle('hover', s === this.hover || s === this.selected);
      s.label.style.display = this.diving ? 'none' : '';
    }
  }

  dispose(): void {
    this.canvas.removeEventListener('pointermove', this.onMove);
    this.canvas.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointerup', this.onUp);
    this.canvas.removeEventListener('pointerleave', this.onLeave);
    this.canvas.style.cursor = 'default';
    this.ui.remove();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose()); else mat?.dispose();
    });
  }
}
