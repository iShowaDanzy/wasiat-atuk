// Wasiat Atuk: TERENGGANU. One state = one StateDef; copy this file for a new state.
// Every dialect line here is a FIRST DRAFT and must be checked by a native
// Terengganu speaker before release (see DESIGN.md section 13).
import type { Card, Line, StateDef, Word } from './types';
import { LONG_LOOK } from './looks';

const d = (who: string, text: string, bm: string, en: string, learn?: string[]): Line =>
  ({ who, text, bm, en, dialect: true, learn });
const s = (who: string, text: string, en: string): Line => ({ who, text, en });

// ---------------------------------------------------------------- dialect
const KAMUS: Record<string, Word> = {
  mung: { word: 'mung', bm: 'kamu', en: 'you' },
  nok: { word: 'nok', bm: 'nak / hendak', en: 'want' },
  gi: { word: 'gi', bm: 'pergi', en: 'go' },
  hok: { word: 'hok', bm: 'yang', en: 'which / that' },
  molek: { word: 'molek', bm: 'elok, cantik', en: 'nice, good' },
  dok: { word: 'dok', bm: 'tidak / tak', en: 'not' },
  sokmo: { word: 'sokmo', bm: 'selalu', en: 'always' },
  ikang: { word: 'ikang', bm: 'ikan', en: 'fish', note: 'Bunyi -an jadi -ang' },
  santang: { word: 'santang', bm: 'santan', en: 'coconut milk', note: 'Bunyi -an jadi -ang' },
  kertah: { word: 'kertah', bm: 'kertas', en: 'paper', note: 'Bunyi -as jadi -ah' },
  bakpe: { word: 'bakpe', bm: 'kenapa', en: 'why' },
  gane: { word: 'gane', bm: 'bagaimana', en: 'how' },
  sedak: { word: 'sedak', bm: 'sedap', en: 'tasty' },
  mane: { word: 'mane', bm: 'mana', en: 'where' },
  ganu: { word: 'Ganu', bm: 'Terengganu', en: 'Terengganu (short)' },
  malang: { word: 'malang', bm: 'malam', en: 'night', note: 'Bunyi -am jadi -ang' },
};

// ---------------------------------------------------------------- cards
const CARDS: Card[] = [
  {
    id: 'nasidagang', cat: 'Makanan', title: 'Nasi Dagang', color: '#FF7B22', glyph: '🍛',
    bm: 'Sarapan kegemaran orang Terengganu. Beras dikukus bersama santan dan halba, dimakan dengan gulai ikan tongkol dan acar timun.',
    en: "Terengganu's favourite breakfast: rice steamed with coconut milk and fenugreek, eaten with tuna curry and cucumber pickle.",
  },
  {
    id: 'loghat', cat: 'Loghat', title: 'Loghat Ganu', color: '#18B5C6', glyph: '💬',
    bm: 'Dalam loghat Terengganu, bunyi -an jadi -ang (ikan → ikang) dan -as jadi -ah (kertas → kertah). "Mung" bermaksud kamu.',
    en: 'In Terengganu dialect, -an becomes -ang (ikan → ikang) and -as becomes -ah (kertas → kertah). "Mung" means you.',
  },
  {
    id: 'songket', cat: 'Pakaian / Kraf', title: 'Songket Terengganu', color: '#B06B00', glyph: '🧵',
    bm: 'Kain tenunan dengan benang emas atau perak. Motif seperti pucuk rebung ditenun helai demi helai pada kek (alat tenun).',
    en: 'Cloth woven with gold or silver thread. Motifs like pucuk rebung (bamboo shoot) are woven thread by thread on a loom.',
  },
  {
    id: 'candat', cat: 'Seni / Permainan', title: 'Candat Sotong', color: '#3D93F0', glyph: '🦑',
    bm: 'Memancing sotong waktu malam dengan candat (mata kail khas) dan lampu terang. Aktiviti nelayan Terengganu yang kini digemari pelancong.',
    en: 'Night squid jigging with a candat lure and bright lamps. A Terengganu fishing tradition now loved by visitors.',
  },
  {
    id: 'rumah12', cat: 'Seni Bina', title: 'Rumah Tiang Dua Belas', color: '#9257F2', glyph: '🏠',
    bm: 'Rumah tradisional Pantai Timur bertiang dua belas, dibina di atas tiang dengan papan pemeleh berukir di hujung bumbung.',
    en: 'A traditional East Coast house raised on twelve main pillars, with carved gable boards (papan pemeleh) on the roof.',
  },
  {
    id: 'penyu', cat: 'Perayaan / Adat', title: 'Jaga Penyu', color: '#12804A', glyph: '🐢',
    bm: 'Penyu bertelur di pantai Terengganu seperti di Pulau Redang. Kini telur penyu dilindungi dan tidak boleh dijual. Menjaga penyu ialah tradisi baharu kita.',
    en: "Turtles nest on Terengganu beaches like Pulau Redang. Their eggs are now protected and can't be sold. Protecting turtles is our new tradition.",
  },
];

const DECOY_CARDS = [
  { id: 'nasikerabu', title: 'Nasi Kerabu', from: 'Kelantan', glyph: '💙' },
  { id: 'nasilemak', title: 'Nasi Lemak', from: 'Seluruh Malaysia', glyph: '🌶️' },
  { id: 'laksakedah', title: 'Laksa Kedah', from: 'Kedah', glyph: '🍜' },
];

// ---------------------------------------------------------------- scripts
const ARRIVE: Line[] = [
  d('awang', 'Mung ni cucu Tok Ali ke? Kancil tu aku kenal!', 'Kamu ni cucu Tok Ali ke? Kancil tu aku kenal!', "Are you Tok Ali's grandkid? I know that Kancil!", ['mung']),
  d('awang', 'Aku Awang, budak Ganu. Tok Ali sokmo singgah Pasar Payang. Mari aku tunjuk!', 'Aku Awang, budak Terengganu. Tok Ali selalu singgah Pasar Payang. Mari aku tunjuk!', 'I am Awang, a Terengganu kid. Tok Ali always stopped at Pasar Payang. Come, I will show you!', ['ganu', 'sokmo']),
  s('awang', 'Kalau dengar loghat Ganu tak faham, tekan butang TERJEMAH. Perkataan baru masuk Kamus dalam Buku Atuk.', "If you don't understand the Terengganu dialect, press TRANSLATE. New words go into the Kamus in Atuk's journal."),
];

const LONG_CAMEO: Line[] = [
  s('long', 'Hah! Aku sampai dulu. AI kata jawapan teka-teki Terengganu ialah... NASI LEMAK!', 'Ha! I got here first. AI says the answer to the Terengganu riddle is... NASI LEMAK!'),
  s('narrator', '*Ting!* Mesej suara daripada Atuk: "Salah, Long."', '*Ding!* Voice note from Atuk: "Wrong, Long."'),
  s('long', 'Macam mana Atuk tahu?! ... Takpe. Aku pergi Kelantan dulu!', 'How does Atuk know?! ... Fine. I am going to Kelantan first!'),
  d('awang', 'Bakpe sepupu mung tu? Pelik.', 'Kenapa sepupu kamu tu? Pelik.', "What's wrong with your cousin? Weird.", ['bakpe']),
];

const MOKNAB_START: Line[] = [
  d('moknab', 'Aduh, aduh... Resepi nasi dagang aku ilang!', 'Aduh... Resepi nasi dagang aku hilang!', 'Oh no... My nasi dagang recipe is gone!'),
  d('moknab', 'Tok Ali tulis resepi tu dalang buku die. Kertah tu terbang mase aku gi Redang ari tu.', 'Tok Ali tulis resepi tu dalam buku dia. Kertas tu terbang masa aku pergi Redang hari tu.', 'Tok Ali wrote that recipe in his book. The paper blew away when I went to Redang the other day.', ['kertah', 'gi']),
  d('moknab', 'Mung tolong aku, boleh? Kite kumpul balik bahan dengang langkah die.', 'Kamu tolong aku, boleh? Kita kumpul balik bahan dan langkahnya.', "Will you help me? Let's gather the ingredients and the steps again."),
  s('moknab', 'Beli beras, santan dan halba dengan Pok Li. Ikan tongkol, tanya Pak Mat di jeti. Langkah gulai, Kak Yah di Losong ingat. Kertas resepi, tanya Kak Sofea, renjer di Redang.', 'Buy rice, coconut milk and fenugreek from Pok Li. For tuna, ask Pak Mat at the jetty. Kak Yah in Losong remembers the curry steps. For the recipe paper, ask Kak Sofea, the Redang ranger.'),
];
const MOKNAB_WAIT: Line[] = [
  d('moknab', 'Dah ade semue ke? Belum? Takpe, gi lah dulu.', 'Dah ada semua ke? Belum? Takpe, pergilah dulu.', 'Got everything yet? Not yet? No worries, go on.'),
];
const MOKNAB_READY: Line[] = [
  d('moknab', 'Semue dah ade! Mari kite masak same-same.', 'Semua dah ada! Mari kita masak sama-sama.', "We have everything! Let's cook together."),
];
const MOKNAB_DONE: Line[] = [
  d('moknab', 'Sedak! Rase macang mase Tok Ali muda dulu.', 'Sedap! Rasa macam masa Tok Ali muda dulu.', 'Delicious! Tastes like when Tok Ali was young.', ['sedak']),
  s('moknab', 'Nasi dagang ni sarapan orang Ganu. Dulu peniaga (pedagang) makan sebelum berlayar, sebab tu namanya nasi dagang, kata orang tua-tua.', 'Nasi dagang is the Terengganu breakfast. Old folks say traders ate it before sailing, hence the name.'),
  s('awang', 'Buka Buku Atuk. Teka-teki Terengganu dah boleh dijawab!', "Open Atuk's journal. The Terengganu riddle can be answered now!"),
];

const POKLI_START: Line[] = [
  d('pokli', 'Mari, mari! Hok mane mung nok?', 'Mari, mari! Yang mana kamu nak?', 'Come, come! Which one do you want?', ['hok', 'nok']),
  s('awang', 'Pok Li cakap laju. Cuba faham apa dia kata!', "Pok Li talks fast. Try to understand what he's saying!"),
];
const POKLI_DONE: Line[] = [
  d('pokli', 'Molek bahase mung! Kirim salang ke Tok Ali.', 'Elok bahasa kamu! Kirim salam pada Tok Ali.', 'Your language is lovely! Send my regards to Tok Ali.', ['molek']),
];

const KAKYAH_START: Line[] = [
  d('kakyah', 'Mung nok tau gane nok masak gulai? Tolong aku gulung keropok lekor dulu. Tangan aku dah lenguh!', 'Kamu nak tahu bagaimana nak masak gulai? Tolong aku gulung keropok lekor dulu. Tangan aku dah lenguh!', 'You want to know how to cook the curry? Help me roll keropok lekor first. My hands are tired!', ['gane']),
];
const KAKYAH_DONE: Line[] = [
  d('kakyah', 'Sedak! Pandai mung gulung.', 'Sedap! Pandai kamu gulung.', 'Tasty! You roll well.'),
  s('kakyah', 'Langkah gulai: ikan tongkol dimasak dengan rempah kari, santan dan asam keping. Bawa ni pada Mok Nab.', 'The curry: tuna cooked with curry spices, coconut milk and dried tamarind slices. Take this to Mok Nab.'),
];
const KAKYAH_AFTER: Line[] = [
  d('kakyah', 'Kekgi datang lagi, aku goreng keropok panas-panas.', 'Nanti datang lagi, aku goreng keropok panas-panas.', "Come back later, I'll fry some hot keropok."),
];

const PAKMAT_START: Line[] = [
  d('pakmat', 'Ikang tongkol? Ade. Tapi tolong aku dulu. Malang ni kite candat sotong!', 'Ikan tongkol? Ada. Tapi tolong aku dulu. Malam ni kita candat sotong!', 'Tuna? I have some. But help me first. Tonight we go squid jigging!', ['ikang', 'malang']),
  s('pakmat', 'Candat ni mata kail khas untuk sotong. Lampu terang tarik sotong datang. Bila sotong dekat mata kail, RENTAP!', 'A candat is a special squid lure. Bright lamps draw the squid in. When one is near the lure, JERK the line!'),
];
const PAKMAT_DONE: Line[] = [
  d('pakmat', 'Pandai mung! Ni ikang tongkol segar untuk Mok Nab.', 'Pandai kamu! Ini ikan tongkol segar untuk Mok Nab.', 'Well done! Here is fresh tuna for Mok Nab.'),
];

const SOFEA_START: Line[] = [
  s('sofea', 'Saya Kak Sofea, renjer penyu Pulau Redang. Semalam ada kertas terapung dekat terumbu karang. Mungkin resepi tu!', 'I am Kak Sofea, the Redang turtle ranger. A paper was floating near the reef yesterday. Maybe the recipe!'),
  s('sofea', 'Ingat: tengok penyu dan ambil gambar, tapi JANGAN sentuh. Kutip plastik juga. Penyu sangka plastik tu obor-obor!', 'Remember: watch and photograph the turtles, but DO NOT touch. Pick up plastic too. Turtles mistake it for jellyfish!'),
];
const SOFEA_DONE: Line[] = [
  s('sofea', 'Terima kasih! Sekarang di Terengganu, telur penyu tak boleh dijual lagi. Kita jaga penyu sama-sama.', 'Thank you! Turtle eggs can no longer be sold in Terengganu. We protect turtles together.'),
];

const MAKTEH_START: Line[] = [
  d('makteh', 'Molek rumoh aku? Ni rumoh tiang dua belas.', 'Cantik rumah aku? Ini rumah tiang dua belas.', 'Like my house? This is a twelve-pillar house.'),
  s('makteh', 'Rumah ni berdiri atas dua belas tiang utama. Tinggi supaya selamat dari banjir dan angin laut boleh lalu bawah.', 'It stands on twelve main pillars. Raised up to stay safe from floods and to let the sea breeze through.'),
  s('makteh', 'Papan berukir di hujung bumbung tu namanya papan pemeleh.', 'The carved boards at the roof ends are called papan pemeleh.'),
];
const MAKTEH_SONGKET: Line[] = [
  d('makteh', 'Mung nok cube tenun songket? Mari, aku ajar.', 'Kamu nak cuba tenun songket? Mari, aku ajar.', 'Want to try weaving songket? Come, I will teach you.'),
  s('makteh', 'Motif ni pucuk rebung. Kiri dan kanan mesti sama, macam cermin.', 'This motif is pucuk rebung (bamboo shoot). Left and right must match, like a mirror.'),
];
const MAKTEH_DONE: Line[] = [
  d('makteh', 'Molek sungguh! Mung ade bakat.', 'Cantik sungguh! Kamu ada bakat.', 'Beautiful! You have talent.'),
];

const MISTERI: Line[] = [
  s('misteri', 'Eh! Err... saya cuma pelancong. Bukan Atuk sesiapa. Hehe.', "Oh! Err... I'm just a tourist. Not anyone's Atuk. Heh."),
  s('awang', 'Pakcik tu macam kenal mung je...', 'That uncle looks like he knows you...'),
];

const SLICE_END: Line[] = [
  s('atuk', '*Mesej suara* Tahniah, cucu! Satu kepingan geran dah dapat. Tiga belas lagi!', '*Voice note* Congratulations! One deed piece found. Thirteen to go!'),
  d('awang', 'Mung gi Kelantan lepas ni? Kirim salang ke kawan aku kat sane!', 'Kamu pergi Kelantan lepas ni? Kirim salam pada kawan aku di sana!', 'Going to Kelantan next? Say hi to my friend there!', ['mane']),
];


const look = {
  awang: { skin: '#C68B5E', shirt: '#18B5C6', pants: '#2D2852', hat: 'cap', hatColor: '#FF7B22', height: 0.86 },
  moknab: { skin: '#B97A52', shirt: '#F25AA2', pants: '#6E2A4F', hat: 'tudung', hatColor: '#FFD24A' },
  pokli: { skin: '#A86C45', shirt: '#FF9E3D', pants: '#3A3466', hat: 'kopiah', hatColor: '#FFFFFF' },
  kakyah: { skin: '#C48459', shirt: '#9257F2', pants: '#2D2852', hat: 'tudung', hatColor: '#7CC8FF' },
  pakmat: { skin: '#8E5A38', shirt: '#3D93F0', pants: '#40397A', hat: 'straw', hatColor: '#E8C77A' },
  sofea: { skin: '#C99068', shirt: '#25C773', pants: '#1F3D2E', hat: 'tudung', hatColor: '#12804A' },
  makteh: { skin: '#A97250', shirt: '#B06B00', pants: '#5A2A10', hat: 'tudung', hatColor: '#ECE9FA' },
  misteri: { skin: '#B07A55', shirt: '#ECE9FA', pants: '#2D2852', hat: 'songkok', hatColor: '#160F2B', shades: true },
} as const;

export const TERENGGANU: StateDef = {
  id: 'terengganu',
  name: 'Terengganu',
  tagline: 'Ganu Kite',
  region: 'Pantai Timur',
  travel: '🚗 Memandu Kancil Atuk ke Terengganu...',
  about: 'Negeri di Pantai Timur Semenanjung, menghadap Laut China Selatan. Terkenal dengan pantai, pulau, penyu, songket, keropok lekor dan nasi dagang. Ibu negerinya Kuala Terengganu.',
  aboutEn: 'An East Coast state facing the South China Sea, known for beaches, islands, turtles, songket, keropok lekor and nasi dagang. Its capital is Kuala Terengganu.',
  funFact: 'Pasar Payang di tebing Sungai Terengganu ialah tempat orang tempatan membeli ikan, kuih, batik dan songket.',
  speakers: {
    awang: { name: 'Awang', color: '#18B5C6', initial: 'W', role: 'Kawan Ganu' },
    moknab: { name: 'Mok Nab', color: '#F25AA2', initial: 'N', role: 'Penjual Nasi Dagang' },
    pokli: { name: 'Pok Li', color: '#FF7B22', initial: 'P', role: 'Peniaga Pasar Payang' },
    kakyah: { name: 'Kak Yah', color: '#9257F2', initial: 'Y', role: 'Pembuat Keropok Lekor' },
    pakmat: { name: 'Pak Mat', color: '#3D93F0', initial: 'M', role: 'Nelayan' },
    sofea: { name: 'Kak Sofea', color: '#12804A', initial: 'S', role: 'Renjer Penyu Redang' },
    makteh: { name: 'Mak Teh', color: '#B06B00', initial: 'T', role: 'Penenun Songket' },
  },
  kamus: KAMUS,
  cards: CARDS,
  decoys: DECOY_CARDS,
  items: [
    { id: 'keropok', title: 'Keropok Lekor', glyph: '🥖', bm: 'Ikan + tepung sagu + garam, digulung panjang, direbus, kemudian digoreng.' },
    { id: 'resepi', title: 'Resepi Mok Nab', glyph: '📜', bm: 'Kertas resepi nasi dagang tulisan tangan Tok Ali, dijumpai di Redang.' },
    { id: 'misteri', title: 'Pakcik Misteri', glyph: '🕶️', bm: 'Seorang pakcik berkaca mata hitam dan bersongkok. Macam kenal...' },
    { id: 'geran', title: 'Kepingan Geran 1', glyph: '🗺️', bm: 'Kepingan pertama geran tanah Atuk.' },
  ],
  tasks: [
    { id: 'pokli', label: 'Beli bahan dengan Pok Li di Pasar Payang', main: true, npc: 'pokli' },
    { id: 'kakyah', label: 'Tolong Kak Yah gulung keropok lekor (Losong)', main: true, npc: 'kakyah' },
    { id: 'pakmat', label: 'Candat sotong dengan Pak Mat di jeti', main: true, npc: 'pakmat' },
    { id: 'sofea', label: 'Selam di Redang, cari kertas resepi', main: true, npc: 'sofea' },
    { id: 'masak', label: 'Masak nasi dagang dengan Mok Nab', main: true, npc: 'moknab' },
    { id: 'rumah12', label: 'Kenali rumah Mak Teh', main: false, npc: 'makteh' },
    { id: 'songket', label: 'Cuba tenun songket', main: false, npc: 'makteh' },
    { id: 'riddle', label: 'Jawab teka-teki Atuk', main: true },
  ],
  riddle: {
    pantun: [
      'Pulau Redang airnya biru,',
      'Penyu bertelur di malam hari;',
      'Nasi berlemak gulai tongkol baru,',
      'Sarapan Ganu apakah ini?',
    ],
    en: 'Redang Island, its water is blue, / Turtles lay eggs at night; / Rich rice with fresh tuna curry, / What is this Terengganu breakfast?',
    answer: 'nasidagang',
    hint: 'Baca pantun sekali lagi: sarapan apa yang dimakan dengan gulai tongkol?',
    requires: ['masak'],
    rewardItem: 'geran',
  },
  start: { flag: 'mokStart', hint: 'Jumpa Mok Nab di Pasar Payang', npc: 'moknab' },
  arrive: ARRIVE,
  ending: SLICE_END,
  buddy: { id: 'awang', speaker: 'awang', at: [2.2, 12.5], look: look.awang, rules: [] },
  npcs: [
    {
      id: 'moknab', speaker: 'moknab', at: [-4.5, -4.4], look: look.moknab,
      rules: [
        { if: { notFlags: ['mokStart'] }, lines: MOKNAB_START, then: [{ do: 'flag', id: 'mokStart' }] },
        { if: { tasks: ['masak'] }, lines: [d('moknab', 'Dah jawab teka-teki Tok Ali? Buka Buku Atuk!', 'Dah jawab teka-teki Tok Ali? Buka Buku Atuk!', "Answered Tok Ali's riddle yet? Open the journal!")], then: [{ do: 'journal', tab: 'riddle' }] },
        {
          if: { tasks: ['pokli', 'kakyah', 'pakmat', 'sofea'] }, lines: MOKNAB_READY,
          then: [{
            do: 'minigame', winLines: MOKNAB_DONE,
            game: {
              kind: 'sequence', title: 'Masak Nasi Dagang', winText: 'Bau santan dan halba memenuhi dapur. Nasi dagang siap!',
              intro: 'Susun langkah memasak ikut turutan yang betul.',
              steps: ['Rendam beras dan sedikit pulut', 'Kukus beras separuh masak', 'Gaul dengan santan, halba dan bawang merah', 'Kukus sekali lagi sampai masak', 'Masak gulai ikan tongkol', 'Hidang dengan acar timun'],
            },
            win: [{ do: 'task', id: 'masak' }, { do: 'card', id: 'nasidagang' }],
          }],
        },
        { lines: MOKNAB_WAIT },
      ],
    },
    {
      id: 'pokli', speaker: 'pokli', at: [4.5, -4.4], look: look.pokli,
      rules: [
        { if: { notFlags: ['mokStart'] }, lines: [d('pokli', 'Mok Nab tu tengah susoh ati. Gi tengok die dulu.', 'Mok Nab tu tengah susah hati. Pergi tengok dia dulu.', 'Mok Nab next door is upset. Go see her first.', ['gi'])] },
        {
          if: { notTasks: ['pokli'] }, lines: POKLI_START,
          then: [{
            do: 'minigame', winLines: POKLI_DONE,
            game: {
              kind: 'dialect', title: 'Kecek Loghat: Pasar Payang',
              intro: 'Pok Li cakap loghat Ganu. Pilih maksud yang betul untuk beli bahan nasi dagang.',
              rounds: [
                { line: d('pokli', 'Mung nok beli ape?', 'Kamu nak beli apa?', 'What do you want to buy?', ['mung', 'nok']), question: 'Apa maksud Pok Li?', options: ['Kamu nak beli apa?', 'Kamu nak pergi mana?', 'Kamu dah makan?'], answer: 0, why: '"Mung" = kamu, "nok" = nak.' },
                { line: d('pokli', 'Beras hok ni molek nok buat nasi dagang.', 'Beras yang ini elok untuk buat nasi dagang.', 'This rice is good for making nasi dagang.', ['hok', 'molek']), question: 'Apa kata Pok Li tentang beras itu?', options: ['Beras ini sudah habis.', 'Beras ini elok untuk nasi dagang.', 'Beras ini mahal sangat.'], answer: 1, why: '"Hok" = yang, "molek" = elok.' },
                { line: d('pokli', 'Halba ade, santang pun ade. Mung nok berape?', 'Halba ada, santan pun ada. Kamu nak berapa?', 'There is fenugreek and coconut milk. How much do you want?', ['santang']), question: 'Apa yang Pok Li tanya?', options: ['Kamu dari mana?', 'Kamu suka halba?', 'Kamu nak berapa banyak?'], answer: 2, why: 'Bunyi -an jadi -ang: santan → santang.' },
                { line: d('pokli', 'Semue sekali dua puluh ringgit.', 'Semua sekali dua puluh ringgit.', 'Twenty ringgit for everything.', ['dok']), question: 'Cara sopan untuk tawar-menawar?', options: ['"Mahalnya! Tak nak lah!"', '"Boleh kurang sikit dok, Pok Li?"', '"Saya bayar lima puluh!"'], answer: 1, why: '"Dok" = tak. Tawar dengan sopan, peniaga pun suka.' },
              ],
            },
            win: [{ do: 'task', id: 'pokli' }, { do: 'card', id: 'loghat' }],
          }],
        },
        { lines: [d('pokli', 'Kirim salang ke Mok Nab!', 'Kirim salam pada Mok Nab!', 'Say hi to Mok Nab!')] },
      ],
    },
    {
      id: 'kakyah', speaker: 'kakyah', at: [21.0, 7.8], face: -0.4, look: look.kakyah,
      rules: [
        { if: { notFlags: ['mokStart'] }, lines: [d('kakyah', 'Mung dari mane? Gi Pasar Payang dulu, Mok Nab cari orang tolong.', 'Kamu dari mana? Pergi Pasar Payang dulu, Mok Nab cari orang tolong.', 'Where are you from? Go to Pasar Payang first, Mok Nab needs help.', ['mane'])] },
        {
          if: { notTasks: ['kakyah'] }, lines: KAKYAH_START,
          then: [{
            do: 'minigame', winLines: KAKYAH_DONE,
            game: {
              kind: 'timing', title: 'Gulung Keropok Lekor',
              intro: 'Pilih 3 bahan yang betul, kemudian gulung adunan bila penanda dalam zon hijau.',
              ingredients: [{ name: 'Ikan', ok: true }, { name: 'Tepung sagu', ok: true }, { name: 'Garam', ok: true }, { name: 'Santan', ok: false }, { name: 'Gula pasir', ok: false }],
              pick: 3, reps: 5, verb: 'GULUNG', product: 'keropok lekor', cook: 'Kak Yah',
              winText: '5 batang keropok lekor yang lurus dan cantik! Kak Yah pun puji.', loseText: 'Keropok jadi bengkang-bengkok. Tekan bila penanda betul-betul dalam zon hijau.',
            },
            win: [{ do: 'task', id: 'kakyah' }, { do: 'item', id: 'keropok' }],
          }],
        },
        { lines: KAKYAH_AFTER },
      ],
    },
    {
      id: 'pakmat', speaker: 'pakmat', at: [9.6, -17], face: 1.6, look: look.pakmat,
      rules: [
        { if: { notFlags: ['mokStart'] }, lines: [d('pakmat', 'Laut tenang ari ni. Mung kenal Mok Nab? Die cari mung.', 'Laut tenang hari ni. Kamu kenal Mok Nab? Dia cari kamu.', 'Calm sea today. Know Mok Nab? She is looking for you.')] },
        {
          if: { notTasks: ['pakmat'] }, lines: PAKMAT_START,
          then: [{
            do: 'minigame', winLines: PAKMAT_DONE,
            game: { kind: 'fishing', title: 'Candat Sotong', intro: 'Gerakkan candat naik turun. Bila sotong dekat mata kail, tekan RENTAP!', target: 5, seconds: 60, catchName: 'sotong' },
            win: [{ do: 'task', id: 'pakmat' }, { do: 'card', id: 'candat' }],
          }],
        },
        { lines: [d('pakmat', 'Malang esok kite gi lagi!', 'Malam esok kita pergi lagi!', "Tomorrow night we go again!")] },
      ],
    },
    {
      id: 'sofea', speaker: 'sofea', at: [12.6, -27.3], face: -0.6, look: look.sofea,
      rules: [
        { if: { notFlags: ['mokStart'] }, lines: [s('sofea', 'Bot ke Redang bertolak dari sini. Jumpa Mok Nab dulu, dia ada hal penting.', 'The Redang boat leaves from here. See Mok Nab first, she has something important.')] },
        {
          if: { notTasks: ['sofea'] }, lines: SOFEA_START,
          then: [{
            do: 'minigame', winLines: SOFEA_DONE,
            game: { kind: 'dive', title: 'Selam Pulau Redang', intro: 'Kutip semua plastik, cari kertas resepi, dan ambil gambar 3 penyu. Jangan sentuh penyu!', litter: 6, watch: 3, seconds: 90, treasure: 'kertas resepi', creature: 'penyu' },
            win: [{ do: 'task', id: 'sofea' }, { do: 'card', id: 'penyu' }, { do: 'item', id: 'resepi' }],
          }],
        },
        { lines: SOFEA_DONE },
      ],
    },
    {
      id: 'makteh', speaker: 'makteh', at: [-17.2, 5.4], face: 0.5, look: look.makteh,
      rules: [
        { if: { notTasks: ['rumah12'] }, lines: MAKTEH_START, then: [{ do: 'task', id: 'rumah12' }, { do: 'card', id: 'rumah12' }] },
        {
          if: { notTasks: ['songket'] }, lines: MAKTEH_SONGKET,
          then: [{
            do: 'minigame', winLines: MAKTEH_DONE,
            game: { kind: 'pattern', title: 'Tenun Songket', winText: 'Benang emas berkilau. Motif pucuk rebung kamu kemas dan seimbang!', intro: 'Tekan petak di sebelah kiri. Sebelah kanan akan jadi cermin. Padankan motif pucuk rebung!', motif: 'Pucuk Rebung', target: ['...#...', '..#.#..', '.#.#.#.', '#.###.#', '#######'] },
            win: [{ do: 'task', id: 'songket' }, { do: 'card', id: 'songket' }],
          }],
        },
        { lines: MAKTEH_DONE },
      ],
    },
    {
      id: 'misteri', speaker: 'misteri', at: [-28.5, -7.5], face: 0.3, look: look.misteri, secret: true,
      rules: [
        { if: { notFlags: ['misteri'] }, lines: MISTERI, then: [{ do: 'flag', id: 'misteri' }, { do: 'item', id: 'misteri' }] },
        { lines: [s('misteri', 'Saya pelancong je! Pelancong!', "I'm just a tourist! A tourist!")] },
      ],
    },
  ],
  triggers: [
    { id: 'long', at: [0, 7], radius: 4.5, if: { notFlags: ['longSeen'] }, lines: LONG_CAMEO, then: [{ do: 'flag', id: 'longSeen' }], actor: { look: LONG_LOOK, at: [-2.5, 5.5] } },
  ],
  world: {
    half: [34, 20],
    ground: '#8CCB5E',
    sand: '#F2D99A',
    seaZ: -11,
    walkways: [{ x: [9.1, 12.1], z: [-26, -9] }, { x: [9.1, 13.3], z: [-28.3, -25.4] }],
    paths: [[[0, 13], [0, 3]], [[0, 3], [10.6, -9]], [[6, 4], [21, 8]], [[-6, 4], [-17, 8]], [[-17, 8], [-25, 5]]],
    spawn: [0, 12.5],
    sky: ['#7CC8FF', '#FFE8C2'],
    props: [
      { kind: 'marketHall', at: [0, -2.5], label: 'Pasar Payang' },
      { kind: 'stall', at: [-4.5, -3.2], color: '#F25AA2', label: 'Nasi Dagang Mok Nab' },
      { kind: 'stall', at: [4.5, -3.2], color: '#FF9E3D', label: 'Barang Runcit Pok Li' },
      { kind: 'stall', at: [-4.5, 1.2], color: '#18B5C6' },
      { kind: 'stall', at: [4.5, 1.2], color: '#9257F2' },
      { kind: 'umbrella', at: [-10, 4.5], color: '#FF7B22' },
      { kind: 'umbrella', at: [10, 4.5], color: '#25C773' },
      { kind: 'crate', at: [-8.5, 3] }, { kind: 'crate', at: [8.4, 2.6] }, { kind: 'crate', at: [9.2, 3.2] },
      { kind: 'car', at: [-1.8, 13.5], rot: 0.3 },
      { kind: 'sign', at: [-3.6, 8], label: 'Pasar Payang' },
      { kind: 'jetty', at: [10.6, -10] },
      { kind: 'boat', at: [14.5, -18], rot: 1.4, color: '#3D93F0' },
      { kind: 'boat', at: [6.2, -21], rot: -1.2, color: '#EE3D66' },
      { kind: 'boat', at: [16.2, -27.4], rot: 0.1, color: '#25C773', label: 'Bot ke Redang' },
      { kind: 'island', at: [36, -62], scale: 2.4 },
      { kind: 'island', at: [-30, -52], scale: 1.2 },
      { kind: 'mosque', at: [-14, -34], scale: 1.1 },
      { kind: 'stiltHouse', at: [25, 2.5], rot: -0.4, color: '#C86B3C' },
      { kind: 'stall', at: [21.5, 9], rot: -0.4, color: '#9257F2', label: 'Keropok Lekor Kak Yah' },
      { kind: 'drying', at: [26.5, 9] },
      { kind: 'rumah12', at: [-23, -0.5], rot: 0.15 },
      { kind: 'loom', at: [-17.2, 7] },
      { kind: 'flowers', at: [-19, 9.5] }, { kind: 'flowers', at: [-26, 7.5] },
      { kind: 'fence', at: [-23, 10.5] },
      { kind: 'lamp', at: [-6, 7.5] }, { kind: 'lamp', at: [6, 7.5] }, { kind: 'lamp', at: [14, 0] }, { kind: 'lamp', at: [-13, 0] },
      { kind: 'palm', at: [-30, -9.5] }, { kind: 'palm', at: [-24, -10] }, { kind: 'palm', at: [-16, -9.2] },
      { kind: 'palm', at: [-9, -10.2] }, { kind: 'palm', at: [3, -9.6] }, { kind: 'palm', at: [17, -9.8] },
      { kind: 'palm', at: [23, -9.2] }, { kind: 'palm', at: [30, -10] }, { kind: 'palm', at: [-29, -6.8] },
      { kind: 'palm', at: [31, 12] }, { kind: 'palm', at: [-31, 14] }, { kind: 'palm', at: [15, 15] },
      { kind: 'tree', at: [-12, 15] }, { kind: 'tree', at: [-20, 16] }, { kind: 'tree', at: [24, 16] },
      { kind: 'tree', at: [30, -2] }, { kind: 'tree', at: [-31, 2] }, { kind: 'tree', at: [12, 12] },
      { kind: 'rock', at: [-20, -10.6] }, { kind: 'rock', at: [27, -10.4] }, { kind: 'rock', at: [-5, -10.8] },
    ],
  },
};
