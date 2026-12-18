# Regenerates GEMINI_CHARACTER_PROMPTS.md.
# Add a state's characters to CHARACTERS (group, speaker id, display name, description) and run:
#   python3 docs/make_prompts.py
import os

STYLE = 'Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.'
PORTRAIT = 'Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.'
SHEET = 'Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).'
FRONT = 'Make ONE full-body standing pose of the same character facing the viewer, centred, feet near the bottom edge, tall image with a flat solid magenta background #FF00FF.'
HEADER = "# Wasiat Atuk: Gemini character prompts\n\nPrompts for generating every character with Gemini's image generation, in a look that fits the game (pixel-art characters in a 2.5D world). The game already knows how to use the results: drop the files in `public/characters/` and the procedural sprites are replaced automatically.\n\n## How to use\n\n1. Open a **new Gemini chat for each character**.\n2. Paste **Prompt 1 (portrait)** first. When you like the face and outfit, paste **Prompt 2 (sprite sheet)** in the same chat so Gemini keeps the same character.\n3. Download both images and rename them:\n   - `<id>-portrait.png` (dialogue box picture)\n   - `<id>-sheet.png` (walking sprite sheet)\n4. If Gemini keeps breaking the 3 x 4 grid, ask for the **fallback** below instead and save it as `<id>-front.png`.\n5. Put the files in `~/Projects/WasiatAtuk/public/characters/` and send them to me. I'll check them, add the ids to `manifest.json`, and tune anything that looks off.\n\n**Checklist for each image**\n- Background is one flat colour: magenta `#FF00FF` (green `#00FF00` also works). No gradient, floor, shadow or grid lines. The game cuts the background out automatically.\n- Sheet: 3 columns x 4 rows, same character size in every cell, feet on the same line, nothing cut off at the edges.\n- Row order: **front, left, right, back**. Column order: **standing, left foot forward, right foot forward**.\n- Clothing looks right for the community. Show the Iban, Kenyah and Orang Asli characters to people from those communities before release.\n\n**Fallback (single pose)**, paste after the portrait if the sheet fails:\n\n```\nMake ONE full-body standing pose of the same character facing the viewer, centred, feet near the bottom edge, tall image with a flat solid magenta background #FF00FF.\n```\n\n"

CHARACTERS = [
    ('Watak utama (semua negeri)', 'cucu', 'Cucu (pemain) - versi lelaki', "Tok Ali's grandchild and the player: a curious 11-year-old Malaysian boy from Kuala Lumpur. Green t-shirt with a small bunga raya (hibiscus) print, navy shorts, white sneakers, small orange backpack, short black hair, brown skin. Cheerful and adventurous."),
    ('Watak utama (semua negeri)', 'cucu', 'Cucu (pemain) - versi perempuan (pilih satu sahaja)', "Tok Ali's grandchild and the player: a curious 11-year-old Malaysian girl from Kuala Lumpur. Light green tudung (hijab), green long-sleeved top with a small bunga raya print, navy trousers, white sneakers, small orange backpack, brown skin. Cheerful and adventurous."),
    ('Watak utama (semua negeri)', 'atuk', 'Atuk (Tok Ali)', 'Tok Ali, a playful 70-year-old Malay grandfather. Neat white beard, black songkok, round glasses, white baju Melayu with a checked kain pelikat sarong, wooden walking stick, a twinkling mischievous smile.'),
    ('Watak utama (semua negeri)', 'misteri', 'Pakcik Misteri', 'The same grandfather (Tok Ali) in a not-very-good disguise: dark sunglasses, black songkok, the same white beard and build, plain white shirt, trying hard to look casual. He must clearly look like Atuk.'),
    ('Watak utama (semua negeri)', 'long', 'Sepupu Long', 'Sepupu Long, a cocky 16-year-old Malaysian cousin. Red t-shirt, black baseball cap, sunglasses, jeans, sneakers, always holding a smartphone, smug grin.'),
    ('Watak utama (semua negeri)', 'peguam', 'Encik Rahman (peguam)', 'Encik Rahman, a kind middle-aged Malay lawyer. Dark suit and tie, spectacles, black songkok, holding a document folder.'),
    ('Terengganu', 'awang', 'Awang', 'Awang, a cheerful 10-year-old Terengganu boy. Teal t-shirt, orange baseball cap, khaki shorts, flip-flops, sun-tanned skin.'),
    ('Terengganu', 'moknab', 'Mok Nab', 'Mok Nab, a warm 55-year-old nasi dagang seller. Pink batik baju kurung, yellow tudung, an apron, holding a ladle.'),
    ('Terengganu', 'pokli', 'Pok Li', 'Pok Li, a friendly 60-year-old market grocer. Orange short-sleeved shirt, white kopiah, checked kain pelikat sarong, a small towel over one shoulder.'),
    ('Terengganu', 'kakyah', 'Kak Yah', 'Kak Yah, a hardworking 35-year-old keropok lekor maker. Purple baju kurung, light blue tudung, white apron with flour marks.'),
    ('Terengganu', 'pakmat', 'Pak Mat', 'Pak Mat, a weathered 55-year-old Terengganu fisherman. Blue shirt with rolled-up sleeves, wide woven straw hat, rolled-up trousers, barefoot, holding a squid jig (candat) on a fishing line.'),
    ('Terengganu', 'sofea', 'Kak Sofea', 'Kak Sofea, a 25-year-old turtle conservation ranger on Pulau Redang. Green ranger polo shirt with a small turtle badge, dark green tudung, cargo trousers, binoculars around her neck.'),
    ('Terengganu', 'makteh', 'Mak Teh', 'Mak Teh, a gentle 70-year-old songket weaver. Deep maroon baju kurung with gold songket trim, white tudung, reading glasses.'),
    ('Sarawak', 'jimbai', 'Jimbai', 'Jimbai, a friendly 10-year-old Iban boy from a longhouse. Mustard-yellow t-shirt, navy shorts, barefoot, short black hair, big smile.'),
    ('Sarawak', 'usop', 'Abang Usop', 'Abang Usop, a 40-year-old Sarawak Malay longboat driver. Blue shirt, black songkok, orange life vest.'),
    ('Sarawak', 'tuai', 'Tuai Rumah', 'The Tuai Rumah, a dignified 65-year-old Iban longhouse headman. Crisp white shirt, dark trousers, calm and wise expression.'),
    ('Sarawak', 'inik', 'Inik', 'Inik, a kind 75-year-old Iban grandmother and pua kumbu weaver. Dark red handwoven sarong with Iban motifs, simple black blouse, grey hair in a bun, silver bangles.'),
    ('Sarawak', 'rinda', 'Indai Rinda', 'Indai Rinda, a 40-year-old Iban cook. Green blouse, dark sarong, hair tied in a bun, holding a bamboo tube for cooking manok pansoh.'),
    ('Sarawak', 'jalong', 'Jalong', 'Jalong, an 18-year-old Iban ngajat dancer in a modest traditional ngajat dance costume: a headdress with long black-and-white hornbill-style feathers, red-and-black woven vest, beaded accessories, holding a carved wooden shield.'),
    ('Sarawak', 'lian', 'Lian', 'Lian, a 22-year-old Kenyah (Orang Ulu) sape musician. White shirt, blue cap, beaded bracelet, carrying a sape: a long carved wooden lute painted with Orang Ulu motifs.'),
    ('Sarawak', 'nyala', 'Apai Nyala', 'Apai Nyala, a 55-year-old Iban hill-padi farmer. Wide conical straw hat, brown work clothes, a woven rattan basket carried on his back.'),
    ('Kelantan', 'mek', 'Mek Ros', 'Mek Ros, a lively 10-year-old Kelantanese girl. Pink baju kurung, yellow tudung, holding a colourful wau bulan kite with a torn wing.'),
    ('Kelantan', 'moksom', 'Mok Som', 'Mok Som, a confident 55-year-old trader at Pasar Siti Khadijah. Purple batik baju kurung, teal tudung, gold bangles, carrying a basket of goods.'),
    ('Kelantan', 'paksu', 'Pak Su Wau', 'Pak Su Wau, a 60-year-old master kite maker. Brown shirt, white kopiah, holding a large wau bulan kite with wide wings, a crescent-moon tail and colourful floral paper decoration.'),
    ('Kelantan', 'esah', 'Mak Esah', 'Mak Esah, a 45-year-old nasi kerabu seller. Green baju kurung, light blue tudung, holding a plate of blue rice with fresh herbs.'),
    ('Kelantan', 'juara', 'Tok Juara', 'Tok Juara, a charismatic 40-year-old dikir barat lead singer. Red baju Melayu with a gold sampin and a black songkok, one hand raised mid-song.'),
    ('Kelantan', 'awok', 'Awok-awok', 'A young dikir barat chorus member. Matching red baju Melayu with gold sampin and black songkok, clapping hands.'),
    ('Kelantan', 'tokwan', 'Tok Wan Daud', 'Tok Wan Daud, a cheerful 70-year-old kite festival judge. White baju Melayu, wide straw hat, a whistle around his neck, clipboard.'),
    ('Kelantan', 'nor', 'Cik Nor', 'Cik Nor, a 30-year-old museum guide at Istana Jahar. Blue blouse, purple tudung, name badge.'),
    ('Kelantan', 'mat', 'Abang Mat', 'Abang Mat, a 22-year-old gasing (spinning top) player. Orange t-shirt, blue cap, holding a wooden top and its rope.'),
    ('Pahang', 'ijat', 'Ijat', 'Ijat, an energetic 10-year-old Pahang boy. Green t-shirt, yellow cap, binoculars around his neck, hiking shoes.'),
    ('Pahang', 'lan', 'Abang Lan', 'Abang Lan, a 30-year-old Taman Negara park ranger. Olive-green ranger uniform, wide-brimmed bush hat, walkie-talkie.'),
    ('Pahang', 'mail', 'Pak Mail', 'Pak Mail, a 60-year-old river boatman. Blue shirt, white kopiah, holding a wooden paddle.'),
    ('Pahang', 'maklong', 'Mak Long', 'Mak Long, a jolly 50-year-old floating-restaurant cook. Orange baju kurung, yellow tudung, apron, wooden ladle.'),
    ('Pahang', 'ana', 'Kak Ana', 'Kak Ana, a 26-year-old canopy walkway guide. Olive ranger shirt, dark green tudung, safety harness, cap.'),
    ('Pahang', 'ngah', 'Pak Ngah', 'Pak Ngah, a 55-year-old Malay gamelan leader. Golden-yellow baju Melayu, black songkok, holding padded gong mallets.'),
    ('Pahang', 'pemain', 'Pemain Gamelan', 'A young Malay gamelan musician. Golden-yellow baju Melayu and black songkok, holding a small mallet.'),
    ('Pahang', 'engku', 'Mak Engku', 'Mak Engku, a graceful 55-year-old weaver from Pulau Keladi, Pekan. Purple baju kurung of Tenun Pahang silk with a gold chequered pattern, white tudung.'),
    ('Pahang', 'siti', 'Kak Siti', 'Kak Siti, a 30-year-old tea seller from Cameron Highlands. Green blouse, light green tudung, a small woven basket of tea leaves.'),
    ('Melaka', 'meiling', 'Mei Ling', 'Mei Ling, a bright 10-year-old Nyonya (Peranakan) girl from Melaka. Pink kebaya-style blouse with small embroidered flowers, blue batik skirt, black hair in a neat bun, cheerful.'),
    ('Melaka', 'bibik', 'Bibik Neo', 'Bibik Neo, an elegant 75-year-old Nyonya grandmother. Pastel blue kebaya Nyonya with embroidery and kerongsang brooches, batik sarong, beaded slippers (kasut manek), silver hair in a bun, warm smile.'),
    ('Melaka', 'babakim', 'Baba Kim', 'Baba Kim, a jovial 60-year-old Baba (Peranakan) antique shop owner. White short-sleeved shirt, dark trousers, round spectacles, holding a blue-and-white porcelain bowl.'),
    ('Melaka', 'mei', 'Nyonya Mei', 'Nyonya Mei, a 45-year-old beaded-slipper maker. Pink kebaya Nyonya, batik sarong, hair in a bun, holding a half-finished beaded slipper and a needle.'),
    ('Melaka', 'maria', 'Aunty Maria', 'Aunty Maria, a lively 50-year-old Kristang (Portuguese-Eurasian) lady from the Portuguese Settlement. Red floral blouse and long skirt, curly dark hair, tambourine in hand, mid-dance.'),
    ('Melaka', 'joe', 'Uncle Joe', 'Uncle Joe, a 60-year-old Kristang fisherman and violinist. White shirt, straw hat, playing a violin.'),
    ('Melaka', 'abu', 'Pak Abu', 'Pak Abu, a friendly 55-year-old Melaka trishaw rider. Yellow-orange shirt, green cap, towel around his neck.'),
    ('Melaka', 'timah', 'Mak Cik Timah', 'Mak Cik Timah, a gentle 65-year-old Malay lady from Kampung Morten. Purple baju kurung, white tudung, holding a tray of dodol.'),
    ('Melaka', 'ros', 'Kak Ros', 'Kak Ros, a 30-year-old cendol seller. Green baju kurung, orange tudung, holding a bowl of cendol with green jelly and palm sugar.'),
    ('Johor', 'dila', 'Dila', 'Dila, a cheerful 10-year-old Malay girl from Muar, Johor, who is learning zapin. Teal baju kurung Teluk Belanga, yellow tudung, sneakers, waving.'),
    ('Johor', 'wak', 'Wak Karto', 'Wak Karto, a kind 72-year-old Javanese-Johor grandfather from Kampung Parit Jawa. Brown batik shirt, dark sarong, white kopiah, thin grey moustache, gesturing "monggo" (please come in) with an open hand.'),
    ('Johor', 'andak', 'Mak Andak', 'Mak Andak, a chatty 50-year-old Muar food-stall lady. Pink baju kurung, purple tudung, apron, holding a steaming bowl of mee bandung.'),
    ('Johor', 'joko', 'Mas Joko', 'Mas Joko, an energetic 20-year-old kuda kepang dancer. Black top, red trousers with a red sash, red head cloth, holding a flat woven-bamboo horse (kuda kepang) painted red and black.'),
    ('Johor', 'hamid', 'Cikgu Hamid', 'Cikgu Hamid, a 40-year-old zapin teacher. Teal baju Melayu Teluk Belanga with a red songket samping, black songkok, mid zapin step with one foot forward.'),
    ('Johor', 'din', 'Pak Din', 'Pak Din, a calm 60-year-old gambus player. White baju Melayu, white kopiah, holding a pear-shaped gambus (Malay lute).'),
    ('Johor', 'engku', 'Mak Engku', 'Mak Engku, a 55-year-old tailor. Purple baju kurung, yellow tudung, measuring tape around her neck, holding a folded Teluk Belanga shirt.'),
    ('Johor', 'ton', 'Kak Ton', 'Kak Ton, a 35-year-old otak-otak seller. Green baju kurung, orange tudung, fanning a charcoal grill of otak-otak wrapped in coconut leaf.'),
    ('Johor', 'leman', 'Pak Leman', 'Pak Leman, a sun-tanned 55-year-old pineapple farmer from Pontian. Orange work shirt, straw hat, rubber boots, holding a big golden pineapple.'),
]

out = [HEADER.replace("FRONT_PLACEHOLDER", FRONT), "**Shared style** (already included in every prompt below):\n", "```\n" + STYLE + "\n```\n"]
group = None
for g, cid, name, desc in CHARACTERS:
    if g != group:
        group = g
        out.append(f"\n## {g}\n")
    out.append(f"\n### {name}\n")
    out.append(f"Files: `{cid}-portrait.png`, `{cid}-sheet.png` (fallback `{cid}-front.png`)\n")
    out.append("**Prompt 1: portrait**\n")
    out.append("```\nCharacter: " + desc + "\n\n" + STYLE + "\n\n" + PORTRAIT + "\n```\n")
    out.append("**Prompt 2: sprite sheet** (same chat, after the portrait)\n")
    out.append("```\nCharacter: " + desc + "\n\n" + STYLE + "\n\n" + SHEET + "\n```\n")
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "GEMINI_CHARACTER_PROMPTS.md"), "w").write("\n".join(out))
print(len(CHARACTERS), "characters")
