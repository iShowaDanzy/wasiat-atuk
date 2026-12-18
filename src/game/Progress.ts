import type { Cond } from '../content/types';

export interface StateProgress {
  flags: string[];
  tasks: string[];
  cards: string[];
  items: string[];
  words: string[];
  visited: boolean;
}

interface SaveData {
  v: 1;
  introDone: boolean;
  settings: { translate: boolean; sound: boolean; reducedMotion: boolean };
  states: Record<string, StateProgress>;
}

const KEY = 'wasiat-atuk-save-v1';

const fresh = (): SaveData => ({
  v: 1,
  introDone: false,
  settings: { translate: true, sound: true, reducedMotion: false },
  states: {},
});

/** Save store. Every read/write is wrapped: private windows may block storage. */
export class Progress {
  data: SaveData;
  private listeners = new Set<() => void>();

  constructor() {
    this.data = fresh();
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SaveData;
        if (parsed.v === 1) this.data = { ...fresh(), ...parsed, settings: { ...fresh().settings, ...parsed.settings } };
      }
    } catch { /* storage unavailable: play without saving */ }
  }

  onChange(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  save(): void {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { /* ignore */ }
    for (const fn of this.listeners) fn();
  }

  reset(): void {
    this.data = fresh();
    this.save();
  }

  state(id: string): StateProgress {
    let p = this.data.states[id];
    if (!p) {
      p = { flags: [], tasks: [], cards: [], items: [], words: [], visited: false };
      this.data.states[id] = p;
    }
    return p;
  }

  add(id: string, list: 'flags' | 'tasks' | 'cards' | 'items' | 'words', value: string): boolean {
    const arr = this.state(id)[list];
    if (arr.includes(value)) return false;
    arr.push(value);
    this.save();
    return true;
  }

  check(id: string, cond?: Cond): boolean {
    if (!cond) return true;
    const p = this.state(id);
    if (cond.flags && !cond.flags.every((f) => p.flags.includes(f))) return false;
    if (cond.notFlags && cond.notFlags.some((f) => p.flags.includes(f))) return false;
    if (cond.tasks && !cond.tasks.every((t) => p.tasks.includes(t))) return false;
    if (cond.notTasks && cond.notTasks.some((t) => p.tasks.includes(t))) return false;
    return true;
  }

  /** Number of states whose riddle is solved (deed pieces). */
  deedPieces(): number {
    return Object.values(this.data.states).filter((s) => s.tasks.includes('riddle')).length;
  }
}
