import * as THREE from 'three';
import { Loop } from '../core/Loop';
import { createRenderer } from '../core/Renderer';
import { GLOBAL_SPEAKERS, INTRO, MAP_ENTRIES, STATES } from '../content/global';
import { applyFlagTheme } from '../content/flags';
import type { StateDef } from '../content/types';
import { runMinigame } from '../minigames';
import { AudioSystem } from '../systems/AudioSystem';
import { Dialogue } from '../ui/Dialogue';
import { el, fade, setSfx, slab, sleep, toast, uiRoot } from '../ui/dom';
import { completion, openJournal, type JournalTab } from '../ui/Journal';
import type { GameScene } from '../world/GameScene';
import { MapScene } from '../world/MapScene';
import { StateScene } from '../world/StateScene';
import { art, loadArt } from './Art';
import { Post } from './Post';
import { Progress } from './Progress';

export class Game {
  private renderer: THREE.WebGLRenderer;
  private loop = new Loop((dt, t) => this.update(dt, t), () => this.render());
  private progress = new Progress();
  private audio = new AudioSystem();
  private dialogue: Dialogue;
  private current: GameScene | null = null;
  private lastSize = '';
  private overlay: HTMLElement | null = null;
  private perf = { update: 0, render: 0 };
  private post: Post;

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = createRenderer(canvas);
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.post = new Post(this.renderer);
    setSfx((n) => this.audio.play(n));
    this.audio.setEnabled(this.progress.data.settings.sound);
    this.dialogue = new Dialogue(
      this.progress,
      (id) => GLOBAL_SPEAKERS[id] ?? this.stateScene()?.def.speakers[id] ?? this.firstState().speakers[id] ?? { name: id, color: '#6E66B3', initial: '?', role: '' },
      (id) => (this.stateScene()?.def ?? this.firstState()).kamus[id],
    );
    if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
    this.applySettings();
    this.installHooks();
  }

  start(): void {
    this.loop.start();
    void loadArt().finally(() => this.showTitle());
  }

  dispose(): void {
    this.loop.stop();
    this.current?.dispose();
    this.audio.dispose();
    this.renderer.dispose();
  }

  private firstState(): StateDef { return STATES[MAP_ENTRIES.find((e) => e.playable)!.id]; }
  private stateScene(): StateScene | null { return this.current instanceof StateScene ? this.current : null; }

  private setScene(next: GameScene): void {
    this.current?.dispose();
    this.current = next;
    this.lastSize = '';
    const isState = next instanceof StateScene;
    applyFlagTheme(document.body, isState ? next.def.id : null);
    this.post.setScene(next.scene, next.camera, isState
      ? { tilt: 2.1, focus: 0.52, bloom: 0.38, threshold: 0.8, vignette: 0.45 }
      : { tilt: 1.4, focus: 0.5, bloom: 0.25, threshold: 0.86, vignette: 0.3 });
  }

  // ---------------------------------------------------------------- screens
  private showTitle(): void {
    const map = new MapScene(this.canvas, this.progress, () => {}, () => {});
    this.setScene(map);
    const ui = document.getElementById('map-ui');
    if (ui) ui.style.display = 'none';
    const scr = el('div', 'screen');
    scr.style.background = 'radial-gradient(circle at 50% 45%, rgba(45,40,82,.35), rgba(22,15,43,.82))';
    const wrap = el('div', 'title-wrap');
    wrap.innerHTML = `<div class="title-logo lf-display">Wasiat Atuk<small class="lf-display">Teka-Teki Pusaka Malaysia</small></div>
      <div class="title-sub">Atuk nak wariskan tanahnya kepada cucu yang betul-betul kenal Malaysia. Jelajah negeri, kenali budaya, jawab teka-teki.</div>`;
    const go = slab(this.progress.data.introDone ? 'SAMBUNG ▸' : 'MULA ▸', 'go', () => {
      scr.remove();
      if (this.progress.data.introDone) void this.showMap();
      else void this.playIntro();
    }, 'big claimable');
    wrap.append(go, el('div', 'text-low', 'WASD / anak panah untuk jalan · E untuk cakap · J untuk Buku Atuk'));
    scr.append(wrap);
    uiRoot.append(scr);
    this.overlay = scr;
    go.focus();
  }

  private async playIntro(): Promise<void> {
    const office = el('div', 'office', `<div class="window"></div><div class="tv"><span class="rec">● REC</span><div class="atuk flip"><div class="eyes"><i></i><i></i></div><div class="beard"></div></div></div><div class="desk"></div>`);
    uiRoot.prepend(office);
    const atukArt = art.portraits.get('atuk');
    if (atukArt) office.querySelector('.atuk')!.outerHTML = `<img class="atuk atuk-art flip" src="${atukArt}" alt="Atuk">`;
    const atuk = office.querySelector('.atuk') as HTMLElement;
    await sleep(300);
    for (let i = 0; i < INTRO.length; i++) {
      if (i === 4) atuk.classList.remove('flip');
      await this.dialogue.run([INTRO[i]], 'intro');
    }
    this.progress.data.introDone = true;
    this.progress.save();
    await fade(true, '📔 Buku Atuk diterima!');
    office.remove();
    await this.showMap(false);
    await sleep(200);
    await fade(false);
    toast('📔', 'Buku Atuk diterima! Tekan Terengganu untuk mula.', true);
  }

  private async showMap(withFade = true): Promise<void> {
    if (withFade) await fade(true);
    this.audio.setWaves(false);
    const map = new MapScene(this.canvas, this.progress, (id) => void this.enterState(id), (id) => this.openJournalFor(STATES[id] ?? this.firstState(), false, 'map'));
    this.setScene(map);
    if (withFade) await fade(false);
  }

  private async enterState(id: string): Promise<void> {
    const def = STATES[id];
    if (!def) return;
    await fade(true, def.travel, def.id);
    await sleep(700);
    const scene = new StateScene(this.canvas, def, this.progress, {
      dialogue: this.dialogue,
      runMinigame: (g) => runMinigame(g, def.id, this.progress),
      openJournal: (tab) => this.openJournalFor(def, true, tab),
    });
    this.setScene(scene);
    this.audio.setWaves(this.progress.data.settings.sound && def.world.seaZ !== undefined);
    await fade(false);
    await scene.arrive();
  }

  private openJournalFor(def: StateDef, inState: boolean, tab: JournalTab = 'map'): void {
    const win = openJournal({
      progress: this.progress,
      state: def,
      inState,
      onBackToMap: () => { win.close(); void this.showMap(); },
      onRiddleSolved: () => this.riddleSolved(def),
      onSettingsChanged: () => this.applySettings(),
    }, tab);
  }

  private async riddleSolved(def: StateDef): Promise<void> {
    this.progress.add(def.id, 'tasks', 'riddle');
    this.progress.add(def.id, 'items', def.riddle.rewardItem);
    this.audio.play('card');
    toast('🗺️', `Kepingan Geran ${this.progress.deedPieces()} / 14 ditemui!`, true);
    const scene = this.stateScene();
    if (scene) await scene.cutscene(def.ending);
    else await this.dialogue.run(def.ending, def.id);
    if (completion(this.progress, def) < 1) toast('⭐', 'Ada aktiviti pilihan lagi untuk capai 100%!');
    this.openJournalFor(def, !!scene, 'page');
  }

  private applySettings(): void {
    const s = this.progress.data.settings;
    this.audio.setEnabled(s.sound);
    document.body.classList.toggle('reduce-motion', s.reducedMotion);
    const sc = this.stateScene();
    this.audio.setWaves(!!sc && s.sound && sc.def.world.seaZ !== undefined);
  }

  // ---------------------------------------------------------------- frame
  private update(dt: number, t: number): void {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const key = `${w}x${h}@${dpr}`;
    if (key !== this.lastSize && this.current) {
      this.lastSize = key;
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(w, h, false);
      this.post.setSize(w, h, Math.min(dpr, document.body.classList.contains('touch') ? 1.25 : 1.75));
      this.current.resize(w, h);
    }
    const t0 = performance.now();
    this.current?.update(dt, t);
    this.perf.update = this.perf.update * 0.9 + (performance.now() - t0) * 0.1;
  }

  private render(): void {
    const t0 = performance.now();
    if (this.current) this.post.draw();
    this.perf.render = this.perf.render * 0.9 + (performance.now() - t0) * 0.1;
  }

  // ---------------------------------------------------------------- test hooks
  private installHooks(): void {
    (window as unknown as { __WA__: unknown }).__WA__ = {
      progress: this.progress,
      info: () => ({
        scene: this.current?.constructor.name,
        calls: this.renderer.info.render.calls,
        triangles: this.renderer.info.render.triangles,
        state: this.stateScene()?.def.id ?? null,
        ms: { update: +this.perf.update.toFixed(2), render: +this.perf.render.toFixed(2) },
        px: [this.renderer.domElement.width, this.renderer.domElement.height],
        progress: this.progress.data,
      }),
      enter: (id: string) => this.enterState(id),
      map: () => this.showMap(),
      warp: (npc: string) => this.stateScene()?.warpTo(npc),
      mg: (stateId: string, title: string) => {
        const def = STATES[stateId];
        for (const n of def?.npcs ?? []) for (const r of n.rules) for (const a of r.then ?? []) {
          if (a.do === 'minigame' && a.game.title.toLowerCase().includes(title.toLowerCase())) return runMinigame(a.game, stateId, this.progress);
        }
        return null;
      },
      tp: (x: number, z: number) => this.stateScene()?.teleport(x, z),
      pos: () => this.stateScene()?.debugPos(),
      skipIntro: () => { this.overlay?.remove(); this.progress.data.introDone = true; this.progress.save(); return this.showMap(false); },
    };
  }
}
