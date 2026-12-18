// Shared data contract. Every state is ONE StateDef. The engine (map, 2.5D
// world, dialogue, quests, journal, mini-game kit) reads only this.

export interface Speaker { name: string; color: string; initial: string; role: string }

/** One line of dialogue. `text` is what is spoken (dialect when dialect=true);
 *  `bm` is the standard Malay subtitle, `en` the English one. */
export interface Line {
  who: string;
  text: string;
  bm?: string;
  en: string;
  dialect?: boolean;
  learn?: string[];
}

export interface Word { word: string; bm: string; en: string; note?: string }

export type CardCat =
  | 'Makanan' | 'Loghat' | 'Pakaian / Kraf' | 'Seni / Permainan' | 'Seni Bina' | 'Perayaan / Adat';

export interface Card { id: string; cat: CardCat; title: string; bm: string; en: string; color: string; glyph: string }
export interface Item { id: string; title: string; glyph: string; bm: string }
export interface Task { id: string; label: string; main: boolean; npc?: string }

// ------------------------------------------------------------ mini-game kit
export interface DialectRound { line: Line; question: string; options: string[]; answer: number; why: string }
export type MinigameDef =
  | { kind: 'dialect'; title: string; intro: string; rounds: DialectRound[]; speakerLabel?: string; hint?: string }
  | { kind: 'balance'; title: string; intro: string; seconds: number; spots: string[]; need: number }
  | { kind: 'kite'; title: string; intro: string; target: number; seconds: number }
  | { kind: 'rhythm'; title: string; intro: string; bpm: number; pattern: string; keys: [string, string]; pass: number; dancer: string }
  | { kind: 'timing'; title: string; intro: string; ingredients: { name: string; ok: boolean }[]; pick: number; reps: number; verb: string; product: string;
      cook?: string; mixLabel?: string; winText?: string; loseText?: string; style?: 'roll' | 'grill' }
  | { kind: 'fishing'; title: string; intro: string; target: number; seconds: number; catchName: string }
  | { kind: 'dive'; title: string; intro: string; litter: number; watch: number; seconds: number; treasure: string; creature: string }
  | { kind: 'sequence'; title: string; intro: string; steps: string[]; winText?: string }
  | { kind: 'pattern'; title: string; intro: string; motif: string; target: string[]; boardLabel?: string; note?: string; winText?: string };

// ------------------------------------------------------------ quest rules
export interface Cond { flags?: string[]; notFlags?: string[]; tasks?: string[]; notTasks?: string[] }
export type Action =
  | { do: 'flag'; id: string }
  | { do: 'task'; id: string }
  | { do: 'card'; id: string }
  | { do: 'item'; id: string }
  | { do: 'minigame'; game: MinigameDef; win: Action[]; winLines?: Line[] }
  | { do: 'journal'; tab: string };

export interface Rule { if?: Cond; lines: Line[]; then?: Action[] }

// ------------------------------------------------------------ world kit
export type PropKind =
  | 'marketHall' | 'stall' | 'stiltHouse' | 'rumah12' | 'jetty' | 'boat' | 'palm'
  | 'tree' | 'rock' | 'island' | 'loom' | 'lamp' | 'crate' | 'umbrella' | 'car'
  | 'fence' | 'flowers' | 'mosque' | 'sign' | 'drying'
  | 'longhouse' | 'forestBank' | 'bamboo' | 'firepit' | 'padi' | 'gong' | 'bush'
  | 'wau' | 'wakaf' | 'bunting' | 'gasing'
  | 'rakit' | 'canopy' | 'tallTree'
  | 'shophouse' | 'redBuilding' | 'rumahMelaka' | 'beca' | 'fortGate'
  | 'rumahLimas' | 'masjidJohor' | 'nanas' | 'kudaKepang' | 'grill';

export interface Prop { kind: PropKind; at: [number, number]; y?: number; rot?: number; scale?: number; color?: string; label?: string }

export interface Look {
  skin: string; shirt: string; pants: string;
  hat?: 'songkok' | 'kopiah' | 'tudung' | 'cap' | 'straw' | 'feather' | 'bun' | 'none';
  hatColor?: string; height?: number; shades?: boolean;
}

export interface NpcDef {
  id: string; speaker: string; at: [number, number]; face?: number; look: Look;
  hiddenUntil?: Cond; secret?: boolean; rules: Rule[];
}

/** A walk-in event. `actor` spawns a cameo character (e.g. Sepupu Long) who runs off afterwards. */
export interface Trigger { id: string; at: [number, number]; radius: number; if?: Cond; lines: Line[]; then?: Action[]; actor?: { look: Look; at: [number, number] } }

export interface WorldDef {
  half: [number, number];            // walkable half-extents x, z
  ground: string; sand: string;
  seaZ?: number;                     // sea begins north of this z (negative)
  walkways: { x: [number, number]; z: [number, number] }[]; // extra walkable over sea
  spawn: [number, number];
  /** where the state's flagpole stands (default: just right of spawn) */
  flag?: [number, number];
  sky: [string, string];
  water?: [string, string];          // shallow, deep (default: sea blue)
  beach?: number;                    // extra sand depth inland from the shore (wide beaches)
  paths?: [number, number][][];      // dirt paths drawn on the ground
  props: Prop[];
}

export interface StateDef {
  id: string;
  name: string;
  tagline: string;
  region: string;
  travel: string;                    // shown on the fade when you travel there
  about: string; aboutEn: string; funFact: string;
  speakers: Record<string, Speaker>;
  kamus: Record<string, Word>;
  cards: Card[];
  decoys: { id: string; title: string; from: string; glyph: string }[];
  items: Item[];
  tasks: Task[];
  riddle: { pantun: string[]; en: string; answer: string; hint: string; requires: string[]; rewardItem: string };
  start: { flag: string; hint: string; npc: string }; // first errand before the task list applies
  arrive: Line[];
  buddy: NpcDef;
  npcs: NpcDef[];
  triggers: Trigger[];
  ending: Line[];
  world: WorldDef;
}

/** A row on the Malaysia map. playable=false shows "Akan datang". */
export interface MapEntry {
  id: string; name: string; tagline: string; region: string; playable: boolean;
  label: [number, number]; // lon, lat for the label/pin
}
