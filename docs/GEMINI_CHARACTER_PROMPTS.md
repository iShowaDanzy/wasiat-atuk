# Wasiat Atuk: Gemini character prompts

Prompts for generating every character with Gemini's image generation, in a look that fits the game (pixel-art characters in a 2.5D world). The game already knows how to use the results: drop the files in `public/characters/` and the procedural sprites are replaced automatically.

## How to use

1. Open a **new Gemini chat for each character**.
2. Paste **Prompt 1 (portrait)** first. When you like the face and outfit, paste **Prompt 2 (sprite sheet)** in the same chat so Gemini keeps the same character.
3. Download both images and rename them:
   - `<id>-portrait.png` (dialogue box picture)
   - `<id>-sheet.png` (walking sprite sheet)
4. If Gemini keeps breaking the 3 x 4 grid, ask for the **fallback** below instead and save it as `<id>-front.png`.
5. Put the files in `~/Projects/WasiatAtuk/public/characters/` and send them to me. I'll check them, add the ids to `manifest.json`, and tune anything that looks off.

**Checklist for each image**
- Background is one flat colour: magenta `#FF00FF` (green `#00FF00` also works). No gradient, floor, shadow or grid lines. The game cuts the background out automatically.
- Sheet: 3 columns x 4 rows, same character size in every cell, feet on the same line, nothing cut off at the edges.
- Row order: **front, left, right, back**. Column order: **standing, left foot forward, right foot forward**.
- Clothing looks right for the community. Show the Iban, Kenyah and Orang Asli characters to people from those communities before release.

**Fallback (single pose)**, paste after the portrait if the sheet fails:

```
Make ONE full-body standing pose of the same character facing the viewer, centred, feet near the bottom edge, tall image with a flat solid magenta background #FF00FF.
```


**Shared style** (already included in every prompt below):

```
Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.
```


## Watak utama (semua negeri)


### Cucu (pemain) - versi lelaki

Files: `cucu-portrait.png`, `cucu-sheet.png` (fallback `cucu-front.png`)

**Prompt 1: portrait**

```
Character: Tok Ali's grandchild and the player: a curious 11-year-old Malaysian boy from Kuala Lumpur. Green t-shirt with a small bunga raya (hibiscus) print, navy shorts, white sneakers, small orange backpack, short black hair, brown skin. Cheerful and adventurous.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Tok Ali's grandchild and the player: a curious 11-year-old Malaysian boy from Kuala Lumpur. Green t-shirt with a small bunga raya (hibiscus) print, navy shorts, white sneakers, small orange backpack, short black hair, brown skin. Cheerful and adventurous.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Cucu (pemain) - versi perempuan (pilih satu sahaja)

Files: `cucu-portrait.png`, `cucu-sheet.png` (fallback `cucu-front.png`)

**Prompt 1: portrait**

```
Character: Tok Ali's grandchild and the player: a curious 11-year-old Malaysian girl from Kuala Lumpur. Light green tudung (hijab), green long-sleeved top with a small bunga raya print, navy trousers, white sneakers, small orange backpack, brown skin. Cheerful and adventurous.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Tok Ali's grandchild and the player: a curious 11-year-old Malaysian girl from Kuala Lumpur. Light green tudung (hijab), green long-sleeved top with a small bunga raya print, navy trousers, white sneakers, small orange backpack, brown skin. Cheerful and adventurous.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Atuk (Tok Ali)

Files: `atuk-portrait.png`, `atuk-sheet.png` (fallback `atuk-front.png`)

**Prompt 1: portrait**

```
Character: Tok Ali, a playful 70-year-old Malay grandfather. Neat white beard, black songkok, round glasses, white baju Melayu with a checked kain pelikat sarong, wooden walking stick, a twinkling mischievous smile.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Tok Ali, a playful 70-year-old Malay grandfather. Neat white beard, black songkok, round glasses, white baju Melayu with a checked kain pelikat sarong, wooden walking stick, a twinkling mischievous smile.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pakcik Misteri

Files: `misteri-portrait.png`, `misteri-sheet.png` (fallback `misteri-front.png`)

**Prompt 1: portrait**

```
Character: The same grandfather (Tok Ali) in a not-very-good disguise: dark sunglasses, black songkok, the same white beard and build, plain white shirt, trying hard to look casual. He must clearly look like Atuk.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: The same grandfather (Tok Ali) in a not-very-good disguise: dark sunglasses, black songkok, the same white beard and build, plain white shirt, trying hard to look casual. He must clearly look like Atuk.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Sepupu Long

Files: `long-portrait.png`, `long-sheet.png` (fallback `long-front.png`)

**Prompt 1: portrait**

```
Character: Sepupu Long, a cocky 16-year-old Malaysian cousin. Red t-shirt, black baseball cap, sunglasses, jeans, sneakers, always holding a smartphone, smug grin.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Sepupu Long, a cocky 16-year-old Malaysian cousin. Red t-shirt, black baseball cap, sunglasses, jeans, sneakers, always holding a smartphone, smug grin.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Encik Rahman (peguam)

Files: `peguam-portrait.png`, `peguam-sheet.png` (fallback `peguam-front.png`)

**Prompt 1: portrait**

```
Character: Encik Rahman, a kind middle-aged Malay lawyer. Dark suit and tie, spectacles, black songkok, holding a document folder.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Encik Rahman, a kind middle-aged Malay lawyer. Dark suit and tie, spectacles, black songkok, holding a document folder.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


## Terengganu


### Awang

Files: `awang-portrait.png`, `awang-sheet.png` (fallback `awang-front.png`)

**Prompt 1: portrait**

```
Character: Awang, a cheerful 10-year-old Terengganu boy. Teal t-shirt, orange baseball cap, khaki shorts, flip-flops, sun-tanned skin.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Awang, a cheerful 10-year-old Terengganu boy. Teal t-shirt, orange baseball cap, khaki shorts, flip-flops, sun-tanned skin.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mok Nab

Files: `moknab-portrait.png`, `moknab-sheet.png` (fallback `moknab-front.png`)

**Prompt 1: portrait**

```
Character: Mok Nab, a warm 55-year-old nasi dagang seller. Pink batik baju kurung, yellow tudung, an apron, holding a ladle.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mok Nab, a warm 55-year-old nasi dagang seller. Pink batik baju kurung, yellow tudung, an apron, holding a ladle.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pok Li

Files: `pokli-portrait.png`, `pokli-sheet.png` (fallback `pokli-front.png`)

**Prompt 1: portrait**

```
Character: Pok Li, a friendly 60-year-old market grocer. Orange short-sleeved shirt, white kopiah, checked kain pelikat sarong, a small towel over one shoulder.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Pok Li, a friendly 60-year-old market grocer. Orange short-sleeved shirt, white kopiah, checked kain pelikat sarong, a small towel over one shoulder.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Kak Yah

Files: `kakyah-portrait.png`, `kakyah-sheet.png` (fallback `kakyah-front.png`)

**Prompt 1: portrait**

```
Character: Kak Yah, a hardworking 35-year-old keropok lekor maker. Purple baju kurung, light blue tudung, white apron with flour marks.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Kak Yah, a hardworking 35-year-old keropok lekor maker. Purple baju kurung, light blue tudung, white apron with flour marks.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pak Mat

Files: `pakmat-portrait.png`, `pakmat-sheet.png` (fallback `pakmat-front.png`)

**Prompt 1: portrait**

```
Character: Pak Mat, a weathered 55-year-old Terengganu fisherman. Blue shirt with rolled-up sleeves, wide woven straw hat, rolled-up trousers, barefoot, holding a squid jig (candat) on a fishing line.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Pak Mat, a weathered 55-year-old Terengganu fisherman. Blue shirt with rolled-up sleeves, wide woven straw hat, rolled-up trousers, barefoot, holding a squid jig (candat) on a fishing line.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Kak Sofea

Files: `sofea-portrait.png`, `sofea-sheet.png` (fallback `sofea-front.png`)

**Prompt 1: portrait**

```
Character: Kak Sofea, a 25-year-old turtle conservation ranger on Pulau Redang. Green ranger polo shirt with a small turtle badge, dark green tudung, cargo trousers, binoculars around her neck.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Kak Sofea, a 25-year-old turtle conservation ranger on Pulau Redang. Green ranger polo shirt with a small turtle badge, dark green tudung, cargo trousers, binoculars around her neck.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mak Teh

Files: `makteh-portrait.png`, `makteh-sheet.png` (fallback `makteh-front.png`)

**Prompt 1: portrait**

```
Character: Mak Teh, a gentle 70-year-old songket weaver. Deep maroon baju kurung with gold songket trim, white tudung, reading glasses.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mak Teh, a gentle 70-year-old songket weaver. Deep maroon baju kurung with gold songket trim, white tudung, reading glasses.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


## Sarawak


### Jimbai

Files: `jimbai-portrait.png`, `jimbai-sheet.png` (fallback `jimbai-front.png`)

**Prompt 1: portrait**

```
Character: Jimbai, a friendly 10-year-old Iban boy from a longhouse. Mustard-yellow t-shirt, navy shorts, barefoot, short black hair, big smile.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Jimbai, a friendly 10-year-old Iban boy from a longhouse. Mustard-yellow t-shirt, navy shorts, barefoot, short black hair, big smile.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Abang Usop

Files: `usop-portrait.png`, `usop-sheet.png` (fallback `usop-front.png`)

**Prompt 1: portrait**

```
Character: Abang Usop, a 40-year-old Sarawak Malay longboat driver. Blue shirt, black songkok, orange life vest.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Abang Usop, a 40-year-old Sarawak Malay longboat driver. Blue shirt, black songkok, orange life vest.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Tuai Rumah

Files: `tuai-portrait.png`, `tuai-sheet.png` (fallback `tuai-front.png`)

**Prompt 1: portrait**

```
Character: The Tuai Rumah, a dignified 65-year-old Iban longhouse headman. Crisp white shirt, dark trousers, calm and wise expression.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: The Tuai Rumah, a dignified 65-year-old Iban longhouse headman. Crisp white shirt, dark trousers, calm and wise expression.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Inik

Files: `inik-portrait.png`, `inik-sheet.png` (fallback `inik-front.png`)

**Prompt 1: portrait**

```
Character: Inik, a kind 75-year-old Iban grandmother and pua kumbu weaver. Dark red handwoven sarong with Iban motifs, simple black blouse, grey hair in a bun, silver bangles.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Inik, a kind 75-year-old Iban grandmother and pua kumbu weaver. Dark red handwoven sarong with Iban motifs, simple black blouse, grey hair in a bun, silver bangles.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Indai Rinda

Files: `rinda-portrait.png`, `rinda-sheet.png` (fallback `rinda-front.png`)

**Prompt 1: portrait**

```
Character: Indai Rinda, a 40-year-old Iban cook. Green blouse, dark sarong, hair tied in a bun, holding a bamboo tube for cooking manok pansoh.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Indai Rinda, a 40-year-old Iban cook. Green blouse, dark sarong, hair tied in a bun, holding a bamboo tube for cooking manok pansoh.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Jalong

Files: `jalong-portrait.png`, `jalong-sheet.png` (fallback `jalong-front.png`)

**Prompt 1: portrait**

```
Character: Jalong, an 18-year-old Iban ngajat dancer in a modest traditional ngajat dance costume: a headdress with long black-and-white hornbill-style feathers, red-and-black woven vest, beaded accessories, holding a carved wooden shield.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Jalong, an 18-year-old Iban ngajat dancer in a modest traditional ngajat dance costume: a headdress with long black-and-white hornbill-style feathers, red-and-black woven vest, beaded accessories, holding a carved wooden shield.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Lian

Files: `lian-portrait.png`, `lian-sheet.png` (fallback `lian-front.png`)

**Prompt 1: portrait**

```
Character: Lian, a 22-year-old Kenyah (Orang Ulu) sape musician. White shirt, blue cap, beaded bracelet, carrying a sape: a long carved wooden lute painted with Orang Ulu motifs.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Lian, a 22-year-old Kenyah (Orang Ulu) sape musician. White shirt, blue cap, beaded bracelet, carrying a sape: a long carved wooden lute painted with Orang Ulu motifs.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Apai Nyala

Files: `nyala-portrait.png`, `nyala-sheet.png` (fallback `nyala-front.png`)

**Prompt 1: portrait**

```
Character: Apai Nyala, a 55-year-old Iban hill-padi farmer. Wide conical straw hat, brown work clothes, a woven rattan basket carried on his back.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Apai Nyala, a 55-year-old Iban hill-padi farmer. Wide conical straw hat, brown work clothes, a woven rattan basket carried on his back.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


## Kelantan


### Mek Ros

Files: `mek-portrait.png`, `mek-sheet.png` (fallback `mek-front.png`)

**Prompt 1: portrait**

```
Character: Mek Ros, a lively 10-year-old Kelantanese girl. Pink baju kurung, yellow tudung, holding a colourful wau bulan kite with a torn wing.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mek Ros, a lively 10-year-old Kelantanese girl. Pink baju kurung, yellow tudung, holding a colourful wau bulan kite with a torn wing.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mok Som

Files: `moksom-portrait.png`, `moksom-sheet.png` (fallback `moksom-front.png`)

**Prompt 1: portrait**

```
Character: Mok Som, a confident 55-year-old trader at Pasar Siti Khadijah. Purple batik baju kurung, teal tudung, gold bangles, carrying a basket of goods.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mok Som, a confident 55-year-old trader at Pasar Siti Khadijah. Purple batik baju kurung, teal tudung, gold bangles, carrying a basket of goods.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pak Su Wau

Files: `paksu-portrait.png`, `paksu-sheet.png` (fallback `paksu-front.png`)

**Prompt 1: portrait**

```
Character: Pak Su Wau, a 60-year-old master kite maker. Brown shirt, white kopiah, holding a large wau bulan kite with wide wings, a crescent-moon tail and colourful floral paper decoration.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Pak Su Wau, a 60-year-old master kite maker. Brown shirt, white kopiah, holding a large wau bulan kite with wide wings, a crescent-moon tail and colourful floral paper decoration.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mak Esah

Files: `esah-portrait.png`, `esah-sheet.png` (fallback `esah-front.png`)

**Prompt 1: portrait**

```
Character: Mak Esah, a 45-year-old nasi kerabu seller. Green baju kurung, light blue tudung, holding a plate of blue rice with fresh herbs.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mak Esah, a 45-year-old nasi kerabu seller. Green baju kurung, light blue tudung, holding a plate of blue rice with fresh herbs.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Tok Juara

Files: `juara-portrait.png`, `juara-sheet.png` (fallback `juara-front.png`)

**Prompt 1: portrait**

```
Character: Tok Juara, a charismatic 40-year-old dikir barat lead singer. Red baju Melayu with a gold sampin and a black songkok, one hand raised mid-song.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Tok Juara, a charismatic 40-year-old dikir barat lead singer. Red baju Melayu with a gold sampin and a black songkok, one hand raised mid-song.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Awok-awok

Files: `awok-portrait.png`, `awok-sheet.png` (fallback `awok-front.png`)

**Prompt 1: portrait**

```
Character: A young dikir barat chorus member. Matching red baju Melayu with gold sampin and black songkok, clapping hands.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: A young dikir barat chorus member. Matching red baju Melayu with gold sampin and black songkok, clapping hands.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Tok Wan Daud

Files: `tokwan-portrait.png`, `tokwan-sheet.png` (fallback `tokwan-front.png`)

**Prompt 1: portrait**

```
Character: Tok Wan Daud, a cheerful 70-year-old kite festival judge. White baju Melayu, wide straw hat, a whistle around his neck, clipboard.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Tok Wan Daud, a cheerful 70-year-old kite festival judge. White baju Melayu, wide straw hat, a whistle around his neck, clipboard.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Cik Nor

Files: `nor-portrait.png`, `nor-sheet.png` (fallback `nor-front.png`)

**Prompt 1: portrait**

```
Character: Cik Nor, a 30-year-old museum guide at Istana Jahar. Blue blouse, purple tudung, name badge.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Cik Nor, a 30-year-old museum guide at Istana Jahar. Blue blouse, purple tudung, name badge.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Abang Mat

Files: `mat-portrait.png`, `mat-sheet.png` (fallback `mat-front.png`)

**Prompt 1: portrait**

```
Character: Abang Mat, a 22-year-old gasing (spinning top) player. Orange t-shirt, blue cap, holding a wooden top and its rope.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Abang Mat, a 22-year-old gasing (spinning top) player. Orange t-shirt, blue cap, holding a wooden top and its rope.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


## Pahang


### Ijat

Files: `ijat-portrait.png`, `ijat-sheet.png` (fallback `ijat-front.png`)

**Prompt 1: portrait**

```
Character: Ijat, an energetic 10-year-old Pahang boy. Green t-shirt, yellow cap, binoculars around his neck, hiking shoes.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Ijat, an energetic 10-year-old Pahang boy. Green t-shirt, yellow cap, binoculars around his neck, hiking shoes.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Abang Lan

Files: `lan-portrait.png`, `lan-sheet.png` (fallback `lan-front.png`)

**Prompt 1: portrait**

```
Character: Abang Lan, a 30-year-old Taman Negara park ranger. Olive-green ranger uniform, wide-brimmed bush hat, walkie-talkie.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Abang Lan, a 30-year-old Taman Negara park ranger. Olive-green ranger uniform, wide-brimmed bush hat, walkie-talkie.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pak Mail

Files: `mail-portrait.png`, `mail-sheet.png` (fallback `mail-front.png`)

**Prompt 1: portrait**

```
Character: Pak Mail, a 60-year-old river boatman. Blue shirt, white kopiah, holding a wooden paddle.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Pak Mail, a 60-year-old river boatman. Blue shirt, white kopiah, holding a wooden paddle.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mak Long

Files: `maklong-portrait.png`, `maklong-sheet.png` (fallback `maklong-front.png`)

**Prompt 1: portrait**

```
Character: Mak Long, a jolly 50-year-old floating-restaurant cook. Orange baju kurung, yellow tudung, apron, wooden ladle.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mak Long, a jolly 50-year-old floating-restaurant cook. Orange baju kurung, yellow tudung, apron, wooden ladle.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Kak Ana

Files: `ana-portrait.png`, `ana-sheet.png` (fallback `ana-front.png`)

**Prompt 1: portrait**

```
Character: Kak Ana, a 26-year-old canopy walkway guide. Olive ranger shirt, dark green tudung, safety harness, cap.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Kak Ana, a 26-year-old canopy walkway guide. Olive ranger shirt, dark green tudung, safety harness, cap.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pak Ngah

Files: `ngah-portrait.png`, `ngah-sheet.png` (fallback `ngah-front.png`)

**Prompt 1: portrait**

```
Character: Pak Ngah, a 55-year-old Malay gamelan leader. Golden-yellow baju Melayu, black songkok, holding padded gong mallets.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Pak Ngah, a 55-year-old Malay gamelan leader. Golden-yellow baju Melayu, black songkok, holding padded gong mallets.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pemain Gamelan

Files: `pemain-portrait.png`, `pemain-sheet.png` (fallback `pemain-front.png`)

**Prompt 1: portrait**

```
Character: A young Malay gamelan musician. Golden-yellow baju Melayu and black songkok, holding a small mallet.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: A young Malay gamelan musician. Golden-yellow baju Melayu and black songkok, holding a small mallet.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mak Engku

Files: `engku-portrait.png`, `engku-sheet.png` (fallback `engku-front.png`)

**Prompt 1: portrait**

```
Character: Mak Engku, a graceful 55-year-old weaver from Pulau Keladi, Pekan. Purple baju kurung of Tenun Pahang silk with a gold chequered pattern, white tudung.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mak Engku, a graceful 55-year-old weaver from Pulau Keladi, Pekan. Purple baju kurung of Tenun Pahang silk with a gold chequered pattern, white tudung.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Kak Siti

Files: `siti-portrait.png`, `siti-sheet.png` (fallback `siti-front.png`)

**Prompt 1: portrait**

```
Character: Kak Siti, a 30-year-old tea seller from Cameron Highlands. Green blouse, light green tudung, a small woven basket of tea leaves.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Kak Siti, a 30-year-old tea seller from Cameron Highlands. Green blouse, light green tudung, a small woven basket of tea leaves.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


## Melaka


### Mei Ling

Files: `meiling-portrait.png`, `meiling-sheet.png` (fallback `meiling-front.png`)

**Prompt 1: portrait**

```
Character: Mei Ling, a bright 10-year-old Nyonya (Peranakan) girl from Melaka. Pink kebaya-style blouse with small embroidered flowers, blue batik skirt, black hair in a neat bun, cheerful.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mei Ling, a bright 10-year-old Nyonya (Peranakan) girl from Melaka. Pink kebaya-style blouse with small embroidered flowers, blue batik skirt, black hair in a neat bun, cheerful.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Bibik Neo

Files: `bibik-portrait.png`, `bibik-sheet.png` (fallback `bibik-front.png`)

**Prompt 1: portrait**

```
Character: Bibik Neo, an elegant 75-year-old Nyonya grandmother. Pastel blue kebaya Nyonya with embroidery and kerongsang brooches, batik sarong, beaded slippers (kasut manek), silver hair in a bun, warm smile.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Bibik Neo, an elegant 75-year-old Nyonya grandmother. Pastel blue kebaya Nyonya with embroidery and kerongsang brooches, batik sarong, beaded slippers (kasut manek), silver hair in a bun, warm smile.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Baba Kim

Files: `babakim-portrait.png`, `babakim-sheet.png` (fallback `babakim-front.png`)

**Prompt 1: portrait**

```
Character: Baba Kim, a jovial 60-year-old Baba (Peranakan) antique shop owner. White short-sleeved shirt, dark trousers, round spectacles, holding a blue-and-white porcelain bowl.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Baba Kim, a jovial 60-year-old Baba (Peranakan) antique shop owner. White short-sleeved shirt, dark trousers, round spectacles, holding a blue-and-white porcelain bowl.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Nyonya Mei

Files: `mei-portrait.png`, `mei-sheet.png` (fallback `mei-front.png`)

**Prompt 1: portrait**

```
Character: Nyonya Mei, a 45-year-old beaded-slipper maker. Pink kebaya Nyonya, batik sarong, hair in a bun, holding a half-finished beaded slipper and a needle.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Nyonya Mei, a 45-year-old beaded-slipper maker. Pink kebaya Nyonya, batik sarong, hair in a bun, holding a half-finished beaded slipper and a needle.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Aunty Maria

Files: `maria-portrait.png`, `maria-sheet.png` (fallback `maria-front.png`)

**Prompt 1: portrait**

```
Character: Aunty Maria, a lively 50-year-old Kristang (Portuguese-Eurasian) lady from the Portuguese Settlement. Red floral blouse and long skirt, curly dark hair, tambourine in hand, mid-dance.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Aunty Maria, a lively 50-year-old Kristang (Portuguese-Eurasian) lady from the Portuguese Settlement. Red floral blouse and long skirt, curly dark hair, tambourine in hand, mid-dance.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Uncle Joe

Files: `joe-portrait.png`, `joe-sheet.png` (fallback `joe-front.png`)

**Prompt 1: portrait**

```
Character: Uncle Joe, a 60-year-old Kristang fisherman and violinist. White shirt, straw hat, playing a violin.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Uncle Joe, a 60-year-old Kristang fisherman and violinist. White shirt, straw hat, playing a violin.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pak Abu

Files: `abu-portrait.png`, `abu-sheet.png` (fallback `abu-front.png`)

**Prompt 1: portrait**

```
Character: Pak Abu, a friendly 55-year-old Melaka trishaw rider. Yellow-orange shirt, green cap, towel around his neck.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Pak Abu, a friendly 55-year-old Melaka trishaw rider. Yellow-orange shirt, green cap, towel around his neck.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mak Cik Timah

Files: `timah-portrait.png`, `timah-sheet.png` (fallback `timah-front.png`)

**Prompt 1: portrait**

```
Character: Mak Cik Timah, a gentle 65-year-old Malay lady from Kampung Morten. Purple baju kurung, white tudung, holding a tray of dodol.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mak Cik Timah, a gentle 65-year-old Malay lady from Kampung Morten. Purple baju kurung, white tudung, holding a tray of dodol.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Kak Ros

Files: `ros-portrait.png`, `ros-sheet.png` (fallback `ros-front.png`)

**Prompt 1: portrait**

```
Character: Kak Ros, a 30-year-old cendol seller. Green baju kurung, orange tudung, holding a bowl of cendol with green jelly and palm sugar.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Kak Ros, a 30-year-old cendol seller. Green baju kurung, orange tudung, holding a bowl of cendol with green jelly and palm sugar.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


## Johor


### Dila

Files: `dila-portrait.png`, `dila-sheet.png` (fallback `dila-front.png`)

**Prompt 1: portrait**

```
Character: Dila, a cheerful 10-year-old Malay girl from Muar, Johor, who is learning zapin. Teal baju kurung Teluk Belanga, yellow tudung, sneakers, waving.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Dila, a cheerful 10-year-old Malay girl from Muar, Johor, who is learning zapin. Teal baju kurung Teluk Belanga, yellow tudung, sneakers, waving.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Wak Karto

Files: `wak-portrait.png`, `wak-sheet.png` (fallback `wak-front.png`)

**Prompt 1: portrait**

```
Character: Wak Karto, a kind 72-year-old Javanese-Johor grandfather from Kampung Parit Jawa. Brown batik shirt, dark sarong, white kopiah, thin grey moustache, gesturing "monggo" (please come in) with an open hand.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Wak Karto, a kind 72-year-old Javanese-Johor grandfather from Kampung Parit Jawa. Brown batik shirt, dark sarong, white kopiah, thin grey moustache, gesturing "monggo" (please come in) with an open hand.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mak Andak

Files: `andak-portrait.png`, `andak-sheet.png` (fallback `andak-front.png`)

**Prompt 1: portrait**

```
Character: Mak Andak, a chatty 50-year-old Muar food-stall lady. Pink baju kurung, purple tudung, apron, holding a steaming bowl of mee bandung.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mak Andak, a chatty 50-year-old Muar food-stall lady. Pink baju kurung, purple tudung, apron, holding a steaming bowl of mee bandung.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mas Joko

Files: `joko-portrait.png`, `joko-sheet.png` (fallback `joko-front.png`)

**Prompt 1: portrait**

```
Character: Mas Joko, an energetic 20-year-old kuda kepang dancer. Black top, red trousers with a red sash, red head cloth, holding a flat woven-bamboo horse (kuda kepang) painted red and black.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mas Joko, an energetic 20-year-old kuda kepang dancer. Black top, red trousers with a red sash, red head cloth, holding a flat woven-bamboo horse (kuda kepang) painted red and black.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Cikgu Hamid

Files: `hamid-portrait.png`, `hamid-sheet.png` (fallback `hamid-front.png`)

**Prompt 1: portrait**

```
Character: Cikgu Hamid, a 40-year-old zapin teacher. Teal baju Melayu Teluk Belanga with a red songket samping, black songkok, mid zapin step with one foot forward.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Cikgu Hamid, a 40-year-old zapin teacher. Teal baju Melayu Teluk Belanga with a red songket samping, black songkok, mid zapin step with one foot forward.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pak Din

Files: `din-portrait.png`, `din-sheet.png` (fallback `din-front.png`)

**Prompt 1: portrait**

```
Character: Pak Din, a calm 60-year-old gambus player. White baju Melayu, white kopiah, holding a pear-shaped gambus (Malay lute).

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Pak Din, a calm 60-year-old gambus player. White baju Melayu, white kopiah, holding a pear-shaped gambus (Malay lute).

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Mak Engku

Files: `engku-portrait.png`, `engku-sheet.png` (fallback `engku-front.png`)

**Prompt 1: portrait**

```
Character: Mak Engku, a 55-year-old tailor. Purple baju kurung, yellow tudung, measuring tape around her neck, holding a folded Teluk Belanga shirt.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Mak Engku, a 55-year-old tailor. Purple baju kurung, yellow tudung, measuring tape around her neck, holding a folded Teluk Belanga shirt.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Kak Ton

Files: `ton-portrait.png`, `ton-sheet.png` (fallback `ton-front.png`)

**Prompt 1: portrait**

```
Character: Kak Ton, a 35-year-old otak-otak seller. Green baju kurung, orange tudung, fanning a charcoal grill of otak-otak wrapped in coconut leaf.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Kak Ton, a 35-year-old otak-otak seller. Green baju kurung, orange tudung, fanning a charcoal grill of otak-otak wrapped in coconut leaf.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```


### Pak Leman

Files: `leman-portrait.png`, `leman-sheet.png` (fallback `leman-front.png`)

**Prompt 1: portrait**

```
Character: Pak Leman, a sun-tanned 55-year-old pineapple farmer from Pontian. Orange work shirt, straw hat, rubber boots, holding a big golden pineapple.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a PORTRAIT: head and shoulders, facing the viewer at a slight three-quarter angle, with an expression that fits the personality. Same pixel-art style but larger and more detailed. Square image with a flat solid magenta background #FF00FF.
```

**Prompt 2: sprite sheet** (same chat, after the portrait)

```
Character: Pak Leman, a sun-tanned 55-year-old pineapple farmer from Pontian. Orange work shirt, straw hat, rubber boots, holding a big golden pineapple.

Style: high-detail pixel art like modern 2.5D pixel-art RPGs. A small chibi character about 3 heads tall, crisp pixel clusters, a clean dark purple-black 1-pixel outline (#1A1226), soft cel shading with 3 to 4 tones per colour, warm sunlight from the upper left and a gentle rim light. Friendly and wholesome, set in Malaysia. Clothing must be culturally accurate, respectful and modest. No text, no logos, no watermark, no ground shadow, no scenery.

Make a SPRITE SHEET of the same character: ONE image laid out as a grid of 3 columns x 4 rows of equal, tall cells (for example 256 x 384 px per cell, 768 x 1536 px in total). Flat solid magenta background #FF00FF everywhere: no gradient, no floor, no grid lines, no borders. The same character in every cell, same size, full body, nothing cropped, feet on the same baseline. Rows from top to bottom: 1) facing the viewer, 2) facing LEFT (side view), 3) facing RIGHT (side view), 4) facing AWAY (back view). Columns from left to right: 1) standing still, 2) walking, left foot forward, 3) walking, right foot forward. Seen from slightly above (about 20 degrees).
```
