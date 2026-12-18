import { FLAGS, tileColor } from '../content/flags';
import { BORNEO_SHIFT, MAP_ENTRIES, STATE_SHAPES } from '../content/global';
import type { StateDef } from '../content/types';
import type { Progress } from '../game/Progress';
import { el, esc, openWindow, sfx, slab, type Win } from './dom';

export type JournalTab = 'map' | 'page' | 'quests' | 'kamus' | 'koleksi' | 'riddle' | 'settings';

export interface JournalCtx {
  progress: Progress;
  state: StateDef;           // the state the journal pages show
  inState: boolean;          // true while walking around a state
  onBackToMap: () => void;
  onRiddleSolved: () => Promise<void>;
  onSettingsChanged: () => void;
}

const TABS: { id: JournalTab; label: string; icon: string }[] = [
  { id: 'map', label: 'Peta', icon: '🧭' },
  { id: 'page', label: 'Jurnal', icon: '📖' },
  { id: 'quests', label: 'Misi', icon: '✅' },
  { id: 'kamus', label: 'Kamus', icon: '💬' },
  { id: 'koleksi', label: 'Koleksi', icon: '🎴' },
  { id: 'riddle', label: 'Teka-Teki', icon: '❓' },
  { id: 'settings', label: 'Tetapan', icon: '⚙️' },
];

export function completion(progress: Progress, state: StateDef): number {
  const p = progress.state(state.id);
  return p.tasks.filter((t) => state.tasks.some((x) => x.id === t)).length / state.tasks.length;
}

export function openJournal(ctx: JournalCtx, tab: JournalTab = 'map'): Win {
  const win = openWindow({ title: 'Buku Atuk', icon: '📔', theme: 'tangerine', flag: ctx.state.id, width: 1060 });
  const wrap = el('div', 'journal');
  const tabs = el('div', 'tabs');
  const page = el('div', 'page');
  wrap.append(tabs, page);
  win.body.append(wrap);

  const show = (id: JournalTab) => {
    tab = id;
    tabs.querySelectorAll('.slab').forEach((b) => b.classList.toggle('active', (b as HTMLElement).dataset.tab === id));
    page.innerHTML = '';
    page.append(RENDER[id](ctx, win, show));
  };
  for (const t of TABS) {
    const b = slab(`${t.icon} ${t.label}`, 'neutral', () => show(t.id), 'small');
    b.dataset.tab = t.id;
    if (t.id === 'riddle' && riddleReady(ctx)) b.append(el('span', 'badge', '!'));
    tabs.append(b);
  }
  show(tab);
  return win;
}

export function riddleReady(ctx: { progress: Progress; state: StateDef }): boolean {
  const p = ctx.progress.state(ctx.state.id);
  return ctx.state.riddle.requires.every((t) => p.tasks.includes(t)) && !p.tasks.includes('riddle');
}

type Render = (ctx: JournalCtx, win: Win, show: (t: JournalTab) => void) => HTMLElement;

// ------------------------------------------------------------------ map
export function mapSvg(progress: Progress, highlight?: string): string {
  const X = (lon: number) => (lon - 99.8) * 60;
  const Y = (lat: number) => (7.5 - lat) * 60;
  let paths = '';
  for (const [id, rings] of Object.entries(STATE_SHAPES)) {
    const entry = MAP_ENTRIES.find((e) => e.id === id)!;
    const shift = entry.region === 'Borneo' ? BORNEO_SHIFT : 0;
    const fill = tileColor(id, entry.playable);
    const d = rings.map((r) => 'M' + r.map(([lo, la]) => `${X(lo + shift).toFixed(1)},${Y(la).toFixed(1)}`).join('L') + 'Z').join('');
    const stroke = id === highlight ? '#FF7B22' : '#4A2E12';
    paths += `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${id === highlight ? 4 : 2}" stroke-linejoin="round"/>`;
  }
  let pins = '';
  for (const e of MAP_ENTRIES) {
    const shift = e.region === 'Borneo' ? BORNEO_SHIFT : 0;
    const x = X(e.label[0] + shift), y = Y(e.label[1]);
    const done = progress.state(e.id).tasks.includes('riddle');
    const fw = e.playable ? 34 : 26, fh = fw / 2;
    const flag = FLAGS[e.id] ? `<rect x="${-fw / 2 - 2}" y="${-fh - 4}" width="${fw + 4}" height="${fh + 4}" rx="3" fill="#160F2B"/><image href="${FLAGS[e.id].file}" x="${-fw / 2}" y="${-fh - 2}" width="${fw}" height="${fh}" preserveAspectRatio="none"${e.playable ? '' : ' opacity=".7"'}/>` : '';
    const mark = done ? `<text x="${fw / 2 + 2}" y="${-fh}" font-size="18" fill="#FFB224" stroke="#4A2E12" stroke-width="3" paint-order="stroke">★</text>` : e.playable ? '' : `<text x="${fw / 2 - 4}" y="0" font-size="12">🔒</text>`;
    pins += `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})">${flag}${mark}`
      + `<text text-anchor="middle" y="18" font-family="Fredoka, sans-serif" font-weight="600" font-size="15" fill="#4A2E12" stroke="#F6E7C8" stroke-width="4" paint-order="stroke">${esc(e.name)}</text></g>`;
  }
  return `<svg viewBox="0 0 930 420" preserveAspectRatio="xMidYMid meet">${paths}${pins}</svg>`;
}

const renderMap: Render = (ctx) => {
  const box = el('div');
  const parch = el('div', 'parchment mini-map');
  parch.innerHTML = mapSvg(ctx.progress, ctx.state.id);
  const pieces = ctx.progress.deedPieces();
  const foot = el('div');
  foot.style.cssText = 'display:flex;gap:14px;align-items:center;margin-top:14px;flex-wrap:wrap';
  const bar = el('div', 'lf-progress');
  bar.style.flex = '1';
  bar.style.minWidth = '200px';
  bar.innerHTML = `<i style="width:${(pieces / 14) * 100}%"></i><b class="ink">Geran Atuk: ${pieces} / 14</b>`;
  foot.append(bar);
  if (ctx.inState) foot.append(slab('🗺️ KEMBALI KE PETA', 'go', () => ctx.onBackToMap()));
  box.append(parch, foot);
  return box;
};

// ------------------------------------------------------------------ state page
const renderPage: Render = (ctx) => {
  const s = ctx.state;
  const p = ctx.progress.state(s.id);
  const pct = Math.round(completion(ctx.progress, s) * 100);
  const page = el('div', 'parchment');
  page.style.cssText = 'position:relative;padding:22px 24px;display:grid;gap:14px';
  page.innerHTML = `
    ${pct === 100 ? '<div class="stamp">100%<br><small style="font-size:14px">SELESAI ✔</small></div>' : ''}
    <div><div style="font-family:var(--display);font-size:38px;line-height:1">${esc(s.name)}</div>
      <div style="font-family:var(--display);font-size:20px;color:#9A1838">"${esc(s.tagline)}" · ${esc(s.region)}</div></div>
    <div><b style="font-family:var(--display);font-size:19px">Tentang negeri ini</b><p style="margin:4px 0;font-size:16px;line-height:1.45">${esc(s.about)}</p>
      <p style="margin:0;font-size:14px;opacity:.7">${esc(s.aboutEn)}</p></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px">
      <div><b style="font-family:var(--display);font-size:19px">Aktiviti</b>
        ${s.tasks.map((t) => `<div class="task ${p.tasks.includes(t.id) ? 'done' : ''}"><div class="tick">${p.tasks.includes(t.id) ? '✔' : ''}</div><span>${esc(t.label)}${t.main ? '' : ' <i>(pilihan)</i>'}</span></div>`).join('')}
      </div>
      <div><b style="font-family:var(--display);font-size:19px">Ganjaran</b>
        ${s.items.map((i) => `<div class="task ${p.items.includes(i.id) ? 'done' : ''}"><div class="tick">${p.items.includes(i.id) ? i.glyph : '?'}</div><span>${p.items.includes(i.id) ? esc(i.title) : '???'}</span></div>`).join('')}
        <div style="margin-top:12px;padding:12px;border-radius:12px;background:rgba(255,210,74,.35);border:2.5px solid #4A2E12">
          <b style="font-family:var(--display)">💡 Fakta Menarik!</b><div style="font-size:15px;margin-top:4px;line-height:1.4">${esc(s.funFact)}</div></div>
      </div>
    </div>
    <div class="lf-progress"><i style="width:${pct}%"></i><b class="ink">${pct}% selesai</b></div>`;
  return page;
};

// ------------------------------------------------------------------ quests
const renderQuests: Render = (ctx) => {
  const s = ctx.state;
  const p = ctx.progress.state(s.id);
  const box = el('div', 'parchment');
  box.style.padding = '18px 22px';
  const next = s.tasks.find((t) => !p.tasks.includes(t.id) && t.main);
  box.innerHTML = `<div style="font-family:var(--display);font-size:26px">Misi: ${esc(s.name)}</div>
    <p style="margin:4px 0 10px">${p.flags.includes(s.start.flag) ? (next ? `Seterusnya: <b>${esc(next.label)}</b>` : 'Semua misi utama selesai!') : `<b>${esc(s.start.hint)}</b> dahulu.`}</p>
    ${s.tasks.map((t) => `<div class="task ${p.tasks.includes(t.id) ? 'done' : ''}"><div class="tick">${p.tasks.includes(t.id) ? '✔' : ''}</div><span>${esc(t.label)} ${t.main ? '' : '<i>(pilihan)</i>'}</span></div>`).join('')}`;
  return box;
};

// ------------------------------------------------------------------ kamus
const renderKamus: Render = (ctx) => {
  const s = ctx.state;
  const p = ctx.progress.state(s.id);
  const box = el('div', 'parchment');
  box.style.padding = '18px 22px';
  const known = Object.entries(s.kamus).filter(([k]) => p.words.includes(k));
  const unknown = Object.keys(s.kamus).length - known.length;
  box.innerHTML = `<div style="font-family:var(--display);font-size:26px">Kamus Loghat ${esc(s.name)}</div>
    <p style="margin:4px 0 12px">Perkataan baru masuk sini bila kamu dengar dalam perbualan. <b>${known.length}</b> dijumpai, <b>${unknown}</b> lagi tersembunyi.</p>
    <div class="kamus-row" style="font-family:var(--display)"><span>Loghat</span><span>Bahasa Melayu</span><span>English</span></div>
    ${known.map(([, w]) => `<div class="kamus-row"><b>${esc(w.word)}</b><span>${esc(w.bm)}${w.note ? `<br><small style="opacity:.7">${esc(w.note)}</small>` : ''}</span><span>${esc(w.en)}</span></div>`).join('')}
    ${known.length === 0 ? '<p style="opacity:.7">Belum ada. Pergi berbual dengan orang tempatan!</p>' : ''}`;
  return box;
};

// ------------------------------------------------------------------ koleksi
const renderKoleksi: Render = (ctx) => {
  const s = ctx.state;
  const p = ctx.progress.state(s.id);
  const box = el('div');
  const detail = el('div', 'lf-card');
  detail.style.cssText = 'margin-bottom:14px;display:none';
  box.append(el('div', 'lf-section', `<span>Kad Ilmu ${esc(s.name)} (${p.cards.length}/${s.cards.length})</span>`));
  box.append(detail);
  const grid = el('div', 'grid-cards');
  for (const c of s.cards) {
    const has = p.cards.includes(c.id);
    const card = el('div', `lf-card kcard ${has ? '' : 'locked'}`);
    card.innerHTML = `<div class="glyph" style="background:${has ? c.color : 'var(--dusk-sunken)'}">${has ? c.glyph : '🔒'}</div>
      <span class="lf-pill">${esc(c.cat)}</span><div class="t">${has ? esc(c.title) : '???'}</div>`;
    if (has) card.addEventListener('click', () => {
      sfx('click');
      detail.style.display = 'block';
      detail.innerHTML = `<div style="display:flex;gap:14px;align-items:flex-start"><div class="glyph" style="width:64px;height:64px;font-size:38px;display:grid;place-items:center;border-radius:16px;border:3px solid var(--ink);background:${c.color}">${c.glyph}</div>
        <div><div class="ink" style="font-size:24px">${esc(c.title)}</div><div style="font-size:16px;margin-top:4px;line-height:1.45">${esc(c.bm)}</div>
        <div class="text-low" style="font-size:14px;margin-top:6px">${esc(c.en)}</div></div></div>`;
    });
    grid.append(card);
  }
  box.append(grid);
  box.append(el('div', 'lf-section', '<span>Barang</span>'));
  const items = el('div', 'grid-cards');
  for (const i of s.items) {
    const has = p.items.includes(i.id);
    items.append(el('div', `lf-card kcard ${has ? '' : 'locked'}`, `<div class="glyph" style="background:var(--dusk-sunken)">${has ? i.glyph : '🔒'}</div><div class="t">${has ? esc(i.title) : '???'}</div><div class="text-low" style="font-size:14px">${has ? esc(i.bm) : ''}</div>`));
  }
  box.append(items);
  return box;
};

// ------------------------------------------------------------------ riddle
const renderRiddle: Render = (ctx, win) => {
  const s = ctx.state;
  const p = ctx.progress.state(s.id);
  const box = el('div');
  const solved = p.tasks.includes('riddle');
  const ready = s.riddle.requires.every((t) => p.tasks.includes(t));
  const parch = el('div', 'parchment pantun');
  parch.innerHTML = `<div style="font-size:15px;font-family:var(--body);opacity:.75;margin-bottom:6px">Teka-teki Atuk untuk ${esc(s.name)}:</div>
    ${s.riddle.pantun.map((l) => esc(l)).join('<br>')}
    <div style="font-size:14px;font-family:var(--body);opacity:.65;margin-top:8px">${esc(s.riddle.en)}</div>`;
  box.append(parch);

  const deed = el('div', 'lf-card');
  deed.style.marginTop = '14px';
  const pieces = ctx.progress.deedPieces();
  deed.innerHTML = `<div class="ink" style="font-size:19px;margin-bottom:8px">Kepingan Geran Tanah: ${pieces} / 14</div><div class="deed">${Array.from({ length: 14 }, (_, i) => `<i class="${i < pieces ? 'got' : ''}"></i>`).join('')}</div>`;

  if (solved) {
    box.append(el('div', 'feedback ok', `Dah dijawab! Jawapan: ${esc(s.cards.find((c) => c.id === s.riddle.answer)?.title ?? '')}`));
  } else if (!ready) {
    box.append(el('p', 'text-mid', '🔒 Belum boleh jawab. Selesaikan misi utama dahulu, jawapannya ada pada kad yang kamu kumpul.'));
  } else {
    box.append(el('p', 'text-mid', 'Pilih kad yang menjawab teka-teki ini:'));
    const fb = el('div', 'feedback');
    const answers = el('div', 'answers');
    const options = [
      ...s.cards.map((c) => ({ id: c.id, title: c.title, glyph: c.glyph, has: p.cards.includes(c.id) })),
      ...s.decoys.map((d) => ({ id: d.id, title: `${d.title} (${d.from})`, glyph: d.glyph, has: true })),
    ].sort((a, b) => a.title.localeCompare(b.title));
    for (const o of options) {
      const b = slab(`${o.has ? o.glyph : '🔒'} ${o.has ? esc(o.title) : '???'}`, o.has ? 'neutral' : 'locked', async () => {
        if (o.id === s.riddle.answer) {
          sfx('win');
          b.classList.replace('neutral', 'go');
          fb.className = 'feedback ok';
          fb.textContent = 'BETUL! Kepingan geran ditemui!';
          setTimeout(async () => { win.close(); await win.closed; await ctx.onRiddleSolved(); }, 700);
        } else {
          sfx('bad');
          b.classList.add('shake');
          setTimeout(() => b.classList.remove('shake'), 260);
          fb.className = 'feedback bad';
          const decoy = s.decoys.find((d) => d.id === o.id);
          fb.textContent = decoy
            ? `Bukan ${decoy.title}! Itu dari ${decoy.from}. Baca pantun sekali lagi.`
            : `Bukan yang ini. ${s.riddle.hint}`;
        }
      });
      answers.append(b);
    }
    box.append(answers, fb);
  }
  box.append(deed);
  return box;
};

// ------------------------------------------------------------------ settings
const renderSettings: Render = (ctx) => {
  const box = el('div');
  const s = ctx.progress.data.settings;
  const row = (icon: string, label: string, desc: string, key: 'translate' | 'sound' | 'reducedMotion') => {
    const r = el('div', 'lf-card setting-row');
    const t = el('button', `lf-toggle ${s[key] ? 'on' : ''}`);
    t.setAttribute('aria-label', label);
    r.innerHTML = `<div style="font-size:28px">${icon}</div><div class="lbl"><b class="ink">${esc(label)}</b><span class="text-mid" style="font-size:15px">${esc(desc)}</span></div>`;
    r.append(t);
    r.addEventListener('click', () => {
      s[key] = !s[key];
      t.classList.toggle('on', s[key]);
      sfx('click');
      ctx.progress.save();
      ctx.onSettingsChanged();
    });
    return r;
  };
  box.append(
    row('💬', 'Terjemah', 'Tunjuk sari kata BM baku dan English di bawah loghat.', 'translate'),
    row('🔊', 'Bunyi', 'Kesan bunyi dan ombak.', 'sound'),
    row('🌀', 'Kurangkan Gerakan', 'Matikan animasi pop dan goyang.', 'reducedMotion'),
  );
  const reset = slab('🗑️ MULA SEMULA', 'danger', () => {
    if (reset.dataset.armed) { ctx.progress.reset(); location.reload(); return; }
    reset.dataset.armed = '1';
    reset.textContent = 'TEKAN LAGI UNTUK PADAM';
    setTimeout(() => { delete reset.dataset.armed; reset.textContent = '🗑️ MULA SEMULA'; }, 3000);
  }, 'small');
  const foot = el('div');
  foot.style.marginTop = '10px';
  foot.append(reset);
  box.append(foot);
  return box;
};

const RENDER: Record<JournalTab, Render> = {
  map: renderMap, page: renderPage, quests: renderQuests, kamus: renderKamus,
  koleksi: renderKoleksi, riddle: renderRiddle, settings: renderSettings,
};
