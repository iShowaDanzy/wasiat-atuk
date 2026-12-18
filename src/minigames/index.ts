import type { MinigameDef } from '../content/types';
import type { Progress } from '../game/Progress';
import { el, esc, openWindow, sfx, slab, type Win } from '../ui/dom';
import { dialectGame, patternGame, sequenceGame } from './craftGames';
import { balanceGame, kiteGame } from './canvasGames';
import { diveGame, fishingGame, rhythmGame, timingGame } from './pixelGames';

export interface MgCtx {
  win: Win;
  stage: HTMLDivElement;      // game content goes here
  hud: HTMLDivElement;        // status pills
  stateId: string;
  progress: Progress;
  finish: (won: boolean, msg: string, stars?: number) => void;
  alive: () => boolean;
  reduced: boolean;
}

const ICON: Record<MinigameDef['kind'], string> = { balance: '🌉', kite: '🪁', rhythm: '🥁', dialect: '💬', timing: '🥖', fishing: '🦑', dive: '🤿', sequence: '🍳', pattern: '🧵' };
const THEME = { balance: 'lagoon', kite: 'denim', rhythm: 'tangerine', dialect: 'lagoon', timing: 'tangerine', fishing: 'denim', dive: 'lagoon', sequence: 'bubblegum', pattern: 'orchid' } as const;

/** Mini-game kit entry point. Resolves true on a win, false if the player quits. */
export function runMinigame(def: MinigameDef, stateId: string, progress: Progress): Promise<boolean> {
  return new Promise((resolve) => {
    let result = false;
    const play = () => {
      const win = openWindow({ title: def.title, icon: ICON[def.kind], theme: THEME[def.kind], flag: stateId, width: 860, backdropClose: false });
      let alive = true;
      win.closed.then(() => { alive = false; });
      const wrap = el('div', 'mg-wrap');
      const intro = el('div', 'mg-intro', esc(def.intro));
      const hud = el('div', 'mg-hud');
      const stage = el('div');
      wrap.append(intro, hud, stage);
      win.body.append(wrap);
      let again = false;
      const finish = (won: boolean, msg: string, stars?: number) => {
        if (!alive) return;
        sfx(won ? 'win' : 'bad');
        stage.innerHTML = '';
        hud.innerHTML = '';
        const box = el('div', 'lf-card');
        box.style.cssText = 'text-align:center;padding:28px 18px;display:grid;gap:12px;justify-items:center';
        box.innerHTML = `<div style="font-size:56px">${won ? '🎉' : '😅'}</div><div class="lf-display" style="font-size:32px">${won ? 'BERJAYA!' : 'HAMPIR!'}</div>${won && stars ? `<div class="mg-stars">${[1, 2, 3].map((k) => `<i class="${k <= stars ? 'on' : ''}" style="animation-delay:${k * 0.15}s">★</i>`).join('')}</div>` : ''}<div class="text-mid" style="font-size:18px;max-width:520px">${esc(msg)}</div>`;
        const row = el('div', 'mg-controls');
        if (won) row.append(slab('TERUSKAN ▸', 'go', () => { result = true; win.close(); }, 'big'));
        else row.append(slab('↻ CUBA LAGI', 'go', () => { again = true; win.close(); }, 'big'), slab('KELUAR', 'neutral', () => win.close()));
        box.append(row);
        stage.append(box);
        (row.querySelector('.slab') as HTMLButtonElement)?.focus();
      };
      const ctx: MgCtx = { win, stage, hud, stateId, progress, finish, alive: () => alive, reduced: progress.data.settings.reducedMotion };
      switch (def.kind) {
        case 'dialect': dialectGame(def, ctx); break;
        case 'sequence': sequenceGame(def, ctx); break;
        case 'pattern': patternGame(def, ctx); break;
        case 'timing': timingGame(def, ctx); break;
        case 'fishing': fishingGame(def, ctx); break;
        case 'dive': diveGame(def, ctx); break;
        case 'rhythm': rhythmGame(def, ctx); break;
        case 'kite': kiteGame(def, ctx); break;
        case 'balance': balanceGame(def, ctx); break;
      }
      win.closed.then(() => { if (again) play(); else resolve(result); });
    };
    play();
  });
}
