// Wasiat Atuk: PAHANG. Same StateDef template as the other states.
// The Pahang dialect lines are the LEAST certain draft so far: Pahang Malay varies
// by district. Check every line with Pahang speakers. Orang Asli (Batek) content
// must be reviewed with the community before release (DESIGN.md section 13).
import type { Card, Line, StateDef, Word } from './types';
import { LONG_LOOK } from './looks';

const d = (who: string, text: string, bm: string, en: string, learn?: string[]): Line =>
  ({ who, text, bm, en, dialect: true, learn });
const s = (who: string, text: string, en: string): Line => ({ who, text, en });

// ---------------------------------------------------------------- dialect
const KAMUS: Record<string, Word> = {
  kome: { word: 'kome', bm: 'kamu / kamu semua', en: 'you', note: 'Loghat Pahang (draf, perlu disemak)' },
  ngape: { word: 'ngape', bm: 'kenapa', en: 'why', note: 'Loghat Pahang (draf, perlu disemak)' },
  kabo: { word: 'kabo', bm: 'khabar', en: 'news', note: '"Ape kabo?" = Apa khabar?' },
  deme: { word: 'deme', bm: 'mereka', en: 'they', note: 'Loghat Pahang (draf, perlu disemak)' },
};

// ---------------------------------------------------------------- cards
const CARDS: Card[] = [
  {
    id: 'patin', cat: 'Makanan', title: 'Patin Masak Tempoyak', color: '#FFB224', glyph: '🐟',
    bm: 'Ikan patin sungai dimasak dengan tempoyak (isi durian yang diperam), cili dan kunyit. Temerloh terkenal sebagai Bandar Ikan Patin.',
    en: 'River patin fish cooked with tempoyak (fermented durian), chilli and turmeric. Temerloh is known as the Patin Fish Town.',
  },
  {
    id: 'loghat', cat: 'Loghat', title: 'Loghat Pahang', color: '#18B5C6', glyph: '💬',
    bm: 'Loghat Pahang berbeza mengikut daerah. Contohnya "kome" (kamu), "ngape" (kenapa) dan "Ape kabo?" (apa khabar?).',
    en: 'Pahang Malay varies by district. Examples: "kome" (you), "ngape" (why) and "Ape kabo?" (how are you?).',
  },
  {
    id: 'tenun', cat: 'Pakaian / Kraf', title: 'Tenun Pahang Diraja', color: '#5A2A6E', glyph: '🧵',
    bm: 'Kain tenunan halus dari Pahang, ditenun dengan benang sutera bercorak petak. Kraf ini dihidupkan semula di Pulau Keladi, Pekan.',
    en: 'Fine Pahang woven cloth of silk with chequered patterns, revived at Pulau Keladi in Pekan.',
  },
  {
    id: 'gamelan', cat: 'Seni / Permainan', title: 'Gamelan Melayu', color: '#C9A227', glyph: '🎶',
    bm: 'Muzik ensembel gong, saron dan gendang. Gamelan Melayu pernah dimainkan di istana Pahang sebelum berkembang ke Terengganu.',
    en: 'Ensemble music of gongs, metallophones and drums. Malay gamelan was played at the Pahang court before spreading to Terengganu.',
  },
  {
    id: 'kanopi', cat: 'Seni Bina', title: 'Jambatan Kanopi', color: '#25C773', glyph: '🌉',
    bm: 'Titian gantung yang tinggi di antara pokok-pokok Taman Negara, antara yang terpanjang di dunia. Pelawat melihat hutan dari paras kanopi.',
    en: "A high hanging walkway between Taman Negara's trees, among the longest in the world, for seeing the forest at canopy level.",
  },
  {
    id: 'hutan', cat: 'Perayaan / Adat', title: 'Taman Negara', color: '#12804A', glyph: '🌳',
    bm: 'Hutan hujan tropika yang dianggarkan berusia lebih 130 juta tahun, rumah kepada harimau, gajah, tenuk (tapir) dan masyarakat Orang Asli Batek. Adatnya: ambil gambar sahaja, tinggalkan jejak kaki sahaja.',
    en: 'A rainforest estimated at over 130 million years old, home to tigers, elephants, tapirs and the Batek Orang Asli. The rule: take only photos, leave only footprints.',
  },
];

const DECOY_CARDS = [
  { id: 'nasikerabu', title: 'Nasi Kerabu', from: 'Kelantan', glyph: '💙' },
  { id: 'pansoh', title: 'Manok Pansoh', from: 'Sarawak', glyph: '🎋' },
  { id: 'nasidagang', title: 'Nasi Dagang', from: 'Terengganu', glyph: '🍛' },
];

// ---------------------------------------------------------------- scripts
const ARRIVE: Line[] = [
  s('narrator', 'Kuala Tahan, Pahang. Di seberang Sungai Tembeling terbentang hutan Taman Negara.', 'Kuala Tahan, Pahang. Across the Tembeling River lies the Taman Negara rainforest.'),
  d('ijat', 'Ape kabo! Kome ni cucu Tok Ali, kan? Aku Ijat.', 'Apa khabar! Kamu ni cucu Tok Ali, kan? Saya Ijat.', "How are you! You're Tok Ali's grandkid, right? I'm Ijat.", ['kabo', 'kome']),
  s('ijat', 'Hari ni Hari Rimba untuk budak-budak. Abang Lan, renjer Taman Negara, tengah cari pembantu. Jom!', "Today is Forest Day for kids. Abang Lan, the park ranger, needs helpers. Let's go!"),
];

const LONG_CAMEO: Line[] = [
  s('long', 'Tolong! Aku sesat dalam hutan! AI suruh aku "belok kiri di pokok hijau". SEMUA pokok hijau!', 'Help! I got lost in the forest! AI told me "turn left at the green tree". ALL the trees are green!'),
  s('narrator', '*Ting!* Mesej suara daripada Atuk: "Long, tanya renjer. Bukan telefon."', '*Ding!* Voice note from Atuk: "Long, ask a ranger. Not your phone."'),
  s('long', 'Okey, okey... Aku balik naik bas. Jumpa di Selangor!', 'Okay, okay... I am taking the bus back. See you in Selangor!'),
  d('ijat', 'Ngape sepupu kome tak bawa peta?', 'Kenapa sepupu kamu tak bawa peta?', "Why didn't your cousin bring a map?", ['ngape']),
];

const LAN_START: Line[] = [
  s('lan', 'Selamat datang ke Taman Negara! Hutan ni antara hutan hujan tertua di dunia.', 'Welcome to Taman Negara! This is one of the oldest rainforests in the world.'),
  s('lan', 'Hari Rimba nanti, budak-budak kena faham adat hutan. Tolong saya: belajar loghat dengan Pak Mail, makan tengah hari di restoran terapung, cuba jambatan kanopi, dan tengok persembahan gamelan.', 'For Forest Day the kids must learn the forest ways. Help me: learn the dialect with Pak Mail, have lunch at the floating restaurant, try the canopy walk, and see the gamelan show.'),
  s('lan', 'Lepas tu datang balik. Saya ada soalan Hari Rimba untuk kamu!', 'Then come back. I have Forest Day questions for you!'),
];
const LAN_WAIT: Line[] = [s('lan', 'Belum siap lagi? Loghat, makan tengah hari, kanopi dan gamelan dulu!', 'Not done yet? Dialect, lunch, the canopy and the gamelan first!')];
const LAN_DONE: Line[] = [
  s('lan', 'Kamu dah sedia jadi Duta Rimba! Ingat: ambil gambar sahaja, tinggalkan jejak kaki sahaja.', 'You are ready to be a Forest Ambassador! Remember: take only photos, leave only footprints.'),
  s('ijat', 'Tok Ali pesan: jawapan teka-teki Pahang ada di restoran terapung tadi. Buka Buku Atuk!', "Tok Ali said the Pahang answer was at the floating restaurant. Open Atuk's journal!"),
];

const MAIL_START: Line[] = [
  d('mail', 'Ape kabo, budak! Nok naik bot ke seberang? Kome kena faham cakap aku dulu.', 'Apa khabar, budak! Nak naik bot ke seberang? Kamu kena faham cakap saya dulu.', 'Hello, kid! Want the boat across? You must understand me first.', ['kabo']),
];
const MAIL_DONE: Line[] = [d('mail', 'Pandai kome! Macam budak Pahang dah.', 'Pandai kamu! Macam budak Pahang dah.', 'Clever! Like a Pahang kid already.', ['kome'])];

const LONG_MAK: Line[] = [
  s('maklong', 'Maghi... eh, mari makan di restoran terapung Mak Long! Hari ni patin masak tempoyak.', "Come and eat at Mak Long's floating restaurant! Today it is patin in tempoyak."),
  s('maklong', 'Tempoyak tu isi durian yang diperam. Masam-masam sikit, sedap dengan ikan sungai.', 'Tempoyak is fermented durian. A little sour, lovely with river fish.'),
];
const LONG_MAK_DONE: Line[] = [s('maklong', 'Kuning, masam, pedas! Itulah rasa Pahang.', 'Yellow, sour, spicy! That is the taste of Pahang.')];

const ANA_START: Line[] = [
  s('ana', 'Ini pintu masuk jambatan kanopi. Ia tergantung tinggi di antara pokok-pokok besar.', 'This is the canopy walkway entrance. It hangs high between the giant trees.'),
  s('ana', 'Jalan perlahan, pegang tali, dan ambil gambar haiwan. Jangan bising, nanti deme lari!', 'Walk slowly, hold the rope, and photograph the animals. Stay quiet or they will run!'),
];
const ANA_DONE: Line[] = [d('ana', 'Hebat! Deme pun suka kome.', 'Hebat! Mereka pun suka kamu.', 'Great! They like you too.', ['deme'])];

const NGAH_START: Line[] = [
  s('ngah', 'Ini gamelan Melayu: gong, saron, kenong dan gendang. Dulu ia dimainkan di istana Pahang.', 'This is Malay gamelan: gong, saron, kenong and drum. It used to be played in the Pahang palace.'),
  s('ngah', 'Ikut rentak: biru untuk GONG, kuning untuk SARON. Perlahan dan lembut.', 'Follow the beat: blue for GONG, yellow for SARON. Slow and gentle.'),
];
const NGAH_DONE: Line[] = [s('ngah', 'Merdu! Kamu ada telinga muzik.', 'Lovely! You have an ear for music.')];

const ENGKU: Line[] = [
  s('engku', 'Saya dari Pulau Keladi, Pekan. Ini tenun Pahang diraja, ditenun dengan benang sutera.', 'I am from Pulau Keladi in Pekan. This is royal Pahang weaving, done with silk thread.'),
  s('engku', 'Coraknya petak-petak, kiri kanan sama. Mahu cuba?', 'The pattern is chequered, both sides matching. Want to try?'),
];
const SITI: Line[] = [
  s('siti', 'Teh ni dari Cameron Highlands, tanah tinggi Pahang yang sejuk. Ladang teh di sana dibuka sejak tahun 1920-an.', 'This tea is from Cameron Highlands, the cool Pahang highlands. Tea estates there began in the 1920s.'),
  s('siti', 'Ambil sebungkus untuk Atuk kamu!', 'Take a pack for your Atuk!'),
];
const MISTERI: Line[] = [
  s('misteri', 'Eh! Saya... tengah cari tenuk. Tapir! Bukan Atuk!', 'Oh! I am... looking for a tapir. Not Atuk!'),
  s('ijat', 'Pakcik tu ikut kome dari negeri ke negeri ke?', 'Is that uncle following you from state to state?'),
];
const ENDING: Line[] = [
  s('atuk', '*Mesej suara* Bagus, cucu. Hutan tu lebih tua daripada Atuk! Satu lagi kepingan geran untuk kamu.', '*Voice note* Well done. That forest is older than Atuk! Another deed piece for you.'),
  d('ijat', 'Datang lagi! Kite naik bot sampai ke Lata Berkoh.', 'Datang lagi! Kita naik bot sampai ke Lata Berkoh.', "Come again! We'll take a boat up to Lata Berkoh."),
];

const look = {
  ijat: { skin: '#B98257', shirt: '#25C773', pants: '#3A3466', hat: 'cap', hatColor: '#FFB224', height: 0.86 },
  lan: { skin: '#A86C45', shirt: '#4E7A3A', pants: '#3A3466', hat: 'straw', hatColor: '#8A6A3A' },
  mail: { skin: '#9E6A48', shirt: '#3D93F0', pants: '#2D2852', hat: 'kopiah', hatColor: '#FFFFFF' },
  maklong: { skin: '#B07A55', shirt: '#FF7B22', pants: '#3A3466', hat: 'tudung', hatColor: '#FFD24A' },
  ana: { skin: '#C48459', shirt: '#4E7A3A', pants: '#2D2852', hat: 'tudung', hatColor: '#2F6B2C' },
  ngah: { skin: '#A86C45', shirt: '#C9A227', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B' },
  pemain: { skin: '#B98257', shirt: '#C9A227', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B' },
  engku: { skin: '#C99068', shirt: '#5A2A6E', pants: '#2D2852', hat: 'tudung', hatColor: '#ECE9FA' },
  siti: { skin: '#C48459', shirt: '#12804A', pants: '#3A3466', hat: 'tudung', hatColor: '#7BF5A6' },
  misteri: { skin: '#B07A55', shirt: '#ECE9FA', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B', shades: true },
} as const;

const needLan = (who: string, text: string, en: string) => ({ if: { notFlags: ['lanStart'] }, lines: [s(who, text, en)] });

export const PAHANG: StateDef = {
  id: 'pahang',
  name: 'Pahang',
  tagline: 'Negeri Hijau',
  region: 'Pantai Timur',
  travel: '🚗 Memandu Kancil Atuk ke Kuala Tahan, pintu masuk Taman Negara...',
  about: 'Negeri terbesar di Semenanjung, dengan hutan hujan Taman Negara, tanah tinggi Cameron Highlands dan Sungai Pahang yang panjang. Ibu negerinya Kuantan, bandar dirajanya Pekan.',
  aboutEn: 'The largest state on the Peninsula, with the Taman Negara rainforest, the Cameron Highlands and the long Pahang River. Its capital is Kuantan and its royal town is Pekan.',
  funFact: 'Sungai Pahang ialah sungai terpanjang di Semenanjung Malaysia.',
  speakers: {
    ijat: { name: 'Ijat', color: '#25C773', initial: 'I', role: 'Kawan Pahang' },
    lan: { name: 'Abang Lan', color: '#4E7A3A', initial: 'L', role: 'Renjer Taman Negara' },
    mail: { name: 'Pak Mail', color: '#3D93F0', initial: 'M', role: 'Tekong Bot' },
    maklong: { name: 'Mak Long', color: '#FF7B22', initial: 'L', role: 'Restoran Terapung' },
    ana: { name: 'Kak Ana', color: '#2F6B2C', initial: 'A', role: 'Pemandu Kanopi' },
    ngah: { name: 'Pak Ngah', color: '#C9A227', initial: 'N', role: 'Ketua Gamelan' },
    pemain: { name: 'Pemain Gamelan', color: '#C9A227', initial: 'G', role: 'Pemuzik' },
    engku: { name: 'Mak Engku', color: '#5A2A6E', initial: 'E', role: 'Penenun Pulau Keladi' },
    siti: { name: 'Kak Siti', color: '#12804A', initial: 'S', role: 'Penjual Teh Cameron' },
  },
  kamus: KAMUS,
  cards: CARDS,
  decoys: DECOY_CARDS,
  items: [
    { id: 'teh', title: 'Teh Cameron Highlands', glyph: '🍵', bm: 'Teh dari tanah tinggi Pahang yang sejuk.' },
    { id: 'duta', title: 'Lencana Duta Rimba', glyph: '🏅', bm: 'Lencana daripada Abang Lan untuk penjaga hutan muda.' },
    { id: 'misteri', title: 'Pakcik Misteri', glyph: '🕶️', bm: 'Empat negeri, pakcik yang sama. Makin pelik!' },
    { id: 'geran', title: 'Kepingan Geran (Pahang)', glyph: '🗺️', bm: 'Kepingan geran tanah Atuk dari Negeri Hijau.' },
  ],
  tasks: [
    { id: 'loghat', label: 'Belajar loghat dengan Pak Mail di jeti', main: true, npc: 'mail' },
    { id: 'patin', label: 'Masak patin tempoyak di restoran terapung', main: true, npc: 'maklong' },
    { id: 'kanopi', label: 'Lintas jambatan kanopi dengan Kak Ana', main: true, npc: 'ana' },
    { id: 'gamelan', label: 'Main gamelan dengan Pak Ngah', main: true, npc: 'ngah' },
    { id: 'rimba', label: 'Jawab soalan Hari Rimba Abang Lan', main: true, npc: 'lan' },
    { id: 'tenun', label: 'Cuba tenun Pahang dengan Mak Engku', main: false, npc: 'engku' },
    { id: 'teh', label: 'Singgah gerai teh Cameron', main: false, npc: 'siti' },
    { id: 'riddle', label: 'Jawab teka-teki Atuk', main: true },
  ],
  riddle: {
    pantun: [
      'Lotong bergayut di dalam hutan,',
      'Melompat ke dahan pokok cengal;',
      'Ikan sungai gulai tempoyak durian,',
      'Masakan Pahang apa yang terkenal?',
    ],
    en: 'A leaf monkey swings in the forest, / Leaping to a cengal branch; / River fish in durian tempoyak curry, / Which Pahang dish is famous?',
    answer: 'patin',
    hint: 'Baca pantun sekali lagi: ikan sungai apa yang dimasak dengan tempoyak?',
    requires: ['rimba'],
    rewardItem: 'geran',
  },
  start: { flag: 'lanStart', hint: 'Jumpa Abang Lan di Pusat Pelawat', npc: 'lan' },
  arrive: ARRIVE,
  ending: ENDING,
  buddy: { id: 'ijat', speaker: 'ijat', at: [9.5, 15.5], look: look.ijat, rules: [] },
  npcs: [
    {
      id: 'lan', speaker: 'lan', at: [0, 2.7], look: look.lan,
      rules: [
        { if: { notFlags: ['lanStart'] }, lines: LAN_START, then: [{ do: 'flag', id: 'lanStart' }] },
        {
          if: { tasks: ['loghat', 'patin', 'kanopi', 'gamelan'], notTasks: ['rimba'] }, lines: [s('lan', 'Semua dah siap! Sekarang soalan Hari Rimba.', 'All done! Now the Forest Day questions.')],
          then: [{
            do: 'minigame', winLines: LAN_DONE,
            game: {
              kind: 'dialect', title: 'Soalan Hari Rimba', speakerLabel: 'Abang Lan bertanya:', hint: 'Ingat adat hutan!',
              intro: 'Jawab soalan Abang Lan tentang Taman Negara.',
              rounds: [
                { line: s('lan', 'Di Taman Negara, apa yang boleh kita ambil?', 'What may we take in Taman Negara?'), question: 'Pilih jawapan:', options: ['Bunga dan buah hutan', 'Gambar sahaja', 'Anak burung'], answer: 1, why: 'Ambil gambar sahaja, tinggalkan jejak kaki sahaja.' },
                { line: s('lan', 'Kalau terserempak gajah liar, apa patut buat?', 'What should you do if you meet a wild elephant?'), question: 'Pilih jawapan:', options: ['Kejar dan ambil swafoto', 'Baling makanan', 'Jauhkan diri dengan tenang dan beritahu renjer'], answer: 2, why: 'Haiwan liar perlukan ruang. Renjer tahu apa nak buat.' },
                { line: s('lan', 'Masyarakat mana yang sudah lama tinggal di hutan Taman Negara?', 'Which community has long lived in the Taman Negara forest?'), question: 'Pilih jawapan:', options: ['Orang Asli Batek', 'Orang Iban', 'Orang Bajau'], answer: 0, why: 'Orang Asli Batek mengenali hutan ini turun-temurun.' },
                { line: s('lan', 'Kenapa sampah tak boleh ditinggalkan di hutan?', 'Why must rubbish never be left in the forest?'), question: 'Pilih jawapan:', options: ['Sebab sampah berat', 'Haiwan boleh termakan dan sakit', 'Supaya hutan nampak kosong'], answer: 1, why: 'Plastik dan sisa makanan membahayakan haiwan.' },
              ],
            },
            win: [{ do: 'task', id: 'rimba' }, { do: 'card', id: 'hutan' }, { do: 'item', id: 'duta' }, { do: 'journal', tab: 'riddle' }],
          }],
        },
        { if: { tasks: ['rimba'] }, lines: [s('lan', 'Duta Rimba! Jaga hutan kita, ya.', 'Forest Ambassador! Look after our forest.')] },
        { lines: LAN_WAIT },
      ],
    },
    {
      id: 'mail', speaker: 'mail', at: [7.4, -24.2], face: -1.2, look: look.mail,
      rules: [
        needLan('mail', 'Jumpa Abang Lan dulu di Pusat Pelawat, dia ada tugas untuk kamu.', 'See Abang Lan at the Visitor Centre first, he has jobs for you.'),
        {
          if: { notTasks: ['loghat'] }, lines: MAIL_START,
          then: [{
            do: 'minigame', winLines: MAIL_DONE,
            game: {
              kind: 'dialect', title: 'Kecek Loghat Pahang', speakerLabel: 'Pak Mail berkata:',
              intro: 'Pak Mail cakap loghat Pahang. Pilih maksud yang betul.',
              rounds: [
                { line: d('mail', 'Ape kabo kome?', 'Apa khabar kamu?', 'How are you?', ['kabo', 'kome']), question: 'Apa maksud Pak Mail?', options: ['Kamu nak ke mana?', 'Apa khabar kamu?', 'Siapa nama kamu?'], answer: 1, why: '"Ape kabo?" = apa khabar? "Kome" = kamu.' },
                { line: d('mail', 'Ngape kome datang awal sangat?', 'Kenapa kamu datang awal sangat?', 'Why did you come so early?', ['ngape']), question: 'Apa maksud "ngape"?', options: ['bila', 'kenapa', 'dengan siapa'], answer: 1, why: '"Ngape" = kenapa.' },
                { line: d('mail', 'Deme semua dah tunggu di Pusat Pelawat.', 'Mereka semua dah tunggu di Pusat Pelawat.', 'They are all waiting at the Visitor Centre.', ['deme']), question: 'Siapa "deme"?', options: ['mereka', 'kami', 'kamu'], answer: 0, why: '"Deme" = mereka.' },
                { line: d('mail', 'Kome nak naik bot pukul berape?', 'Kamu nak naik bot pukul berapa?', 'What time do you want the boat?', ['kome']), question: 'Pilih jawapan yang sopan:', options: ['"Lepas Hari Rimba, Pak Mail. Terima kasih!"', '"Bila-bila lah!"', '"Saya tak nak bot buruk ni."'], answer: 0, why: 'Jawab dengan sopan, orang tua pun senang hati.' },
              ],
            },
            win: [{ do: 'task', id: 'loghat' }, { do: 'card', id: 'loghat' }],
          }],
        },
        { lines: MAIL_DONE },
      ],
    },
    {
      id: 'maklong', speaker: 'maklong', at: [-6, -18.6], look: look.maklong,
      rules: [
        needLan('maklong', 'Restoran buka tengah hari. Jumpa Abang Lan dulu!', 'The restaurant opens at noon. See Abang Lan first!'),
        {
          if: { notTasks: ['patin'] }, lines: LONG_MAK,
          then: [{
            do: 'minigame', winLines: LONG_MAK_DONE,
            game: { kind: 'sequence', title: 'Masak Patin Tempoyak', winText: 'Kuah kuning tempoyak yang wangi. Patin masak tempoyak siap!', intro: 'Susun langkah memasak patin masak tempoyak.', steps: ['Bersihkan ikan patin dan potong', 'Tumbuk cili api, kunyit dan bawang', 'Masukkan tempoyak dan bahan tumbuk ke dalam periuk berair', 'Didihkan kuah', 'Masukkan ikan patin dan daun kunyit', 'Masak perlahan sampai ikan empuk'] },
            win: [{ do: 'task', id: 'patin' }, { do: 'card', id: 'patin' }],
          }],
        },
        { lines: LONG_MAK_DONE },
      ],
    },
    {
      id: 'ana', speaker: 'ana', at: [-17, 3], look: look.ana,
      rules: [
        needLan('ana', 'Jambatan kanopi belum dibuka. Jumpa Abang Lan dulu.', 'The canopy walk is not open yet. See Abang Lan first.'),
        {
          if: { notTasks: ['kanopi'] }, lines: ANA_START,
          then: [{
            do: 'minigame', winLines: ANA_DONE,
            game: { kind: 'balance', title: 'Jambatan Kanopi', intro: 'Kamu berjalan sendiri. Bila angin datang, condong ke arah bertentangan dengan ◀ ▶. Bila haiwan muncul, tekan 📷 atau ketik haiwan itu!', seconds: 75, spots: ['Tenuk (Tapir)', 'Lotong', 'Kuang Raya'], need: 3 },
            win: [{ do: 'task', id: 'kanopi' }, { do: 'card', id: 'kanopi' }],
          }],
        },
        { lines: ANA_DONE },
      ],
    },
    {
      id: 'ngah', speaker: 'ngah', at: [14, 13.2], look: look.ngah,
      rules: [
        needLan('ngah', 'Kami berlatih untuk Hari Rimba. Jumpa Abang Lan dulu, nanti datang dengar.', 'We are rehearsing for Forest Day. See Abang Lan first, then come listen.'),
        {
          if: { notTasks: ['gamelan'] }, lines: NGAH_START,
          then: [{
            do: 'minigame', winLines: NGAH_DONE,
            game: { kind: 'rhythm', title: 'Gamelan Melayu', intro: 'Tekan GONG bila bulatan biru sampai ke garis, SARON bila bulatan kuning sampai.', bpm: 84, keys: ['GONG', 'SARON'], pass: 0.65, dancer: 'gamelan', pattern: 'L...P.P.P...L...P.P.P...L...P...P.P.L...P...P.P.P...L...P.P...L...' },
            win: [{ do: 'task', id: 'gamelan' }, { do: 'card', id: 'gamelan' }],
          }],
        },
        { lines: NGAH_DONE },
      ],
    },
    { id: 'pemain1', speaker: 'pemain', at: [12.6, 9.6], look: look.pemain, rules: [{ lines: [s('pemain', 'Gong besar dipukul perlahan. Bunyinya dalam dan panjang.', 'The big gong is struck softly. Its sound is deep and long.')] }] },
    { id: 'pemain2', speaker: 'pemain', at: [15.4, 9.6], look: look.pemain, rules: [{ lines: [s('pemain', 'Saron ni macam piano kecil daripada logam.', 'The saron is like a little metal piano.')] }] },
    {
      id: 'engku', speaker: 'engku', at: [22.4, 7.6], face: -1.57, look: look.engku,
      rules: [
        {
          if: { notTasks: ['tenun'] }, lines: ENGKU,
          then: [{
            do: 'minigame', winLines: [s('engku', 'Kemas! Benang sutera kamu tak berselirat langsung.', 'Neat! Your silk threads are not tangled at all.')],
            game: { kind: 'pattern', title: 'Tenun Pahang', winText: 'Corak petak tenun Pahang kamu kemas dan seimbang!', intro: 'Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Padankan corak petak tenun Pahang!', motif: 'Corak Petak', target: ['#.#.#.#', '.#####.', '##...##', '.#.#.#.', '##...##', '.#####.', '#.#.#.#'] },
            win: [{ do: 'task', id: 'tenun' }, { do: 'card', id: 'tenun' }],
          }],
        },
        { lines: [s('engku', 'Datanglah ke Pulau Keladi, tengok kami menenun.', 'Come to Pulau Keladi to watch us weave.')] },
      ],
    },
    {
      id: 'siti', speaker: 'siti', at: [24, 11.8], look: look.siti,
      rules: [
        { if: { notTasks: ['teh'] }, lines: SITI, then: [{ do: 'task', id: 'teh' }, { do: 'item', id: 'teh' }] },
        { lines: [s('siti', 'Teh panas pagi-pagi, nikmat!', 'Hot tea in the morning, wonderful!')] },
      ],
    },
    {
      id: 'misteri', speaker: 'misteri', at: [28, -6], face: 0.5, look: look.misteri, secret: true,
      rules: [
        { if: { notFlags: ['misteri'] }, lines: MISTERI, then: [{ do: 'flag', id: 'misteri' }, { do: 'item', id: 'misteri' }] },
        { lines: [s('misteri', 'Tenuk! Saya cari tenuk!', 'Tapirs! I am looking for tapirs!')] },
      ],
    },
  ],
  triggers: [
    { id: 'long', at: [-11, 6], radius: 3.5, if: { notFlags: ['longSeen'] }, lines: LONG_CAMEO, then: [{ do: 'flag', id: 'longSeen' }], actor: { look: LONG_LOOK, at: [-15, 8] } },
  ],
  world: {
    half: [34, 20],
    ground: '#6FB54E',
    sand: '#B89466',
    seaZ: -12,
    water: ['#9AA86A', '#4E6A3E'],
    walkways: [
      { x: [5, 7.1], z: [-23.3, -10] }, { x: [4.9, 7.9], z: [-24.9, -22.8] },
      { x: [-6.6, -5.4], z: [-14.2, -10] }, { x: [-10.5, -1.5], z: [-20, -14] },
    ],
    spawn: [8, 16],
    flag: [3.4, 13.4],
    sky: ['#A8DDE8', '#FFF0C8'],
    paths: [[[8, 16], [8, 8], [0, 6]], [[0, 6], [-15.5, 5]], [[0, 6], [6, -10.5]], [[0, 6], [-6, -10.5]], [[8, 8], [14, 14.6]], [[14, 14.6], [22, 10]]],
    props: [
      { kind: 'stall', at: [0, 4], color: '#4E7A3A', label: 'Pusat Pelawat Taman Negara' },
      { kind: 'sign', at: [4.5, 9], label: 'Taman Negara' },
      { kind: 'car', at: [5.6, 17], rot: 0.3 },
      // river: jetty, floating restaurant, longboats
      { kind: 'jetty', at: [6, -11], scale: 0.7 },
      { kind: 'boat', at: [9.6, -23.4], rot: 0.15, scale: 1.1, color: '#7A4B2A' },
      { kind: 'boat', at: [14, -17], rot: -0.3, scale: 1.0, color: '#3D93F0' },
      { kind: 'rakit', at: [-6, -17], color: '#6E2F1C', label: 'Restoran Terapung' },
      { kind: 'forestBank', at: [0, -36] },
      { kind: 'canopy', at: [-12, -30], scale: 1.2 },
      // canopy walk entrance in the jungle (west)
      { kind: 'sign', at: [-14, 7.2], label: 'Jambatan Kanopi' },
      { kind: 'canopy', at: [-25, 0] },
      { kind: 'tallTree', at: [-30, -7] }, { kind: 'tallTree', at: [-20, -6.5] }, { kind: 'tallTree', at: [-31, 9] },
      { kind: 'tallTree', at: [-22, 12] }, { kind: 'tallTree', at: [-15, -4] }, { kind: 'tallTree', at: [-28, 16] },
      { kind: 'bamboo', at: [-11, 12] }, { kind: 'bamboo', at: [-18, 15] },
      // gamelan stage
      { kind: 'wakaf', at: [14, 9.6] },
      { kind: 'gong', at: [14, 8.4], y: 0.7 },
      // weaver + tea stall
      { kind: 'loom', at: [24, 7.6], color: '#5A2A6E' },
      { kind: 'stall', at: [24, 13], color: '#12804A', label: 'Teh Cameron Highlands' },
      // chalets
      { kind: 'stiltHouse', at: [24, -2], rot: -0.2, color: '#A0673A' },
      { kind: 'stiltHouse', at: [32, 3], rot: -0.4, color: '#B9773F' },
      { kind: 'tree', at: [12, -6], scale: 1.6 }, { kind: 'tree', at: [30, 14], scale: 1.8 }, { kind: 'tree', at: [-4, 15], scale: 1.6 },
      { kind: 'tree', at: [18, 18], scale: 1.5 }, { kind: 'tree', at: [-8, -7], scale: 1.4 },
      { kind: 'lamp', at: [-3, 8] }, { kind: 'lamp', at: [11, 7] },
      { kind: 'rock', at: [-14, -11.2] }, { kind: 'rock', at: [18, -11.4] },
    ],
  },
};
