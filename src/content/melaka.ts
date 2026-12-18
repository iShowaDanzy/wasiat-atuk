// Wasiat Atuk: MELAKA. Same StateDef template as the other states.
// Baba Malay and Kristang lines are FIRST DRAFTS: check them with Baba Nyonya
// (Peranakan) and Kristang community members before release (DESIGN.md section 13).
import type { Card, Line, StateDef, Word } from './types';
import { LONG_LOOK } from './looks';

const d = (who: string, text: string, bm: string, en: string, learn?: string[]): Line =>
  ({ who, text, bm, en, dialect: true, learn });
const s = (who: string, text: string, en: string): Line => ({ who, text, en });

// ---------------------------------------------------------------- language
const KAMUS: Record<string, Word> = {
  gua: { word: 'gua', bm: 'saya', en: 'I / me', note: 'Melayu Baba (asal Hokkien)' },
  lu: { word: 'lu', bm: 'kamu', en: 'you', note: 'Melayu Baba (asal Hokkien)' },
  pigi: { word: 'pigi', bm: 'pergi', en: 'go', note: 'Melayu Baba' },
  kasi: { word: 'kasi', bm: 'beri', en: 'give', note: 'Melayu Baba' },
  bibik: { word: 'bibik', bm: 'panggilan hormat wanita Nyonya yang lebih tua', en: 'respectful title for an older Nyonya lady', note: 'Peranakan' },
  bongdia: { word: 'Bong dia', bm: 'selamat pagi', en: 'good morning', note: 'Kristang (asal Portugis)' },
  obrigadu: { word: 'Obrigadu', bm: 'terima kasih', en: 'thank you', note: 'Kristang (asal Portugis)' },
};

// ---------------------------------------------------------------- cards
const CARDS: Card[] = [
  {
    id: 'kuih', cat: 'Makanan', title: 'Kuih Nyonya', color: '#25C773', glyph: '🍡',
    bm: 'Kuih berwarna-warni masyarakat Baba Nyonya (Peranakan) seperti seri muka, kuih lapis dan onde-onde, dibuat daripada pulut, santan, gula Melaka dan pandan.',
    en: 'Colourful Baba Nyonya (Peranakan) cakes like seri muka, kuih lapis and onde-onde, made with glutinous rice, coconut milk, palm sugar and pandan.',
  },
  {
    id: 'loghat', cat: 'Loghat', title: 'Baba & Kristang', color: '#18B5C6', glyph: '💬',
    bm: 'Melaka ada bahasa unik: Melayu Baba masyarakat Peranakan ("gua" = saya, "lu" = kamu, "pigi" = pergi) dan bahasa Kristang masyarakat Portugis-Melaka ("Bong dia" = selamat pagi, "Obrigadu" = terima kasih).',
    en: 'Melaka has unique languages: Baba Malay of the Peranakan ("gua" = I, "lu" = you) and Kristang of the Portuguese-Eurasians ("Bong dia" = good morning, "Obrigadu" = thank you).',
  },
  {
    id: 'manek', cat: 'Pakaian / Kraf', title: 'Kasut Manek', color: '#E6233F', glyph: '👡',
    bm: 'Kasut bersulam manik-manik halus, dijahit dengan tangan oleh wanita Nyonya. Sepasang boleh mengambil masa berminggu-minggu untuk siap.',
    en: 'Slippers embroidered with tiny beads, hand-sewn by Nyonya women. One pair can take weeks to finish.',
  },
  {
    id: 'branyo', cat: 'Seni / Permainan', title: 'Tarian Branyo', color: '#FFB224', glyph: '💃',
    bm: 'Tarian riang masyarakat Kristang (Portugis-Melaka), diiringi biola, gitar dan rebana, biasanya ditarikan ketika perayaan.',
    en: 'A cheerful Kristang (Portuguese-Eurasian) dance with violin, guitar and tambourine, usually danced at celebrations.',
  },
  {
    id: 'rumahmelaka', cat: 'Seni Bina', title: 'Rumah Melaka', color: '#9257F2', glyph: '🏡',
    bm: 'Rumah kayu tradisional Melayu Melaka dengan tangga batu berjubin bunga berwarna-warni di hadapan. Masih boleh dilihat di Kampung Morten.',
    en: 'A traditional Malay Melaka wooden house with a colourful tiled stone staircase at the front, still found at Kampung Morten.',
  },
  {
    id: 'warisan', cat: 'Perayaan / Adat', title: 'Bandar Warisan Dunia', color: '#EE3D66', glyph: '🏛️',
    bm: 'Dibuka oleh Parameswara sekitar tahun 1400, Melaka pernah dikuasai Portugis, Belanda dan British. Pada 2008, Melaka dan George Town diiktiraf UNESCO sebagai Tapak Warisan Dunia.',
    en: 'Founded by Parameswara around 1400, Melaka was later ruled by the Portuguese, Dutch and British. In 2008 Melaka and George Town became UNESCO World Heritage Sites.',
  },
];

const DECOY_CARDS = [
  { id: 'rumahpanjang', title: 'Rumah Panjang', from: 'Sarawak', glyph: '🛖' },
  { id: 'rumah12', title: 'Rumah Tiang Dua Belas', from: 'Terengganu', glyph: '🏠' },
  { id: 'istana', title: 'Istana Jahar', from: 'Kelantan', glyph: '🏯' },
];

// ---------------------------------------------------------------- scripts
const ARRIVE: Line[] = [
  s('narrator', 'Bandar Hilir, Melaka. Bangunan merah, beca berbunga dan bau gula Melaka di udara.', 'Bandar Hilir, Melaka. Red buildings, flower-covered trishaws and the smell of palm sugar.'),
  d('meiling', 'Hello! Lu cucu Tok Ali kan? Gua Mei Ling.', 'Hello! Kamu cucu Tok Ali kan? Saya Mei Ling.', "Hello! You're Tok Ali's grandkid, right? I'm Mei Ling.", ['lu', 'gua']),
  s('meiling', 'Bibik Neo, nenek saudara gua, kawan lama Tok Ali. Rumah dia di Jonker Street. Jom!', "Bibik Neo, my great-aunt, is Tok Ali's old friend. Her house is on Jonker Street. Let's go!"),
];

const LONG_CAMEO: Line[] = [
  s('long', 'Aku dah naik beca sepuluh kali! AI kata jawapan teka-teki Melaka ialah... CENDOL!', 'I have ridden ten trishaws! AI says the Melaka answer is... CENDOL!'),
  s('narrator', '*Ting!* Mesej suara daripada Atuk: "Sedap, Long. Tapi salah."', '*Ding!* Voice note from Atuk: "Tasty, Long. But wrong."'),
  s('long', 'Habis duit aku naik beca! Aku pergi Johor!', 'I spent all my money on trishaws! Off to Johor!'),
  d('meiling', 'Sepupu lu banyak bising.', 'Sepupu kamu banyak bising.', 'Your cousin is so noisy.'),
];

const BIBIK_START: Line[] = [
  s('bibik', 'Aiyo, cucu Ali! Mari masuk. Bibik kenal Atuk kamu sejak kami muda.', "Aiyo, Ali's grandchild! Come in. I have known your Atuk since we were young."),
  s('bibik', 'Melaka ni macam kuih lapis: berlapis-lapis budaya. Melayu, Baba Nyonya, Kristang, Chetti, India, Cina... semua ada.', 'Melaka is like kuih lapis: layer upon layer of cultures. Malay, Baba Nyonya, Kristang, Chetti, Indian, Chinese... all here.'),
  s('bibik', 'Pergi kenal semua lapisan tu: belajar bahasa dengan Baba Kim, naik beca dengan Pak Abu, menari dengan Aunty Maria, dan lawat Kampung Morten. Lepas tu, kita buat kuih sama-sama.', 'Go and meet every layer: learn the languages with Baba Kim, ride a trishaw with Pak Abu, dance with Aunty Maria, and visit Kampung Morten. Then we make kuih together.'),
];
const BIBIK_KUIH: Line[] = [
  s('bibik', 'Sekarang kita buat onde-onde. Dalamnya gula Melaka, gula kabung dari nira kelapa yang Melaka terkenal tu.', 'Now we make onde-onde. Inside is gula Melaka, the coconut palm sugar Melaka is famous for.'),
];
const BIBIK_DONE: Line[] = [
  s('bibik', 'Cantik! Gigit perlahan-lahan, gula Melaka dia meletup dalam mulut!', 'Beautiful! Bite gently, the gula Melaka bursts in your mouth!'),
];

const KIM_START: Line[] = [
  s('babakim', 'Selamat datang ke kedai antik gua. Di Melaka, satu jalan boleh ada tiga bahasa!', 'Welcome to my antique shop. In Melaka one street can have three languages!'),
];
const KIM_DONE: Line[] = [d('babakim', 'Bagus! Lu cakap macam orang Melaka.', 'Bagus! Kamu cakap macam orang Melaka.', 'Good! You talk like a Melakan.')];

const ABU_START: Line[] = [
  s('abu', 'Naik beca Pak Abu! Sambil jalan, Pak Abu tanya soalan sejarah. Jawab betul, tambang percuma!', "Hop on Pak Abu's trishaw! As we ride I'll ask history questions. Answer right and the ride is free!"),
];
const ABU_DONE: Line[] = [s('abu', 'Pandai! Kamu dah jadi pemandu pelancong Melaka.', 'Clever! You could be a Melaka tour guide.')];

const MARIA_START: Line[] = [
  d('maria', 'Bong dia! Welcome to the Portuguese Settlement.', 'Selamat pagi! Selamat datang ke Perkampungan Portugis.', 'Good morning! Welcome to the Portuguese Settlement.', ['bongdia']),
  s('maria', 'Kami orang Kristang. Datuk nenek kami datang sejak zaman Portugis. Jom menari branyo, ikut rentak biola!', 'We are Kristang. Our ancestors arrived in Portuguese times. Come dance branyo, follow the violin!'),
];
const MARIA_DONE: Line[] = [d('maria', 'Obrigadu! Kamu menari macam orang Kristang.', 'Terima kasih! Kamu menari macam orang Kristang.', 'Thank you! You dance like a Kristang.', ['obrigadu'])];

const TIMAH: Line[] = [
  s('timah', 'Ini Kampung Morten, kampung Melayu di tengah bandar, di tepi Sungai Melaka.', 'This is Kampung Morten, a Malay village in the middle of the city, by the Melaka River.'),
  s('timah', 'Tengok tangga rumah Mak Cik: batu berjubin bunga warna-warni. Itulah ciri istimewa Rumah Melaka.', "Look at my staircase: stone with colourful floral tiles. That is the special feature of a Melaka house."),
  s('meiling', 'Tok Ali pesan, ingat tangga ni. Nanti ada dalam teka-teki!', 'Tok Ali said to remember these stairs. They will be in the riddle!'),
];
const MEI: Line[] = [
  s('mei', 'Gua jahit kasut manek. Manik kecil-kecil, satu demi satu. Mau cuba?', 'I sew beaded slippers. Tiny beads, one by one. Want to try?'),
];
const ROS: Line[] = [
  s('ros', 'Cendol Melaka! Santan, cendol hijau dan gula Melaka. Gula Melaka ni dibuat daripada nira kelapa.', 'Melaka cendol! Coconut milk, green jelly and gula Melaka, which is made from coconut-flower sap.'),
];
const MISTERI: Line[] = [
  s('misteri', 'Eh! Saya... pelancong. Tengah ambil gambar bangunan merah. Bukan Atuk!', 'Oh! I am... a tourist. Photographing the red buildings. Not Atuk!'),
  d('meiling', 'Pakcik tu sama macam yang lu cerita? Gua rasa dia ikut lu.', 'Pakcik tu sama macam yang kamu cerita? Saya rasa dia ikut kamu.', 'Is that the uncle you told me about? I think he is following you.'),
];
const ENDING: Line[] = [
  s('atuk', '*Mesej suara* Melaka, tempat semua budaya bertemu. Bagus, cucu! Satu lagi kepingan geran.', '*Voice note* Melaka, where every culture meets. Well done! Another deed piece.'),
  d('meiling', 'Datang lagi! Gua kasi lu kuih banyak-banyak.', 'Datang lagi! Saya beri kamu kuih banyak-banyak.', "Come again! I'll give you lots of kuih.", ['kasi']),
];

const look = {
  meiling: { skin: '#E0B48A', shirt: '#FF9ACD', pants: '#3A3466', hat: 'bun', hatColor: '#1E120C', height: 0.86 },
  bibik: { skin: '#E3B88E', shirt: '#7CC8FF', pants: '#8E1F3A', hat: 'bun', hatColor: '#D6D0F5', height: 0.92 },
  babakim: { skin: '#E0B48A', shirt: '#ECE9FA', pants: '#2D2852', hat: 'none' },
  mei: { skin: '#E3B88E', shirt: '#FF9ACD', pants: '#3D93F0', hat: 'bun', hatColor: '#1E120C' },
  maria: { skin: '#C99068', shirt: '#E6233F', pants: '#2D2852', hat: 'none' },
  joe: { skin: '#C08A60', shirt: '#ECE9FA', pants: '#2D2852', hat: 'straw', hatColor: '#E8C77A' },
  abu: { skin: '#9E6A48', shirt: '#FFB224', pants: '#3A3466', hat: 'cap', hatColor: '#25C773' },
  timah: { skin: '#B07A55', shirt: '#9257F2', pants: '#2D2852', hat: 'tudung', hatColor: '#ECE9FA' },
  ros: { skin: '#C48459', shirt: '#25C773', pants: '#3A3466', hat: 'tudung', hatColor: '#FF7B22' },
  misteri: { skin: '#B07A55', shirt: '#ECE9FA', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B', shades: true },
} as const;

const needBibik = (who: string, text: string, en: string) => ({ if: { notFlags: ['bibikStart'] }, lines: [s(who, text, en)] });

export const MELAKA: StateDef = {
  id: 'melaka',
  name: 'Melaka',
  tagline: 'Negeri Bersejarah',
  region: 'Selatan',
  travel: '🚗 Memandu Kancil Atuk ke Bandar Hilir, Melaka...',
  about: 'Negeri bersejarah di pantai barat, tempat Kesultanan Melayu Melaka bermula. Bandarnya dipenuhi budaya Melayu, Baba Nyonya, Kristang, Chetti, Cina dan India. Ibu negerinya Bandaraya Melaka.',
  aboutEn: 'A historic west-coast state where the Malay Sultanate of Melaka began, with Malay, Baba Nyonya, Kristang, Chetti, Chinese and Indian cultures side by side. Its capital is Melaka City.',
  funFact: 'Menurut legenda, Parameswara menamakan Melaka sempena pokok Melaka tempat dia berteduh, selepas melihat seekor pelanduk menendang anjing pemburunya.',
  speakers: {
    meiling: { name: 'Mei Ling', color: '#FF9ACD', initial: 'M', role: 'Kawan Nyonya' },
    bibik: { name: 'Bibik Neo', color: '#7CC8FF', initial: 'B', role: 'Nyonya, Kawan Atuk' },
    babakim: { name: 'Baba Kim', color: '#4F7BEA', initial: 'K', role: 'Peniaga Antik' },
    mei: { name: 'Nyonya Mei', color: '#E6233F', initial: 'M', role: 'Tukang Kasut Manek' },
    maria: { name: 'Aunty Maria', color: '#E6233F', initial: 'A', role: 'Penari Kristang' },
    joe: { name: 'Uncle Joe', color: '#FFB224', initial: 'J', role: 'Pemain Biola' },
    abu: { name: 'Pak Abu', color: '#25C773', initial: 'P', role: 'Penarik Beca' },
    timah: { name: 'Mak Cik Timah', color: '#9257F2', initial: 'T', role: 'Penduduk Kampung Morten' },
    ros: { name: 'Kak Ros', color: '#FF7B22', initial: 'R', role: 'Penjual Cendol' },
  },
  kamus: KAMUS,
  cards: CARDS,
  decoys: DECOY_CARDS,
  items: [
    { id: 'cendol', title: 'Cendol Gula Melaka', glyph: '🍧', bm: 'Cendol dengan santan dan gula Melaka dari nira kelapa.' },
    { id: 'tiket', title: 'Tiket Beca Pak Abu', glyph: '🎫', bm: 'Tambang percuma kerana menjawab semua soalan sejarah.' },
    { id: 'misteri', title: 'Pakcik Misteri', glyph: '🕶️', bm: 'Lima negeri. Pakcik yang sama. Siapa sebenarnya dia?' },
    { id: 'geran', title: 'Kepingan Geran (Melaka)', glyph: '🗺️', bm: 'Kepingan geran tanah Atuk dari Negeri Bersejarah.' },
  ],
  tasks: [
    { id: 'baba', label: 'Belajar bahasa Baba & Kristang dengan Baba Kim', main: true, npc: 'babakim' },
    { id: 'beca', label: 'Naik beca sejarah dengan Pak Abu', main: true, npc: 'abu' },
    { id: 'branyo', label: 'Menari branyo dengan Aunty Maria', main: true, npc: 'maria' },
    { id: 'rumah', label: 'Lawat Rumah Melaka di Kampung Morten', main: true, npc: 'timah' },
    { id: 'kuih', label: 'Buat kuih Nyonya dengan Bibik Neo', main: true, npc: 'bibik' },
    { id: 'manek', label: 'Cuba jahit kasut manek', main: false, npc: 'mei' },
    { id: 'cendol', label: 'Rasa cendol gula Melaka', main: false, npc: 'ros' },
    { id: 'riddle', label: 'Jawab teka-teki Atuk', main: true },
  ],
  riddle: {
    pantun: [
      'Kapal dagang singgah di kuala,',
      'Membawa kain sutera dan rempah;',
      'Tangga berjubin bunga warna-warna,',
      'Di Melaka apakah nama rumah?',
    ],
    en: 'Trading ships call at the river mouth, / Bringing silk and spices; / Stairs of colourful flower tiles, / In Melaka, what is this house called?',
    answer: 'rumahmelaka',
    hint: 'Baca pantun sekali lagi: rumah apa yang tangganya berjubin bunga?',
    requires: ['kuih'],
    rewardItem: 'geran',
  },
  start: { flag: 'bibikStart', hint: 'Jumpa Bibik Neo di Jonker Street', npc: 'bibik' },
  arrive: ARRIVE,
  ending: ENDING,
  buddy: { id: 'meiling', speaker: 'meiling', at: [1.6, 15.5], look: look.meiling, rules: [] },
  npcs: [
    {
      id: 'bibik', speaker: 'bibik', at: [-19, 3.4], look: look.bibik,
      rules: [
        { if: { notFlags: ['bibikStart'] }, lines: BIBIK_START, then: [{ do: 'flag', id: 'bibikStart' }] },
        {
          if: { tasks: ['baba', 'beca', 'branyo', 'rumah'], notTasks: ['kuih'] }, lines: BIBIK_KUIH,
          then: [{
            do: 'minigame', winLines: BIBIK_DONE,
            game: { kind: 'sequence', title: 'Buat Onde-Onde Gula Melaka', winText: 'Bulat, hijau dan bersalut kelapa. Onde-onde gula Melaka siap!', intro: 'Susun langkah membuat onde-onde gula Melaka ikut turutan.', steps: ['Uli tepung pulut dengan jus pandan sampai lembut', 'Potong gula Melaka kecil-kecil', 'Balut gula Melaka dalam bebola adunan', 'Rebus bebola sampai terapung', 'Gaul dengan kelapa parut', 'Hidang. Gigit, gula Melaka meletup!'] },
            win: [{ do: 'task', id: 'kuih' }, { do: 'card', id: 'kuih' }, { do: 'journal', tab: 'riddle' }],
          }],
        },
        { if: { tasks: ['kuih'] }, lines: [s('bibik', 'Jangan lupa jawab teka-teki Ali, ya!', "Don't forget Ali's riddle!")] },
        { lines: [s('bibik', 'Belum habis jalan-jalan? Baba Kim, Pak Abu, Aunty Maria dan Kampung Morten dulu.', 'Not done exploring? Baba Kim, Pak Abu, Aunty Maria and Kampung Morten first.')] },
      ],
    },
    {
      id: 'babakim', speaker: 'babakim', at: [-13.5, 3.4], look: look.babakim,
      rules: [
        needBibik('babakim', 'Bibik Neo tengah cari kamu. Rumah dia dua pintu dari sini.', 'Bibik Neo is looking for you. Her house is two doors down.'),
        {
          if: { notTasks: ['baba'] }, lines: KIM_START,
          then: [{
            do: 'minigame', winLines: KIM_DONE,
            game: {
              kind: 'dialect', title: 'Bahasa Baba & Kristang', speakerLabel: 'Baba Kim berkata:',
              intro: 'Baba Kim cakap Melayu Baba dan sedikit bahasa Kristang. Pilih maksud yang betul.',
              rounds: [
                { line: d('babakim', 'Lu mau pigi mana?', 'Kamu nak pergi mana?', 'Where are you going?', ['lu', 'pigi']), question: 'Apa maksud "lu"?', options: ['saya', 'kamu', 'dia'], answer: 1, why: '"Lu" = kamu, "gua" = saya. Perkataan ini asalnya dari bahasa Hokkien.' },
                { line: d('babakim', 'Gua kasi lu tengok barang antik.', 'Saya beri kamu tengok barang antik.', 'Let me show you some antiques.', ['gua', 'kasi']), question: 'Apa maksud "kasi"?', options: ['ambil', 'jual', 'beri'], answer: 2, why: '"Kasi" = beri.' },
                { line: d('babakim', 'Bibik Neo sudah tunggu lu.', 'Bibik Neo sudah tunggu kamu.', 'Bibik Neo is waiting for you.', ['bibik']), question: 'Siapa "Bibik"?', options: ['Wanita Nyonya yang lebih tua', 'Budak kecil', 'Penjual kuih'], answer: 0, why: '"Bibik" ialah panggilan hormat untuk wanita Nyonya yang lebih tua.' },
                { line: d('babakim', 'Kawan Kristang gua selalu cakap "Bong dia!"', 'Kawan Kristang saya selalu cakap "Selamat pagi!"', 'My Kristang friend always says "Bong dia!"', ['bongdia']), question: 'Apa maksud "Bong dia" dalam bahasa Kristang?', options: ['Selamat tinggal', 'Selamat pagi', 'Jom makan'], answer: 1, why: 'Bahasa Kristang berasal daripada bahasa Portugis: "Bom dia".' },
                { line: d('babakim', 'Ok, lu pigi lah. Jangan lupa ucap terima kasih!', 'Ok, kamu pergilah. Jangan lupa ucap terima kasih!', 'Off you go. Remember to say thank you!'), question: 'Dalam bahasa Kristang, "terima kasih" ialah...', options: ['Xie xie', 'Arigato', 'Obrigadu'], answer: 2, why: '"Obrigadu" = terima kasih dalam bahasa Kristang.' },
              ],
            },
            win: [{ do: 'task', id: 'baba' }, { do: 'card', id: 'loghat' }],
          }],
        },
        { lines: KIM_DONE },
      ],
    },
    {
      id: 'abu', speaker: 'abu', at: [8.5, 4.6], look: look.abu,
      rules: [
        needBibik('abu', 'Beca Pak Abu tunggu sini. Jumpa Bibik Neo di Jonker Street dulu!', "Pak Abu's trishaw waits here. See Bibik Neo on Jonker Street first!"),
        {
          if: { notTasks: ['beca'] }, lines: ABU_START,
          then: [{
            do: 'minigame', winLines: ABU_DONE,
            game: {
              kind: 'dialect', title: 'Beca Sejarah Melaka', speakerLabel: 'Pak Abu bertanya:', hint: 'Soalan sejarah sambil naik beca!',
              intro: 'Pak Abu bawa kamu keliling Melaka dan bertanya soalan sejarah.',
              rounds: [
                { line: s('abu', 'Siapa yang membuka Melaka sekitar tahun 1400?', 'Who founded Melaka around 1400?'), question: 'Pilih jawapan:', options: ['Parameswara', 'Hang Tuah', 'Francis Light'], answer: 0, why: 'Menurut sejarah, Parameswara membuka Melaka.' },
                { line: s('abu', 'Melaka dinamakan sempena apa?', 'What is Melaka named after?'), question: 'Pilih jawapan:', options: ['Sebuah kapal', 'Pokok Melaka', 'Sebuah gunung'], answer: 1, why: 'Legenda: Parameswara berteduh di bawah pokok Melaka ketika pelanduk menendang anjing pemburunya.' },
                { line: s('abu', 'Pintu kota A Famosa yang tinggal hari ini dibina oleh siapa?', 'Who built the A Famosa gate that still stands today?'), question: 'Pilih jawapan:', options: ['Belanda', 'British', 'Portugis'], answer: 2, why: 'Portugis menawan Melaka pada 1511 dan membina kota A Famosa.' },
                { line: s('abu', 'Bangunan merah Stadthuys dibina pada zaman siapa?', 'Which era was the red Stadthuys built in?'), question: 'Pilih jawapan:', options: ['Belanda', 'Portugis', 'Jepun'], answer: 0, why: 'Stadthuys dibina oleh Belanda sebagai dewan bandar.' },
                { line: s('abu', 'Pada tahun 2008, Melaka dan George Town diiktiraf sebagai apa?', 'What did Melaka and George Town become in 2008?'), question: 'Pilih jawapan:', options: ['Bandar Raya Teknologi', 'Tapak Warisan Dunia UNESCO', 'Taman Negara'], answer: 1, why: 'Kedua-dua bandar diiktiraf UNESCO sebagai Tapak Warisan Dunia.' },
              ],
            },
            win: [{ do: 'task', id: 'beca' }, { do: 'card', id: 'warisan' }, { do: 'item', id: 'tiket' }],
          }],
        },
        { lines: ABU_DONE },
      ],
    },
    {
      id: 'maria', speaker: 'maria', at: [22, 14.2], look: look.maria,
      rules: [
        needBibik('maria', 'Hello! Pergi jumpa Bibik Neo dulu, lepas tu datang menari dengan kami.', 'Hello! Go see Bibik Neo first, then come and dance with us.'),
        {
          if: { notTasks: ['branyo'] }, lines: MARIA_START,
          then: [{
            do: 'minigame', winLines: MARIA_DONE,
            game: { kind: 'rhythm', title: 'Tarian Branyo', intro: 'Tekan KIRI bila bulatan biru sampai ke garis, KANAN bila bulatan kuning sampai. Rentaknya riang!', bpm: 112, keys: ['KIRI', 'KANAN'], pass: 0.65, dancer: 'branyo', pattern: 'L...P...L.L.P...L...P...L.P.L.P...L...P.P.L...P...L.L.P.P.L...P...L.P.' },
            win: [{ do: 'task', id: 'branyo' }, { do: 'card', id: 'branyo' }],
          }],
        },
        { lines: MARIA_DONE },
      ],
    },
    { id: 'joe', speaker: 'joe', at: [20.4, 10.7], look: look.joe, rules: [{ lines: [s('joe', 'Biola ni tua, macam lagu-lagu kami. Tapi bunyinya masih ceria!', 'This violin is old, like our songs. But it still sounds cheerful!')] }] },
    {
      id: 'timah', speaker: 'timah', at: [-19.8, 15.2], face: 0.6, look: look.timah,
      rules: [
        needBibik('timah', 'Jumpa Bibik Neo dulu, nak. Nanti datang lawat Kampung Morten.', 'See Bibik Neo first, dear. Then come visit Kampung Morten.'),
        { if: { notTasks: ['rumah'] }, lines: TIMAH, then: [{ do: 'task', id: 'rumah' }, { do: 'card', id: 'rumahmelaka' }] },
        { lines: [s('timah', 'Datang lagi, Mak Cik buat dodol.', 'Come again, I will make dodol.')] },
      ],
    },
    {
      id: 'mei', speaker: 'mei', at: [-8, 3.4], look: look.mei,
      rules: [
        {
          if: { notTasks: ['manek'] }, lines: MEI,
          then: [{
            do: 'minigame', winLines: [s('mei', 'Wah, kemas! Lu boleh jadi tukang kasut manek.', 'Wow, neat! You could be a beaded-slipper maker.')],
            game: { kind: 'pattern', title: 'Jahit Kasut Manek', winText: 'Manik-manik berkilau. Bunga di kasut kamu kemas dan seimbang!', intro: 'Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Jahit motif bunga!', motif: 'Bunga', boardLabel: 'Jahit di sini', note: 'Kasut manek dijahit manik demi manik. Corak bunganya selalunya simetri, kiri sama dengan kanan.', target: ['...#...', '..#.#..', '.#.#.#.', '#.###.#', '.#.#.#.', '..#.#..', '...#...'] },
            win: [{ do: 'task', id: 'manek' }, { do: 'card', id: 'manek' }],
          }],
        },
        { lines: [s('mei', 'Satu kasut, beribu manik!', 'One slipper, thousands of beads!')] },
      ],
    },
    {
      id: 'ros', speaker: 'ros', at: [-2.5, 7.6], look: look.ros,
      rules: [
        { if: { notTasks: ['cendol'] }, lines: ROS, then: [{ do: 'task', id: 'cendol' }, { do: 'item', id: 'cendol' }] },
        { lines: [s('ros', 'Panas-panas, cendol paling sedap!', 'On a hot day, cendol is the best!')] },
      ],
    },
    {
      id: 'misteri', speaker: 'misteri', at: [16, -8.5], face: 0.4, look: look.misteri, secret: true,
      rules: [
        { if: { notFlags: ['misteri'] }, lines: MISTERI, then: [{ do: 'flag', id: 'misteri' }, { do: 'item', id: 'misteri' }] },
        { lines: [s('misteri', 'Gambar! Saya ambil gambar je!', 'Photos! I am only taking photos!')] },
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
    seaZ: -13,
    water: ['#7FB6A6', '#3E6E78'],
    walkways: [],
    spawn: [0, 16],
    sky: ['#9AD6F2', '#FFE4BE'],
    paths: [[[0, 16], [0, 6]], [[0, 6], [-30, 6]], [[0, 6], [10, 6]], [[10, 6], [22, 15.5]], [[-17, 6], [-20, 13.5]], [[10, 6], [14, 3.6]]],
    props: [
      { kind: 'car', at: [-2.4, 17], rot: 0.3 },
      { kind: 'sign', at: [3.6, 10], label: 'Bandar Hilir' },
      // Jonker Street: Peranakan shophouses + lanterns
      { kind: 'shophouse', at: [-8, -0.6], color: '#F7B5C8', label: 'Kasut Manek' },
      { kind: 'shophouse', at: [-13.5, -0.6], color: '#9CD8C8', label: 'Antik Baba Kim' },
      { kind: 'shophouse', at: [-19, -0.6], color: '#FFE08A', label: 'Rumah Bibik Neo' },
      { kind: 'shophouse', at: [-24.5, -0.6], color: '#B9C8F2' },
      { kind: 'shophouse', at: [-30, -0.6], color: '#F7C89C' },
      { kind: 'bunting', at: [-11, 6.4], label: 'lantern' },
      { kind: 'bunting', at: [-24, 6.4], label: 'lantern' },
      // Dutch square: red town hall, clock tower, trishaws
      { kind: 'redBuilding', at: [17, -3.5] },
      { kind: 'beca', at: [10.6, 4.4], rot: -0.3, color: '#E6233F' },
      { kind: 'beca', at: [6.2, 3.2], rot: 0.4, color: '#3D93F0' },
      { kind: 'beca', at: [12.6, 7.2], rot: -0.8, color: '#F25AA2' },
      { kind: 'fortGate', at: [29, 4] },
      // Kampung Morten
      { kind: 'rumahMelaka', at: [-24, 13], rot: 0 },
      { kind: 'flowers', at: [-17, 16] }, { kind: 'flowers', at: [-28.5, 17] },
      // Portuguese Settlement stage
      { kind: 'wakaf', at: [22, 10.6] },
      // cendol cart and river
      { kind: 'umbrella', at: [-2.5, 9.4], color: '#25C773' },
      { kind: 'boat', at: [-4, -18], rot: 0.05, scale: 1.4, color: '#3D93F0', label: 'Kapal Persiaran' },
      { kind: 'boat', at: [12, -20], rot: -0.2, color: '#EE3D66' },
      { kind: 'jetty', at: [-1, -12], scale: 0.5 },
      { kind: 'forestBank', at: [0, -40] },
      { kind: 'palm', at: [-6, -11.5] }, { kind: 'palm', at: [6, -11.8] }, { kind: 'palm', at: [26, -11.4] },
      { kind: 'palm', at: [30, 14] }, { kind: 'palm', at: [-32, 12] },
      { kind: 'tree', at: [30, -4], scale: 1.4 }, { kind: 'tree', at: [8, 15], scale: 1.4 }, { kind: 'tree', at: [-9, 15], scale: 1.3 }, { kind: 'tree', at: [-31, 3.5], scale: 1.2 },
      { kind: 'lamp', at: [-4, 8.4] }, { kind: 'lamp', at: [4, 8.4] }, { kind: 'lamp', at: [-21, 8.2] }, { kind: 'lamp', at: [17, 8] },
    ],
  },
};
