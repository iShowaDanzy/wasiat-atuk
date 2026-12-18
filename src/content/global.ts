import type { Line, MapEntry, Speaker, StateDef } from './types';
import { JOHOR } from './johor';
import { KELANTAN } from './kelantan';
import { MELAKA } from './melaka';
import { PAHANG } from './pahang';
import { SARAWAK } from './sarawak';
import { TERENGGANU } from './terengganu';

/** Speakers that appear in every state. */
export const GLOBAL_SPEAKERS: Record<string, Speaker> = {
  narrator: { name: '', color: '#6E66B3', initial: '', role: '' },
  peguam: { name: 'Encik Rahman', color: '#4F7BEA', initial: 'R', role: 'Peguam' },
  atuk: { name: 'Atuk', color: '#FFB224', initial: 'A', role: 'Tok Ali' },
  long: { name: 'Sepupu Long', color: '#EE3D66', initial: 'L', role: 'Pesaing' },
  cucu: { name: 'Kamu', color: '#25C773', initial: 'K', role: 'Cucu' },
  misteri: { name: 'Pakcik Misteri', color: '#40397A', initial: '?', role: '???' },
};

const s = (who: string, text: string, en: string): Line => ({ who, text, en });

export const INTRO: Line[] = [
  s('narrator', 'Kuala Lumpur. Pejabat Rahman & Rakan-Rakan.', 'Kuala Lumpur. The office of Rahman & Partners.'),
  s('peguam', 'Baik, semua dah ada. Wasiat arwah... eh, maaf. Atuk kamu belum arwah lagi.', "Right, everyone's here. The will of the late... sorry. Your Atuk isn't late yet."),
  s('peguam', 'Atuk minta wasiat ini dibaca awal. Dia rakam video.', 'Atuk asked for this will to be read early. He recorded a video.'),
  s('atuk', 'Assalamualaikum cucu-cucu Atuk! Eh, kamera ni terbalik ke? ... Haa, okey dah.', 'Assalamualaikum, my grandchildren! Wait, is the camera upside down? ... Okay, there.'),
  s('atuk', 'Atuk ada sebidang tanah. Atuk nak bagi pada cucu yang betul-betul kenal Malaysia.', 'I own a piece of land. I want to give it to the grandchild who truly knows Malaysia.'),
  s('atuk', 'Bukan kenal password Wi-Fi je. Ya, Long, Atuk cakap pasal kamu.', "Not just the Wi-Fi password. Yes, Long, I'm talking about you."),
  s('long', 'Eh! Kenapa nama saya disebut?!', 'Hey! Why am I being named?!'),
  s('atuk', 'Dalam Buku Atuk ni ada 14 teka-teki, satu untuk setiap negeri. Jawab semua, dapat 14 kepingan geran tanah.', 'This journal holds 14 riddles, one for each state. Answer them all to get the 14 pieces of the land deed.'),
  s('atuk', 'Jawapan dia tak ada dalam Google. Kena pergi sendiri, jumpa orang, rasa sendiri.', "The answers aren't on Google. You have to go, meet people, taste it yourself."),
  s('long', 'Senang je. Aku tanya AI. Esok siap.', 'Easy. I will ask AI. Done by tomorrow.'),
  s('atuk', 'Mula dengan Terengganu. Kancil Atuk ada kat bawah. Kunci bawah pasu bunga.', 'Start with Terengganu. My Kancil is downstairs. The key is under the flower pot.'),
  s('peguam', 'Ini Buku Atuk. Tekan negeri pada peta untuk ke sana.', "Here is Atuk's journal. Tap a state on the map to go there."),
];

/** Playable states. Add a new StateDef here and flip `playable` in MAP_ENTRIES. */
export const STATES: Record<string, StateDef> = {
  terengganu: TERENGGANU,
  sarawak: SARAWAK,
  kelantan: KELANTAN,
  pahang: PAHANG,
  melaka: MELAKA,
  johor: JOHOR,
};

export const REGION_COLORS: Record<string, string> = {
  'Utara': '#FFB54D',
  'Pantai Timur': '#5DEBDB',
  'Tengah': '#86AEFF',
  'Selatan': '#FF9ACD',
  'Borneo': '#CF9BFF',
};

export const MAP_ENTRIES: MapEntry[] = [
  { id: 'perlis', name: 'Perlis', tagline: 'Indera Kayangan', region: 'Utara', playable: false, label: [100.25, 6.55] },
  { id: 'kedah', name: 'Kedah', tagline: 'Jelapang Padi', region: 'Utara', playable: false, label: [100.65, 5.95] },
  { id: 'penang', name: 'Pulau Pinang', tagline: 'Pulau Mutiara', region: 'Utara', playable: false, label: [99.85, 5.42] },
  { id: 'perak', name: 'Perak', tagline: 'Negeri Bertuah', region: 'Utara', playable: false, label: [101.0, 4.7] },
  { id: 'kelantan', name: 'Kelantan', tagline: 'Serambi Mekah', region: 'Pantai Timur', playable: true, label: [101.85, 5.6] },
  { id: 'terengganu', name: 'Terengganu', tagline: 'Ganu Kite', region: 'Pantai Timur', playable: true, label: [102.95, 4.95] },
  { id: 'pahang', name: 'Pahang', tagline: 'Negeri Hijau', region: 'Pantai Timur', playable: true, label: [102.6, 3.75] },
  { id: 'selangor', name: 'Selangor', tagline: 'Darul Ehsan', region: 'Tengah', playable: false, label: [101.15, 3.55] },
  { id: 'kl', name: 'Kuala Lumpur', tagline: 'Kota Rojak', region: 'Tengah', playable: false, label: [101.69, 3.14] },
  { id: 'n9', name: 'Negeri Sembilan', tagline: 'Adat Perpatih', region: 'Selatan', playable: false, label: [102.15, 2.78] },
  { id: 'melaka', name: 'Melaka', tagline: 'Negeri Bersejarah', region: 'Selatan', playable: true, label: [102.28, 2.3] },
  { id: 'johor', name: 'Johor', tagline: 'Darul Takzim', region: 'Selatan', playable: true, label: [103.35, 2.0] },
  { id: 'sarawak', name: 'Sarawak', tagline: 'Bumi Kenyalang', region: 'Borneo', playable: true, label: [112.6, 2.3] },
  { id: 'sabah', name: 'Sabah', tagline: 'Negeri di Bawah Bayu', region: 'Borneo', playable: false, label: [116.9, 5.4] },
];

// ---------------------------------------------------------------- map shapes
// Simplified lon/lat outlines built from shared border nodes so neighbours
// meet without gaps. Stylized for a game map; not survey-accurate.
const N: Record<string, [number, number]> = {
  // west coast, north to south
  P1: [100.13, 6.70], P2: [100.13, 6.40], K1: [100.33, 6.05], K2: [100.36, 5.62], K3: [100.37, 5.57],
  PN1: [100.36, 5.33], K4: [100.39, 5.13], PR1: [100.55, 4.85], PR2: [100.6, 4.25], PR3: [100.86, 3.85],
  SL1: [101.25, 3.35], SL2: [101.36, 2.97], SL3: [101.70, 2.62], N1: [101.83, 2.46], N2: [101.99, 2.41],
  M1: [102.24, 2.2], M2: [102.52, 2.06], J1: [102.95, 1.80], J2: [103.42, 1.30], J3: [103.75, 1.45],
  J4: [104.10, 1.38], J5: [104.27, 1.62], J6: [103.84, 2.45], J7: [103.60, 2.66],
  // east coast, south to north
  PH1: [103.42, 3.48], PH2: [103.34, 3.82], T1: [103.44, 4.18], T2: [103.42, 4.75], T3: [103.13, 5.33],
  T4: [102.52, 5.88], KN1: [102.24, 6.18], KN2: [102.08, 6.24],
  // Thai border, east to west
  B1: [101.95, 5.98], B2: [101.70, 5.76], B3: [101.33, 5.80], B4: [100.92, 5.95], B5: [100.55, 6.45], B6: [100.32, 6.62],
  // interior junctions
  I1: [100.33, 6.38], I2: [100.95, 5.45], I3: [100.60, 5.12], I4: [100.55, 5.45], I5: [101.45, 5.30],
  I6: [101.45, 4.65], I7: [101.40, 4.20], I8: [101.56, 3.72], I9: [102.10, 4.62], I10: [102.45, 4.80],
  I11: [102.50, 5.35], I12: [102.85, 4.40], I13: [103.20, 3.98], I14: [101.80, 3.25], I15: [101.95, 2.98],
  I16: [102.45, 2.95], I17: [102.70, 2.72], I18: [103.15, 2.62], I19: [101.85, 2.75], I20: [102.55, 2.45],
  I21: [102.20, 2.55],
};
const poly = (...ids: string[]) => ids.map((id) => N[id]);

/** Borneo is drawn shifted west so the map fits one screen (like school maps). */
export const BORNEO_SHIFT = -5.2;

export const STATE_SHAPES: Record<string, [number, number][][]> = {
  perlis: [poly('P1', 'B6', 'I1', 'P2')],
  kedah: [poly('P2', 'I1', 'B6', 'B5', 'B4', 'I2', 'I3', 'I4', 'K3', 'K2', 'K1')],
  penang: [
    poly('K3', 'I4', 'I3', 'K4', 'PN1'),
    [[100.19, 5.46], [100.31, 5.47], [100.34, 5.34], [100.29, 5.26], [100.19, 5.30]],
  ],
  perak: [poly('K4', 'I3', 'I2', 'B4', 'B3', 'I5', 'I6', 'I7', 'I8', 'PR3', 'PR2', 'PR1')],
  kelantan: [poly('KN2', 'B1', 'B2', 'B3', 'I5', 'I6', 'I9', 'I10', 'I11', 'T4', 'KN1')],
  terengganu: [poly('T4', 'I11', 'I10', 'I12', 'I13', 'T1', 'T2', 'T3')],
  pahang: [poly('I6', 'I7', 'I8', 'I14', 'I15', 'I16', 'I17', 'I18', 'J7', 'PH1', 'PH2', 'T1', 'I13', 'I12', 'I10', 'I9')],
  selangor: [poly('PR3', 'I8', 'I14', 'I15', 'I19', 'SL3', 'SL2', 'SL1')],
  n9: [poly('SL3', 'I19', 'I15', 'I16', 'I17', 'I20', 'I21', 'N2', 'N1')],
  melaka: [poly('N2', 'I21', 'I20', 'M2', 'M1')],
  johor: [poly('M2', 'I20', 'I17', 'I18', 'J7', 'J6', 'J5', 'J4', 'J3', 'J2', 'J1')],
  sarawak: [[
    [109.65, 1.95], [110.35, 1.72], [111.0, 1.65], [111.4, 2.35], [111.9, 2.85], [112.6, 2.95],
    [113.03, 3.17], [113.6, 3.85], [113.99, 4.40], [114.10, 4.60], [114.30, 4.25], [114.75, 4.12],
    [114.85, 4.80], [115.30, 4.88], [115.55, 4.95], [115.65, 4.20], [115.20, 3.40], [114.60, 2.30],
    [113.70, 1.30], [112.60, 1.40], [111.80, 0.95], [110.90, 0.88], [110.30, 1.05], [109.80, 1.45],
  ]],
  sabah: [[
    [115.55, 4.95], [116.07, 5.98], [116.55, 6.60], [116.85, 7.0], [117.25, 6.75], [117.70, 6.35],
    [118.10, 5.85], [118.70, 5.70], [119.27, 5.36], [118.33, 5.03], [118.62, 4.48], [117.89, 4.24],
    [117.60, 4.17], [116.50, 4.33], [115.90, 4.35], [115.65, 4.20],
  ]],
};
