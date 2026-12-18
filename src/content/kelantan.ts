// Wasiat Atuk: KELANTAN. Same StateDef template as terengganu.ts and sarawak.ts.
// Every Kelantan-dialect line here is a FIRST DRAFT: have it checked by a native
// Kelantanese speaker before release (DESIGN.md section 13).
import type { Card, Line, StateDef, Word } from './types';
import { LONG_LOOK } from './looks';

const d = (who: string, text: string, bm: string, en: string, learn?: string[]): Line =>
  ({ who, text, bm, en, dialect: true, learn });
const s = (who: string, text: string, en: string): Line => ({ who, text, en });

// ---------------------------------------------------------------- dialect
const KAMUS: Record<string, Word> = {
  ambo: { word: 'ambo', bm: 'saya', en: 'I / me' },
  demo: { word: 'demo', bm: 'kamu', en: 'you' },
  gapo: { word: 'gapo', bm: 'apa', en: 'what' },
  guano: { word: 'guano', bm: 'bagaimana / macam mana', en: 'how' },
  mano: { word: 'mano', bm: 'mana', en: 'where', note: 'Bunyi -a jadi -o' },
  bakpo: { word: 'bakpo', bm: 'kenapa', en: 'why' },
  sokmo: { word: 'sokmo', bm: 'selalu', en: 'always' },
  loni: { word: 'loni', bm: 'sekarang', en: 'now' },
  kecek: { word: 'kecek', bm: 'cakap', en: 'talk' },
  ore: { word: 'ore', bm: 'orang', en: 'person / people' },
  make: { word: 'make', bm: 'makan', en: 'eat', note: 'Bunyi -an jadi -e' },
  kelik: { word: 'kelik', bm: 'balik / pulang', en: 'go home / return' },
  maghi: { word: 'maghi', bm: 'mari', en: 'come', note: 'Bunyi r jadi gh' },
  molek: { word: 'molek', bm: 'elok, cantik', en: 'nice, pretty' },
  kito: { word: 'kito', bm: 'kita', en: 'we / us', note: 'Bunyi -a jadi -o' },
  kelate: { word: 'Kelate', bm: 'Kelantan', en: 'Kelantan', note: 'Bunyi -an jadi -e' },
};

// ---------------------------------------------------------------- cards
const CARDS: Card[] = [
  {
    id: 'nasikerabu', cat: 'Makanan', title: 'Nasi Kerabu', color: '#3D93F0', glyph: '💙',
    bm: 'Nasi berwarna biru daripada bunga telang, dimakan dengan ulam-ulaman, kerisik, sambal, ikan goreng dan keropok. Hidangan terkenal Kelantan.',
    en: 'Rice coloured blue with butterfly-pea flowers, eaten with fresh herbs, toasted coconut, sambal, fried fish and crackers.',
  },
  {
    id: 'loghat', cat: 'Loghat', title: 'Loghat Kelate', color: '#18B5C6', glyph: '💬',
    bm: 'Dalam loghat Kelantan, bunyi -a jadi -o (mana → mano), -an jadi -e (makan → make) dan r jadi gh (mari → maghi). "Ambo" = saya, "demo" = kamu.',
    en: 'In Kelantanese, -a becomes -o (mana → mano), -an becomes -e (makan → make) and r becomes gh (mari → maghi). "Ambo" = I, "demo" = you.',
  },
  {
    id: 'wau', cat: 'Pakaian / Kraf', title: 'Wau Bulan', color: '#FFB224', glyph: '🪁',
    bm: 'Wau tradisional Kelantan, ekornya berbentuk bulan sabit. Rangka buluh dihias kertas berwarna bermotif bunga. Busur di kepalanya berdengung bila terbang.',
    en: 'The traditional Kelantan kite with a crescent-moon tail. A bamboo frame is decorated with coloured paper; the bow on its head hums in the wind.',
  },
  {
    id: 'dikir', cat: 'Seni / Permainan', title: 'Dikir Barat', color: '#EE3D66', glyph: '🥁',
    bm: 'Persembahan nyanyian berkumpulan dari Kelantan. Tok juara dan tukang karut menyanyi, awok-awok menepuk tangan dan melenggok mengikut rentak.',
    en: 'A group singing performance from Kelantan. The lead singers sing while the chorus (awok-awok) clap and sway to the beat.',
  },
  {
    id: 'istana', cat: 'Seni Bina', title: 'Istana Jahar', color: '#9257F2', glyph: '🏯',
    bm: 'Istana kayu berukir halus di Kota Bharu dari abad ke-19. Kini menjadi muzium adat istiadat diraja Kelantan.',
    en: 'A finely carved 19th-century wooden palace in Kota Bharu, now a museum of Kelantan royal customs.',
  },
  {
    id: 'pasar', cat: 'Perayaan / Adat', title: 'Pasar Siti Khadijah', color: '#F25AA2', glyph: '🧺',
    bm: 'Pasar terkenal di Kota Bharu. Kebanyakan peniaganya wanita. Namanya sempena Siti Khadijah, isteri Nabi Muhammad yang juga seorang peniaga.',
    en: "Kota Bharu's famous market, where most traders are women. It is named after Siti Khadijah, the Prophet's wife, who was a merchant.",
  },
];

const DECOY_CARDS = [
  { id: 'kenyalang', title: 'Burung Kenyalang', from: 'Sarawak', glyph: '🐦' },
  { id: 'layangplastik', title: 'Layang-layang plastik', from: 'kedai RM2', glyph: '🛍️' },
  { id: 'kapalkertas', title: 'Kapal terbang kertas', from: 'Sepupu Long', glyph: '✈️' },
];

// ---------------------------------------------------------------- scripts
const ARRIVE: Line[] = [
  s('narrator', 'Kota Bharu, Kelantan. Bau nasi kerabu dan bunyi rebana di mana-mana.', 'Kota Bharu, Kelantan. The smell of nasi kerabu and the sound of drums everywhere.'),
  d('mek', 'Demo ni cucu Tok Ali ko? Ambo Mek Ros!', 'Kamu ni cucu Tok Ali ke? Saya Mek Ros!', "Are you Tok Ali's grandkid? I'm Mek Ros!", ['demo', 'ambo']),
  d('mek', 'Esok ado Pesta Wau, tapi wau ambo koyak! Guano ni?', 'Esok ada Pesta Wau, tapi wau saya koyak! Macam mana ni?', "Tomorrow is the Kite Festival, but my kite is torn! What do I do?", ['guano']),
  s('mek', 'Jom jumpa Pak Su Wau di kampung sebelah barat. Dialah tukang wau paling hebat!', "Let's see Pak Su Wau in the village to the west. He's the best kite maker!"),
];

const LONG_CAMEO: Line[] = [
  s('long', 'Aku dah siasat! Jawapan Kelantan ialah... NASI KERABU! Sebab nasi dia biru macam langit!', 'I investigated! The Kelantan answer is... NASI KERABU! Because the rice is blue like the sky!'),
  s('narrator', '*Ting!* Mesej suara daripada Atuk: "Hampir, Long. Tapi salah."', '*Ding!* Voice note from Atuk: "Close, Long. But wrong."'),
  s('long', 'HAMPIR?! Maknanya aku makin pandai! Aku gi Pahang!', 'CLOSE?! So I am getting smarter! Off to Pahang!'),
  d('mek', 'Sepupu demo tu kecek laju sungguh.', 'Sepupu kamu tu cakap laju sungguh.', 'Your cousin talks really fast.', ['kecek']),
];

const PAKSU_START: Line[] = [
  d('paksu', 'Maghi, maghi! Wau Mek koyak? Ambo boleh baiki.', 'Mari, mari! Wau Mek koyak? Saya boleh baiki.', "Come, come! Mek's kite is torn? I can fix it.", ['maghi']),
  s('paksu', 'Ini wau bulan. Ekornya macam bulan sabit, sebab tu namanya wau bulan.', 'This is a wau bulan. Its tail is like a crescent moon, hence the name.'),
  s('paksu', 'Ambo perlukan kertas warna dari Pasar Siti Khadijah. Lepas tu kita hias wau sama-sama.', 'I need coloured paper from Pasar Siti Khadijah. Then we decorate the kite together.'),
  s('mek', 'Kita pun kena siapkan bekal nasi kerabu dengan Mak Esah, dan berlatih dikir barat untuk pesta!', 'We also need nasi kerabu for the festival from Mak Esah, and to practise dikir barat!'),
];
const PAKSU_DONE: Line[] = [
  d('paksu', 'Molek sungguh! Wau ni mesti terbang tinggi.', 'Cantik sungguh! Wau ini mesti terbang tinggi.', 'Beautiful! This kite will fly high.', ['molek']),
];

const MOKSOM_START: Line[] = [
  s('moksom', 'Di Pasar Siti Khadijah, kebanyakan peniaganya wanita, macam ambo. Nama pasar ni sempena Siti Khadijah, isteri Nabi, seorang peniaga.', 'Most traders in Pasar Siti Khadijah are women, like me. It is named after Siti Khadijah, the Prophet\'s wife, a merchant.'),
  s('mek', 'Mok Som cakap loghat pekat. Cuba faham!', 'Mok Som speaks thick dialect. Try to understand!'),
];
const MOKSOM_DONE: Line[] = [
  d('moksom', 'Pandai demo kecek Kelate! Ambik kertas ni, ambo bagi murah.', 'Pandai kamu cakap Kelantan! Ambil kertas ni, saya bagi murah.', 'You speak Kelantanese well! Take this paper, cheap for you.', ['kelate']),
];

const ESAH_START: Line[] = [
  d('esah', 'Pesta keno ado bekal! Maghi kito masak nasi kerabu.', 'Pesta kena ada bekal! Mari kita masak nasi kerabu.', "A festival needs food! Let's cook nasi kerabu.", ['kito']),
  s('esah', 'Nasi kerabu jadi biru sebab dimasak dengan air bunga telang. Makan dengan ulam, kerisik, ikan goreng dan keropok.', 'Nasi kerabu turns blue because it is cooked with butterfly-pea water. Eat it with herbs, kerisik, fried fish and crackers.'),
];
const ESAH_DONE: Line[] = [s('esah', 'Biru macam langit! Bekal pesta dah siap.', 'Blue as the sky! The festival food is ready.')];

const JUARA_START: Line[] = [
  s('juara', 'Ini kumpulan dikir barat kami. Tok juara menyanyi, tukang karut berpantun, awok-awok menepuk dan melenggok.', 'This is our dikir barat group. The lead sings, the karut improvises verses, and the chorus claps and sways.'),
  s('juara', 'Ikut rentak rebana: biru untuk TEPUK, kuning untuk LENGGOK!', 'Follow the drum: blue to CLAP, yellow to SWAY!'),
];
const JUARA_DONE: Line[] = [d('juara', 'Molek! Demo boleh jadi awok-awok kami!', 'Cantik! Kamu boleh jadi ahli korus kami!', 'Lovely! You can join our chorus!')];

const PESTA: Line[] = [
  s('narrator', 'Pantai Cahaya Bulan. Pesta Wau bermula! Langit penuh wau warna-warni.', 'Pantai Cahaya Bulan. The Kite Festival begins! The sky is full of colourful kites.'),
  s('tokwan', 'Wau dinaikkan bila angin laut kuat. Tarik tali bila angin kencang, longgarkan bila angin lemah.', 'Raise the kite when the sea wind is strong. Pull when it gusts, let go when it drops.'),
  s('mek', 'Busur di kepala wau berbunyi "ngung-ngung" bila terbang tinggi. Jom!', 'The bow on the kite hums "ngung-ngung" when it flies high. Go!'),
];
const PESTA_DONE: Line[] = [
  s('tokwan', 'Wau Mek Ros paling tinggi! Juara Pesta Wau tahun ni!', "Mek Ros's kite flew highest! This year's Kite Festival champion!"),
  s('mek', 'Tok Ali pesan: jawapan teka-teki Kelantan terbang di langit. Buka Buku Atuk!', "Tok Ali said the Kelantan answer flies in the sky. Open Atuk's journal!"),
];

const NOR: Line[] = [
  s('nor', 'Ini Istana Jahar, istana kayu dari abad ke-19. Kini ia muzium adat istiadat diraja Kelantan.', 'This is Istana Jahar, a 19th-century wooden palace. Today it is a museum of Kelantan royal customs.'),
  s('nor', 'Lihat ukiran kayunya: halus dan berlapis-lapis. Tukang ukir Kelantan memang terkenal.', 'Look at the wood carving: fine and layered. Kelantan carvers are famous.'),
];
const MAT: Line[] = [
  s('mat', 'Ini gasing uri, boleh berpusing lama. Ada juga gasing pangkah, untuk memangkah gasing lawan.', 'This is a gasing uri, it spins for a long time. There is also gasing pangkah, used to strike an opponent\'s top.'),
  d('mat', 'Ore Kelate sokmo main gasing lepas musim menuai.', 'Orang Kelantan selalu main gasing lepas musim menuai.', 'Kelantanese often play tops after the harvest.', ['ore', 'sokmo']),
];
const MISTERI: Line[] = [
  s('misteri', 'Eh! Saya... nak beli nasi kerabu je. Bukan Atuk!', 'Oh! I... just want to buy nasi kerabu. Not Atuk!'),
  d('mek', 'Pakcik ni ado di Terengganu dan Sarawak jugok, kan?', 'Pakcik ni ada di Terengganu dan Sarawak juga, kan?', 'Was this uncle in Terengganu and Sarawak too?'),
];
const ENDING: Line[] = [
  s('atuk', '*Mesej suara* Wau kamu terbang tinggi, cucu! Satu lagi kepingan geran untuk kamu.', '*Voice note* Your kite flew high! Another deed piece for you.'),
  d('mek', 'Kelik sini lagi, boleh kito make nasi kerabu sama-sama!', 'Balik sini lagi, boleh kita makan nasi kerabu sama-sama!', "Come back again, we'll eat nasi kerabu together!", ['kelik', 'make']),
];

const look = {
  mek: { skin: '#C68B5E', shirt: '#F25AA2', pants: '#2D2852', hat: 'tudung', hatColor: '#FFD24A', height: 0.86 },
  moksom: { skin: '#B97A52', shirt: '#9257F2', pants: '#3A3466', hat: 'tudung', hatColor: '#18B5C6' },
  paksu: { skin: '#A86C45', shirt: '#B06B00', pants: '#3A3466', hat: 'kopiah', hatColor: '#FFFFFF' },
  esah: { skin: '#B07A55', shirt: '#25C773', pants: '#2D2852', hat: 'tudung', hatColor: '#7CC8FF' },
  juara: { skin: '#A86C45', shirt: '#EE3D66', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B' },
  awok: { skin: '#B98257', shirt: '#EE3D66', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B' },
  tokwan: { skin: '#9E6A48', shirt: '#ECE9FA', pants: '#3B3566', hat: 'straw', hatColor: '#E8C77A' },
  nor: { skin: '#C48459', shirt: '#4F7BEA', pants: '#2D2852', hat: 'tudung', hatColor: '#9257F2' },
  mat: { skin: '#B07A55', shirt: '#FF7B22', pants: '#3A3466', hat: 'cap', hatColor: '#3D93F0' },
  misteri: { skin: '#B07A55', shirt: '#ECE9FA', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B', shades: true },
} as const;

const needStart = (who: string, text: string, bm: string, en: string) => ({ if: { notFlags: ['pakSuStart'] }, lines: [d(who, text, bm, en)] });

export const KELANTAN: StateDef = {
  id: 'kelantan',
  name: 'Kelantan',
  tagline: 'Serambi Mekah',
  region: 'Pantai Timur',
  travel: '🚗 Memandu Kancil Atuk ke Kota Bharu, Kelantan...',
  about: 'Negeri di timur laut Semenanjung, bersempadan dengan Thailand. Terkenal dengan wau, dikir barat, mak yong, wayang kulit, batik, songket dan nasi kerabu. Ibu negerinya Kota Bharu.',
  aboutEn: 'A northeastern state of the Peninsula bordering Thailand, known for kites, dikir barat, mak yong, shadow puppets, batik, songket and nasi kerabu. Its capital is Kota Bharu.',
  funFact: 'Mak Yong, teater tradisional dari Kelantan, diiktiraf UNESCO sebagai warisan budaya tidak ketara dunia.',
  speakers: {
    mek: { name: 'Mek Ros', color: '#F25AA2', initial: 'M', role: 'Kawan Kelate' },
    moksom: { name: 'Mok Som', color: '#9257F2', initial: 'S', role: 'Peniaga Pasar' },
    paksu: { name: 'Pak Su Wau', color: '#B06B00', initial: 'P', role: 'Tukang Wau' },
    esah: { name: 'Mak Esah', color: '#25C773', initial: 'E', role: 'Penjual Nasi Kerabu' },
    juara: { name: 'Tok Juara', color: '#EE3D66', initial: 'J', role: 'Ketua Dikir Barat' },
    awok: { name: 'Awok-awok', color: '#EE3D66', initial: 'A', role: 'Korus Dikir' },
    tokwan: { name: 'Tok Wan Daud', color: '#4F7BEA', initial: 'D', role: 'Hakim Pesta Wau' },
    nor: { name: 'Cik Nor', color: '#4F7BEA', initial: 'N', role: 'Pemandu Muzium' },
    mat: { name: 'Abang Mat', color: '#FF7B22', initial: 'M', role: 'Pemain Gasing' },
  },
  kamus: KAMUS,
  cards: CARDS,
  decoys: DECOY_CARDS,
  items: [
    { id: 'piala', title: 'Piala Pesta Wau', glyph: '🏆', bm: 'Piala juara Pesta Wau Pantai Cahaya Bulan.' },
    { id: 'gasing', title: 'Gasing Uri', glyph: '🌀', bm: 'Gasing yang boleh berpusing lama, hadiah daripada Abang Mat.' },
    { id: 'misteri', title: 'Pakcik Misteri', glyph: '🕶️', bm: 'Tiga negeri, satu pakcik bersongkok. Siapa dia sebenarnya?' },
    { id: 'geran', title: 'Kepingan Geran (Kelantan)', glyph: '🗺️', bm: 'Kepingan geran tanah Atuk dari Serambi Mekah.' },
  ],
  tasks: [
    { id: 'pasar', label: 'Beli kertas warna di Pasar Siti Khadijah', main: true, npc: 'moksom' },
    { id: 'wau', label: 'Hias wau bulan dengan Pak Su', main: true, npc: 'paksu' },
    { id: 'kerabu', label: 'Masak nasi kerabu dengan Mak Esah', main: true, npc: 'esah' },
    { id: 'dikir', label: 'Berlatih dikir barat dengan Tok Juara', main: true, npc: 'juara' },
    { id: 'pesta', label: 'Naikkan wau di Pesta Wau', main: true, npc: 'tokwan' },
    { id: 'istana', label: 'Lawat Istana Jahar', main: false, npc: 'nor' },
    { id: 'gasing', label: 'Tengok main gasing', main: false, npc: 'mat' },
    { id: 'riddle', label: 'Jawab teka-teki Atuk', main: true },
  ],
  riddle: {
    pantun: [
      'Angin pantai bertiup kencang,',
      'Budak berlari di tepi laut;',
      'Ekornya bulan, sayapnya panjang,',
      'Terbang tinggi apa disebut?',
    ],
    en: 'The beach wind blows strong, / A child runs by the sea; / Its tail a moon, its wings so long, / Flying high, what can it be?',
    answer: 'wau',
    hint: 'Baca pantun sekali lagi: apa yang terbang tinggi dengan ekor seperti bulan?',
    requires: ['pesta'],
    rewardItem: 'geran',
  },
  start: { flag: 'pakSuStart', hint: 'Jumpa Pak Su Wau di kampung sebelah barat', npc: 'paksu' },
  arrive: ARRIVE,
  ending: ENDING,
  buddy: { id: 'mek', speaker: 'mek', at: [2, 15], look: look.mek, rules: [] },
  npcs: [
    {
      id: 'paksu', speaker: 'paksu', at: [-17.5, 3.2], look: look.paksu,
      rules: [
        { if: { notFlags: ['pakSuStart'] }, lines: PAKSU_START, then: [{ do: 'flag', id: 'pakSuStart' }] },
        { if: { notTasks: ['pasar'] }, lines: [d('paksu', 'Kertas warna belum ado lagi. Gi pasar dulu, Mok Som ado jual.', 'Kertas warna belum ada lagi. Pergi pasar dulu, Mok Som ada jual.', "No coloured paper yet. Go to the market first, Mok Som sells it.")] },
        {
          if: { notTasks: ['wau'] }, lines: [s('paksu', 'Kertas dah ada! Wau dihias dengan motif bunga. Kiri kanan mesti sama, baru terbang lurus.', 'We have the paper! A kite is decorated with flower motifs. Both sides must match so it flies straight.')],
          then: [{
            do: 'minigame', winLines: PAKSU_DONE,
            game: { kind: 'pattern', title: 'Hias Wau Bulan', winText: 'Wau bulan kamu cantik dan seimbang, sedia untuk terbang!', intro: 'Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Bentukkan wau bulan!', motif: 'Wau Bulan', target: ['#######', '.#####.', '...#...', '..###..', '...#...', '#..#..#', '.#####.'] },
            win: [{ do: 'task', id: 'wau' }, { do: 'card', id: 'wau' }],
          }],
        },
        { lines: PAKSU_DONE },
      ],
    },
    {
      id: 'moksom', speaker: 'moksom', at: [-4.5, -0.3], look: look.moksom,
      rules: [
        needStart('moksom', 'Demo cari gapo? Jumpa Pak Su Wau dulu, dia tengah cari demo.', 'Kamu cari apa? Jumpa Pak Su Wau dulu, dia tengah cari kamu.', 'Looking for something? See Pak Su Wau first, he is looking for you.'),
        {
          if: { notTasks: ['pasar'] }, lines: MOKSOM_START,
          then: [{
            do: 'minigame', winLines: MOKSOM_DONE,
            game: {
              kind: 'dialect', title: 'Kecek Kelate: Pasar Siti Khadijah', speakerLabel: 'Mok Som berkata:',
              intro: 'Mok Som cakap loghat Kelantan. Pilih maksud yang betul untuk beli kertas warna.',
              rounds: [
                { line: d('moksom', 'Demo nok beli gapo?', 'Kamu nak beli apa?', 'What do you want to buy?', ['demo', 'gapo']), question: 'Apa maksud Mok Som?', options: ['Kamu dari mana?', 'Kamu nak beli apa?', 'Kamu dah makan?'], answer: 1, why: '"Demo" = kamu, "gapo" = apa.' },
                { line: d('moksom', 'Kertas warna ado, tapi loni tinggal sikit.', 'Kertas warna ada, tapi sekarang tinggal sikit.', 'There is coloured paper, but only a little left now.', ['loni']), question: 'Apa maksud "loni"?', options: ['semalam', 'esok', 'sekarang'], answer: 2, why: '"Loni" = sekarang.' },
                { line: d('moksom', 'Ore Kelate sokmo make nasi kerabu pagi-pagi.', 'Orang Kelantan selalu makan nasi kerabu pagi-pagi.', 'Kelantanese often eat nasi kerabu in the morning.', ['ore', 'sokmo', 'make']), question: 'Apa maksud "make"?', options: ['makan', 'buat', 'masak'], answer: 0, why: 'Bunyi -an jadi -e: makan → make, ikan → ike.' },
                { line: d('moksom', 'Bakpo demo nok kertas banyak sangat?', 'Kenapa kamu nak kertas banyak sangat?', 'Why do you want so much paper?', ['bakpo']), question: 'Pilih jawapan yang sesuai:', options: ['"Saya nak tidur."', '"Untuk hias wau Mek Ros!"', '"Saya tak suka kertas."'], answer: 1, why: '"Bakpo" = kenapa. Jawab dengan sopan.' },
                { line: d('moksom', 'Mano rumah Pak Su? Kelik nanti kirim salam.', 'Mana rumah Pak Su? Balik nanti kirim salam.', "Where is Pak Su's house? Say hi when you go back.", ['mano', 'kelik']), question: 'Apa maksud "kelik"?', options: ['pergi', 'lari', 'balik / pulang'], answer: 2, why: '"Kelik" = balik. Bunyi -a jadi -o: mana → mano.' },
              ],
            },
            win: [{ do: 'task', id: 'pasar' }, { do: 'card', id: 'loghat' }, { do: 'card', id: 'pasar' }],
          }],
        },
        { lines: [d('moksom', 'Kirim salam ke Pak Su!', 'Kirim salam pada Pak Su!', 'Say hi to Pak Su!')] },
      ],
    },
    {
      id: 'esah', speaker: 'esah', at: [-14, 8.8], look: look.esah,
      rules: [
        needStart('esah', 'Demo baru sampai? Jumpa Pak Su Wau dulu.', 'Kamu baru sampai? Jumpa Pak Su Wau dulu.', 'Just arrived? See Pak Su Wau first.'),
        {
          if: { notTasks: ['kerabu'] }, lines: ESAH_START,
          then: [{
            do: 'minigame', winLines: ESAH_DONE,
            game: { kind: 'sequence', title: 'Masak Nasi Kerabu', winText: 'Nasi biru, ulam segar dan budu. Nasi kerabu siap!', intro: 'Susun langkah memasak nasi kerabu ikut turutan.', steps: ['Rendam bunga telang dalam air panas', 'Masak nasi dengan air bunga telang yang biru', 'Hiris ulam: daun kesum, kacang botol dan taugeh', 'Sediakan kerisik, sambal dan ikan goreng', 'Hidang nasi biru dengan ulam dan keropok'] },
            win: [{ do: 'task', id: 'kerabu' }, { do: 'card', id: 'nasikerabu' }],
          }],
        },
        { lines: ESAH_DONE },
      ],
    },
    {
      id: 'juara', speaker: 'juara', at: [17, 9.4], look: look.juara,
      rules: [
        needStart('juara', 'Kumpulan kami tengah berlatih. Jumpa Pak Su Wau dulu, nanti maghi sini.', 'Kumpulan kami tengah berlatih. Jumpa Pak Su Wau dulu, nanti mari sini.', 'We are rehearsing. See Pak Su Wau first, then come here.'),
        {
          if: { notTasks: ['dikir'] }, lines: JUARA_START,
          then: [{
            do: 'minigame', winLines: JUARA_DONE,
            game: { kind: 'rhythm', title: 'Dikir Barat', intro: 'Tekan TEPUK bila bulatan biru sampai ke garis, LENGGOK bila bulatan kuning sampai.', bpm: 104, keys: ['TEPUK', 'LENGGOK'], pass: 0.65, dancer: 'dikir', pattern: 'L...L...L.L.P...L...L...L.L.P...P...L.L.L...P...L.L.L.L.P...P...L...L.L.P.' },
            win: [{ do: 'task', id: 'dikir' }, { do: 'card', id: 'dikir' }],
          }],
        },
        { lines: JUARA_DONE },
      ],
    },
    { id: 'awok1', speaker: 'awok', at: [15.2, 8.6], look: look.awok, rules: [{ lines: [s('awok', 'Tepuk! Tepuk! Ikut rentak rebana!', 'Clap! Clap! Follow the drum!')] }] },
    { id: 'awok2', speaker: 'awok', at: [18.8, 8.6], look: look.awok, rules: [{ lines: [s('awok', 'Pesta esok kami main dikir barat lepas pertandingan wau.', 'Tomorrow we perform dikir barat after the kite contest.')] }] },
    {
      id: 'tokwan', speaker: 'tokwan', at: [5.5, -12.5], face: 0.4, look: look.tokwan,
      rules: [
        {
          if: { tasks: ['pasar', 'wau', 'kerabu', 'dikir'], notTasks: ['pesta'] }, lines: PESTA,
          then: [{
            do: 'minigame', winLines: PESTA_DONE,
            game: { kind: 'kite', title: 'Naikkan Wau Bulan', intro: 'Tahan butang (atau SPACE) untuk naikkan wau, lepas untuk turun. Kekalkan wau dalam jalur hijau ZON TERBANG!', target: 10, seconds: 55 },
            win: [{ do: 'task', id: 'pesta' }, { do: 'item', id: 'piala' }, { do: 'journal', tab: 'riddle' }],
          }],
        },
        { if: { tasks: ['pesta'] }, lines: [s('tokwan', 'Juara tahun ni! Datang lagi tahun depan.', "This year's champion! Come again next year.")] },
        { lines: [d('tokwan', 'Pesta wau mulo bilo semuo siap: wau, bekal, dikir. Gi siapke dulu.', 'Pesta wau mula bila semua siap: wau, bekal, dikir. Pergi siapkan dulu.', 'The kite festival starts when everything is ready: kite, food, dikir. Go get ready.')] },
      ],
    },
    {
      id: 'nor', speaker: 'nor', at: [19.5, 4.6], look: look.nor,
      rules: [
        { if: { notTasks: ['istana'] }, lines: NOR, then: [{ do: 'task', id: 'istana' }, { do: 'card', id: 'istana' }] },
        { lines: [s('nor', 'Datanglah lagi, banyak lagi ukiran nak dilihat!', 'Come again, there is much more carving to see!')] },
      ],
    },
    {
      id: 'mat', speaker: 'mat', at: [8.2, 12.6], face: -1.2, look: look.mat,
      rules: [
        { if: { notTasks: ['gasing'] }, lines: MAT, then: [{ do: 'task', id: 'gasing' }, { do: 'item', id: 'gasing' }] },
        { lines: [s('mat', 'Gasing ni boleh pusing lebih sejam kalau dilambung betul!', 'This top can spin for over an hour if thrown right!')] },
      ],
    },
    {
      id: 'misteri', speaker: 'misteri', at: [-27.5, -6], face: 0.5, look: look.misteri, secret: true,
      rules: [
        { if: { notFlags: ['misteri'] }, lines: MISTERI, then: [{ do: 'flag', id: 'misteri' }, { do: 'item', id: 'misteri' }] },
        { lines: [s('misteri', 'Nasi kerabu! Saya cari nasi kerabu je!', 'Nasi kerabu! I am just looking for nasi kerabu!')] },
      ],
    },
  ],
  triggers: [
    { id: 'long', at: [0, 9.5], radius: 3.5, if: { notFlags: ['longSeen'] }, lines: LONG_CAMEO, then: [{ do: 'flag', id: 'longSeen' }], actor: { look: LONG_LOOK, at: [3, 11] } },
  ],
  world: {
    half: [34, 20],
    ground: '#7EC255',
    sand: '#F2D99A',
    seaZ: -16,
    beach: 7,
    walkways: [],
    spawn: [0, 16],
    sky: ['#86CDF2', '#FFE6BC'],
    paths: [[[0, 16], [0, 6]], [[0, -4.5], [0, -9.5]], [[-4, 7], [-14, 10.6]], [[-4, 7], [-17, 4.5]], [[4, 7], [17, 12.4]], [[4, 7], [20, 5.6]]],
    props: [
      { kind: 'marketHall', at: [0, 1], color: '#18B5C6', label: 'Pasar Siti Khadijah' },
      { kind: 'stall', at: [-4.5, 0.9], color: '#F25AA2', label: 'Kertas & Barang Mok Som' },
      { kind: 'stall', at: [4.5, 0.9], color: '#FFB224' },
      { kind: 'stall', at: [-4.5, 4.6], color: '#9257F2' },
      { kind: 'stall', at: [4.5, 4.6], color: '#25C773' },
      { kind: 'car', at: [-2.4, 17], rot: 0.3 },
      { kind: 'sign', at: [-3.6, 10], label: 'Kota Bharu' },
      // Pak Su's kampung and his kites
      { kind: 'stiltHouse', at: [-23, -1.5], rot: 0.2, color: '#B9773F' },
      { kind: 'wau', at: [-16, 0.4], y: 2.1, color: '#E6233F' },
      { kind: 'wau', at: [-19.2, 0.6], y: 2.1, color: '#3D93F0' },
      { kind: 'wau', at: [-13, 0.8], y: 2.1, color: '#25C773' },
      { kind: 'flowers', at: [-20, 6] },
      // nasi kerabu stall
      { kind: 'stall', at: [-14, 10], color: '#3D93F0', label: 'Nasi Kerabu Mak Esah' },
      { kind: 'umbrella', at: [-10, 12.5], color: '#3D93F0' },
      // dikir barat stage
      { kind: 'wakaf', at: [17, 8.6] },
      // Istana Jahar
      { kind: 'rumah12', at: [24.5, -2], scale: 1.2 },
      { kind: 'sign', at: [20.5, 6.6], label: 'Istana Jahar' },
      // gasing
      { kind: 'gasing', at: [10.5, 12.6] },
      // Pantai Cahaya Bulan: kites over the sea, bunting
      { kind: 'bunting', at: [-4, -10.2] },
      { kind: 'bunting', at: [12, -10.2] },
      { kind: 'wau', at: [-10, -24], y: 9, color: '#E6233F', label: 'flying' },
      { kind: 'wau', at: [3, -28], y: 11.5, color: '#FFB224', label: 'flying' },
      { kind: 'wau', at: [14, -22], y: 8, color: '#9257F2', label: 'flying' },
      { kind: 'wau', at: [-22, -27], y: 10, color: '#25C773', label: 'flying' },
      { kind: 'palm', at: [-30, -9.8] }, { kind: 'palm', at: [-18, -9.6] }, { kind: 'palm', at: [22, -9.8] }, { kind: 'palm', at: [30, -10] },
      { kind: 'palm', at: [-26, 14] }, { kind: 'palm', at: [28, 15] },
      { kind: 'tree', at: [-30, 4] }, { kind: 'tree', at: [12, 17] }, { kind: 'tree', at: [-12, 17] }, { kind: 'tree', at: [30, 9] },
      { kind: 'lamp', at: [-6, 8.5] }, { kind: 'lamp', at: [6, 8.5] },
      { kind: 'rock', at: [-12, -15.4] }, { kind: 'rock', at: [25, -15.2] },
    ],
  },
};
