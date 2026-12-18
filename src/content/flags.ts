// State flags and the UI colours drawn from them. Header colour = the flag's
// main colour in a brighter "candy" gradient; accent = its second colour;
// stripes = the flag's colours in order, used as a ribbon under headers.
// Flag images in public/flags/ (sent by danzy, 2026-11-21).

export interface FlagTheme {
  file: string;
  hdr: [string, string];
  accent: [string, string];
  stripes: string[];
  /** map tile colour */
  tile: string;
  /** light header: title text keeps its ink outline, so it still reads */
  light?: boolean;
}

const base = import.meta.env.BASE_URL;
const f = (name: string) => `${base}flags/${name}`;

export const FLAGS: Record<string, FlagTheme> = {
  perlis:     { file: f('perlis.svg'),     hdr: ['#FFE45C', '#F5BE12'], accent: ['#5C8BE0', '#1F4FB0'], stripes: ['#FCD116', '#002B7F'], tile: '#FFD84A', light: true },
  kedah:      { file: f('kedah.webp'),     hdr: ['#FF6B6B', '#D7141A'], accent: ['#FFF07A', '#FFD600'], stripes: ['#D7141A', '#FFE600', '#3BA12A'], tile: '#F0545A' },
  penang:     { file: f('penang.png'),     hdr: ['#86B6F2', '#3A78D0'], accent: ['#FFF57A', '#EFD900'], stripes: ['#3A78D0', '#FFFFFF', '#FFF200'], tile: '#6FA3E8' },
  perak:      { file: f('perak.svg'),      hdr: ['#FFE55E', '#F2BF1A'], accent: ['#6A6A78', '#2A2A33'], stripes: ['#FFFFFF', '#FCD116', '#1A1A1A'], tile: '#F7D348', light: true },
  kelantan:   { file: f('kelantan.png'),   hdr: ['#FF5C5C', '#C90000'], accent: ['#FFFFFF', '#E2DDF5'], stripes: ['#C90000', '#FFFFFF', '#C90000'], tile: '#E84848' },
  terengganu: { file: f('terengganu.png'), hdr: ['#6E6E86', '#25252F'], accent: ['#FFFFFF', '#D9D6E8'], stripes: ['#FFFFFF', '#141414', '#FFFFFF'], tile: '#55556A' },
  pahang:     { file: f('pahang.svg'),     hdr: ['#FFFFFF', '#C4C1D6'], accent: ['#5E5E6C', '#1F1F27'], stripes: ['#FFFFFF', '#141414'], tile: '#C9C6D6', light: true },
  selangor:   { file: f('selangor.webp'),  hdr: ['#FF6168', '#D3222A'], accent: ['#FFD65C', '#FDB913'], stripes: ['#D3222A', '#FDB913', '#D3222A', '#FDB913'], tile: '#EE5359' },
  kl:         { file: f('kl.svg'),         hdr: ['#4C82CF', '#00356A'], accent: ['#FFE45C', '#FFD100'], stripes: ['#DC241F', '#FFFFFF', '#00356A', '#FFD100'], tile: '#3F72BC' },
  n9:         { file: f('n9.svg'),         hdr: ['#FFE24D', '#FFC400'], accent: ['#FF5C57', '#DC241F'], stripes: ['#FFD100', '#DC241F', '#141414'], tile: '#FFD13A', light: true },
  melaka:     { file: f('melaka.svg'),     hdr: ['#FF5A5A', '#C30000'], accent: ['#4C7BD6', '#002B7F'], stripes: ['#C30000', '#FFFFFF', '#002B7F', '#FCD116'], tile: '#E34B4B' },
  johor:      { file: f('johor.webp'),     hdr: ['#4C7AD8', '#00287F'], accent: ['#FF5A6A', '#CF1126'], stripes: ['#CF1126', '#FFFFFF', '#00287F'], tile: '#3D68C4' },
  sarawak:    { file: f('sarawak.webp'),   hdr: ['#FFE266', '#F7C600'], accent: ['#FF5A6A', '#CE1126'], stripes: ['#FCD116', '#CE1126', '#141414'], tile: '#FFD43C', light: true },
  sabah:      { file: f('sabah.png'),      hdr: ['#9AD8FF', '#3D8FE0'], accent: ['#FF6A63', '#E8332B'], stripes: ['#7DC9FF', '#003F87', '#0081CC', '#FFFFFF', '#E8332B'], tile: '#74BDF2' },
};

/** Flag colours in order as a horizontal ribbon. */
export function stripeGradient(cols: string[]): string {
  const n = cols.length;
  return `linear-gradient(90deg, ${cols.map((c, i) => `${c} ${(i / n) * 100}% ${((i + 1) / n) * 100}%`).join(', ')})`;
}

/** Set the state's colours as CSS custom properties on an element. */
export function applyFlagTheme(node: HTMLElement, id: string | null): void {
  const t = id ? FLAGS[id] : undefined;
  const props = ['--theme', '--accent', '--stripes', '--band', '--flag-url', '--flag-hdr'];
  if (!t) { for (const p of props) node.style.removeProperty(p); node.classList.remove('flagged', 'flag-light'); return; }
  node.style.setProperty('--theme', `linear-gradient(${t.hdr[0]}, ${t.hdr[1]})`);
  node.style.setProperty('--flag-hdr', t.hdr[1]);
  node.style.setProperty('--accent', `linear-gradient(${t.accent[0]}, ${t.accent[1]})`);
  node.style.setProperty('--stripes', stripeGradient(t.stripes));
  node.style.setProperty('--band', hexA(t.hdr[1], 0.07));
  node.style.setProperty('--flag-url', `url("${t.file}")`);
  node.classList.add('flagged');
  node.classList.toggle('flag-light', !!t.light);
}

function hexA(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

/** Map tile colour: the flag's main colour, muted toward sand while locked. */
export function tileColor(id: string, playable: boolean): string {
  const t = FLAGS[id]?.tile ?? '#D9C79C';
  return playable ? t : mixHex(t, '#D9C79C', 0.55);
}

function mixHex(a: string, b: string, k: number): string {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
}
