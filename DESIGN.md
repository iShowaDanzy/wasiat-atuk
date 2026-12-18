# Wasiat Atuk: Game Structure (draft v0.1)

*Working title. "Wasiat" = will. "Harta pusaka" = inheritance.*
A Three.js web game in which players learn Malaysian culture state by state (dialect, food, crafts, buildings, festivals) by solving their grandfather's riddles to win his inheritance.

Status: **structure only, for team review.** No code yet.

---

## 1. One-line pitch

> Atuk wants to leave you his land, but only if you can answer 14 pantun riddles. Each riddle belongs to one state, and the answers can't be found on Google. You have to go there, talk to people and do what they do.

**Learning outcome:** players can tell the states apart by dialect, food, craft, architecture and celebration, and know *why* they differ (geography, history, trade, the communities who live there).

---

## 2. Story (funny tone)

**Setup: the will reading (KL, lawyer's office)**
- The family gathers. Encik Peguam plays a video Atuk recorded. He is holding the camera upside down for the first 10 seconds.
- Atuk: *"Tanah Atuk tu Atuk bagi kat cucu yang betul-betul kenal Malaysia. Bukan kenal Wi-Fi password je."*
- He hands over **Buku Atuk**, his old travel journal. Most pages are blank, and each state page holds one pantun riddle.
- Solving a riddle gives a **Kepingan Geran** (a piece of the land deed). Collect all of them to rebuild the deed and find the land.

**Rival: Sepupu Long**
- A cousin chases the same deed with shortcuts: he googles, he asks an AI, he buys "souvenir" answers at a stall.
- He keeps getting it wrong in funny ways, because Atuk's riddles hinge on things you only learn from people: dialect words, how a dish is made, what a house part is called.
- This is the game's message, delivered as a joke rather than a lecture. He comes around in the final act.

**Running gag: "Pakcik Misteri"**
- In every state, an old man in sunglasses and a songkok hides somewhere: in a crowd, behind a stall, inside a longhouse. Spotting him is an optional collectible ("Atuk Spotted! 7/14").

**Ending (twist)**
- The deed points to Atuk's kampung. Atuk is there, **alive**, eating at the stall, laughing. *"Wasiat tu untuk masa depan lah! Atuk nak korang jalan dulu."*
- He really does give the land. The last journal page reads: the real inheritance is knowing where you come from.
- *Alternative if the team prefers it: Atuk has passed away, the tone stays warm-funny through his recorded videos, and the ending is the family gathered on the land. The open questions in section 14 cover this choice.*

**Comedy rule:** jokes land on Atuk, the cousin and the player. Never on a community, accent or religion. Dialect is shown as something cool to learn, not funny to hear.

---

## 3. Core loop

Taken from the team's proposed loop, with the riddle and the deed piece added as the payoff:

```
Arrive in state ─► Explore ─► Meet NPC ─► Talk (dialect!) ─► Receive Task
      ▲                                                          │
      │                                                          ▼
Next state ◄─ Deed piece ◄─ Solve Atuk's riddle ◄─ Unlock Journal ◄─ Learn Tradition ◄─ Complete Task
```

- **Per state:** about 15–25 minutes. 1 main quest + 2–3 mini-games + 6 knowledge cards + 1 riddle.
- **Riddle gate:** the riddle can only be answered with knowledge cards earned in that state, so learning is required, not optional.
- **Local buddy:** in each state a local kid joins you as a guide. They speak the dialect, and the player learns it through them. This keeps the "you are a Terengganu kid" feel from the Terengganu pitch, while the player stays Atuk's grandchild throughout.

---

## 4. Buku Atuk (the journal)

The central UI, from the team's reference image. It is both the navigation and the progress record.

| Tab | What it does |
|---|---|
| **Peta** (Map) | Malaysia map. Locked and unlocked states, current quest pin, fast travel. Progress bar `x / 14`. |
| **Jurnal** | One page per state: tagline, landmark photo, "About this state", activities done, rewards, Fun Fact, 100% stamp. |
| **Misi** (Quests) | Active quest and steps; completed quests. |
| **Kamus Loghat** | Every dialect word you've heard, in the form *dialect → standard BM → English*, with audio. Grows as you play. |
| **Koleksi** | Food, crafts, costumes, music instruments and Pakcik Misteri sightings as collectible cards. |
| **Teka-Teki** | Atuk's riddle per state; answer here. The deed assembles here. |
| **Tetapan** | Settings: language, subtitles, audio, Reduced Motion. |

**6 knowledge cards per state** (84 in total across 14 locations):
`Makanan` · `Loghat` · `Pakaian / Kraf` · `Seni / Permainan` · `Seni Bina` · `Perayaan / Adat`

---

## 5. Map scope: 14 locations

13 states + Kuala Lumpur as the hub. This matches the reference image's `1 / 14`. Putrajaya and Labuan become bonus pages: Putrajaya as a stop on the KL map, and Labuan as an optional side trip from Sabah.

Regions (also the unlock order):

1. **Hub:** Kuala Lumpur (tutorial)
2. **Pantai Timur:** Terengganu, Kelantan, Pahang
3. **Utara:** Perlis, Kedah, Pulau Pinang, Perak
4. **Tengah & Selatan:** Selangor, Negeri Sembilan, Melaka, Johor
5. **Borneo:** Sarawak, Sabah
6. **Finale:** Atuk's kampung

Travel between states uses Atuk's old car, a beat-up Kancil, as a short drive scene. Players can fast travel from the Peta tab once a state has been visited.

---

## 6. State content matrix (first pass, all must be checked by a native speaker)

| State | Tagline | Hub location | Dialect sample | Main quest idea | Mini-games | Key traditions |
|---|---|---|---|---|---|---|
| **Kuala Lumpur** (hub) | Kota Rojak | Dataran Merdeka, Petaling St, Kampung Baru, Brickfields | Mixed: *"Jom mamak!"* | Tutorial: get the will read, find Atuk's journal in his old flat | Teh tarik pour, bargain at Petaling St | Multicultural city, mamak culture, Merdeka |
| **Terengganu** | Ganu Kite | Pasar Payang, Pulau Redang, Pulau Duyung | *"Mung nok gi mane?"* | Makcik's nasi dagang recipe is lost (team pitch) | Candat sotong (squid jigging), dive and count penyu, keropok lekor rolling | Nasi dagang, songket, perahu besar of Pulau Duyung, turtle conservation |
| **Kelantan** | Serambi Mekah | Pasar Siti Khadijah | *"Demo nok gi mano?"* / *"Gapo?"* | Help Mek fly the wau bulan at the festival | Wau flying, dikir barat rhythm, gasing | Wau bulan, Mak Yong, dikir barat, nasi kerabu, batik |
| **Pahang** | Negeri Hijau | Taman Negara, Cameron Highlands | *"Kome"* (you) | Guide a lost tourist group through the forest | Canopy walk, tea picking, tempoyak tasting | Ikan patin masak tempoyak, rainforest, Orang Asli knowledge *(consult)* |
| **Perlis** | Indera Kayangan | Padang Besar, Gua Kelam | *"Hang pi mana?"* | Find the sweetest Harumanis mango for a contest | Mango picking (ripe or not), border market bargaining | Harumanis, smallest state, Thai-border culture |
| **Kedah** | Jelapang Padi | Sawah padi, Lembah Bujang, Langkawi | *"Habaq mai"* / *"Sat!"* | Save the harvest before the rain | Padi planting and harvest, laksa Kedah | Rice bowl of Malaysia, Lembah Bujang ancient site, Mahsuri legend, Mek Mulung |
| **Pulau Pinang** | Pulau Mutiara | George Town, Chew Jetty | *"Pasaipa?"* + Hokkien *"Chiak pa buay?"* | Food trail: find which stall Atuk loved | Char kuey teow wok toss, street-art photo hunt | UNESCO George Town, clan jetties, nasi kandar, Boria |
| **Perak** | Negeri Bertuah | Ipoh, Kuala Kangsar, Lenggong | *"Teman"* (I), *"Mike"* (you) | Restore Atuk's labu sayong pot | Labu sayong pottery, tin panning (dulang) | Labu sayong, Ipoh white coffee, tin-mining history, Lenggong (Perak Man) |
| **Selangor** | Darul Ehsan | Kuala Selangor, Pulau Carey, Klang | *"Weh!"* | See the kelip-kelip and learn the Mah Meri carving story | Fireflies boat, wood-carving pattern | Kelip-kelip, Mah Meri carving *(consult)*, bak kut teh Klang |
| **Negeri Sembilan** | Adat Perpatih | Seri Menanti, rumah gadang-style roof | *"Den"* (I), *"Ekau"* (you), *"Apo?"* | Sort out a family feud under Adat Perpatih | Masak lemak cili api, roof-horn (gonjong) builder | Adat Perpatih, Minangkabau architecture, masak lemak cili api |
| **Melaka** | Negeri Bersejarah | Jonker Street, Bandar Hilir, Portuguese Settlement | Baba Malay *"Gua / Lu"* *(check)* | Cook a Nyonya dish for the Bibik | Nyonya kuih making, beaded kasut manek | Baba-Nyonya, Kristang community, trade-port history |
| **Johor** | Darul Takzim | Johor Bahru, Muar | Standard-like Johor Malay; Javanese *"Piye kabare?"* | Find the zapin troupe's missing dancer | Zapin rhythm, mee rebus | Zapin, ghazal Johor, Javanese heritage, laksa Johor |
| **Sarawak** | Bumi Kenyalang | Kuching waterfront, Iban rumah panjang | Sarawak Malay *"Kamek / Kitak / Sik"*; Iban *"Nama berita?"* | Help the longhouse prepare for Gawai | Sape music, pua kumbu weaving, ngajat dance | Rumah panjang, Gawai (1 June), pua kumbu, Sarawak laksa, kek lapis |
| **Sabah** | Negeri di Bawah Bayu | Kota Belud tamu, Kinabalu, Kudat | *"Bah!"*, *"Inda"* (no) | Get ready for Kaamatan and the Unduk Ngadau | Sumazau dance, tamu market trade, sompoton | Kaamatan (May), Kadazandusun, Bajau horsemen, hinava, Rungus longhouse |
| **Finale** | Kampung Atuk | Atuk's kampung | Atuk's own dialect *(team picks)* | Assemble the deed, find Atuk | Final quiz-run through all 14 states | n/a |

> Every dialect line, dish and festival above is a **first draft**. Before it ships, each state's content needs a check by someone from that state. Indigenous content (Orang Asli, Mah Meri, Iban, Kadazandusun, Bajau) should be reviewed by people from those communities.

---

## 7. Two worked examples

### 7a. Terengganu: "Cari Resepi Nasi Dagang Hilang" (team pitch, shaped into the loop)

| Step | Content |
|---|---|
| Arrive | Pasar Payang. Buddy: **Awang**, a Terengganu kid. *"Mung ni cucu Tok Ali ke? Mari aku tunjuk!"* |
| Meet NPC | **Mok Nab**, a nasi dagang seller. Her recipe page is lost. Three ingredients are "secret". |
| Task 1 | Pasar Payang: buy the right rice and fenugreek (*halba*) by understanding her dialect list. → card **Loghat** |
| Task 2 | Pulau Redang: dive and count penyu without touching any. The message is that turtle eggs are protected now. → card **Perayaan / Adat** (conservation as a modern tradition) |
| Task 3 | Night boat: **candat sotong** mini-game (this replaces "lawan sotong", because squid jigging is a real Terengganu tradition). → card **Seni / Permainan** |
| Task 4 | Roll **keropok lekor** with a makcik in Losong. → card **Makanan** |
| Bonus | Pulau Duyung: watch a boat builder → **Seni Bina**. Songket loom → **Pakaian / Kraf** |
| Riddle | *Pulau Redang airnya biru, / Penyu bertelur di malam hari; / Nasi berlemak gulai tongkol baru, / Sarapan Ganu apakah ini?* → **Nasi Dagang** |
| Reward | Deed piece 1, the Terengganu page stamped 100%, Mok Nab's recipe in Koleksi |

### 7b. Sarawak: Rumah Panjang (from the team's notes)

| Step | Content |
|---|---|
| Arrive | Iban longhouse upriver. Buddy: **Jimbai**. *"Nama berita?"* |
| Explore | Walk the **tanju** (open deck), the **ruai** (shared covered gallery) and a family **bilik**. Count the doors: one door is one family. |
| Task | Gawai preparation: help weave a pua kumbu pattern, play the sape for the ngajat dancers. |
| Learn | One roof, 10–30 families, each with its own bilik; the ruai is shared for gatherings and ceremonies. |
| Riddle | *Kenyalang terbang di langit biru, / Hinggap sebentar di dahan meranti; / Satu bumbung tiga puluh pintu, / Rumah apakah cucu cari?* → **Rumah Panjang** |

**Fact-check notes on the pasted Rumah Panjang text:**
- The *ruai* is the long **covered** communal gallery inside, under the roof. The open-air deck at the front is the **tanju**. The draft calls the ruai the front anjung; better to name both.
- The draft says the kitchen is shared. As far as I know, in a traditional Iban longhouse each **bilik family has its own hearth (dapur)**, and the **ruai** is the shared space. Please verify with a Sarawakian source before using it.
- The reference photo with the "ibans502sivik" watermark looks like the **Ede longhouse at the Vietnam Museum of Ethnology, Hanoi**, not a Sarawak longhouse. Check before using it as art reference.

---

## 8. Riddle system

- **Form:** a 4-line **pantun** (a-b-a-b rhyme). The pantun is itself a Malay tradition, so the riddle teaches one more thing.
- **Answer UI:** pick from the knowledge cards you collected in that state, plus 2–3 decoys from other states. Wrong answers get a funny Sepupu Long line and a hint. There is no game-over.
- **Difficulty curve:** early states ask for one card; later states combine two ("which dish + which dialect word"). The finale combines all 14.
- **Deed:** 14 pieces form a map. The last piece reveals where the land is.

---

## 9. Mini-game kit (built once, reskinned per state)

Building 14 states is only realistic if the mechanics are reused:

| # | Mechanic | Used for |
|---|---|---|
| 1 | **Cari & Kumpul** (find & collect) | Ingredients, Pakcik Misteri, photo hunts |
| 2 | **Masak** (order the steps / pick ingredients) | Nasi dagang, laksa, kuih, masak lemak |
| 3 | **Rentak** (rhythm) | Dikir barat, zapin, ngajat, sumazau, kompang |
| 4 | **Kecek Loghat** (understand the dialect line, pick the reply) | Every state |
| 5 | **Tawar-menawar** (bargain at the market) | Pasar Payang, Petaling St, tamu |
| 6 | **Corak** (trace or complete a pattern) | Songket, batik, pua kumbu, wood carving |
| 7 | **Permainan Tradisional** (timing / physics) | Wau, gasing, sepak raga, congkak |
| 8 | **Alam** (boat / dive / walk) | Penyu dive, candat sotong, kelip-kelip, canopy walk |

Each state picks 2–3 of them. Content is data, so a new state adds JSON and art, not new code.

---

## 10. UI style: LihFolk "Ink and Candy", ported to the web

The team asked for LihFolk as the UI reference. The LihFolk kit is Luau for Roblox, so we **reuse its look and rules, not its code**: tokens become CSS variables, and the journal and HUD are HTML/CSS overlays on top of the Three.js canvas, which keeps text sharp.

**Tokens**

```css
:root {
  --ink: #160F2B;            /* every outline + text stroke */
  --dusk: #2D2852;           /* panel canvas */
  --dusk-raised: #3B3566; --dusk-raised-hi: #4A437A;  /* cards */
  --dusk-sunken: #1F1B3D;    /* tracks, inputs */
  --text-hi: #FFFFFF; --text-mid: #D6D0F5; --text-low: #B0A9DD;
  --gold: #FFD24A;           /* featured / 100% stamp */
  /* button roles: face top → bottom, lip */
  --go: #7BF5A6, #25C773 / #12804A;        /* the ONE primary action */
  --neutral: #9C94DB, #6E66B3 / #40397A;   /* tabs, back */
  --info: #7CC8FF, #3D93F0 / #1D58A8;      /* help, hints */
  --danger: #FF7A98, #EE3D66 / #9A1838;    /* close */
  --done: #ECE9FA, #C4BEE0 / #827BA8;      /* completed (tick) */
  --locked: #4F4980, #3A3466 / #221D42;    /* locked state (lock icon) */
}
```

**Rules we keep**
- Fonts: **Fredoka One** (Google Fonts) for titles and buttons, with an ink text stroke. Body text uses **Nunito Sans**, because Builder Sans is Roblox-only.
- Everything pressable is a **slab**: a gradient face on a darker 6 px lip with a 3 px ink outline. It sinks when pressed.
- **One green `go` button per screen** (e.g. *JAWAB*, *TERIMA MISI*, *PERGI*).
- State is never shown by colour alone: locked = darkest slab + lock + "LOCKED", completed = pale + tick, 100% = gold stamp.
- Each menu or journal tab gets its own header colour; bodies stay dusk for contrast. **Each region gets a header colour:** Pantai Timur = Lagoon `#5DEBDB→#18B5C6`, Utara = Tangerine `#FFB54D→#FF7B22`, Tengah/Selatan = Bubblegum `#FF9ACD→#F25AA2`, Borneo = Orchid `#CF9BFF→#9257F2`, Hub = Denim `#86AEFF→#4F7BEA`.
- Motion: window opens at scale 0.86→1, 0.22 s back-out; press is 0.96, 0.05 s; progress fill is 0.35 s. Reduced Motion turns off pops and spins.
- Radii are panel 22 / card 14 / button 12. Tap targets are at least 44 px on phone. Minimum text is 15 px.

**Journal look:** the reference image's open-book layout (tabs on the left, map on the left page, state page on the right) built from LihFolk parts: a dusk panel, tabs as `neutral` slabs, the map drawn on a **parchment card** inside the panel so the "old journal" feel stays, the 100% stamp in gold, and *Lihat Negeri Seterusnya* as the `go` slab.

---

## 11. Tech structure (Three.js)

**Stack:** Vite + Three.js (ES modules), glTF/GLB models (Blender → Draco/meshopt), HTML/CSS UI overlay, Web Audio, saves in `localStorage`. Static hosting (GitHub Pages or Cloudflare Pages).

**Camera and controls:** a stylized low-poly diorama per state with a third-person follow camera from a high three-quarter angle. It works with WASD/mouse and with a touch joystick on phones.

```
WasiatAtuk/
  index.html
  src/
    main.js
    core/        renderer, sceneManager (load/unload state scenes), input, save, audio, i18n
    world/       player, npc, interactable, buddy, pakcikMisteri, carTravel
    systems/     dialogue, quest, journal, knowledgeCards, riddle, deed
    minigames/   collect, cook, rhythm, dialect, bargain, pattern, traditional, nature
    ui/          lihfolk.css (tokens + slab/window/card), journal/, hud/, dialogueBox/
  content/
    states/      kl.json, terengganu.json, sarawak.json ...   ← team writes these
    dialects/    terengganu.json (word → BM → EN → audio)
    riddles.json
  assets/
    models/  textures/  audio/vo/  audio/music/  img/journal/
```

**Content-as-data** means writers and researchers fill in JSON, and coders don't touch it:

```json
{
  "id": "terengganu",
  "name": "Terengganu",
  "tagline": "Ganu Kite",
  "region": "pantai_timur",
  "scene": "models/terengganu_payang.glb",
  "buddy": { "name": "Awang", "dialect": "terengganu" },
  "npcs": [{ "id": "moknab", "name": "Mok Nab", "dialogue": "dlg_moknab_intro" }],
  "quests": [{ "id": "nasidagang", "steps": ["buy_rice", "dive_penyu", "candat", "keropok"] }],
  "minigames": ["bargain", "nature:penyu", "nature:candat", "cook:keropok"],
  "cards": ["makanan_nasidagang", "loghat_mung", "kraf_songket", "permainan_candat", "senibina_perahu", "adat_penyu"],
  "riddle": { "pantun": ["...", "...", "...", "..."], "answer": "makanan_nasidagang", "decoys": ["makanan_nasikerabu", "makanan_laksa_kedah"] },
  "funFact": "...",
  "pakcikMisteri": { "spawn": [12.4, 0, -3.1] }
}
```

**Dialogue line format:** dialect text, a standard BM subtitle and an English subtitle, plus optional voice audio. A **Terjemah** toggle shows the subtitles, and every new dialect word goes into the Kamus.

**Performance target:** a mid-range phone at 30+ fps; each state scene under about 15 MB; states loaded lazily, with only the current one in memory.

---

## 12. Milestones

| # | Milestone | Done when |
|---|---|---|
| M0 | Prototype | KL hub walkable, talk to 1 NPC, journal opens (LihFolk UI), save/load works |
| M1 | **Vertical slice: Terengganu** | Will-reading intro + full Terengganu loop: 3 mini-games, 6 cards, riddle, deed piece, 100% stamp. Play-tested with kids. |
| M2 | Mini-game kit + 1 state per region | Kedah, Melaka, Sarawak added; all 8 mechanics exist |
| M3 | Content push | Remaining 9 states, mostly JSON + art |
| M4 | Finale + polish | Ending, Pakcik Misteri, Sepupu Long arc, audio, native-speaker review, QA, deploy |

---

## 13. Cultural accuracy checklist (every state)

- [ ] Dialect lines checked by a native speaker from that state (ideally with recorded audio from them)
- [ ] Food, craft and festival facts have a source noted in the JSON
- [ ] Indigenous content reviewed by community members; no sacred items as "collectibles" without permission
- [ ] Religious content respectful; festivals shown with the right dates and meaning
- [ ] No community or accent is the punchline
- [ ] Art references are photos of the actual place (see the longhouse photo note)

---

## 14. Open questions for the team

1. **Audience:** primary school (Tahun 4–6), secondary, or general public? This sets reading level and difficulty.
2. **Language:** BM as the main language with dialect + English subtitles (recommended), or English-first?
3. **Atuk alive (twist) or passed away (warm)?** The recommendation is alive, which keeps it funny and kid-safe.
4. **Vertical slice state:** Terengganu, since the team already has its pitch (recommended)?
5. **Art direction:** stylized low-poly diorama (recommended for web performance) vs more realistic.
6. **Where it lives:** school/competition submission, D'Blox product, or public site? This decides hosting, analytics and whether we need accounts.
