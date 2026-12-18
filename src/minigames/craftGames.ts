// Quiz (dialect), cooking (sequence) and weaving (pattern) mini-games, redesigned
// 2026-12-01: speaker portraits and chat bubbles, a pot that fills as you cook, and
// a themed loom with drag-to-paint. Each awards 1–3 stars.
import { GLOBAL_SPEAKERS, STATES } from '../content/global';
import type { MinigameDef, Speaker } from '../content/types';
import { art, artKey } from '../game/Art';
import { el, esc, sfx, slab, toast } from '../ui/dom';
import type { MgCtx } from './index';

type Def<K extends MinigameDef['kind']> = Extract<MinigameDef, { kind: K }>;

const shake = (n: HTMLElement) => { n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); };
const starsFor = (mistakes: number, ok = 0, good = 2) => (mistakes <= ok ? 3 : mistakes <= good ? 2 : 1);

function speakerOf(id: string, stateId: string): Speaker {
  return GLOBAL_SPEAKERS[id] ?? STATES[stateId]?.speakers[id] ?? { name: '', color: '#6E66B3', initial: '?', role: '' };
}

function portrait(id: string, stateId: string, cls = 'mg-face'): HTMLElement {
  const sp = speakerOf(id, stateId);
  const box = el('div', cls);
  box.style.background = `linear-gradient(${sp.color}, ${sp.color}cc)`;
  const pic = art.portraits.get(artKey(id, stateId));
  if (pic) box.innerHTML = `<img src="${pic}" alt="">`;
  else box.innerHTML = `<span class="lf-display">${esc(sp.initial || '?')}</span>`;
  return box;
}

function dots(n: number): { root: HTMLElement; set: (i: number, s: 'ok' | 'bad' | 'now' | '') => void } {
  const root = el('div', 'mg-dots');
  const items = Array.from({ length: n }, () => root.appendChild(el('i')));
  return { root, set: (i, s) => { items[i].className = s; } };
}

// ================================================================== QUIZ: Kecek
export function dialectGame(def: Def<'dialect'>, ctx: MgCtx): void {
  let i = 0, mistakes = 0;
  const prog = dots(def.rounds.length);
  const scene = el('div', 'quiz');
  ctx.stage.append(scene);
  const keyHandler = (e: KeyboardEvent) => {
    const n = Number(e.key);
    if (n >= 1 && n <= 4) (scene.querySelectorAll('.quiz-opt')[n - 1] as HTMLButtonElement | undefined)?.click();
    if (e.key === 'Enter') (scene.querySelector('.quiz-next') as HTMLButtonElement | null)?.click();
  };
  window.addEventListener('keydown', keyHandler);
  ctx.win.closed.then(() => window.removeEventListener('keydown', keyHandler));

  const round = () => {
    const r = def.rounds[i];
    prog.set(i, 'now');
    ctx.hud.innerHTML = '';
    ctx.hud.append(prog.root, el('span', 'lf-pill', `${i + 1} / ${def.rounds.length}`));
    scene.innerHTML = '';
    const sp = speakerOf(r.line.who, ctx.stateId);
    const talk = el('div', 'quiz-talk');
    const face = portrait(r.line.who, ctx.stateId);
    const bubble = el('div', 'quiz-bubble');
    bubble.innerHTML = `<div class="who"><span class="ink">${esc(sp.name || def.speakerLabel || 'Orang tempatan')}</span>${r.line.dialect ? '<span class="lf-pill tag-dialect">Loghat</span>' : ''}</div>
      <div class="line">“${esc(r.line.text)}”</div>`;
    talk.append(face, bubble);
    const q = el('div', 'quiz-q ink', esc(r.question));
    const opts = el('div', 'quiz-opts');
    const fb = el('div', 'quiz-fb');
    let wrongHere = 0;
    r.options.forEach((o, k) => {
      const b = el('button', 'quiz-opt');
      b.type = 'button';
      b.innerHTML = `<b>${'ABCD'[k]}</b><span>${esc(o)}</span>`;
      b.addEventListener('click', () => {
        if (opts.dataset.done || b.disabled) return;
        if (k === r.answer) {
          sfx('ok');
          opts.dataset.done = '1';
          b.classList.add('right');
          prog.set(i, wrongHere ? 'bad' : 'ok');
          face.classList.add('happy');
          fb.className = 'quiz-fb ok';
          fb.innerHTML = `<div class="ink">✔ Betul!</div><div>${esc(r.why)}</div>`;
          const learnt = el('div', 'quiz-words');
          for (const w of r.line.learn ?? []) {
            const word = STATES[ctx.stateId]?.kamus[w];
            if (ctx.progress.add(ctx.stateId, 'words', w)) toast('📖', `Kamus: ${word?.word ?? w}`);
            if (word) learnt.append(el('span', 'lf-pill gold', `📖 ${esc(word.word)} = ${esc(word.bm)}`));
          }
          if (learnt.childElementCount) fb.append(learnt);
          const last = i + 1 >= def.rounds.length;
          const next = slab(last ? 'SELESAI ▸' : 'SETERUSNYA ▸', 'go', () => {
            i++;
            if (!last) round();
            else ctx.finish(true, mistakes === 0 ? 'Sempurna! Kamu faham macam orang tempatan.' : 'Bagus! Makin lama, makin faham.', starsFor(mistakes, 0, 2));
          }, 'big quiz-next');
          fb.append(next);
          setTimeout(() => next.focus(), 50);
        } else {
          sfx('bad');
          mistakes++; wrongHere++;
          shake(b);
          b.classList.add('wrong');
          b.disabled = true;
          face.classList.remove('happy'); shake(face);
          fb.className = 'quiz-fb bad';
          fb.innerHTML = `<div class="ink">Hah? Bukan tu…</div><div>Petunjuk: ${esc(r.why)}</div>`;
        }
      });
      opts.append(b);
    });
    scene.append(talk, q, opts, fb);
  };
  round();
}

// ================================================================== COOKING: Dapur
const ICONS: [RegExp, string][] = [
  [/spageti/i, '🍝'], [/telang|bunga/i, '🌸'], [/tempoyak/i, '🟡'], [/patin|ikan|tongkol/i, '🐟'], [/ayam/i, '🍗'],
  [/telur/i, '🥚'], [/santan|kerisik/i, '🥥'], [/pandan|daun|ulam|kesum|serai/i, '🌿'], [/cili|sambal|budu/i, '🌶️'],
  [/bawang/i, '🧅'], [/buluh/i, '🎋'], [/bakar|api/i, '🔥'], [/kukus/i, '♨️'], [/rendam/i, '💧'], [/rebus|didih/i, '🫕'],
  [/tumis|goreng/i, '🍳'], [/kisar|tumbuk|kacau/i, '🥣'], [/potong|hiris|bersihkan/i, '🔪'], [/tuang/i, '🫗'],
  [/tekan|loyang/i, '🟩'], [/tutup/i, '🍃'], [/pusing/i, '🔄'], [/timun|acar/i, '🥒'], [/limau/i, '🍋'],
  [/beras|pulut|nasi/i, '🍚'], [/gula/i, '🍬'], [/garam/i, '🧂'], [/hidang|mangkuk/i, '🍽️'],
];
/** Icon from the keyword that appears first in the step ("Rendam bunga telang" → 💧). */
const iconFor = (s: string) => {
  let best = '🥄', at = Infinity;
  for (const [re, ic] of ICONS) { const m = re.exec(s); if (m && m.index < at) { at = m.index; best = ic; } }
  return best;
};

const POT_COLORS: [RegExp, string][] = [
  [/telang|biru/i, '#4C7BE0'], [/pandan|hijau|daun ubi/i, '#4FB06A'], [/kunyit|kari|tempoyak/i, '#F2B33A'],
  [/cili|sambal|rempah/i, '#D9482B'], [/santan|pulut|beras/i, '#F4EEDC'], [/ikan|ayam/i, '#E8C9A0'],
];

export function sequenceGame(def: Def<'sequence'>, ctx: MgCtx): void {
  const order = def.steps.map((s, k) => ({ s, k }));
  for (let a = order.length - 1; a > 0; a--) { const b = Math.floor(Math.random() * (a + 1)); [order[a], order[b]] = [order[b], order[a]]; }
  if (order.every((o, k) => o.k === k)) order.reverse();
  let next = 0, mistakes = 0, wrongHere = 0;
  const N = def.steps.length;

  const root = el('div', 'cook');
  // recipe timeline
  const line = el('div', 'cook-line');
  const slots = def.steps.map((_, k) => line.appendChild(el('div', 'cook-slot', `<span>${k + 1}</span>`)));
  // pot
  const potBox = el('div', 'cook-pot');
  potBox.innerHTML = `<div class="steam"><i></i><i></i><i></i></div>
    <svg viewBox="0 0 220 170" aria-hidden="true">
      <ellipse cx="110" cy="160" rx="92" ry="9" fill="rgba(0,0,0,.25)"/>
      <path d="M30 70 Q30 150 110 152 Q190 150 190 70 Z" fill="#3B3566" stroke="#160F2B" stroke-width="5"/>
      <clipPath id="potClip"><path d="M33 72 Q33 147 110 149 Q187 147 187 72 Z"/></clipPath>
      <g clip-path="url(#potClip)"><rect class="soup" x="20" y="150" width="180" height="90" fill="#F4EEDC"/>
        <g class="bubbles"><circle cx="70" cy="0" r="5"/><circle cx="120" cy="0" r="4"/><circle cx="150" cy="0" r="6"/></g></g>
      <rect x="20" y="62" width="180" height="14" rx="7" fill="#6E66B3" stroke="#160F2B" stroke-width="5"/>
      <rect x="6" y="80" width="26" height="12" rx="6" fill="#6E66B3" stroke="#160F2B" stroke-width="4"/>
      <rect x="188" y="80" width="26" height="12" rx="6" fill="#6E66B3" stroke="#160F2B" stroke-width="4"/>
      <path d="M40 70 Q40 120 70 140" stroke="rgba(255,255,255,.25)" stroke-width="8" fill="none" stroke-linecap="round"/>
    </svg>
    <div class="fire"><i></i><i></i><i></i></div>
    <div class="cook-say"></div>`;
  const say = potBox.querySelector('.cook-say') as HTMLDivElement;
  const soup = potBox.querySelector('.soup') as SVGRectElement;
  const bubbles = potBox.querySelector('.bubbles') as SVGGElement;
  // ingredient cards
  const shelf = el('div', 'cook-shelf');
  const cards: { b: HTMLButtonElement; k: number }[] = [];
  const status = () => {
    ctx.hud.innerHTML = `<span class="lf-pill">🍳 Langkah ${Math.min(next + 1, N)} / ${N}</span><span class="lf-pill">${esc(def.title)}</span>`;
  };
  const speak = (t: string, bad = false) => {
    say.textContent = t;
    say.className = `cook-say show ${bad ? 'bad' : ''}`;
  };
  const setSoup = () => {
    const lvl = next / N;
    const y = 150 - lvl * 72;
    soup.setAttribute('y', String(y));
    bubbles.setAttribute('transform', `translate(0 ${y + 6})`);
    const txt = def.steps.slice(0, next).join(' ');
    const col = [...POT_COLORS].reverse().find(([re]) => re.test(txt))?.[1];
    if (col) soup.setAttribute('fill', col);
    potBox.style.setProperty('--heat', String(0.3 + lvl * 0.7));
  };
  const finish = () => {
    potBox.classList.add('done');
    speak('Siap! Bau sedapnya sampai ke kampung sebelah!');
    sfx('win');
    setTimeout(() => ctx.finish(true, def.winText ?? 'Semua langkah betul. Masakan siap!', starsFor(mistakes, 0, 2)), 1100);
  };
  for (const o of order) {
    const b = el('button', 'cook-card');
    b.type = 'button';
    b.innerHTML = `<span class="ic">${iconFor(o.s)}</span><span class="tx">${esc(o.s)}</span>`;
    b.addEventListener('click', () => {
      if (b.disabled || potBox.classList.contains('done')) return;
      if (o.k === next) {
        sfx('splash');
        b.disabled = true;
        // fly into the pot
        const from = b.getBoundingClientRect(), to = potBox.getBoundingClientRect();
        const fly = el('div', 'cook-fly', iconFor(o.s));
        fly.style.left = `${from.left + 20}px`; fly.style.top = `${from.top + 10}px`;
        document.body.append(fly);
        requestAnimationFrame(() => {
          fly.style.transform = `translate(${to.left + to.width / 2 - from.left - 40}px, ${to.top + to.height * 0.35 - from.top - 10}px) scale(.6)`;
          fly.style.opacity = '0.2';
        });
        setTimeout(() => fly.remove(), 520);
        b.classList.add('used');
        slots[next].classList.add('filled');
        slots[next].innerHTML = `<span>${iconFor(o.s)}</span>`;
        next++; wrongHere = 0;
        for (const c of cards) c.b.classList.remove('hint');
        setTimeout(() => { setSoup(); potBox.classList.remove('plop'); void potBox.offsetWidth; potBox.classList.add('plop'); }, 380);
        speak(next === N ? '' : ['Bagus!', 'Ha, macam tu!', 'Sedap baunya!', 'Pandai!', 'Teruskan!'][next % 5]);
        status();
        if (next === N) setTimeout(finish, 450);
      } else {
        sfx('bad');
        mistakes++; wrongHere++;
        shake(b);
        speak(wrongHere >= 2 ? 'Psst… cuba kad yang bercahaya.' : 'Eh, belum lagi! Apa yang perlu dibuat dahulu?', true);
        if (wrongHere >= 2) cards.find((c) => c.k === next)?.b.classList.add('hint');
      }
    });
    cards.push({ b, k: o.k });
    shelf.append(b);
  }
  const top = el('div', 'cook-top');
  top.append(potBox, line);
  root.append(top, el('div', 'lf-section', '<span>Pilih langkah seterusnya</span>'), shelf);
  ctx.stage.append(root);
  status();
  setSoup();
  speak('Jom masak! Apa kita buat dulu?');
}

// ================================================================== WEAVING: Alat tenun
interface Loom { base: string; base2: string; thread: string[]; frame: string; label: string }
const LOOMS: Record<string, Loom> = {
  terengganu: { base: '#7A1530', base2: '#5E0F25', thread: ['#FFE07A', '#F2B829'], frame: '#8A5A33', label: 'benang emas' },
  sarawak: { base: '#5A2418', base2: '#43190F', thread: ['#F6E6C4', '#E0C894'], frame: '#6B4226', label: 'benang kapas' },
  kelantan: { base: '#F4E6C8', base2: '#E6D2A8', thread: ['#EE3D4F', '#C81E3A'], frame: '#4A7FC0', label: 'kertas warna' },
  pahang: { base: '#4B2A6B', base2: '#3A1F55', thread: ['#FFE07A', '#E6B422'], frame: '#8A5A33', label: 'benang sutera emas' },
  melaka: { base: '#1E1A2E', base2: '#151223', thread: ['#FF7AA8', '#7CC8FF', '#FFE07A', '#7BF5A6'], frame: '#8A5A33', label: 'manik' },
  johor: { base: '#D9B26A', base2: '#C49A50', thread: ['#5A3418', '#3E220E'], frame: '#7A5A2A', label: 'buluh gelap' },
};

export function patternGame(def: Def<'pattern'>, ctx: MgCtx): void {
  const loom = LOOMS[ctx.stateId] ?? LOOMS.terengganu;
  const rows = def.target.length, cols = def.target[0].length;
  const mid = Math.floor(cols / 2);
  const want = (r: number, c: number) => def.target[r][c] === '#';
  const cells: boolean[][] = Array.from({ length: rows }, () => Array(cols).fill(false));
  let peeks = 0, done = false;

  const root = el('div', 'loom');
  root.style.setProperty('--base', loom.base);
  root.style.setProperty('--base2', loom.base2);
  root.style.setProperty('--t1', loom.thread[0]);
  root.style.setProperty('--t2', loom.thread[1] ?? loom.thread[0]);
  root.style.setProperty('--frame', loom.frame);
  root.style.setProperty('--cols', String(cols));
  if (loom.thread.length > 2) root.classList.add('melaka-beads');

  const board = el('div', 'loom-board');
  const grid = el('div', 'loom-grid');
  const checks = el('div', 'loom-checks');
  const btns: HTMLDivElement[][] = [];
  const beadColor = (r: number, c: number) => loom.thread[(r + Math.abs(c - mid)) % loom.thread.length];
  for (let r = 0; r < rows; r++) {
    btns.push([]);
    for (let c = 0; c < cols; c++) {
      const d = el('div', `loom-cell ${c > mid ? 'mirror' : ''} ${c === mid ? 'axis' : ''}`);
      d.dataset.r = String(r); d.dataset.c = String(c);
      if (loom.thread.length > 2) d.style.setProperty('--bead', beadColor(r, c));
      btns[r].push(d);
      grid.append(d);
    }
    checks.append(el('i'));
  }
  board.append(el('div', 'loom-bar'), grid, checks, el('div', 'loom-bar bottom'));

  const status = () => {
    const okRows = def.target.map((_, r) => cells[r].every((v, c) => v === want(r, c)));
    okRows.forEach((ok, r) => checks.children[r].classList.toggle('ok', ok));
    const n = okRows.filter(Boolean).length;
    ctx.hud.innerHTML = `<span class="lf-pill">🧵 ${esc(def.motif)}</span><span class="lf-pill">Baris betul: ${n} / ${rows}</span>`;
    if (n === rows && !done) win();
  };
  const set = (r: number, c: number, v: boolean) => {
    if (done || c > mid || cells[r][c] === v) return;
    cells[r][c] = v; cells[r][cols - 1 - c] = v;
    btns[r][c].classList.toggle('on', v);
    btns[r][cols - 1 - c].classList.toggle('on', v);
    btns[r][c].classList.remove('pop'); void btns[r][c].offsetWidth; btns[r][c].classList.add('pop');
    sfx('click');
  };
  // drag to paint: the first cell decides whether this stroke fills or clears
  let paint: boolean | null = null;
  const cellAt = (x: number, y: number) => (document.elementFromPoint(x, y) as HTMLElement | null)?.closest('.loom-cell') as HTMLElement | null;
  grid.addEventListener('pointerdown', (e) => {
    const d = cellAt(e.clientX, e.clientY);
    if (!d || d.classList.contains('mirror')) return;
    e.preventDefault();
    const r = +d.dataset.r!, c = +d.dataset.c!;
    paint = !cells[r][c];
    set(r, c, paint);
    status();
  });
  const move = (e: PointerEvent) => {
    if (paint === null) return;
    const d = cellAt(e.clientX, e.clientY);
    if (!d || d.classList.contains('mirror')) return;
    set(+d.dataset.r!, +d.dataset.c!, paint);
    status();
  };
  const up = () => { paint = null; };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  ctx.win.closed.then(() => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); });

  // reference card + peek
  const ref = el('div', 'loom-ref');
  const mini = el('div', 'loom-mini');
  mini.style.setProperty('--cols', String(cols));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const d = el('i', want(r, c) ? 'on' : '');
    if (loom.thread.length > 2 && want(r, c)) d.style.background = beadColor(r, c);
    mini.append(d);
  }
  const peek = slab('👁 INTIP DI ALAT TENUN', 'info', () => {
    if (done) return;
    peeks++;
    grid.classList.add('peek');
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) btns[r][c].classList.toggle('ghost', want(r, c) && !cells[r][c]);
    setTimeout(() => grid.classList.remove('peek'), 1600);
  }, 'small');
  ref.append(el('div', 'lf-section', '<span>Contoh motif</span>'), mini, el('p', 'text-mid', esc(def.note ?? 'Corak tradisional selalunya simetri: kiri sama dengan kanan.')), peek,
    el('p', 'text-low', `Tekan atau seret di sebelah kiri garis tengah. Sebelah kanan jadi cermin. (${esc(loom.label)})`));

  const left = el('div', '', `<div class="lf-section"><span>${esc(def.boardLabel ?? 'Alat tenun')}</span></div>`);
  left.append(board);
  const wrap = el('div', 'loom-wrap');
  wrap.append(left, ref);
  root.append(wrap);
  ctx.stage.append(root);
  status();

  function win() {
    done = true;
    sfx('win');
    grid.classList.add('shine');
    setTimeout(() => {
      // reveal the woven cloth: the motif repeated like real fabric
      const cloth = el('div', 'loom-cloth');
      cloth.style.setProperty('--cols', String(cols * 3));
      for (let rr = 0; rr < rows * 2; rr++) for (let cc = 0; cc < cols * 3; cc++) {
        const r = rr % rows, c = cc % cols;
        const d = el('i', want(r, c) ? 'on' : '');
        if (loom.thread.length > 2 && want(r, c)) d.style.background = beadColor(r, c);
        cloth.append(d);
      }
      wrap.replaceChildren(cloth);
    }, 900);
    setTimeout(() => ctx.finish(true, def.winText ?? `Motif ${def.motif} kamu kemas dan seimbang!`, peeks === 0 ? 3 : peeks <= 2 ? 2 : 1), 2600);
  }
}
