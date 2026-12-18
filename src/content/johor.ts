// Wasiat Atuk: JOHOR. Same StateDef template as the other states.
// Johor Malay and Javanese lines are FIRST DRAFTS: check them with Johor speakers
// (Muar / Batu Pahat) and Javanese-Johor community members before release (DESIGN.md section 13).
// Facts marked "menurut cerita" are popular stories, not settled history.
import type { Card, Line, StateDef, Word } from './types';
import { LONG_LOOK } from './looks';

const d = (who: string, text: string, bm: string, en: string, learn?: string[]): Line =>
  ({ who, text, bm, en, dialect: true, learn });
const s = (who: string, text: string, en: string): Line => ({ who, text, en });

// ---------------------------------------------------------------- language
const KAMUS: Record<string, Word> = {
  korang: { word: 'korang', bm: 'kamu semua', en: 'you (plural)', note: 'Johor (kau orang)' },
  diorang: { word: 'diorang', bm: 'mereka', en: 'they', note: 'Johor (dia orang)' },
  mende: { word: 'mende', bm: 'benda / apa', en: 'thing / what', note: 'Johor' },
  ngape: { word: 'ngape', bm: 'kenapa', en: 'why', note: 'Johor' },
  wak: { word: 'Wak', bm: 'panggilan pak cik atau mak cik yang lebih tua', en: 'respectful title for an older uncle or aunt', note: 'Jawa (Uwak)' },
  monggo: { word: 'monggo', bm: 'silakan / jemput', en: 'please, go ahead', note: 'Jawa' },
  maturnuwun: { word: 'matur nuwun', bm: 'terima kasih', en: 'thank you', note: 'Jawa' },
};

// ---------------------------------------------------------------- cards
const CARDS: Card[] = [
  {
    id: 'laksa', cat: 'Makanan', title: 'Laksa Johor', color: '#25C773', glyph: '🍝',
    bm: 'Laksa berkuah ikan, santan dan kerisik, dimakan dengan spageti, ulam dan sambal belacan. Menurut cerita, Sultan Abu Bakar suka spageti selepas melawat Eropah, jadi laksa Johor pun guna spageti.',
    en: 'A laksa of fish, coconut milk and toasted coconut, eaten with spaghetti, fresh herbs and sambal belacan. The story goes that Sultan Abu Bakar loved spaghetti after visiting Europe, so Johor laksa uses it.',
  },
  {
    id: 'loghat', cat: 'Loghat', title: 'Bahasa Johor-Riau', color: '#18B5C6', glyph: '💬',
    bm: 'Bahasa Melayu baku yang dipelajari di sekolah berasaskan loghat Johor-Riau. Orang Johor sebut hujung "a" macam "e" ("ape", "mane") dan guna "korang", "diorang", "mende" dan "ngape".',
    en: 'Standard Malay taught in school is based on the Johor-Riau dialect. Johoreans say a final "a" like "e" ("ape", "mane") and use "korang" (you all), "diorang" (they), "mende" (what) and "ngape" (why).',
  },
  {
    id: 'teluk', cat: 'Pakaian / Kraf', title: 'Baju Teluk Belanga', color: '#E6233F', glyph: '👘',
    bm: 'Baju kurung tanpa kolar. Lehernya dikemas dengan jahitan halus yang dipanggil "tulang belut". Namanya dari Teluk Belanga di Singapura, tempat pemerintah Johor bersemayam sebelum berpindah ke Johor Bahru.',
    en: 'A collarless baju kurung. The neckline is finished with fine "tulang belut" (eel-bone) stitching. It is named after Teluk Belanga in Singapore, where Johor\'s rulers lived before moving to Johor Bahru.',
  },
  {
    id: 'zapin', cat: 'Seni / Permainan', title: 'Tarian Zapin', color: '#FFB224', glyph: '🪘',
    bm: 'Tarian yang dibawa pedagang Arab, kemudian menjadi tarian Melayu. Diiringi gambus dan marwas, dibuka dengan petikan gambus (taksim). Johor terkenal sebagai rumah zapin.',
    en: 'A dance brought by Arab traders that became a Malay dance. Played on the gambus lute and marwas drums, it opens with a gambus solo (taksim). Johor is known as the home of zapin.',
  },
  {
    id: 'rumahlimas', cat: 'Seni Bina', title: 'Rumah Limas Johor', color: '#9257F2', glyph: '🏠',
    bm: 'Rumah kayu bertiang dengan bumbung limas: empat sisi bertemu di puncak. Hujung atapnya dihias papan ukir yang dipanggil "lebah bergantung".',
    en: 'A wooden house on posts with a limas roof: four sides meeting at the top. Its eaves are trimmed with carved boards called "lebah bergantung" (hanging bees).',
  },
  {
    id: 'kudakepang', cat: 'Perayaan / Adat', title: 'Kuda Kepang', color: '#EE3D66', glyph: '🐎',
    bm: 'Tarian rakyat yang dibawa masyarakat Jawa ke Johor. Penari "menunggang" kuda daripada buluh yang dianyam (kepang = anyam), diiringi gendang, gong dan angklung, biasanya di majlis kahwin dan keramaian.',
    en: 'A folk dance brought to Johor by the Javanese community. Dancers "ride" horses of woven bamboo (kepang = plaited), with drums, gongs and angklung, usually at weddings and festivals.',
  },
];

const DECOY_CARDS = [
  { id: 'dikir', title: 'Dikir Barat', from: 'Kelantan', glyph: '👏' },
  { id: 'ngajat', title: 'Tarian Ngajat', from: 'Sarawak', glyph: '🪶' },
  { id: 'branyo', title: 'Tarian Branyo', from: 'Melaka', glyph: '💃' },
];

// ---------------------------------------------------------------- scripts
const ARRIVE: Line[] = [
  s('narrator', 'Muar, Johor. Bandar Diraja di tepi Sungai Muar. Bau mee bandung dan otak-otak di mana-mana.', 'Muar, Johor. A royal town on the Muar River. The smell of mee bandung and otak-otak everywhere.'),
  d('dila', 'Assalamualaikum! Awak cucu Tok Ali ke? Saye Dila.', 'Assalamualaikum! Kamu cucu Tok Ali ke? Saya Dila.', "Assalamualaikum! Are you Tok Ali's grandkid? I'm Dila."),
  s('dila', 'Wak Karto, kawan lama Atuk awak, tunggu di Kampung Parit Jawa sebelah barat. Jom!', 'Wak Karto, your Atuk\'s old friend, is waiting in Kampung Parit Jawa to the west. Come on!'),
];

const LONG_CAMEO: Line[] = [
  s('long', 'Aku dah makan laksa Johor tiga mangkuk! Jawapan teka-teki Johor mesti... SPAGETI!', 'I have eaten three bowls of Johor laksa! The Johor answer must be... SPAGHETTI!'),
  s('narrator', '*Ting!* Mesej suara daripada Atuk: "Kenyang, Long? Tapi salah."', '*Ding!* Voice note from Atuk: "Full, Long? But wrong."'),
  s('long', 'Takpe! Aku pergi Singapura, cari jawapan kat sana!', 'Never mind! I will go to Singapore and find the answer there!'),
  s('narrator', '*Ting!* "Long... Singapura bukan negeri dalam Malaysia."', '*Ding!* "Long... Singapore is not a state of Malaysia."'),
  d('dila', 'Sepupu awak ni memang macam tu ke?', 'Sepupu kamu ni memang macam tu ke?', 'Is your cousin always like this?'),
];

const WAK_START: Line[] = [
  d('wak', 'Monggo, monggo! Masuk, cucu Ali. Panggil saja Wak.', 'Jemput, jemput! Masuk, cucu Ali. Panggil saja Pak Cik.', "Welcome, welcome! Come in, Ali's grandchild. Just call me Wak.", ['monggo', 'wak']),
  s('wak', 'Datuk nenek Wak datang dari Tanah Jawa dulu. Mereka bawa kuda kepang, nasi ambeng, macam-macam. Sekarang semua tu jadi budaya Johor.', 'My grandparents came from Java long ago. They brought kuda kepang, nasi ambeng and more. Now it is all part of Johor.'),
  s('wak', 'Rumah Wak ni Rumah Limas Johor. Tengok bumbung: empat sisi bertemu di puncak, macam limas.', 'My house is a Johor limas house. Look at the roof: four sides meeting at the top, like a pyramid.'),
  s('wak', 'Johor ni macam laksa Johor: ada ikan, ada santan, ada... spageti! Lain-lain asal, tapi sedap bila bercampur.', 'Johor is like Johor laksa: fish, coconut milk and... spaghetti! Different origins, but delicious together.'),
  s('wak', 'Pergi belajar cakap Johor dengan Mak Andak, anyam kuda kepang dengan Mas Joko, menari zapin dengan Cikgu Hamid dan cuba baju Teluk Belanga di kedai Mak Engku. Lepas tu, kita masak laksa!', 'Go learn Johor speech with Mak Andak, weave a kuda kepang with Mas Joko, dance zapin with Cikgu Hamid and try a Teluk Belanga at Mak Engku\'s shop. Then we cook laksa!'),
];
const WAK_LAKSA: Line[] = [
  s('wak', 'Orang Jawa masak laksa Johor? Boleh! Ini Johor, semua orang kongsi resipi.', 'A Javanese man cooking Johor laksa? Of course! This is Johor, everyone shares recipes.'),
];
const WAK_DONE: Line[] = [
  d('wak', 'Matur nuwun, cucu! Sedap tenan!', 'Terima kasih, cucu! Sedap betul!', 'Thank you, grandchild! Really delicious!', ['maturnuwun']),
];

const ANDAK_START: Line[] = [
  d('andak', 'Mari, mari! Mee bandung Muar paling sedap. Sambil makan, Mak Andak ajar korang cakap Johor.', 'Mari, mari! Mee bandung Muar paling sedap. Sambil makan, Mak Andak ajar kamu semua cakap Johor.', 'Come, come! The best Muar mee bandung. While you eat, I will teach you Johor speech.', ['korang']),
];
const ANDAK_DONE: Line[] = [d('andak', 'Pandai! Dah macam budak Muar dah awak ni.', 'Pandai! Dah macam budak Muar dah kamu ni.', 'Clever! You sound like a Muar kid already.')];

const JOKO_START: Line[] = [
  s('joko', 'Ini kuda kepang. "Kepang" maksudnya anyam. Badan kuda dibuat daripada buluh yang dianyam.', 'This is a kuda kepang. "Kepang" means plaited. The horse is made of woven bamboo.'),
  s('joko', 'Malam ni ada persembahan, tapi satu kuda belum siap. Tolong Mas anyam coraknya!', 'There is a show tonight, but one horse is not finished. Help me weave its pattern!'),
];
const JOKO_DONE: Line[] = [s('joko', 'Kuda kamu dah siap! Malam ni kami menari, diiringi gendang, gong dan angklung.', 'Your horse is ready! Tonight we dance to drums, gongs and angklung.')];

const HAMID_START: Line[] = [
  s('hamid', 'Selamat datang ke Tanjung Emas! Zapin dibawa pedagang Arab, kemudian jadi tarian Melayu. Johor terkenal sebagai rumah zapin.', 'Welcome to Tanjung Emas! Zapin came with Arab traders, then became a Malay dance. Johor is known as the home of zapin.'),
  s('hamid', 'Dengar marwas. Langkah ke depan, langkah ke belakang, ikut rentak!', 'Listen to the marwas drums. Step forward, step back, follow the beat!'),
];
const HAMID_DONE: Line[] = [s('hamid', 'Bagus! Langkah kamu kemas. Tahun depan masuk pertandingan zapin!', 'Great! Neat steps. Join the zapin competition next year!')];

const ENGKU: Line[] = [
  s('engku', 'Ini baju kurung Teluk Belanga. Tengok leher dia: tak ada kolar, cuma jahitan halus yang dipanggil "tulang belut".', 'This is a Teluk Belanga baju kurung. Look at the neck: no collar, just fine stitching called "tulang belut".'),
  s('engku', 'Namanya dari Teluk Belanga di Singapura, tempat pemerintah Johor bersemayam dulu, sebelum berpindah ke Johor Bahru.', 'It is named after Teluk Belanga in Singapore, where Johor\'s rulers lived before moving to Johor Bahru.'),
  d('dila', 'Cantik! Awak nampak macam nak pergi beraya.', 'Cantik! Kamu nampak macam nak pergi beraya.', 'Nice! You look like you are off to Hari Raya.'),
];
const TON: Line[] = [
  s('ton', 'Otak-otak Muar! Isi ikan, santan dan rempah, dibalut daun kelapa, lepas tu dibakar atas bara.', 'Muar otak-otak! Fish, coconut milk and spices, wrapped in coconut leaf, then grilled over charcoal.'),
];
const LEMAN: Line[] = [
  s('leman', 'Ini ladang nanas Pak Leman. Johor pengeluar nanas terbesar di Malaysia!', 'This is my pineapple farm. Johor grows more pineapples than any other state in Malaysia!'),
  s('leman', 'Tahu tak? Mahkota nanas boleh ditanam semula. Tunggu lebih setahun, dapat buah baru.', 'Did you know? A pineapple crown can be replanted. Wait over a year and you get a new fruit.'),
];
const DIN: Line[] = [
  s('din', 'Gambus ni macam buah pir terbelah dua. Zapin selalu dibuka dengan petikan gambus seorang diri, namanya taksim.', 'This gambus looks like half a pear. Zapin always opens with a solo on the gambus, called the taksim.'),
];
const MISTERI: Line[] = [
  s('misteri', 'Eh! Saya... penjual nanas. Ya. Nanas. Bukan Atuk!', 'Oh! I am... a pineapple seller. Yes. Pineapples. Not Atuk!'),
  d('dila', 'Penjual nanas tapi tak de nanas pun. Pelik betul pakcik tu.', 'Penjual nanas tapi tak ada nanas pun. Pelik betul pakcik tu.', 'A pineapple seller with no pineapples. What a strange uncle.'),
];
const ENDING: Line[] = [
  s('atuk', '*Mesej suara* Johor, tempat bahasa Melayu kita berakar. Bagus, cucu! Satu lagi kepingan geran.', '*Voice note* Johor, where our Malay language has its roots. Well done! Another deed piece.'),
  d('dila', 'Matur nuwun! Eh, itu cakap Wak. Datang lagi, kite makan laksa!', 'Terima kasih! Eh, itu cakap Wak. Datang lagi, kita makan laksa!', "Matur nuwun! Oops, that's Wak's word. Come again, we'll eat laksa!", ['maturnuwun']),
];

const look = {
  dila: { skin: '#C48459', shirt: '#18B5C6', pants: '#2D2852', hat: 'tudung', hatColor: '#FFD24A', height: 0.86 },
  wak: { skin: '#9E6A48', shirt: '#8A5A33', pants: '#2D2852', hat: 'kopiah', hatColor: '#ECE9FA', height: 0.94 },
  andak: { skin: '#B07A55', shirt: '#F25AA2', pants: '#3A3466', hat: 'tudung', hatColor: '#9257F2' },
  joko: { skin: '#A86E48', shirt: '#160F2B', pants: '#E6233F', hat: 'none' },
  hamid: { skin: '#B07A55', shirt: '#18B5C6', pants: '#18B5C6', hat: 'songkok', hatColor: '#160F2B' },
  din: { skin: '#9E6A48', shirt: '#ECE9FA', pants: '#2D2852', hat: 'kopiah', hatColor: '#ECE9FA' },
  engku: { skin: '#C48459', shirt: '#9257F2', pants: '#3A3466', hat: 'tudung', hatColor: '#FFD24A' },
  ton: { skin: '#B07A55', shirt: '#25C773', pants: '#3A3466', hat: 'tudung', hatColor: '#FF7B22' },
  leman: { skin: '#8E5A3A', shirt: '#FFB224', pants: '#3A3466', hat: 'straw', hatColor: '#E8C77A' },
  misteri: { skin: '#B07A55', shirt: '#ECE9FA', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B', shades: true },
} as const;

const needWak = (who: string, text: string, en: string) => ({ if: { notFlags: ['wakStart'] }, lines: [s(who, text, en)] });

export const JOHOR: StateDef = {
  id: 'johor',
  name: 'Johor',
  tagline: 'Darul Takzim',
  region: 'Selatan',
  travel: '🚗 Memandu Kancil Atuk ke Muar, Johor...',
  about: 'Negeri paling selatan di Semenanjung, bersempadan dengan Singapura. Terkenal dengan zapin, kuda kepang, nanas dan laksa Johor. Bahasa Melayu baku berasaskan loghat Johor-Riau. Ibu negerinya Johor Bahru.',
  aboutEn: 'The southernmost state of the Peninsula, next to Singapore. Known for zapin, kuda kepang, pineapples and Johor laksa. Standard Malay is based on the Johor-Riau dialect. Its capital is Johor Bahru.',
  funFact: 'Tanjung Piai di Johor ialah hujung paling selatan tanah besar benua Asia.',
  speakers: {
    dila: { name: 'Dila', color: '#18B5C6', initial: 'D', role: 'Kawan Johor' },
    wak: { name: 'Wak Karto', color: '#8A5A33', initial: 'W', role: 'Kawan Atuk' },
    andak: { name: 'Mak Andak', color: '#F25AA2', initial: 'A', role: 'Penjual Mee Bandung' },
    joko: { name: 'Mas Joko', color: '#E6233F', initial: 'J', role: 'Penari Kuda Kepang' },
    hamid: { name: 'Cikgu Hamid', color: '#18B5C6', initial: 'H', role: 'Guru Zapin' },
    din: { name: 'Pak Din', color: '#FFB224', initial: 'D', role: 'Pemain Gambus' },
    engku: { name: 'Mak Engku', color: '#9257F2', initial: 'E', role: 'Tukang Jahit' },
    ton: { name: 'Kak Ton', color: '#25C773', initial: 'T', role: 'Penjual Otak-Otak' },
    leman: { name: 'Pak Leman', color: '#FFB224', initial: 'L', role: 'Pekebun Nanas' },
  },
  kamus: KAMUS,
  cards: CARDS,
  decoys: DECOY_CARDS,
  items: [
    { id: 'meebandung', title: 'Mee Bandung Muar', glyph: '🍜', bm: 'Mee berkuah pekat udang dan telur, kebanggaan Muar.' },
    { id: 'kuda', title: 'Kuda Kepang Mini', glyph: '🐎', bm: 'Kuda anyaman buluh yang kamu siapkan untuk Mas Joko.' },
    { id: 'otak', title: 'Otak-Otak Muar', glyph: '🍢', bm: 'Ikan berempah dibalut daun kelapa dan dibakar atas bara.' },
    { id: 'nanas', title: 'Nanas Johor', glyph: '🍍', bm: 'Hadiah Pak Leman dari ladang nanas.' },
    { id: 'misteri', title: 'Pakcik Misteri', glyph: '🕶️', bm: 'Enam negeri. Pakcik yang sama. Siapa sebenarnya dia?' },
    { id: 'geran', title: 'Kepingan Geran (Johor)', glyph: '🗺️', bm: 'Kepingan geran tanah Atuk dari Darul Takzim.' },
  ],
  tasks: [
    { id: 'loghat', label: 'Belajar cakap Johor dengan Mak Andak', main: true, npc: 'andak' },
    { id: 'kuda', label: 'Anyam kuda kepang dengan Mas Joko', main: true, npc: 'joko' },
    { id: 'zapin', label: 'Menari zapin dengan Cikgu Hamid', main: true, npc: 'hamid' },
    { id: 'teluk', label: 'Cuba baju Teluk Belanga di kedai Mak Engku', main: true, npc: 'engku' },
    { id: 'laksa', label: 'Masak laksa Johor dengan Wak Karto', main: true, npc: 'wak' },
    { id: 'otak', label: 'Bakar otak-otak dengan Kak Ton', main: false, npc: 'ton' },
    { id: 'nanas', label: 'Lawat ladang nanas Pak Leman', main: false, npc: 'leman' },
    { id: 'riddle', label: 'Jawab teka-teki Atuk', main: true },
  ],
  riddle: {
    pantun: [
      'Pergi ke Muar menaiki perahu,',
      'Singgah sebentar di Tanjung Emas;',
      'Gambus dipetik, marwas dipalu,',
      'Tarian apa langkahnya pantas?',
    ],
    en: 'Going to Muar by boat, / Stopping a while at Tanjung Emas; / The gambus is plucked, the marwas is drummed, / Which dance has such quick steps?',
    answer: 'zapin',
    hint: 'Baca pantun sekali lagi: tarian apa yang diiringi gambus dan marwas?',
    requires: ['laksa'],
    rewardItem: 'geran',
  },
  start: { flag: 'wakStart', hint: 'Jumpa Wak Karto di Kampung Parit Jawa', npc: 'wak' },
  arrive: ARRIVE,
  ending: ENDING,
  buddy: { id: 'dila', speaker: 'dila', at: [1.6, 15.5], look: look.dila, rules: [] },
  npcs: [
    {
      id: 'wak', speaker: 'wak', at: [-21, 5.4], look: look.wak,
      rules: [
        { if: { notFlags: ['wakStart'] }, lines: WAK_START, then: [{ do: 'flag', id: 'wakStart' }, { do: 'card', id: 'rumahlimas' }] },
        {
          if: { tasks: ['loghat', 'kuda', 'zapin', 'teluk'], notTasks: ['laksa'] }, lines: WAK_LAKSA,
          then: [{
            do: 'minigame', winLines: WAK_DONE,
            game: { kind: 'sequence', title: 'Masak Laksa Johor', winText: 'Kuah pekat, spageti dan ulam segar. Laksa Johor siap!', intro: 'Susun langkah memasak laksa Johor ikut turutan.', steps: ['Rebus ikan dan buang tulangnya', 'Kisar isi ikan bersama bawang, serai dan lengkuas', 'Tumis rempah kari sampai naik bau', 'Masukkan ikan kisar, santan dan kerisik, masak sampai pekat', 'Rebus spageti dan toskan', 'Hidang dengan ulam, sambal belacan dan limau kasturi'] },
            win: [{ do: 'task', id: 'laksa' }, { do: 'card', id: 'laksa' }, { do: 'journal', tab: 'riddle' }],
          }],
        },
        { if: { tasks: ['laksa'] }, lines: [s('wak', 'Teka-teki Ali jangan lupa! Ingat apa yang kamu nampak di Tanjung Emas.', "Don't forget Ali's riddle! Remember what you saw at Tanjung Emas.")] },
        { lines: [s('wak', 'Belum siap lagi? Mak Andak, Mas Joko, Cikgu Hamid dan Mak Engku dulu.', 'Not done yet? Mak Andak, Mas Joko, Cikgu Hamid and Mak Engku first.')] },
      ],
    },
    {
      id: 'andak', speaker: 'andak', at: [6.2, 2.4], face: -0.8, look: look.andak,
      rules: [
        needWak('andak', 'Wak Karto cari kamu tadi. Rumah dia di Kampung Parit Jawa, sebelah barat.', 'Wak Karto was looking for you. His house is in Kampung Parit Jawa, to the west.'),
        {
          if: { notTasks: ['loghat'] }, lines: ANDAK_START,
          then: [{
            do: 'minigame', winLines: ANDAK_DONE,
            game: {
              kind: 'dialect', title: 'Cakap Johor', speakerLabel: 'Mak Andak berkata:',
              intro: 'Mak Andak cakap loghat Johor. Pilih maksud yang betul.',
              rounds: [
                { line: d('andak', 'Korang nak makan ape? Mee bandung ke mee rebus?', 'Kamu semua nak makan apa? Mee bandung atau mee rebus?', 'What do you all want to eat? Mee bandung or mee rebus?', ['korang']), question: 'Apa maksud "korang"?', options: ['kami', 'kamu semua', 'mereka'], answer: 1, why: '"Korang" = kau orang = kamu semua. "Kitorang" pula = kami.' },
                { line: d('andak', 'Diorang tu datang dari KL semata-mata nak makan mee bandung.', 'Mereka tu datang dari KL semata-mata nak makan mee bandung.', 'They came all the way from KL just for mee bandung.', ['diorang']), question: 'Siapa "diorang"?', options: ['mereka', 'kita', 'saya'], answer: 0, why: '"Diorang" = dia orang = mereka.' },
                { line: d('andak', 'Mende tu dalam beg awak? Buku Atuk?', 'Benda apa tu dalam beg kamu? Buku Atuk?', "What's that in your bag? Atuk's journal?", ['mende']), question: 'Apa maksud "mende"?', options: ['benda / apa', 'mana', 'bila'], answer: 0, why: '"Mende" = benda, atau apa.' },
                { line: d('andak', 'Ngape muke awak merah? Pedas sangat ke?', 'Kenapa muka kamu merah? Pedas sangat ke?', 'Why is your face red? Too spicy?', ['ngape']), question: '"Ngape" bermaksud...', options: ['bila', 'kenapa', 'bagaimana'], answer: 1, why: '"Ngape" = kenapa. Perasan tak? "Muke" = muka: orang Johor sebut hujung "a" macam "e".' },
                { line: s('andak', 'Orang kata cakap Johor bunyi macam bahasa buku teks. Tau tak kenape?', 'People say Johor speech sounds like a textbook. Know why?'), question: 'Kenapa loghat Johor dekat dengan Bahasa Melayu baku?', options: ['Sebab orang Johor suka membaca', 'Bahasa Melayu baku berasaskan loghat Johor-Riau', 'Sebab Johor dekat dengan Singapura'], answer: 1, why: 'Bahasa Melayu baku yang kita belajar di sekolah berasaskan loghat Johor-Riau.' },
              ],
            },
            win: [{ do: 'task', id: 'loghat' }, { do: 'card', id: 'loghat' }, { do: 'item', id: 'meebandung' }],
          }],
        },
        { lines: ANDAK_DONE },
      ],
    },
    {
      id: 'joko', speaker: 'joko', at: [-12.6, 10.6], look: look.joko,
      rules: [
        needWak('joko', 'Kuda kepang ni untuk malam nanti. Jumpa Wak Karto dulu, dia datuk Mas!', "These horses are for tonight. See Wak Karto first, he's my grandfather!"),
        {
          if: { notTasks: ['kuda'] }, lines: JOKO_START,
          then: [{
            do: 'minigame', winLines: JOKO_DONE,
            game: { kind: 'pattern', title: 'Anyam Kuda Kepang', winText: 'Anyaman kelarai kamu kemas. Kuda kepang sedia untuk menari!', intro: 'Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Anyam corak kelarai pada badan kuda!', motif: 'Kelarai', boardLabel: 'Anyam di sini', note: 'Kuda kepang dianyam daripada bilah buluh, bilah demi bilah. Corak kelarai selalunya simetri, kiri sama dengan kanan.', target: ['#.....#', '.#...#.', '..#.#..', '#..#..#', '.#...#.', '..#.#..', '...#...'] },
            win: [{ do: 'task', id: 'kuda' }, { do: 'card', id: 'kudakepang' }, { do: 'item', id: 'kuda' }],
          }],
        },
        { lines: JOKO_DONE },
      ],
    },
    {
      id: 'hamid', speaker: 'hamid', at: [21, 14.8], look: look.hamid,
      rules: [
        needWak('hamid', 'Pentas zapin ni dibuka petang nanti. Pergi jumpa Wak Karto dulu.', 'The zapin stage opens this afternoon. Go and see Wak Karto first.'),
        {
          if: { notTasks: ['zapin'] }, lines: HAMID_START,
          then: [{
            do: 'minigame', winLines: HAMID_DONE,
            game: { kind: 'rhythm', title: 'Tarian Zapin', intro: 'Tekan MAJU bila bulatan biru sampai ke garis, UNDUR bila bulatan kuning sampai. Ikut rentak marwas!', bpm: 100, keys: ['MAJU', 'UNDUR'], pass: 0.65, dancer: 'zapin', pattern: 'L.L.P...L.L.P...L...L...P.P.L...L.L.P...L.P.L.P...P...L.L.P...L...P...' },
            win: [{ do: 'task', id: 'zapin' }, { do: 'card', id: 'zapin' }],
          }],
        },
        { lines: HAMID_DONE },
      ],
    },
    { id: 'din', speaker: 'din', at: [24.6, 14], look: look.din, rules: [{ lines: DIN }] },
    {
      id: 'engku', speaker: 'engku', at: [-5, 0.6], look: look.engku,
      rules: [
        needWak('engku', 'Kedai jahit Mak Engku buka. Tapi jumpa Wak Karto dulu, nak.', 'My tailor shop is open. But see Wak Karto first, dear.'),
        { if: { notTasks: ['teluk'] }, lines: ENGKU, then: [{ do: 'task', id: 'teluk' }, { do: 'card', id: 'teluk' }] },
        { lines: [s('engku', 'Raya nanti datang tempah baju, Mak Engku jahitkan.', 'Come and order clothes for Raya, I will sew them.')] },
      ],
    },
    {
      id: 'ton', speaker: 'ton', at: [11.2, 1.6], face: -0.6, look: look.ton,
      rules: [
        {
          if: { notTasks: ['otak'] }, lines: TON,
          then: [{
            do: 'minigame', winLines: [s('ton', 'Wangi! Bawa balik untuk Atuk kamu.', 'Smells great! Take some home for your Atuk.')],
            game: {
              kind: 'timing', title: 'Bakar Otak-Otak Muar',
              intro: 'Pilih 3 bahan yang betul, kemudian angkat otak-otak bila penanda dalam zon hijau.',
              ingredients: [{ name: 'Ikan tenggiri', ok: true }, { name: 'Santan', ok: true }, { name: 'Cili kering & rempah', ok: true }, { name: 'Ayam', ok: false }, { name: 'Tepung gandum', ok: false }],
              pick: 3, reps: 5, verb: 'ANGKAT', product: 'otak-otak', cook: 'Kak Ton', mixLabel: 'BALUT DALAM DAUN ▸', style: 'grill',
              winText: 'Lima batang otak-otak wangi, tak hangus langsung! Kak Ton puji kamu.', loseText: 'Otak-otak hangus! Angkat bila penanda betul-betul dalam zon hijau.',
            },
            win: [{ do: 'task', id: 'otak' }, { do: 'item', id: 'otak' }],
          }],
        },
        { lines: [s('ton', 'Otak-otak Muar, sekali rasa mesti datang lagi!', 'Muar otak-otak, one taste and you will be back!')] },
      ],
    },
    {
      id: 'leman', speaker: 'leman', at: [24.6, 4.8], face: 0.6, look: look.leman,
      rules: [
        { if: { notTasks: ['nanas'] }, lines: LEMAN, then: [{ do: 'task', id: 'nanas' }, { do: 'item', id: 'nanas' }] },
        { lines: [s('leman', 'Nanas Johor manis macam orang Johor!', 'Johor pineapples are sweet, like Johoreans!')] },
      ],
    },
    {
      id: 'misteri', speaker: 'misteri', at: [-31.5, 16.5], face: 0.6, look: look.misteri, secret: true,
      rules: [
        { if: { notFlags: ['misteri'] }, lines: MISTERI, then: [{ do: 'flag', id: 'misteri' }, { do: 'item', id: 'misteri' }] },
        { lines: [s('misteri', 'Nanas! Nanas manis! ... Esok baru ada.', 'Pineapples! Sweet pineapples! ... Tomorrow, that is.')] },
      ],
    },
  ],
  triggers: [
    { id: 'long', at: [0, 9], radius: 3.5, if: { notFlags: ['longSeen'] }, lines: LONG_CAMEO, then: [{ do: 'flag', id: 'longSeen' }], actor: { look: LONG_LOOK, at: [3.5, 11] } },
  ],
  world: {
    half: [34, 20],
    ground: '#7EC255',
    sand: '#C9A06A',
    seaZ: -12,
    water: ['#7FA89A', '#3E6670'],
    walkways: [],
    spawn: [0, 16],
    sky: ['#9AD6F2', '#FFE8C4'],
    paths: [[[0, 16], [0, 6]], [[0, 6], [-24, 6]], [[0, 6], [25, 6]], [[-12.6, 6], [-12.6, 10]], [[21, 6], [21, 8.6]], [[-5, 6], [-5, 1]], [[-21, 6], [-21, 4.4]], [[0, 6], [0, -11]]],
    props: [
      { kind: 'car', at: [-2.4, 17], rot: 0.3 },
      { kind: 'sign', at: [3.6, 10], label: 'Muar, Johor' },
      // Kampung Parit Jawa: limas houses, kuda kepang troupe
      { kind: 'rumahLimas', at: [-24, -1] },
      { kind: 'rumahLimas', at: [-30.4, 9.6], color: '#B9773F' },
      { kind: 'kudaKepang', at: [-14, 13.8] },
      { kind: 'gong', at: [-9.4, 13.2] },
      { kind: 'bamboo', at: [-33, -6] }, { kind: 'bamboo', at: [-17, -5.5] }, { kind: 'bamboo', at: [-34, 13] },
      { kind: 'bush', at: [-28.5, 4.4], label: 'flowering' }, { kind: 'bush', at: [-19, 1.5] },
      // Muar town: shophouses by the river, food corner
      { kind: 'shophouse', at: [-10.5, -3.6], color: '#F7C89C', label: 'Kopi Tiam' },
      { kind: 'shophouse', at: [-5, -3.6], color: '#B9C8F2', label: 'Kedai Jahit Mak Engku' },
      { kind: 'stall', at: [4, 1.6], color: '#FF7B22', label: 'Mee Bandung' },
      { kind: 'grill', at: [9, 1.6] },
      { kind: 'umbrella', at: [14.2, 4.4], color: '#25C773' },
      { kind: 'masjidJohor', at: [14.5, -7.2] },
      // Tanjung Emas zapin stage
      { kind: 'wakaf', at: [21, 11] },
      { kind: 'bunting', at: [21, 16.6] },
      // pineapple farm
      { kind: 'nanas', at: [28, -0.2] },
      { kind: 'crate', at: [23.2, 3.4] }, { kind: 'crate', at: [22.4, 2.4] },
      // river
      { kind: 'jetty', at: [0, -11.4], scale: 0.5 },
      { kind: 'boat', at: [-5, -17], rot: 0.05, scale: 1.3, color: '#18B5C6', label: 'Bot Sungai Muar' },
      { kind: 'boat', at: [9, -19], rot: -0.2, color: '#E6233F' },
      { kind: 'forestBank', at: [0, -40] },
      { kind: 'palm', at: [-8, -10.6] }, { kind: 'palm', at: [4, -10.8] }, { kind: 'palm', at: [27, -9.5] },
      { kind: 'palm', at: [31, 14] }, { kind: 'palm', at: [-24, 17.5] },
      { kind: 'tree', at: [8, 15], scale: 1.4 }, { kind: 'tree', at: [-8, 15], scale: 1.3 }, { kind: 'tree', at: [-33, 3], scale: 1.2 }, { kind: 'tree', at: [32, 8], scale: 1.2 },
      { kind: 'lamp', at: [-4, 8.4] }, { kind: 'lamp', at: [4, 8.4] }, { kind: 'lamp', at: [-17, 8.2] }, { kind: 'lamp', at: [16, 8.2] },
    ],
  },
};
