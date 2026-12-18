/** Tiny synth SFX + wave ambience. No audio files needed; swap in real sounds later. */
export class AudioSystem {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private waves: GainNode | null = null;
  enabled = true;

  constructor() {
    const unlock = () => {
      void this.unlock();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
  }

  private async unlock(): Promise<void> {
    if (this.ctx) return;
    const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return;
    this.ctx = new C();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.enabled ? 0.9 : 0;
    this.master.connect(this.ctx.destination);
    await this.ctx.resume();
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(on ? 0.9 : 0, this.ctx.currentTime, 0.05);
  }

  private tone(freq: number, dur: number, type: OscillatorType = 'triangle', vol = 0.08, at = 0, slideTo?: number): void {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime + at;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  private noise(dur: number, vol = 0.1, freq = 1200, at = 0): void {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime + at;
    const buf = this.ctx.createBuffer(1, Math.ceil(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8;
    const g = this.ctx.createGain();
    g.gain.value = vol;
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
  }

  play(name: string): void {
    switch (name) {
      case 'click': this.tone(660, 0.05, 'square', 0.03); break;
      case 'ok': this.tone(660, 0.1); this.tone(990, 0.14, 'triangle', 0.08, 0.08); break;
      case 'bad': this.tone(200, 0.2, 'sawtooth', 0.05, 0, 140); break;
      case 'card': [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.18, 'triangle', 0.07, i * 0.07)); break;
      case 'open': this.tone(380, 0.14, 'sine', 0.06, 0, 720); break;
      case 'close': this.tone(620, 0.1, 'sine', 0.05, 0, 340); break;
      case 'splash': this.noise(0.3, 0.12, 900); break;
      case 'catch': this.noise(0.15, 0.1, 1600); this.tone(880, 0.12, 'triangle', 0.07, 0.05, 1320); break;
      case 'snap': this.noise(0.06, 0.18, 3000); this.tone(1400, 0.05, 'square', 0.03, 0.03); break;
      case 'gong': this.tone(196, 0.9, 'sine', 0.12, 0, 190); this.tone(392, 0.6, 'sine', 0.04); this.tone(523, 0.4, 'triangle', 0.02); break;
      case 'drum': this.noise(0.12, 0.22, 180); this.tone(110, 0.14, 'sine', 0.12, 0, 70); break;
      case 'win': [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.26, 'triangle', 0.08, i * 0.09)); break;
    }
  }

  /** Looping filtered-noise surf for coastal states. */
  setWaves(on: boolean): void {
    if (!this.ctx || !this.master) return;
    if (on && !this.waves) {
      const len = this.ctx.sampleRate * 4;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { last = last * 0.985 + (Math.random() * 2 - 1) * 0.015; d[i] = last * 6; }
      const src = this.ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const g = this.ctx.createGain();
      g.gain.value = 0.0;
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.12; lfoGain.gain.value = 0.05;
      lfo.connect(lfoGain).connect(g.gain);
      src.connect(g).connect(this.master);
      g.gain.setTargetAtTime(0.07, this.ctx.currentTime, 1);
      src.start(); lfo.start();
      this.waves = g;
    } else if (!on && this.waves) {
      const g = this.waves;
      g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.3);
      setTimeout(() => g.disconnect(), 1500);
      this.waves = null;
    }
  }

  dispose(): void { void this.ctx?.close(); this.ctx = null; }
}
