// Wasiat Atuk: SARAWAK. Built from the same StateDef template as terengganu.ts.
// Bahasa Sarawak and Iban lines are FIRST DRAFTS: have them checked by Sarawakian
// (Iban and Sarawak Malay) speakers before release. Longhouse and Gawai content
// should be reviewed by members of the Iban community (DESIGN.md section 13).
import type { Card, Line, StateDef, Word } from './types';
import { LONG_LOOK } from './looks';

const d = (who: string, text: string, bm: string, en: string, learn?: string[]): Line =>
  ({ who, text, bm, en, dialect: true, learn });
const s = (who: string, text: string, en: string): Line => ({ who, text, en });

// ---------------------------------------------------------------- dialect
const KAMUS: Record<string, Word> = {
  kamek: { word: 'kamek', bm: 'saya', en: 'I / me', note: 'Bahasa Sarawak' },
  kitak: { word: 'kitak', bm: 'kamu', en: 'you', note: 'Bahasa Sarawak' },
  sik: { word: 'sik', bm: 'tidak / tak', en: 'not', note: 'Bahasa Sarawak' },
  tok: { word: 'tok', bm: 'ini', en: 'this', note: 'Bahasa Sarawak' },
  sitok: { word: 'sitok', bm: 'sini', en: 'here', note: 'Bahasa Sarawak' },
  mok: { word: 'mok', bm: 'nak / mahu', en: 'want', note: 'Bahasa Sarawak' },
  nyaman: { word: 'nyaman', bm: 'sedap', en: 'tasty', note: 'Bahasa Sarawak. Bukan "selesa"!' },
  kenak: { word: 'kenak', bm: 'kenapa', en: 'why', note: 'Bahasa Sarawak' },
  kinek: { word: 'kinek', bm: 'sekarang', en: 'now', note: 'Bahasa Sarawak' },
  polah: { word: 'polah', bm: 'buat', en: 'do / make', note: 'Bahasa Sarawak' },
  namaberita: { word: 'Nama berita', bm: 'Apa khabar?', en: 'How are you?', note: 'Iban' },
  nuan: { word: 'nuan', bm: 'kamu', en: 'you', note: 'Iban' },
  datai: { word: 'datai', bm: 'datang', en: 'come', note: 'Iban. "Selamat datai" = selamat datang' },
  aram: { word: 'aram', bm: 'jom / mari', en: "let's go", note: 'Iban' },
  kitai: { word: 'kitai', bm: 'kita', en: 'we / us', note: 'Iban' },
  panjai: { word: 'panjai', bm: 'panjang', en: 'long', note: 'Iban. "Rumah panjai" = rumah panjang' },
  gayu: { word: 'Gayu guru, gerai nyamai', bm: 'Panjang umur, sihat dan sejahtera', en: 'Long life, good health, well-being', note: 'Ucapan Gawai (Iban)' },
};

// ---------------------------------------------------------------- cards
const CARDS: Card[] = [
  {
    id: 'pansoh', cat: 'Makanan', title: 'Manok Pansoh', color: '#FF7B22', glyph: '🎋',
    bm: 'Ayam dimasak di dalam buluh bersama serai, halia, bawang dan daun ubi, kemudian dibakar atas api. Hidangan Iban untuk hari istimewa.',
    en: 'Chicken cooked inside bamboo with lemongrass, ginger, shallots and tapioca leaves over an open fire. An Iban dish for special days.',
  },
  {
    id: 'loghat', cat: 'Loghat', title: 'Bahasa Sarawak & Iban', color: '#18B5C6', glyph: '💬',
    bm: 'Sarawak ada puluhan bahasa. Bahasa Melayu Sarawak: "kamek" (saya), "kitak" (kamu), "sik" (tak). Bahasa Iban: "Nama berita?" (apa khabar?).',
    en: 'Sarawak has dozens of languages. Sarawak Malay: "kamek" (I), "kitak" (you), "sik" (not). Iban: "Nama berita?" (how are you?).',
  },
  {
    id: 'puakumbu', cat: 'Pakaian / Kraf', title: 'Pua Kumbu', color: '#7A2A1C', glyph: '🧶',
    bm: 'Kain tenunan wanita Iban. Benang diikat dan dicelup dahulu sebelum ditenun, jadi motifnya muncul ketika menenun. Digunakan dalam upacara penting.',
    en: 'Cloth woven by Iban women. Threads are tied and dyed before weaving, so the motif appears as it is woven. Used in important ceremonies.',
  },
  {
    id: 'ngajat', cat: 'Seni / Permainan', title: 'Tarian Ngajat', color: '#8E1F3A', glyph: '🪶',
    bm: 'Tarian pahlawan Iban mengikut rentak gendang dan gong. Penari memakai pakaian tradisional dan topi berhias bulu burung.',
    en: 'The Iban warrior dance, performed to drums and gongs, with traditional dress and a feathered headdress.',
  },
  {
    id: 'rumahpanjang', cat: 'Seni Bina', title: 'Rumah Panjang', color: '#9257F2', glyph: '🛖',
    bm: 'Rumah panjai (Iban) dibina atas tiang. Setiap keluarga ada bilik sendiri di sebalik satu pintu. Ruai ialah galeri panjang yang dikongsi; tanju ialah beranda terbuka.',
    en: "A longhouse on stilts. Each family has its own bilik behind one door. The ruai is the shared gallery; the tanju is the open deck.",
  },
  {
    id: 'gawai', cat: 'Perayaan / Adat', title: 'Hari Gawai', color: '#12804A', glyph: '🌾',
    bm: 'Pesta menuai masyarakat Dayak, disambut setiap 1 Jun. Ucapannya: "Gayu guru, gerai nyamai" (panjang umur, sihat dan sejahtera).',
    en: 'The Dayak harvest festival, celebrated every 1 June. The greeting: "Gayu guru, gerai nyamai" (long life, health and well-being).',
  },
];

const DECOY_CARDS = [
  { id: 'rumah12', title: 'Rumah Tiang Dua Belas', from: 'Terengganu', glyph: '🏠' },
  { id: 'minang', title: 'Rumah Minangkabau', from: 'Negeri Sembilan', glyph: '🏯' },
  { id: 'rumahmelaka', title: 'Rumah Melaka', from: 'Melaka', glyph: '🏡' },
];

// ---------------------------------------------------------------- scripts
const ARRIVE: Line[] = [
  s('narrator', 'Hulu sungai, Sarawak. Bot panjang berhenti di pengkalan rumah panjai.', 'Upriver, Sarawak. The longboat stops at the longhouse landing.'),
  d('usop', 'Sampai dah! Tok lah rumah panjai Iban.', 'Sudah sampai! Inilah rumah panjang Iban.', "We're here! This is an Iban longhouse.", ['tok', 'panjai']),
  d('jimbai', 'Nama berita? Aku Jimbai. Nuan cucu Tok Ali, kah?', 'Apa khabar? Saya Jimbai. Kamu cucu Tok Ali, ya?', "How are you? I'm Jimbai. Are you Tok Ali's grandkid?", ['namaberita', 'nuan']),
  d('jimbai', 'Esok Hari Gawai! Aram, kitai jumpa Tuai Rumah.', 'Esok Hari Gawai! Jom, kita jumpa Ketua Rumah Panjang.', "Tomorrow is Gawai! Let's go meet the headman.", ['aram']),
  s('jimbai', 'Tuai Rumah ialah ketua rumah panjai. Naik tangga kayu tu, dia ada di ruai.', 'The Tuai Rumah is the headman. Climb that log ladder, he is on the ruai.'),
];

const LONG_CAMEO: Line[] = [
  s('long', 'Hah! Aku dah tanya AI. Jawapan teka-teki Sarawak ialah... PATUNG KUCING! Sebab Kuching tu kucing!', 'Ha! I asked AI. The Sarawak answer is... THE CAT STATUE! Because Kuching means cat!'),
  s('narrator', '*Ting!* Mesej suara daripada Atuk: "Salah lagi, Long."', '*Ding!* Voice note from Atuk: "Wrong again, Long."'),
  s('long', 'Atuk ni ada CCTV ke?! Takpe, aku pergi Sabah!', 'Does Atuk have CCTV?! Fine, I am off to Sabah!'),
  d('jimbai', 'Sepupu nuan tu lucu.', 'Sepupu kamu tu kelakar.', 'Your cousin is funny.'),
];

const TUAI_START: Line[] = [
  d('tuai', 'Selamat datai! Nama berita, cucu Tok Ali? Tok Ali kawan lama aku.', 'Selamat datang! Apa khabar, cucu Tok Ali? Tok Ali kawan lama saya.', "Welcome! How are you, Tok Ali's grandchild? Tok Ali is an old friend.", ['datai']),
  s('tuai', 'Rumah panjai ini ada tiga puluh pintu. Satu pintu, satu keluarga, satu bilik.', 'This longhouse has thirty doors. One door, one family, one bilik.'),
  s('tuai', 'Galeri panjang di depan bilik ini namanya ruai: tempat kami berkumpul dan menyambut tetamu. Di luar ada tanju untuk menjemur padi.', 'The long gallery in front of the bilik is the ruai, where we gather and welcome guests. Outside is the tanju for drying padi.'),
  s('tuai', 'Esok Gawai, pesta menuai. Sebelum tolong kami, jawab soalan aku dulu!', 'Tomorrow is Gawai, the harvest festival. Before you help, answer my questions!'),
];
const TUAI_QUIZ_DONE: Line[] = [
  s('tuai', 'Pandai! Sekarang tolong Inik tenun pua kumbu, Indai Rinda masak manok pansoh, dan Jalong berlatih ngajat.', 'Clever! Now help Inik weave pua kumbu, Indai Rinda cook manok pansoh, and Jalong practise the ngajat.'),
  s('jimbai', 'Abang Usop di pengkalan pun boleh ajar bahasa Sarawak. Tuai Rumah mahu semua siap sebelum Gawai!', 'Abang Usop at the landing can teach you Sarawak Malay too. The headman wants everything ready before Gawai!'),
];
const TUAI_WAIT: Line[] = [
  s('tuai', 'Lagi sikit! Bantu Inik, Indai Rinda dan Jalong. Jangan lupa belajar bahasa dengan Abang Usop.', 'Almost there! Help Inik, Indai Rinda and Jalong. And learn some Sarawak Malay with Abang Usop.'),
];
const GAWAI: Line[] = [
  s('tuai', 'Semua dah siap. Selamat Hari Gawai! Gayu guru, gerai nyamai!', 'Everything is ready. Happy Gawai! Long life, good health, well-being!'),
  s('narrator', 'Gong berbunyi. Jalong menari ngajat di ruai. Manok pansoh dihidang. Pua kumbu baru digantung.', 'The gongs sound. Jalong dances the ngajat on the ruai. Manok pansoh is served. The new pua kumbu is hung.'),
  s('jimbai', 'Tok Ali pesan: jawapan teka-teki Sarawak ada depan mata nuan. Buka Buku Atuk!', "Tok Ali said the Sarawak answer is right in front of you. Open Atuk's journal!"),
];

const USOP_START: Line[] = [
  d('usop', 'Kitak mok belajar bahasa Sarawak? Kamek ajar sikit-sikit.', 'Kamu nak belajar bahasa Sarawak? Saya ajar sikit-sikit.', 'Want to learn Sarawak Malay? I will teach you a little.', ['kitak', 'kamek', 'mok']),
];
const USOP_DONE: Line[] = [
  d('usop', 'Pandai kitak! Macam orang Kuching dah.', 'Pandai kamu! Macam orang Kuching dah.', 'Clever! You sound like someone from Kuching already.'),
];

const INIK_START: Line[] = [
  s('inik', 'Inik tenun pua kumbu untuk Gawai. Benangnya diikat dan dicelup dulu, baru ditenun.', 'I am weaving pua kumbu for Gawai. The threads are tied and dyed first, then woven.'),
  s('inik', 'Ini motif buaya. Kiri dan kanan mesti sama. Cuba!', 'This is a crocodile motif. Left and right must match. Try it!'),
];
const INIK_DONE: Line[] = [s('inik', 'Bagus, cucu. Pua kumbu ni akan digantung di ruai masa Gawai.', 'Well done, child. This pua kumbu will hang on the ruai at Gawai.')];

const RINDA_START: Line[] = [
  s('rinda', 'Gawai mesti ada manok pansoh! Ayam dimasak dalam buluh atas api.', 'Gawai needs manok pansoh! Chicken cooked in bamboo over the fire.'),
  d('rinda', 'Nyaman bah... eh, itu orang Sabah cakap. Kami cakap "nyaman" saja!', 'Sedap... eh, "bah" itu orang Sabah cakap. Kami cakap "nyaman" saja!', 'Delicious... oops, "bah" is what Sabahans say. We just say "nyaman"!', ['nyaman']),
];
const RINDA_DONE: Line[] = [s('rinda', 'Bau serai dan buluh terbakar, itu bau Gawai!', 'Lemongrass and toasted bamboo: that is the smell of Gawai!')];

const JALONG_START: Line[] = [
  s('jalong', 'Aku Jalong. Malam Gawai aku menari ngajat, tarian pahlawan Iban.', "I'm Jalong. On Gawai night I dance the ngajat, the Iban warrior dance."),
  s('jalong', 'Ikut rentak: gong untuk LANGKAH, gendang untuk PUSING. Jom berlatih!', 'Follow the beat: gong to STEP, drum to TURN. Let us practise!'),
];
const JALONG_DONE: Line[] = [s('jalong', 'Nuan ada semangat pahlawan!', 'You have a warrior spirit!')];

const LIAN: Line[] = [
  s('lian', 'Saya Lian, orang Ulu dari suku Kenyah. Saya datang main sape untuk Gawai.', "I'm Lian, an Orang Ulu from the Kenyah people. I came to play the sape for Gawai."),
  s('lian', 'Sape ialah alat muzik bertali seperti gitar, diukir daripada sebatang kayu. Bunyinya lembut macam air sungai.', 'The sape is a stringed instrument like a guitar, carved from a single piece of wood. It sounds soft, like river water.'),
  s('jimbai', 'Di Sarawak, banyak kaum duduk dan raya sama-sama. Iban, Orang Ulu, Melayu, Cina, Bidayuh, Melanau...', 'In Sarawak many peoples live and celebrate together. Iban, Orang Ulu, Malay, Chinese, Bidayuh, Melanau...'),
];
const NYALA: Line[] = [
  s('nyala', 'Padi kami ditanam di bukit, bukan di sawah. Namanya padi bukit.', 'We grow rice on the hills, not in flooded fields. It is called hill padi.'),
  s('nyala', 'Gawai ialah tanda terima kasih selepas musim menuai. Ambil beras baru ni untuk Atuk kamu.', 'Gawai is a thank-you after the harvest. Take this new rice for your Atuk.'),
];

const MISTERI: Line[] = [
  s('misteri', 'Eh! Saya... pelancong dari Semenanjung. Datang tengok Gawai. Bukan Atuk!', 'Oh! I am... a tourist from the Peninsula. Here for Gawai. Not Atuk!'),
  d('jimbai', 'Pakcik tu sama macam yang nuan cerita di Terengganu, kan?', 'Pakcik tu sama macam yang kamu cerita di Terengganu, kan?', 'Is that the same uncle you told me about from Terengganu?'),
];

const ENDING: Line[] = [
  s('atuk', '*Mesej suara* Gayu guru, gerai nyamai, cucu! Satu lagi kepingan geran untuk kamu.', '*Voice note* Long life and good health, grandchild! Another deed piece for you.'),
  d('jimbai', 'Datai agi taun depan, ya! Kitai Gawai sama-sama.', 'Datang lagi tahun depan, ya! Kita sambut Gawai sama-sama.', "Come again next year! We'll celebrate Gawai together.", ['kitai']),
];

const look = {
  jimbai: { skin: '#B98257', shirt: '#FFB224', pants: '#2D2852', hat: 'none', height: 0.86 },
  usop: { skin: '#B07A55', shirt: '#4F7BEA', pants: '#3A3466', hat: 'songkok', hatColor: '#160F2B' },
  tuai: { skin: '#A86C45', shirt: '#ECE9FA', pants: '#2D2852', hat: 'none' },
  inik: { skin: '#9E6A48', shirt: '#7A2A1C', pants: '#1E120C', hat: 'bun', hatColor: '#D6D0F5', height: 0.92 },
  rinda: { skin: '#B07A55', shirt: '#25C773', pants: '#3A3466', hat: 'bun', hatColor: '#2A1A10' },
  jalong: { skin: '#A86C45', shirt: '#8E1F3A', pants: '#1E120C', hat: 'feather', hatColor: '#FFD24A' },
  lian: { skin: '#C08A60', shirt: '#ECE9FA', pants: '#3B3566', hat: 'cap', hatColor: '#3D93F0' },
  nyala: { skin: '#9E6A48', shirt: '#B06B00', pants: '#5A2A10', hat: 'straw', hatColor: '#E8C77A' },
  misteri: { skin: '#B07A55', shirt: '#ECE9FA', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B', shades: true },
} as const;

const needTuai = (who: string, text: string, en: string) => ({ if: { notFlags: ['tuaiStart'] }, lines: [s(who, text, en)] });

export const SARAWAK: StateDef = {
  id: 'sarawak',
  name: 'Sarawak',
  tagline: 'Bumi Kenyalang',
  region: 'Borneo',
  travel: '✈️ Terbang ke Kuching, kemudian naik bot panjang ke hulu sungai...',
  about: 'Negeri terbesar di Malaysia, di Pulau Borneo. Rumah kepada puluhan kaum seperti Iban, Bidayuh, Melayu, Melanau, Cina dan Orang Ulu. Ibu negerinya Kuching dan lambangnya burung kenyalang.',
  aboutEn: "Malaysia's largest state, on Borneo. Home to dozens of peoples including Iban, Bidayuh, Malay, Melanau, Chinese and Orang Ulu. Its capital is Kuching and its symbol is the hornbill.",
  funFact: 'Sarawak ialah negeri terbesar di Malaysia, hampir sama besar dengan seluruh Semenanjung!',
  speakers: {
    jimbai: { name: 'Jimbai', color: '#FFB224', initial: 'J', role: 'Kawan Iban' },
    usop: { name: 'Abang Usop', color: '#4F7BEA', initial: 'U', role: 'Tekong Bot' },
    tuai: { name: 'Tuai Rumah', color: '#9257F2', initial: 'T', role: 'Ketua Rumah Panjai' },
    inik: { name: 'Inik', color: '#7A2A1C', initial: 'I', role: 'Penenun Pua Kumbu' },
    rinda: { name: 'Indai Rinda', color: '#25C773', initial: 'R', role: 'Tukang Masak' },
    jalong: { name: 'Jalong', color: '#8E1F3A', initial: 'J', role: 'Penari Ngajat' },
    lian: { name: 'Lian', color: '#3D93F0', initial: 'L', role: 'Pemain Sape (Kenyah)' },
    nyala: { name: 'Apai Nyala', color: '#B06B00', initial: 'N', role: 'Petani Padi Bukit' },
  },
  kamus: KAMUS,
  cards: CARDS,
  decoys: DECOY_CARDS,
  items: [
    { id: 'sape', title: 'Lagu Sape', glyph: '🎸', bm: 'Lian main sape, alat muzik bertali Orang Ulu, untuk Gawai.' },
    { id: 'padi', title: 'Beras Baru', glyph: '🌾', bm: 'Beras padi bukit dari tuaian tahun ini.' },
    { id: 'misteri', title: 'Pakcik Misteri', glyph: '🕶️', bm: 'Pakcik bersongkok itu lagi. Kenapa dia ada di semua negeri?' },
    { id: 'geran', title: 'Kepingan Geran (Sarawak)', glyph: '🗺️', bm: 'Kepingan geran tanah Atuk dari Bumi Kenyalang.' },
  ],
  tasks: [
    { id: 'rumah', label: 'Kenali rumah panjai dengan Tuai Rumah', main: true, npc: 'tuai' },
    { id: 'bot', label: 'Belajar bahasa Sarawak dengan Abang Usop', main: true, npc: 'usop' },
    { id: 'pua', label: 'Tenun pua kumbu dengan Inik', main: true, npc: 'inik' },
    { id: 'pansoh', label: 'Masak manok pansoh dengan Indai Rinda', main: true, npc: 'rinda' },
    { id: 'ngajat', label: 'Berlatih ngajat dengan Jalong', main: true, npc: 'jalong' },
    { id: 'gawai', label: 'Sambut Gawai bersama Tuai Rumah', main: true, npc: 'tuai' },
    { id: 'sape', label: 'Dengar sape Orang Ulu', main: false, npc: 'lian' },
    { id: 'padi', label: 'Lawat ladang padi bukit', main: false, npc: 'nyala' },
    { id: 'riddle', label: 'Jawab teka-teki Atuk', main: true },
  ],
  riddle: {
    pantun: [
      'Kenyalang terbang di langit biru,',
      'Hinggap sebentar di dahan meranti;',
      'Satu bumbung tiga puluh pintu,',
      'Rumah apakah cucu cari?',
    ],
    en: 'A hornbill flies in the blue sky, / Rests a while on a meranti branch; / One roof, thirty doors, / Which house are you looking for?',
    answer: 'rumahpanjang',
    hint: 'Baca pantun sekali lagi: rumah apa yang ada satu bumbung tapi tiga puluh pintu?',
    requires: ['gawai'],
    rewardItem: 'geran',
  },
  start: { flag: 'tuaiStart', hint: 'Naik ke rumah panjai, jumpa Tuai Rumah di ruai', npc: 'tuai' },
  arrive: ARRIVE,
  ending: ENDING,
  buddy: { id: 'jimbai', speaker: 'jimbai', at: [21.6, -20.5], look: look.jimbai, rules: [] },
  npcs: [
    {
      id: 'tuai', speaker: 'tuai', at: [0, 0.6], look: look.tuai,
      rules: [
        {
          if: { notFlags: ['tuaiStart'] }, lines: TUAI_START,
          then: [{ do: 'flag', id: 'tuaiStart' }, {
            do: 'minigame', winLines: TUAI_QUIZ_DONE,
            game: {
              kind: 'dialect', title: 'Kenali Rumah Panjai', speakerLabel: 'Tuai Rumah bertanya:', hint: 'Ingat apa Tuai Rumah cerita!',
              intro: 'Jawab soalan Tuai Rumah tentang rumah panjai.',
              rounds: [
                { line: s('tuai', 'Satu pintu dalam rumah panjai untuk siapa?', 'Who is one door of the longhouse for?'), question: 'Pilih jawapan:', options: ['Seorang tetamu', 'Satu keluarga', 'Haiwan peliharaan'], answer: 1, why: 'Setiap keluarga ada bilik sendiri di sebalik satu pintu.' },
                { line: s('tuai', 'Di mana semua keluarga berkumpul dan menyambut tetamu?', 'Where do all the families gather and welcome guests?'), question: 'Pilih jawapan:', options: ['Di ruai', 'Di dalam bilik', 'Di dalam bot'], answer: 0, why: 'Ruai ialah galeri panjang berbumbung yang dikongsi semua.' },
                { line: s('tuai', 'Tanju digunakan untuk apa?', 'What is the tanju used for?'), question: 'Pilih jawapan:', options: ['Memasak', 'Menyimpan perahu', 'Menjemur padi dan pakaian'], answer: 2, why: 'Tanju ialah beranda terbuka di luar ruai.' },
                { line: s('tuai', 'Kenapa rumah panjai dibina tinggi atas tiang?', 'Why is the longhouse built high on stilts?'), question: 'Pilih jawapan:', options: ['Supaya selamat daripada banjir dan binatang liar', 'Supaya nampak dari kapal terbang', 'Sebab tanah sudah habis'], answer: 0, why: 'Rumah tinggi lebih selamat dan sejuk di tepi sungai.' },
              ],
            },
            win: [{ do: 'task', id: 'rumah' }, { do: 'card', id: 'rumahpanjang' }],
          }],
        },
        {
          if: { notTasks: ['rumah'] }, lines: [s('tuai', 'Cuba jawab soalan aku sekali lagi.', 'Try my questions again.')],
          then: [{ do: 'flag', id: 'tuaiStart' }, {
            do: 'minigame', winLines: TUAI_QUIZ_DONE,
            game: {
              kind: 'dialect', title: 'Kenali Rumah Panjai', speakerLabel: 'Tuai Rumah bertanya:', hint: 'Ingat apa Tuai Rumah cerita!',
              intro: 'Jawab soalan Tuai Rumah tentang rumah panjai.',
              rounds: [
                { line: s('tuai', 'Satu pintu dalam rumah panjai untuk siapa?', 'Who is one door of the longhouse for?'), question: 'Pilih jawapan:', options: ['Seorang tetamu', 'Satu keluarga', 'Haiwan peliharaan'], answer: 1, why: 'Setiap keluarga ada bilik sendiri di sebalik satu pintu.' },
                { line: s('tuai', 'Di mana semua keluarga berkumpul dan menyambut tetamu?', 'Where do all the families gather and welcome guests?'), question: 'Pilih jawapan:', options: ['Di ruai', 'Di dalam bilik', 'Di dalam bot'], answer: 0, why: 'Ruai ialah galeri panjang berbumbung yang dikongsi semua.' },
              ],
            },
            win: [{ do: 'task', id: 'rumah' }, { do: 'card', id: 'rumahpanjang' }],
          }],
        },
        {
          if: { tasks: ['bot', 'pua', 'pansoh', 'ngajat'], notTasks: ['gawai'] }, lines: GAWAI,
          then: [{ do: 'task', id: 'gawai' }, { do: 'card', id: 'gawai' }, { do: 'journal', tab: 'riddle' }],
        },
        { if: { tasks: ['gawai'] }, lines: [d('tuai', 'Gayu guru, gerai nyamai!', 'Panjang umur, sihat dan sejahtera!', 'Long life, good health, well-being!', ['gayu'])] },
        { lines: TUAI_WAIT },
      ],
    },
    {
      id: 'usop', speaker: 'usop', at: [23.4, -24.3], face: -1.2, look: look.usop,
      rules: [
        {
          if: { notTasks: ['bot'] }, lines: USOP_START,
          then: [{
            do: 'minigame', winLines: USOP_DONE,
            game: {
              kind: 'dialect', title: 'Kecek Bahasa Sarawak', speakerLabel: 'Abang Usop berkata:',
              intro: 'Abang Usop cakap bahasa Melayu Sarawak. Pilih maksud yang betul.',
              rounds: [
                { line: d('usop', 'Kitak dari mana? Kamek Usop.', 'Kamu dari mana? Saya Usop.', 'Where are you from? I am Usop.', ['kitak', 'kamek']), question: 'Apa maksud "kitak"?', options: ['kami', 'kamu', 'kita'], answer: 1, why: '"Kitak" = kamu, "kamek" = saya.' },
                { line: d('usop', 'Sungai tok dalam, sik boleh mandi sitok.', 'Sungai ini dalam, tak boleh mandi di sini.', 'This river is deep, no swimming here.', ['tok', 'sik', 'sitok']), question: 'Apa kata Abang Usop?', options: ['Sungai ini dalam, tak boleh mandi di sini.', 'Sungai itu cetek, jom mandi.', 'Sungai ini ada banyak ikan.'], answer: 0, why: '"Tok" = ini, "sik" = tak, "sitok" = sini.' },
                { line: d('usop', 'Kitak mok makan manok pansoh? Nyaman!', 'Kamu nak makan manok pansoh? Sedap!', 'Want to eat manok pansoh? Tasty!', ['mok', 'nyaman']), question: 'Dalam bahasa Sarawak, "nyaman" bermaksud...', options: ['selesa', 'sejuk', 'sedap'], answer: 2, why: 'Di Sarawak, "nyaman" bermaksud sedap, bukan selesa!' },
                { line: d('usop', 'Kenak kitak datang? Untuk Gawai kah?', 'Kenapa kamu datang? Untuk Gawai ke?', 'Why did you come? For Gawai?', ['kenak']), question: 'Apa maksud "kenak"?', options: ['kenapa', 'bila', 'siapa'], answer: 0, why: '"Kenak" = kenapa.' },
                { line: d('usop', 'Kinek pegi naik rumah panjai. Polah baik-baik!', 'Sekarang pergi naik rumah panjang. Buat elok-elok!', 'Now go up to the longhouse. Do your best!', ['kinek', 'polah']), question: 'Apa maksud "kinek" dan "polah"?', options: ['nanti dan pakai', 'sekarang dan buat', 'tadi dan tolong'], answer: 1, why: '"Kinek" = sekarang, "polah" = buat.' },
              ],
            },
            win: [{ do: 'task', id: 'bot' }, { do: 'card', id: 'loghat' }],
          }],
        },
        { lines: [d('usop', 'Bot kamek tunggu sitok. Kitak polah baik-baik di rumah panjai!', 'Bot saya tunggu di sini. Kamu buat elok-elok di rumah panjang!', 'My boat waits here. Do your best at the longhouse!')] },
      ],
    },
    {
      id: 'inik', speaker: 'inik', at: [-10.7, 0.6], face: 1.57, look: look.inik,
      rules: [
        needTuai('inik', 'Jumpa Tuai Rumah dulu, cucu. Dia di tengah ruai.', 'See the headman first, child. He is in the middle of the ruai.'),
        {
          if: { notTasks: ['pua'] }, lines: INIK_START,
          then: [{
            do: 'minigame', winLines: INIK_DONE,
            game: { kind: 'pattern', title: 'Tenun Pua Kumbu', winText: 'Motif buaya pada pua kumbu kamu kemas dan seimbang!', intro: 'Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Padankan motif buaya!', motif: 'Buaya', target: ['...#...', '..###..', '#.###.#', '..###..', '#.###.#', '...#...', '...#...'] },
            win: [{ do: 'task', id: 'pua' }, { do: 'card', id: 'puakumbu' }],
          }],
        },
        { lines: INIK_DONE },
      ],
    },
    {
      id: 'rinda', speaker: 'rinda', at: [-12.3, 11], face: 1.57, look: look.rinda,
      rules: [
        needTuai('rinda', 'Naik jumpa Tuai Rumah dulu, nanti datang tolong aku masak.', 'Go up and see the headman first, then come help me cook.'),
        {
          if: { notTasks: ['pansoh'] }, lines: RINDA_START,
          then: [{
            do: 'minigame', winLines: RINDA_DONE,
            game: { kind: 'sequence', title: 'Masak Manok Pansoh', winText: 'Bau buluh dan serai memenuhi ruai. Manok pansoh siap!', intro: 'Susun langkah memasak manok pansoh ikut turutan.', steps: ['Potong ayam kecil-kecil', 'Masukkan ayam ke dalam buluh bersama serai, halia dan bawang', 'Masukkan daun ubi', 'Tutup mulut buluh dengan daun', 'Bakar buluh atas api', 'Pusing buluh supaya masak rata', 'Tuang ke dalam mangkuk dan hidang'] },
            win: [{ do: 'task', id: 'pansoh' }, { do: 'card', id: 'pansoh' }],
          }],
        },
        { lines: RINDA_DONE },
      ],
    },
    {
      id: 'jalong', speaker: 'jalong', at: [8.4, 3.6], look: look.jalong,
      rules: [
        needTuai('jalong', 'Tuai Rumah tengah tunggu kamu di ruai.', 'The headman is waiting for you on the ruai.'),
        {
          if: { notTasks: ['ngajat'] }, lines: JALONG_START,
          then: [{
            do: 'minigame', winLines: JALONG_DONE,
            game: { kind: 'rhythm', title: 'Tarian Ngajat', intro: 'Tekan LANGKAH bila bulatan biru sampai ke garis, PUSING bila bulatan kuning sampai.', bpm: 92, keys: ['LANGKAH', 'PUSING'], pass: 0.65, dancer: 'ngajat', pattern: 'L...L...L...P...L...L...P...P...L.L.L...P...L...P...L.L.P...P...L...L.P.P...' },
            win: [{ do: 'task', id: 'ngajat' }, { do: 'card', id: 'ngajat' }],
          }],
        },
        { lines: JALONG_DONE },
      ],
    },
    {
      id: 'lian', speaker: 'lian', at: [-5, 3.6], look: look.lian,
      rules: [
        { if: { notTasks: ['sape'] }, lines: LIAN, then: [{ do: 'task', id: 'sape' }, { do: 'item', id: 'sape' }] },
        { lines: [s('lian', 'Datang dengar sape masa malam Gawai nanti!', 'Come and hear the sape on Gawai night!')] },
      ],
    },
    {
      id: 'nyala', speaker: 'nyala', at: [16.8, 12.6], face: 1.57, look: look.nyala,
      rules: [
        { if: { notTasks: ['padi'] }, lines: NYALA, then: [{ do: 'task', id: 'padi' }, { do: 'item', id: 'padi' }] },
        { lines: [s('nyala', 'Musim depan, datang tolong tanam padi bukit!', 'Next season, come help plant hill padi!')] },
      ],
    },
    {
      id: 'misteri', speaker: 'misteri', at: [-20.2, -6.6], face: 0.5, look: look.misteri, secret: true,
      rules: [
        { if: { notFlags: ['misteri'] }, lines: MISTERI, then: [{ do: 'flag', id: 'misteri' }, { do: 'item', id: 'misteri' }] },
        { lines: [s('misteri', 'Pelancong! Saya pelancong!', 'A tourist! I am a tourist!')] },
      ],
    },
  ],
  triggers: [
    { id: 'long', at: [20, 4], radius: 3.6, if: { notFlags: ['longSeen'] }, lines: LONG_CAMEO, then: [{ do: 'flag', id: 'longSeen' }], actor: { look: LONG_LOOK, at: [17, 6.5] } },
  ],
  world: {
    half: [36, 22],
    ground: '#6DB04C',
    sand: '#B89466',
    seaZ: -12,
    water: ['#8FA36A', '#46663F'],
    walkways: [{ x: [21, 23.1], z: [-23.3, -10] }, { x: [20.9, 23.9], z: [-24.9, -22.8] }],
    spawn: [22.2, -23.4],
    flag: [25.4, -9.4],
    sky: ['#9BD3E8', '#FFE8C2'],
    paths: [[[22, -11], [22, 8.6], [0, 8.6], [0, 7.4]], [[0, 8.6], [-10, 10.4]], [[22, 8.6], [17.5, 12]]],
    props: [
      { kind: 'longhouse', at: [0, 0] },
      { kind: 'loom', at: [-9.1, 0.6], y: 1.8, color: '#7A2A1C' },
      { kind: 'gong', at: [10.8, 3.7], y: 1.7 },
      { kind: 'forestBank', at: [0, -36] },
      { kind: 'jetty', at: [22, -11], scale: 0.7 },
      { kind: 'boat', at: [25.6, -23.4], rot: 0.15, scale: 1.1, color: '#7A4B2A' },
      { kind: 'boat', at: [18.2, -16], rot: -0.2, scale: 0.9, color: '#5A3A20' },
      { kind: 'firepit', at: [-10.4, 11] },
      { kind: 'bamboo', at: [-16, 13] }, { kind: 'bamboo', at: [-20.5, 9.5] }, { kind: 'bamboo', at: [-27, 14] },
      { kind: 'padi', at: [25, 14.5] },
      { kind: 'tree', at: [-30, -4], scale: 1.4 }, { kind: 'tree', at: [30, -5], scale: 1.5 }, { kind: 'tree', at: [-33, 9], scale: 1.6 },
      { kind: 'tree', at: [33, 4], scale: 1.3 }, { kind: 'tree', at: [8, 17], scale: 1.4 }, { kind: 'tree', at: [-4, 18], scale: 1.2 },
      { kind: 'tree', at: [-24, 19], scale: 1.5 }, { kind: 'tree', at: [12, -8], scale: 1.1 },
      { kind: 'palm', at: [-28, -9.5] }, { kind: 'palm', at: [31, -9.6] }, { kind: 'palm', at: [-12, -9.8] },
      { kind: 'flowers', at: [-3, 10.5] }, { kind: 'flowers', at: [4, 10.5] },
      { kind: 'rock', at: [-6, -11] }, { kind: 'rock', at: [8, -11.2] },
    ],
  },
};
