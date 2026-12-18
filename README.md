# Wasiat Atuk

Three.js web game about Malaysian culture. Atuk's will: answer 14 pantun riddles (one per state) to win his land.
Design and story: [DESIGN.md](DESIGN.md).

```bash
npm install
npm run dev      # http://127.0.0.1:5188
npm run build    # production build in dist/
```

Controls: WASD / arrows to walk, **E** to talk, **J** for Buku Atuk, touch stick + buttons on phones.

## How the game is built

```
Title → Intro (lawyer's office) → 3D Malaysia map → click a state → 2.5D state world
                                        ▲                                   │
                                        └──────── riddle solved ◄───────────┘
```

| Part | File | What it does |
|---|---|---|
| Map | `src/world/MapScene.ts` | Raised 3D states, hover/select, drag to pan on phones, camera dive into a state |
| State world | `src/world/StateScene.ts` | Generic 2.5D world: fixed-angle camera, player, buddy, NPC rules, triggers, guide arrow, HUD |
| Building kit | `src/world/Kit.ts` | Props (market hall, stall, stilt house, rumah tiang 12, Iban longhouse, wakaf stage, wau, bunting, gasing, floating restaurant (rakit), giant tree, canopy walkway, Peranakan shophouse, red Dutch hall + clock tower, Rumah Melaka, trishaw (beca), fort gate, Rumah Limas Johor, Victorian Johor mosque, pineapple field, kuda kepang rack, otak-otak grill, lantern strings, jetty, boat, palm, bamboo, padi, bush...), raised floors/ramps, lights, sprite characters |
| Mini-game kit | `src/minigames/` | 9 reusable mechanics: `dialect` (also any quiz), `timing`, `fishing`, `dive`, `sequence`, `pattern`, `rhythm`, `kite`, `balance` |
| Journal | `src/ui/Journal.ts` | Buku Atuk: Peta, Jurnal (100% stamp), Misi, Kamus, Koleksi, Teka-Teki, Tetapan |
| Graphics (HD-2D style) | `src/world/Pixel.ts`, `src/game/Post.ts` | Pixel sprite characters (generated from each `Look`), world-space pixel textures picked by the kit palette, tilt-shift + bloom + warm grade/vignette, grass tufts, foreground bushes, dust |
| Character art (drop-in) | `src/game/Art.ts`, `public/characters/` | Gemini/hand-made sprite sheets, single poses and portraits replace the generated sprites. Prompts: [docs/GEMINI_CHARACTER_PROMPTS.md](docs/GEMINI_CHARACTER_PROMPTS.md) |
| UI style | `src/ui/lihfolk.css` | LihFolk "Ink and Candy" tokens and slabs ported to CSS |
| Content | `src/content/*.ts` | All text, dialect, cards, quests and world layout. No game logic. |

## Adding a state (same structure every time)

1. Copy `src/content/terengganu.ts` to `src/content/<state>.ts` and rewrite it:
   - `speakers`, `kamus` (dialect words), `cards` (6: Makanan, Loghat, Pakaian/Kraf, Seni/Permainan, Seni Bina, Perayaan/Adat)
   - `tasks`, `npcs` with `rules` (first matching rule wins; `then` actions: flag, task, card, item, minigame, journal)
   - `riddle` (4-line pantun + answer card + decoys from other states)
   - `world` (props from the kit, walkable area, sea, paths)
2. Register it in `STATES` in `src/content/global.ts` and set `playable: true` in `MAP_ENTRIES`.
   - Give the state a `travel` line (how you get there) and optional `water` colours.
3. Need a new building (e.g. a Sarawak longhouse)? Add a `PropKind` in `types.ts` and a builder in `Kit.ts`.
   Need a new mechanic? Add a `MinigameDef` kind and a game in `src/minigames/`.

## Before release

- Every dialect line is a first draft: get a native speaker from each state to check it (see DESIGN.md §13).
- Playable now: **Terengganu**, **Sarawak**, **Kelantan**, **Pahang**, **Melaka**, **Johor**. Melaka's Baba Malay and Kristang lines need checking with those communities; verify the history-quiz facts. Johor's Johor-Malay and Javanese lines need checking with Muar / Batu Pahat speakers; the laksa-spaghetti and Teluk Belanga notes are popular accounts.
- Mini-game text is per state: rhythm games pick a stage by `dancer` (ngajat, dikir, gamelan, branyo, zapin, kudaKepang); timing, sequence and pattern games take `winText` (plus `cook`/`style` for timing and `boardLabel`/`note` for pattern).
- Test hook `__WA__.tp(x, z)` teleports the player.
- Pahang: Pahang's dialect lines are the least certain draft; the Batek/Orang Asli mention needs community review.
- Kelantan: Kelantan needs a native Kelantanese speaker to check every line; verify the Istana Jahar and Pasar Siti Khadijah facts.
  Sarawak needs Iban and Sarawak Malay speakers to check every line, and the longhouse/Gawai content reviewed by the Iban community.
- Facts to verify for Terengganu: nasi dagang recipe steps, gulai ikan tongkol ingredients, turtle-egg sale ban wording, rumah tiang dua belas description.
- Sounds are synthesized placeholders (`src/systems/AudioSystem.ts`).

## Test hooks (dev console)

`__WA__.skipIntro()`, `__WA__.enter('terengganu')`, `__WA__.warp('<npc id>')`, `__WA__.info()`. Clear the save with `localStorage.clear()`.

## Character art from Gemini

1. Generate with the prompts in `docs/GEMINI_CHARACTER_PROMPTS.md` (new state? add its characters to `docs/make_prompts.py` and run it) (portrait first, then the sprite sheet in the same chat).
2. Save as `public/characters/<id>-sheet.png`, `<id>-portrait.png` (or `<id>-front.png` for a single pose). `<id>` is the speaker id, e.g. `awang`, `cucu`, `atuk`.
3. Add the id to `public/characters/manifest.json` under `sheets`, `fronts` or `portraits`.
Flat magenta (#FF00FF) or green backgrounds are removed automatically; sheets are sliced 3 x 4, trimmed, feet-aligned and scaled to pixel size.

## State flags and UI colours

- Flags for all 14 states live in `public/flags/` (from danzy, 2026-11-21). Perlis, Perak and Pahang are simple SVGs drawn to match the images sent.
- `src/content/flags.ts` maps each state to its flag file and colours: header gradient (the flag's main colour), accent (its second colour), stripe ribbon (all its colours in order) and map tile colour.
- Inside a state, every window (Buku Atuk, mini-games) takes that state's header colour, flag chip and ribbon. The HUD and dialogue box carry the ribbon, and the travel screen shows the flag. Role colours (green GO, red close, gold rewards) never change.
- A waving flagpole (`src/world/Flag.ts`) stands near spawn in each state. Set `world.flag: [x, z]` to move it; the default is just right of spawn.
- The 3D map plants a small waving flag on every state, the map tiles use flag colours (muted while locked), and the Buku Atuk map shows flag pins.

## Character art (Gemini)

- danzy's original images are in `art/characters_src/` (not shipped, about 164 MB). `python3 tools/process_characters.py` turns them into the small PNGs the game loads from `public/characters/` (`<id>-sheet.png`, `<id>-portrait.png`) and rewrites `manifest.json`. Run it again after adding or replacing art; pass ids to redo only some.
- The script cuts out the magenta background and grid lines, finds each pose, drops the stray close-ups Gemini sometimes paints over the sheet, and aligns the feet. `CHARS` maps file names to speaker ids, `MANUAL` hand-picks cells for sheets with unusual layouts, and `FACING` fixes side rows that face the wrong way.
- Ids shared by two states use `<state>.<id>` (`pahang.engku`, `johor.engku`); `artKey()` in `src/game/Art.ts` picks the state's version first.
- No art yet for the player (cucu) or Pakcik Misteri; they keep the generated sprites.

## Mini-games v2 (2026-12-01)

- Quiz, cooking and weaving moved to `src/minigames/craftGames.ts` (old `uiGames.ts` removed). Quiz: speaker portrait + speech bubble, A–D cards (keys 1–4), dots for progress. Cooking: a pot that fills and changes colour, cards fly in, the right card glows after 2 wrong taps. Weaving: per-state loom colours (`LOOMS`), tap or drag to paint, a tick per correct row, INTIP shows the missing cells, and the finished motif unrolls as cloth.
- Kite and canopy bridge rewritten in `canvasGames.ts` to be forgiving: kite = hold to rise, let go to glide, wide flying band, no crash penalty, target capped at 8 s; bridge = auto-walk, gusts announced 1 s ahead, falls only pause, each animal waits on the bridge until photographed (C, button or tap).
- Wins give 1–3 stars (`finish(won, msg, stars)`). Test hook: `__WA__.mg(stateId, titlePart)` opens any mini-game.

## Mini-games v3: pixel art + state fit (2026-12-04)

- `src/minigames/pixel.ts`: pixel kit (240x135 canvas scaled x3, `person()` with costumes and poses, `zoom()` for nearer figures). `src/minigames/pixelGames.ts`: rhythm, timing, fishing and diving rebuilt on it. Scenes were drawn after real photos found on Google Images:
  - Ngajat: longhouse ruai, pua kumbu, tawak gong + gendang, feather headdress and terabai shield.
  - Dikir barat: night stage, two rows of seated awok-awok in orange/gold with tengkolok, Tok Juara with mic, rebana.
  - Gamelan Melayu: palace hall, hanging gongs on a carved red-gold frame, saron, joget gamelan dancers.
  - Branyo: Portuguese Settlement seafront at sunset, bunting, couple in Kristang dress, violin + guitar.
  - Zapin: rumah limas backdrop, pair in baju Melayu + samping + songkok, gambus and marwas.
  - Keropok lekor stall by the beach (Kak Yah rolling, pot of boiling water); otak-otak Muar on a charcoal grill in coconut leaf (colour shows raw → charred → burnt).
  - Candat sotong at night under green lamps; Pulau Redang reef with green turtles, soft coral, sea fan, clownfish, plastic litter.
- State fit: Pahang no longer uses the hornbill (Sarawak's symbol). Bridge animals are now Tenuk (Malayan tapir), Lotong and Kuang Raya (great argus), the riddle pantun opens with "Lotong bergayut", and Pakcik Misteri looks for a tapir. Melaka's kuih is now Onde-Onde Gula Melaka. Joke decoy ingredients replaced with plausible local ones.

## Live link

https://ishowadanzy.github.io/wasiat-atuk/ (GitHub Pages, `gh-pages` branch, not indexed by search engines). To update it, run `npm run deploy`.
