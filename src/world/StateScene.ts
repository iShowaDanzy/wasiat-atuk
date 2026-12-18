import * as THREE from 'three';
import { InputController } from '../core/InputController';
import type { Action, Line, MinigameDef, NpcDef, StateDef } from '../content/types';
import type { Progress } from '../game/Progress';
import type { Dialogue } from '../ui/Dialogue';
import { anyWindowOpen, el, esc, sfx, slab, toast, uiRoot } from '../ui/dom';
import { completion, riddleReady, type JournalTab } from '../ui/Journal';
import type { GameScene } from './GameScene';
import { FLAGS } from '../content/flags';
import { buildFlagpole, type Flagpole } from './Flag';
import { artKey } from '../game/Art';
import { animateCharacter, buildCharacter, buildProp, disposeKit, mat, type Character, type Collider, type Platform, type Ramp, type Rect } from './Kit';
import { tuftTexture } from './Pixel';

export interface StateHooks {
  dialogue: Dialogue;
  runMinigame(def: MinigameDef): Promise<boolean>;
  openJournal(tab?: JournalTab): void;
}

interface Npc { def: NpcDef; ch: Character; tag: HTMLDivElement; face: number }

const PLAYER_LOOK = { skin: '#C68B5E', shirt: '#25C773', pants: '#3B3566', hat: 'none' as const, height: 0.95 };
const CAM_OFFSET = new THREE.Vector3(0, 15.5, 21);

/** The generic 2.5D state world. Everything state-specific comes from StateDef. */
export class StateScene implements GameScene {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(30, 1, 0.5, 260);
  private input: InputController;
  private player: Character;
  private vel = new THREE.Vector3();
  private buddy: Npc;
  private npcs: Npc[] = [];
  private colliders: Collider[] = [];
  private bobbers: THREE.Object3D[] = [];
  private roofs: { x: number; z: number; hw: number; hd: number; meshes: THREE.Mesh[]; o: number }[] = [];
  private cameo: Character | null = null;
  private platforms: Platform[] = [];
  private ramps: Ramp[] = [];
  private blocks: Rect[] = [];
  private sea: THREE.ShaderMaterial | null = null;
  private sun: THREE.DirectionalLight;
  private arrow: THREE.Mesh;
  private ui = el('div');
  private questBox = el('div');
  private journalBtn!: HTMLButtonElement;
  private interactBtn!: HTMLButtonElement;
  private near: Npc | null = null;
  private busy = false;
  private flagpole: Flagpole | null = null;
  private time = 0;
  private camTarget = new THREE.Vector3();
  private camK = 1;
  private lights: { l: THREE.PointLight; base: number; flicker: boolean }[] = [];
  private sway: { value: number } = { value: 0 };
  private dust: THREE.Points | null = null;
  private tmp = new THREE.Vector2();
  private v3 = new THREE.Vector3();

  constructor(
    private canvas: HTMLCanvasElement,
    readonly def: StateDef,
    private progress: Progress,
    private hooks: StateHooks,
  ) {
    const w = def.world;
    this.scene.background = new THREE.Color(w.sky[0]);
    this.scene.fog = new THREE.Fog(w.sky[1] ?? w.sky[0], 38, 95);

    this.scene.add(new THREE.HemisphereLight('#FFF1D6', '#4E6E5A', 1.15));
    this.sun = new THREE.DirectionalLight('#FFE2B0', 2.9);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 });
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.02;
    this.scene.add(this.sun, this.sun.target);

    this.buildGround();
    for (const p of w.props) {
      const built = buildProp(p);
      this.scene.add(built.object);
      this.colliders.push(...built.colliders);
      if (built.bob) this.bobbers.push(built.object);
      this.platforms.push(...(built.platforms ?? []));
      this.ramps.push(...(built.ramps ?? []));
      this.blocks.push(...(built.blocks ?? []));
      for (const L of built.lights ?? []) {
        const l = new THREE.PointLight(L.color, L.intensity, 11, 1.6);
        l.position.set(p.at[0] + L.x, (p.y ?? 0) + L.y, p.at[1] + L.z);
        this.scene.add(l);
        this.lights.push({ l, base: L.intensity, flicker: !!L.flicker });
      }
      if (built.roofs && built.footprint) this.roofs.push({ x: p.at[0], z: p.at[1], hw: built.footprint[0], hd: built.footprint[1], meshes: built.roofs, o: 1 });
    }

    const fp = w.flag ?? [w.spawn[0] + 2.6, w.spawn[1] - 1.6];
    this.flagpole = buildFlagpole(def.id, { height: 4.4, width: 1.9 });
    if (this.flagpole) {
      this.flagpole.group.position.set(fp[0], this.height(fp[0], fp[1]), fp[1]);
      this.scene.add(this.flagpole.group);
      this.colliders.push({ x: fp[0], z: fp[1], r: 0.7 });
    }

    this.player = buildCharacter(PLAYER_LOOK, 'cucu');
    this.player.group.position.set(w.spawn[0], this.height(w.spawn[0], w.spawn[1]), w.spawn[1]);
    this.player.group.rotation.y = Math.PI;
    this.scene.add(this.player.group);

    this.buddy = this.makeNpc(def.buddy);
    for (const n of def.npcs) this.npcs.push(this.makeNpc(n));

    const arrowGeo = new THREE.ConeGeometry(0.32, 0.8, 3);
    arrowGeo.rotateX(Math.PI / 2);
    this.arrow = new THREE.Mesh(arrowGeo, new THREE.MeshBasicMaterial({ color: '#FFD24A', transparent: true, opacity: 0.95 }));
    this.scene.add(this.arrow);

    this.buildDecor();
    this.buildUi();
    this.input = new InputController(this.ui.querySelector('#touch-stick') as HTMLElement, this.ui.querySelector('#touch-knob') as HTMLElement);
    window.addEventListener('keydown', this.onKey);

    this.camTarget.copy(this.player.group.position);
    this.refresh();
  }

  // ---------------------------------------------------------------- world
  private buildGround(): void {
    const w = this.def.world;
    const seaZ = w.seaZ ?? -999;
    const groundDepth = w.half[1] + 30 - seaZ;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(w.half[0] * 2 + 60, groundDepth), mat(w.ground, { flatShading: false }, 'grass'));
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, 0, seaZ + 3 + groundDepth / 2);
    ground.receiveShadow = true;
    this.scene.add(ground);
    if (w.seaZ !== undefined) {
      const beach = w.beach ?? 0;
      const sand = new THREE.Mesh(new THREE.PlaneGeometry(w.half[0] * 2 + 60, 8 + beach), mat(w.sand, { flatShading: false }, 'sand'));
      sand.rotation.x = -Math.PI / 2 + (beach ? 0 : 0.05);
      sand.position.set(0, beach ? 0.015 : -0.08, seaZ - 0.6 + beach / 2);
      sand.receiveShadow = true;
      this.scene.add(sand);
      this.sea = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uShore: { value: seaZ }, uShallow: { value: new THREE.Color(w.water?.[0] ?? '#54D1DB') }, uDeep: { value: new THREE.Color(w.water?.[1] ?? '#1F73B8') } },
        transparent: true,
        vertexShader: `uniform float uTime; varying vec3 vW;
          void main(){ vec4 w=modelMatrix*vec4(position,1.);
          w.y+=sin(w.x*.45+uTime*1.2)*.12+sin(w.z*.6+uTime*.9)*.1; vW=w.xyz;
          gl_Position=projectionMatrix*viewMatrix*w; }`,
        fragmentShader: `uniform float uTime; uniform float uShore; uniform vec3 uShallow; uniform vec3 uDeep; varying vec3 vW;
          void main(){ vec3 n=normalize(cross(dFdx(vW),dFdy(vW))); float l=clamp(dot(n,normalize(vec3(-.3,1.,.4))),0.,1.);
          float d=clamp((uShore-vW.z)/40.,0.,1.);
          vec3 c=mix(uShallow,uDeep,d)*(.75+.35*l);
          float foam=smoothstep(1.6,.2,uShore-vW.z)*(.6+.4*sin(vW.x*1.7+uTime*2.));
          c=mix(c,vec3(1.),foam*.55);
          float spark=step(.985,sin(vW.x*3.1+uTime)*sin(vW.z*2.7-uTime*1.3)); c+=spark*.25;
          gl_FragColor=vec4(c,.94); }`,
      });
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(260, 150, 130, 75), this.sea);
      sea.rotation.x = -Math.PI / 2;
      sea.position.set(0, -0.22, seaZ - 75 + 0.6);
      this.scene.add(sea);
    }
    for (const path of w.paths ?? []) {
      for (let i = 0; i < path.length - 1; i++) {
        const [ax, az] = path[i], [bx, bz] = path[i + 1];
        const len = Math.hypot(bx - ax, bz - az);
        const seg = new THREE.Mesh(new THREE.PlaneGeometry(2.2, len + 2.2), mat('#D9BD86', { flatShading: false }, 'dirt'));
        seg.rotation.x = -Math.PI / 2;
        seg.rotation.z = Math.atan2(bx - ax, bz - az);
        seg.position.set((ax + bx) / 2, 0.012 + i * 0.001, (az + bz) / 2);
        seg.receiveShadow = true;
        this.scene.add(seg);
      }
    }
  }

  private makeNpc(def: NpcDef): Npc {
    const ch = buildCharacter(def.look, artKey(def.speaker, this.def.id));
    ch.group.position.set(def.at[0], this.height(def.at[0], def.at[1]), def.at[1]);
    ch.group.rotation.y = def.face ?? 0;
    this.scene.add(ch.group);
    const tag = el('div', 'nametag', esc(this.def.speakers[def.speaker]?.name ?? (def.speaker === 'misteri' ? '???' : def.speaker)));
    this.ui.append(tag);
    return { def, ch, tag, face: def.face ?? 0 };
  }

  /** Grass tufts, flowers, foreground bushes and floating dust: the HD-2D "lived-in" layer. */
  private buildDecor(): void {
    const w = this.def.world;
    const free = (x: number, z: number, r = 0.6) => {
      if (!this.walkable(x, z) || this.height(x, z) > 0.05) return false;
      if (w.seaZ !== undefined && z < w.seaZ + (w.beach ?? 0) + 0.8) return false;
      for (const b of this.blocks) if (x >= b.x[0] - r && x <= b.x[1] + r && z >= b.z[0] - r && z <= b.z[1] + r) return false;
      for (const c of this.colliders) if (Math.hypot(x - c.x, z - c.z) < c.r + r) return false;
      for (const f of this.roofs) if (Math.abs(x - f.x) < f.hw && Math.abs(z - f.z) < f.hd) return false;
      for (const path of w.paths ?? []) for (let i = 0; i < path.length - 1; i++) {
        const [ax, az] = path[i], [bx, bz] = path[i + 1];
        const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
        if (Math.hypot(x - (ax + dx * t), z - (az + dz * t)) < 1.6) return false;
      }
      return true;
    };
    let rs = 1234;
    const rnd = () => { rs = (rs * 16807) % 2147483647; return (rs - 1) / 2147483646; };
    const tuft = (kind: 'grass' | 'flower', count: number, size: number) => {
      const geo = new THREE.PlaneGeometry(size, size);
      geo.translate(0, size / 2, 0);
      const g2 = geo.clone(); g2.rotateY(Math.PI / 2);
      const merged = mergeTwo(geo, g2);
      const m = new THREE.MeshStandardMaterial({ map: tuftTexture(kind), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 });
      const sway = this.sway;
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uSway = sway;
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uSway;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 swW = instanceMatrix * vec4(0.,0.,0.,1.);\ntransformed.x += sin(uSway * 1.6 + swW.x * 0.5 + swW.z * 0.3) * 0.12 * position.y;');
      };
      const inst = new THREE.InstancedMesh(merged, m, count);
      const M = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), v = new THREE.Vector3();
      let n = 0;
      for (let tries = 0; tries < count * 6 && n < count; tries++) {
        const x = (rnd() * 2 - 1) * (w.half[0] + 4), z = (w.seaZ ?? -w.half[1]) + 1 + rnd() * (w.half[1] + 5 - (w.seaZ ?? -w.half[1]));
        if (!free(x, z, 0.4)) continue;
        q.setFromAxisAngle(v.set(0, 1, 0), rnd() * Math.PI);
        const s2 = 0.7 + rnd() * 0.7;
        M.compose(v.set(x, 0, z), q, sc.set(s2, s2, s2));
        inst.setMatrixAt(n++, M);
      }
      inst.count = n;
      inst.receiveShadow = true;
      this.scene.add(inst);
    };
    tuft('grass', 1400, 0.75);
    tuft('flower', 260, 0.6);

    // blurred foreground bushes along the camera-side edge, plus a few on the flanks
    for (let x = -w.half[0] - 6; x <= w.half[0] + 6; x += 3.6 + rnd() * 2) {
      const b = buildProp({ kind: 'bush', at: [x, w.half[1] + 3 + rnd() * 2.5], label: rnd() < 0.3 ? 'flowering' : undefined });
      this.scene.add(b.object);
    }
    for (let z = (w.seaZ ?? -w.half[1]) + 3; z < w.half[1]; z += 4 + rnd() * 3) for (const sx of [-1, 1]) {
      const b = buildProp({ kind: 'bush', at: [sx * (w.half[0] + 2.5 + rnd() * 2), z] });
      this.scene.add(b.object);
    }

    // floating dust / pollen that catches the light
    const N = 70;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = (rnd() * 2 - 1) * 16; pos[i * 3 + 1] = rnd() * 6; pos[i * 3 + 2] = (rnd() * 2 - 1) * 12; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#FFE9B0', size: 0.09, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.scene.add(this.dust);
  }

  // ---------------------------------------------------------------- UI
  private buildUi(): void {
    this.ui.className = 'state-ui';
    this.questBox.id = 'hud-quest';
    const right = el('div');
    right.id = 'hud-right';
    this.journalBtn = slab('📔 BUKU ATUK', 'premium', () => this.hooks.openJournal(riddleReady({ progress: this.progress, state: this.def }) ? 'riddle' : 'quests'));
    right.append(this.journalBtn, slab('🗺️ PETA', 'neutral', () => this.hooks.openJournal('map'), 'small'));
    const interact = el('div');
    interact.id = 'hud-interact';
    interact.className = 'hidden';
    this.interactBtn = slab('', 'go', () => this.interact(), 'big');
    interact.append(this.interactBtn);
    const stick = el('div', '', '<div id="touch-knob"></div>');
    stick.id = 'touch-stick';
    this.ui.append(this.questBox, right, interact, stick);
    uiRoot.append(this.ui);
  }

  refresh(): void {
    const p = this.progress.state(this.def.id);
    const pct = Math.round(completion(this.progress, this.def) * 100);
    const target = this.nextTarget();
    let line: string;
    if (!p.flags.includes(this.def.start.flag)) line = this.def.start.hint;
    else if (riddleReady({ progress: this.progress, state: this.def })) line = 'Buka Buku Atuk dan jawab teka-teki!';
    else if (p.tasks.includes('riddle')) line = pct === 100 ? 'Negeri ini 100% selesai! Kembali ke peta.' : 'Teka-teki dijawab! Ada aktiviti pilihan lagi.';
    else line = this.def.tasks.find((t) => t.npc === target && !p.tasks.includes(t.id))?.label ?? 'Terokai dan berbual dengan orang tempatan.';
    this.questBox.innerHTML = `<div class="q-state ink"><img class="flag-chip" src="${FLAGS[this.def.id]?.file ?? ''}" alt=""> ${esc(this.def.name)} <span class="lf-pill" style="font-size:12px">${esc(this.def.tagline)}</span></div>
      <div class="q-line">${esc(line)}</div>
      <div class="lf-progress q-bar"><i style="width:${pct}%"></i><b class="ink">${pct}%</b></div>`;
    const badge = this.journalBtn.querySelector('.badge');
    if (riddleReady({ progress: this.progress, state: this.def })) {
      if (!badge) this.journalBtn.append(el('span', 'badge', '!'));
      this.journalBtn.classList.add('claimable');
    } else { badge?.remove(); this.journalBtn.classList.remove('claimable'); }
    for (const n of this.npcs) {
      const rule = this.activeRule(n.def);
      n.tag.classList.toggle('quest', !n.def.secret && !!rule?.then?.length);
      n.ch.group.visible = !n.def.hiddenUntil || this.progress.check(this.def.id, n.def.hiddenUntil);
    }
  }

  private nextTarget(): string | null {
    const p = this.progress.state(this.def.id);
    if (!p.flags.includes(this.def.start.flag)) return this.def.start.npc;
    const t = this.def.tasks.find((x) => x.main && x.npc && !p.tasks.includes(x.id) && this.progress.check(this.def.id, this.activeRule(this.npcs.find((n) => n.def.id === x.npc)?.def)?.if) && this.activeRule(this.npcs.find((n) => n.def.id === x.npc)?.def)?.then?.length);
    return t?.npc ?? null;
  }

  private activeRule(def?: NpcDef) {
    if (!def) return undefined;
    return def.rules.find((r) => this.progress.check(this.def.id, r.if));
  }

  // ---------------------------------------------------------------- interaction
  private onKey = (e: KeyboardEvent) => {
    if (this.busy || anyWindowOpen() || this.hooks.dialogue.active) return;
    if ((e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter') && this.near) { e.preventDefault(); void this.interact(); }
    if (e.code === 'KeyJ' || e.code === 'KeyB' || e.code === 'Tab') { e.preventDefault(); this.hooks.openJournal('quests'); }
  };

  async interact(): Promise<void> {
    const npc = this.near;
    if (!npc || this.busy) return;
    const rule = this.activeRule(npc.def);
    if (!rule) return;
    this.busy = true;
    this.input.clear();
    sfx('click');
    await this.say(rule.lines);
    await this.run(rule.then ?? []);
    this.busy = false;
    this.refresh();
  }

  async say(lines: Line[]): Promise<void> {
    this.busy = true;
    await this.hooks.dialogue.run(lines, this.def.id);
  }

  async run(actions: Action[]): Promise<void> {
    for (const a of actions) {
      switch (a.do) {
        case 'flag': this.progress.add(this.def.id, 'flags', a.id); break;
        case 'task': {
          if (this.progress.add(this.def.id, 'tasks', a.id)) {
            const t = this.def.tasks.find((x) => x.id === a.id);
            toast('✅', `Misi selesai: ${t?.label ?? a.id}`);
          }
          break;
        }
        case 'card': {
          if (this.progress.add(this.def.id, 'cards', a.id)) {
            const c = this.def.cards.find((x) => x.id === a.id)!;
            sfx('card');
            toast(c.glyph, `Kad Ilmu baru: ${c.title}`, true);
          }
          break;
        }
        case 'item': {
          if (this.progress.add(this.def.id, 'items', a.id)) {
            const it = this.def.items.find((x) => x.id === a.id)!;
            toast(it.glyph, `Dapat: ${it.title}`);
          }
          break;
        }
        case 'journal': this.hooks.openJournal(a.tab as JournalTab); break;
        case 'minigame': {
          const won = await this.hooks.runMinigame(a.game);
          if (won) {
            if (a.winLines) await this.say(a.winLines);
            await this.run(a.win);
          } else {
            await this.say([{ who: this.def.buddy.speaker, text: 'Takpe, cuba lagi bila dah sedia!', en: "No worries, try again when you're ready!" }]);
          }
          break;
        }
      }
    }
    this.refresh();
  }

  /** Play lines as a cutscene from outside (e.g. the riddle ending), then hand control back. */
  async cutscene(lines: Line[]): Promise<void> {
    this.busy = true;
    this.input.clear();
    await this.hooks.dialogue.run(lines, this.def.id);
    this.busy = false;
    this.refresh();
  }

  /** Called by Game on first visit. */
  async arrive(): Promise<void> {
    const p = this.progress.state(this.def.id);
    if (p.visited) return;
    p.visited = true;
    this.progress.save();
    await this.say(this.def.arrive);
    this.busy = false;
    this.refresh();
  }

  // ---------------------------------------------------------------- frame
  resize(w: number, h: number): void {
    const aspect = w / h;
    this.camera.aspect = aspect;
    // phones in portrait pull the camera back so the scene still reads
    this.camK = THREE.MathUtils.clamp(aspect < 1 ? 0.62 / aspect : 1, 1, 1.9);
    this.camera.updateProjectionMatrix();
  }

  private height(x: number, z: number): number {
    let h = 0;
    for (const p of this.platforms) if (x >= p.x[0] && x <= p.x[1] && z >= p.z[0] && z <= p.z[1]) h = Math.max(h, p.y);
    for (const r of this.ramps) if (x >= r.x[0] && x <= r.x[1] && z >= r.z[0] && z <= r.z[1]) h = Math.max(h, r.y0 + ((z - r.z[0]) / (r.z[1] - r.z[0])) * (r.y1 - r.y0));
    return h;
  }

  /** Can the player step from height `fromY` to (x, z)? Blocks walls, water and big height jumps. */
  private canStep(x: number, z: number, fromY: number): boolean {
    if (!this.walkable(x, z)) return false;
    for (const b of this.blocks) if (x >= b.x[0] && x <= b.x[1] && z >= b.z[0] && z <= b.z[1]) return false;
    return Math.abs(this.height(x, z) - fromY) < 0.45;
  }

  private walkable(x: number, z: number): boolean {
    const w = this.def.world;
    for (const r of w.walkways) if (x >= r.x[0] && x <= r.x[1] && z >= r.z[0] && z <= r.z[1]) return true;
    if (Math.abs(x) > w.half[0] || z > w.half[1]) return false;
    if (w.seaZ !== undefined && z < w.seaZ + 0.5) return false;
    return true;
  }

  update(dt: number, elapsed: number): void {
    this.time += dt;
    if (this.sea) this.sea.uniforms.uTime.value = this.time;
    for (const b of this.bobbers) { const base = (b.userData.baseY ??= b.position.y) as number; const air = base > 2; b.position.y = base + Math.sin(this.time * (air ? 0.9 : 1.6) + b.position.x) * (air ? 0.6 : 0.12) - (air ? 0 : 0.05); b.rotation.z = Math.sin(this.time * (air ? 0.7 : 1.3) + b.position.z) * (air ? 0.18 : 0.04); }

    const locked = this.busy || anyWindowOpen() || this.hooks.dialogue.active;
    const pos = this.player.group.position;
    const move = locked ? this.tmp.set(0, 0) : this.input.read(this.tmp);
    const speed = 6.4;
    const want = this.v3.set(move.x * speed, 0, move.y * speed);
    this.vel.lerp(want, 1 - Math.exp(-dt * 14));
    const nx = pos.x + this.vel.x * dt;
    const nz = pos.z + this.vel.z * dt;
    const y0 = pos.y;
    if (this.canStep(nx, nz, y0)) pos.set(nx, y0, nz);
    else if (this.canStep(nx, pos.z, y0)) pos.x = nx;
    else if (this.canStep(pos.x, nz, y0)) pos.z = nz;
    const bx = pos.x, bz = pos.z;
    this.pushOut(pos, 0.38);
    if (!this.canStep(pos.x, pos.z, y0)) { pos.x = bx; pos.z = bz; }
    pos.y = this.height(pos.x, pos.z);
    const sp = Math.hypot(this.vel.x, this.vel.z);
    if (sp > 0.4) {
      const yaw = Math.atan2(this.vel.x, this.vel.z);
      this.player.group.rotation.y = lerpAngle(this.player.group.rotation.y, yaw, 1 - Math.exp(-dt * 14));
    }
    animateCharacter(this.player, sp, elapsed);

    // buddy follows
    const b = this.buddy.ch.group.position;
    const behind = this.v3.set(pos.x - Math.sin(this.player.group.rotation.y) * 1.6 + 0.9, 0, pos.z - Math.cos(this.player.group.rotation.y) * 1.6);
    const dx = behind.x - b.x, dz = behind.z - b.z, dist = Math.hypot(dx, dz);
    let bs = 0;
    if (dist > 0.6) {
      bs = Math.min(dist * 3, 7);
      const step = Math.min(dist, bs * dt);
      b.x += (dx / dist) * step; b.z += (dz / dist) * step;
      this.buddy.ch.group.rotation.y = lerpAngle(this.buddy.ch.group.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-dt * 10));
    }
    if (dist > 14) b.set(pos.x + 1, 0, pos.z + 1);
    b.y += (this.height(b.x, b.z) - b.y) * Math.min(1, dt * 12);
    animateCharacter(this.buddy.ch, bs, elapsed + 0.3);

    // npcs: idle + face player when near
    let nearest: Npc | null = null;
    let nd = 2.7;
    for (const n of this.npcs) {
      if (!n.ch.group.visible) continue;
      const g = n.ch.group.position;
      const d = Math.hypot(g.x - pos.x, g.z - pos.z);
      const targetYaw = d < 4 ? Math.atan2(pos.x - g.x, pos.z - g.z) : n.face;
      n.ch.group.rotation.y = lerpAngle(n.ch.group.rotation.y, targetYaw, 1 - Math.exp(-dt * 6));
      animateCharacter(n.ch, 0, elapsed + g.x);
      if (d < 0.9) { const k = (0.9 - d) / Math.max(d, 0.01); pos.x += (pos.x - g.x) * k; pos.z += (pos.z - g.z) * k; }
      if (d < nd) { nd = d; nearest = n; }
    }
    this.near = locked ? null : nearest;
    const wrap = this.interactBtn.parentElement!;
    wrap.classList.toggle('hidden', !this.near);
    if (this.near) {
      const name = this.def.speakers[this.near.def.speaker]?.name ?? '???';
      const label = `💬 CAKAP: ${name.toUpperCase()} <span class="key">E</span>`;
      if (this.interactBtn.dataset.l !== label) { this.interactBtn.innerHTML = label; this.interactBtn.dataset.l = label; }
    }

    // triggers
    if (!locked) {
      for (const t of this.def.triggers) {
        if (Math.hypot(t.at[0] - pos.x, t.at[1] - pos.z) < t.radius && this.progress.check(this.def.id, t.if)) {
          this.busy = true;
          void (async () => {
            if (t.actor) this.spawnCameo(t.actor.look, t.actor.at);
            await this.say(t.lines);
            await this.run(t.then ?? []);
            if (this.cameo) this.exitCameo();
            this.busy = false; this.refresh();
          })();
          break;
        }
      }
    }

    // guide arrow towards the next errand
    const target = this.nextTarget();
    const tn = target ? this.npcs.find((n) => n.def.id === target) : null;
    if (tn && !locked) {
      const tx = tn.ch.group.position.x - pos.x, tz = tn.ch.group.position.z - pos.z;
      const td = Math.hypot(tx, tz);
      this.arrow.visible = td > 3.5;
      this.arrow.position.set(pos.x + (tx / td) * 1.5, pos.y + 0.15 + Math.sin(this.time * 5) * 0.05, pos.z + (tz / td) * 1.5);
      this.arrow.rotation.y = Math.atan2(tx, tz);
    } else this.arrow.visible = false;

    // fade roofs the player stands under
    for (const r of this.roofs) {
      const inside = Math.abs(pos.x - r.x) < r.hw && Math.abs(pos.z - r.z) < r.hd;
      // also fade anything standing between the camera and the player
      // the camera sits south of the player: fade a roof whose footprint overlaps the strip of ground
      // between the player and the camera (tall roofs block the view from up to ~12 units away)
      const between = Math.abs(pos.x - r.x) < r.hw + 0.4 && r.z + r.hd > pos.z + 0.5 && r.z - r.hd < pos.z + 12 * this.camK;
      const hideIt = inside || between;
      r.o += ((hideIt ? 0.14 : 1) - r.o) * Math.min(1, dt * 8);
      for (const m of r.meshes) { const mt = m.material as THREE.Material; mt.opacity = r.o; mt.depthWrite = r.o > 0.9; m.castShadow = r.o > 0.5; }
    }

    // camera + sun follow
    const w = this.def.world;
    const cx = THREE.MathUtils.clamp(pos.x, -w.half[0] + 6, w.half[0] - 6);
    const cz = THREE.MathUtils.clamp(pos.z, (w.seaZ ?? -w.half[1]) - 12, w.half[1] - 4);
    this.camTarget.lerp(this.v3.set(cx, pos.y * 0.6, cz), 1 - Math.exp(-dt * 5));
    this.camera.position.copy(this.camTarget).addScaledVector(CAM_OFFSET, this.camK);
    this.camera.lookAt(this.camTarget);
    this.sun.position.set(this.camTarget.x - 18, 40, this.camTarget.z + 14);
    this.sun.target.position.copy(this.camTarget);

    this.sway.value = this.time;
    this.flagpole?.update(this.time);
    for (const L of this.lights) if (L.flicker) L.l.intensity = L.base * (0.82 + Math.sin(this.time * 13) * 0.08 + Math.sin(this.time * 7.3) * 0.1);
    if (this.dust) {
      this.dust.position.set(this.camTarget.x, 0, this.camTarget.z);
      const arr = this.dust.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < arr.count; i++) {
        let y = arr.getY(i) + dt * 0.25;
        if (y > 6) y = 0.2;
        arr.setY(i, y);
        arr.setX(i, arr.getX(i) + Math.sin(this.time * 0.7 + i) * dt * 0.15);
      }
      arr.needsUpdate = true;
    }
    this.updateCameo(dt, elapsed);
    this.placeTags();
  }

  private pushOut(pos: THREE.Vector3, r: number): void {
    for (const c of this.colliders) {
      const dx = pos.x - c.x, dz = pos.z - c.z;
      const d = Math.hypot(dx, dz), min = c.r + r;
      if (d < min && d > 0.0001) { pos.x = c.x + (dx / d) * min; pos.z = c.z + (dz / d) * min; }
    }
  }

  private placeTags(): void {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    const all = [...this.npcs, this.buddy];
    for (const n of all) {
      const g = n.ch.group;
      if (!g.visible) { n.tag.style.display = 'none'; continue; }
      this.v3.set(g.position.x, g.position.y + n.ch.height + 0.45, g.position.z).project(this.camera);
      const off = Math.abs(this.v3.x) > 1.1 || Math.abs(this.v3.y) > 1.1;
      n.tag.style.display = off ? 'none' : '';
      n.tag.style.left = `${(this.v3.x * 0.5 + 0.5) * w}px`;
      n.tag.style.top = `${(-this.v3.y * 0.5 + 0.5) * h}px`;
    }
  }

  private cameoRun = 0;
  private spawnCameo(look: import('../content/types').Look, at: [number, number]): void {
    const ch = buildCharacter(look, 'long');
    ch.group.position.set(at[0], this.height(at[0], at[1]), at[1]);
    const p = this.player.group.position;
    ch.group.rotation.y = Math.atan2(p.x - at[0], p.z - at[1]);
    this.scene.add(ch.group);
    this.cameo = ch;
    this.cameoRun = 0;
  }
  private exitCameo(): void { this.cameoRun = 1; }
  private updateCameo(dt: number, t: number): void {
    const c = this.cameo;
    if (!c) return;
    if (this.cameoRun > 0) {
      this.cameoRun += dt;
      c.group.rotation.y = -Math.PI / 2;
      c.group.position.x -= dt * 9;
      animateCharacter(c, 9, t * 1.4);
      if (this.cameoRun > 3) { this.scene.remove(c.group); this.cameo = null; }
    } else animateCharacter(c, 0, t);
  }

  /** Test helper: where is the player and can it step around? */
  debugPos() {
    const p = this.player.group.position;
    return { x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2), h: this.height(p.x, p.z), busy: this.busy,
      W: this.canStep(p.x - 0.3, p.z, p.y), E: this.canStep(p.x + 0.3, p.z, p.y), N: this.canStep(p.x, p.z - 0.3, p.y), S: this.canStep(p.x, p.z + 0.3, p.y) };
  }

  /** Test helper: teleport next to an NPC. */
  warpTo(id: string): void {
    const n = this.npcs.find((x) => x.def.id === id);
    if (!n) return;
    const p = n.ch.group.position;
    const yaw = n.face;
    const wx = p.x + Math.sin(yaw) * 1.6, wz = p.z + Math.cos(yaw) * 1.6;
    this.player.group.position.set(wx, this.height(wx, wz), wz);
    this.camTarget.copy(this.player.group.position);
  }

  /** Test hook: put the player at a world position (no collision check). */
  teleport(x: number, z: number): void {
    this.player.group.position.set(x, this.height(x, z), z);
    this.camTarget.copy(this.player.group.position);
  }

  dispose(): void {
    window.removeEventListener('keydown', this.onKey);
    this.input.dispose();
    this.ui.remove();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mt = m.material as THREE.Material | undefined;
      if (mt && !Array.isArray(mt) && (mt as THREE.MeshBasicMaterial).map) (mt as THREE.MeshBasicMaterial).map!.dispose();
    });
    this.sea?.dispose();
    this.flagpole?.dispose();
    disposeKit();
  }
}

function lerpAngle(a: number, b: number, t: number): number {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

function mergeTwo(a: THREE.BufferGeometry, b: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'uv']) {
    const A = a.getAttribute(name) as THREE.BufferAttribute, Bt = b.getAttribute(name) as THREE.BufferAttribute;
    const arr = new Float32Array(A.array.length + Bt.array.length);
    arr.set(A.array as Float32Array); arr.set(Bt.array as Float32Array, A.array.length);
    out.setAttribute(name, new THREE.BufferAttribute(arr, A.itemSize));
  }
  const ia = a.getIndex()!.array, ib = b.getIndex()!.array, off = a.getAttribute('position').count;
  out.setIndex([...Array.from(ia), ...Array.from(ib, (i) => i + off)]);
  return out;
}
