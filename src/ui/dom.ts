import { FLAGS, applyFlagTheme } from '../content/flags';

export const uiRoot = document.getElementById('ui') as HTMLDivElement;

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (html) node.innerHTML = html;
  return node;
}

export const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export type Role = 'go' | 'neutral' | 'premium' | 'danger' | 'info' | 'done' | 'locked';

export function slab(text: string, role: Role = 'neutral', onClick?: () => void, extra = ''): HTMLButtonElement {
  const b = el('button', `slab ${role} ${extra}`.trim(), text);
  b.type = 'button';
  if (onClick) b.addEventListener('click', () => { if (!b.classList.contains('locked') && !b.classList.contains('done')) { sfx('click'); onClick(); } });
  return b;
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

// --------------------------------------------------------------- sound hook
type SfxName = 'click' | 'ok' | 'bad' | 'card' | 'open' | 'close' | 'splash' | 'catch' | 'snap' | 'win' | 'gong' | 'drum';
let sfxImpl: (n: SfxName) => void = () => {};
export const setSfx = (fn: (n: SfxName) => void) => { sfxImpl = fn; };
export const sfx = (n: SfxName) => sfxImpl(n);

// --------------------------------------------------------------- windows
export interface Win { root: HTMLDivElement; body: HTMLDivElement; header: HTMLDivElement; close: () => void; closed: Promise<void> }
const stack: Win[] = [];

export const THEMES = {
  tangerine: 'var(--tangerine)', lagoon: 'var(--lagoon)', orchid: 'var(--orchid)',
  denim: 'var(--denim)', bubblegum: 'var(--bubblegum)', lilac: 'var(--lilac)',
} as const;

export function openWindow(opts: {
  title: string; icon?: string; theme?: keyof typeof THEMES; closable?: boolean; width?: number; headerAction?: HTMLElement;
  backdropClose?: boolean;
  /** state id: colour the window from that state's flag and show the flag in the header */
  flag?: string | null;
}): Win {
  sfx('open');
  const dim = el('div', 'lf-dim');
  const slot = el('div', 'lf-slot');
  const root = el('div', 'lf-window');
  if (opts.width) root.style.width = `min(${opts.width}px, 100%)`;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', opts.title);
  const header = el('div', 'lf-header');
  const flag = opts.flag && FLAGS[opts.flag] ? opts.flag : null;
  if (flag) applyFlagTheme(root, flag);
  else root.style.setProperty('--theme', THEMES[opts.theme ?? 'lilac']);
  if (opts.icon) header.append(el('div', 'lf-icon', opts.icon));
  if (flag) header.append(flagChip(flag, 'lf-flag'));
  header.append(el('div', 'lf-title', esc(opts.title)));
  if (flag) header.append(el('i', 'flag-ribbon'));
  if (opts.headerAction) header.append(opts.headerAction);
  const body = el('div', 'lf-body');
  root.append(header, body);
  slot.append(root);
  uiRoot.append(dim, slot);

  let resolveClosed!: () => void;
  const closed = new Promise<void>((r) => (resolveClosed = r));
  let done = false;
  const close = () => {
    if (done) return;
    done = true;
    sfx('close');
    root.classList.remove('open');
    root.classList.add('closing');
    dim.classList.remove('show');
    const i = stack.indexOf(win);
    if (i >= 0) stack.splice(i, 1);
    setTimeout(() => { dim.remove(); slot.remove(); resolveClosed(); }, 130);
  };
  if (opts.closable !== false) {
    const x = slab('✕', 'danger', close, 'round');
    x.setAttribute('aria-label', 'Tutup');
    header.append(x);
    if (opts.backdropClose !== false) slot.addEventListener('pointerdown', (e) => { if (e.target === slot) close(); });
  }
  const win: Win = { root, body, header, close, closed };
  win.root.dataset.closable = opts.closable === false ? '0' : '1';
  stack.push(win);
  requestAnimationFrame(() => { dim.classList.add('show'); root.classList.add('open'); });
  return win;
}

/** Small bordered flag image. */
export function flagChip(id: string, cls = 'flag-chip'): HTMLImageElement {
  const img = el('img', cls);
  img.src = FLAGS[id]?.file ?? '';
  img.alt = '';
  img.draggable = false;
  return img;
}

export const anyWindowOpen = () => stack.length > 0;

window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const top = stack[stack.length - 1];
  if (top && top.root.dataset.closable === '1') top.close();
});

// --------------------------------------------------------------- toast & fade
let toastBox: HTMLDivElement | null = null;
export function toast(glyph: string, text: string, gold = false): void {
  if (!toastBox) { toastBox = el('div'); toastBox.id = 'toasts'; uiRoot.append(toastBox); }
  const t = el('div', `toast ${gold ? 'gold' : ''}`, `<span class="g">${glyph}</span><span>${esc(text)}</span>`);
  toastBox.append(t);
  while (toastBox.children.length > 3) toastBox.firstElementChild?.remove();
  setTimeout(() => { t.style.transition = 'opacity .3s'; t.style.opacity = '0'; }, 2600);
  setTimeout(() => t.remove(), 3000);
}

const fadeEl = document.getElementById('fade') as HTMLDivElement;
export async function fade(on: boolean, msg = '', flag?: string): Promise<void> {
  const m = fadeEl.querySelector('.msg') as HTMLDivElement;
  m.textContent = msg;
  if (on && flag && FLAGS[flag]) m.prepend(flagChip(flag, 'fade-flag'));
  fadeEl.classList.toggle('on', on);
  await sleep(480);
}
