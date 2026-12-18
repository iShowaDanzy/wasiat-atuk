import type { Line, Speaker, Word } from '../content/types';
import type { Progress } from '../game/Progress';
import { art, artKey } from '../game/Art';
import { el, esc, sfx, slab, toast, uiRoot } from './dom';

/** Bottom dialogue box. Shows the spoken (dialect) line, and with TERJEMAH on,
 *  the standard-Malay and English subtitles. New dialect words go to the Kamus. */
export class Dialogue {
  active = false;
  private root = el('div');
  private portrait = el('div', 'portrait lf-display');
  private who = el('div', 'who');
  private say = el('div', 'say');
  private sub = el('div', 'sub');
  private translateBtn: HTMLButtonElement;
  private nextBtn: HTMLButtonElement;
  private advance: (() => void) | null = null;
  private typing = 0;
  private full = '';
  private current: Line | null = null;

  constructor(
    private progress: Progress,
    private speaker: (id: string) => Speaker,
    private word: (id: string) => Word | undefined,
  ) {
    this.root.id = 'dialogue';
    const box = el('div', 'box');
    const row = el('div', 'row');
    this.translateBtn = slab('', 'info', () => this.toggleTranslate(), 'small');
    this.nextBtn = slab('TERUS ▸', 'go', () => this.next(), 'small');
    row.append(this.translateBtn, this.nextBtn);
    box.append(this.portrait, this.who, this.say, this.sub, row);
    this.root.append(box);
    uiRoot.append(this.root);
    box.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('button')) return; this.next(); });
    window.addEventListener('keydown', (e) => {
      if (!this.active) return;
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') { e.preventDefault(); this.next(); }
      if (e.code === 'KeyT') this.toggleTranslate();
    });
    this.syncTranslate();
  }

  async run(lines: Line[], stateId: string): Promise<void> {
    if (!lines.length) return;
    this.active = true;
    this.root.classList.add('show');
    for (const line of lines) {
      await this.show(line, stateId);
    }
    this.root.classList.remove('show');
    this.active = false;
  }

  private show(line: Line, stateId: string): Promise<void> {
    this.current = line;
    const sp = this.speaker(line.who);
    this.portrait.style.display = sp.initial ? 'grid' : 'none';
    this.portrait.style.background = `linear-gradient(${sp.color}, ${shade(sp.color)})`;
    const pic = art.portraits.get(artKey(line.who, stateId));
    if (pic) { this.portrait.innerHTML = `<img src="${pic}" alt="">`; this.portrait.style.display = 'grid'; }
    else this.portrait.textContent = sp.initial;
    this.root.querySelector('.box')!.setAttribute('style', sp.initial ? '' : 'padding-left:22px');
    this.who.innerHTML = sp.name
      ? `<span class="ink">${esc(sp.name)}</span><span class="lf-pill role">${esc(sp.role)}</span>${line.dialect ? '<span class="lf-pill tag-dialect">Loghat</span>' : ''}`
      : '';
    this.full = line.text;
    this.renderSub();
    this.startTyping(line);

    if (line.learn) {
      for (const w of line.learn) {
        if (this.progress.add(stateId, 'words', w)) {
          const word = this.word(w);
          if (word) toast('📖', `Kamus: ${word.word} = ${word.bm}`);
        }
      }
    }
    return new Promise((resolve) => { this.advance = resolve; });
  }

  private startTyping(line: Line): void {
    cancelAnimationFrame(this.typing);
    const reduce = this.progress.data.settings.reducedMotion;
    let shown = reduce ? this.full.length : 0;
    const start = performance.now();
    const step = () => {
      shown = Math.min(this.full.length, Math.floor((performance.now() - start) / 18));
      this.say.innerHTML = this.decorate(this.full.slice(0, shown), line);
      if (shown < this.full.length) this.typing = requestAnimationFrame(step);
    };
    if (reduce) this.say.innerHTML = this.decorate(this.full, line);
    else step();
  }

  private decorate(text: string, line: Line): string {
    let html = esc(text);
    if (line.learn && text.length === this.full.length) {
      for (const w of line.learn) {
        const word = this.word(w);
        if (!word) continue;
        html = html.replace(new RegExp(`\\b(${word.word})\\b`, 'i'), '<span class="w">$1</span>');
      }
    }
    return html;
  }

  private renderSub(): void {
    const line = this.current;
    if (!line) return;
    const on = this.progress.data.settings.translate;
    if (!on) { this.sub.innerHTML = ''; return; }
    const bm = line.dialect && line.bm ? `<span>BM: ${esc(line.bm)}</span>` : '';
    this.sub.innerHTML = `${bm}<span class="en">EN: ${esc(line.en)}</span>`;
  }

  private next(): void {
    if (!this.current) return;
    const typed = this.say.textContent?.length ?? 0;
    if (typed < this.full.length) {
      cancelAnimationFrame(this.typing);
      this.say.innerHTML = this.decorate(this.full, this.current);
      return;
    }
    sfx('click');
    const go = this.advance;
    this.advance = null;
    go?.();
  }

  private toggleTranslate(): void {
    const s = this.progress.data.settings;
    s.translate = !s.translate;
    this.progress.save();
    this.syncTranslate();
    this.renderSub();
  }

  private syncTranslate(): void {
    this.translateBtn.textContent = this.progress.data.settings.translate ? 'TERJEMAH: ON' : 'TERJEMAH: OFF';
  }
}

function shade(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * 0.72), g = Math.round(((n >> 8) & 255) * 0.72), b = Math.round((n & 255) * 0.72);
  return `rgb(${r},${g},${b})`;
}
