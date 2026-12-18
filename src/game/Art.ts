// Drop-in character art (e.g. generated with Gemini). Put files in public/characters/
// and list their ids in public/characters/manifest.json:
//   { "sheets": ["awang"], "fronts": ["mok-nab"], "portraits": ["awang", "atuk"] }
// <id>-sheet.png    3 columns (idle, step A, step B) x 4 rows (front, left, right, back)
// <id>-front.png    one standing pose, used for every direction (fallback)
// <id>-portrait.png head-and-shoulders picture for the dialogue box
// Backgrounds should be flat magenta (#FF00FF) or flat green (#00FF00); they are keyed out here.

export interface SheetArt { canvas: HTMLCanvasElement; cellW: number; cellH: number; cols: number; rows: number }

export const art = {
  sheets: new Map<string, SheetArt>(),
  portraits: new Map<string, string>(),
};

/** Art for a speaker in a state: "<state>.<id>" wins over "<id>" (two states share some ids, e.g. Mak Engku). */
export function artKey(id: string, stateId?: string): string {
  const k = stateId ? `${stateId}.${id}` : '';
  return k && (art.sheets.has(k) || art.portraits.has(k)) ? k : id;
}

const CELL_H = 64; // sprite cells are shrunk to this height so they read as pixel art next to the world

const base = () => `${import.meta.env.BASE_URL}characters/`;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}

/** Removes a flat background colour (sampled from the corners) and returns an RGBA canvas. */
function keyOut(img: HTMLImageElement): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.drawImage(img, 0, 0);
  const data = g.getImageData(0, 0, c.width, c.height);
  const p = data.data;
  const at = (x: number, y: number) => { const i = (y * c.width + x) * 4; return [p[i], p[i + 1], p[i + 2], p[i + 3]]; };
  const corners = [at(1, 1), at(c.width - 2, 1), at(1, c.height - 2), at(c.width - 2, c.height - 2)];
  const opaqueCorners = corners.filter((k) => k[3] > 200);
  if (!opaqueCorners.length) return c; // already transparent
  const key = opaqueCorners[0];
  for (let i = 0; i < p.length; i += 4) {
    const d = Math.abs(p[i] - key[0]) + Math.abs(p[i + 1] - key[1]) + Math.abs(p[i + 2] - key[2]);
    if (d < 90) p[i + 3] = 0;
    else if (d < 170) {
      p[i + 3] = Math.round(((d - 90) / 80) * p[i + 3]);
      // remove the colour fringe the key left behind
      if (key[0] > 200 && key[2] > 200) { p[i] = Math.min(p[i], (p[i + 1] + 40)); p[i + 2] = Math.min(p[i + 2], p[i + 1] + 40); }
      if (key[1] > 200 && key[0] < 80) p[i + 1] = Math.min(p[i + 1], Math.max(p[i], p[i + 2]) + 20);
    }
  }
  g.putImageData(data, 0, 0);
  return c;
}

function bbox(g: CanvasRenderingContext2D, x0: number, y0: number, w: number, h: number) {
  const d = g.getImageData(x0, y0, w, h).data;
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (d[(y * w + x) * 4 + 3] > 40) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
  }
  return maxX < 0 ? null : { x: x0 + minX, y: y0 + minY, w: maxX - minX + 1, h: maxY - minY + 1 };
}

/** Slices a keyed sheet into cols x rows, trims each pose and re-packs them bottom-aligned at pixel-art size. */
function packSheet(src: HTMLCanvasElement, cols: number, rows: number): SheetArt {
  const g = src.getContext('2d', { willReadFrequently: true })!;
  const cw = Math.floor(src.width / cols), ch = Math.floor(src.height / rows);
  const boxes = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) boxes.push(bbox(g, c * cw, r * ch, cw, ch));
  const maxW = Math.max(1, ...boxes.map((b) => b?.w ?? 0)), maxH = Math.max(1, ...boxes.map((b) => b?.h ?? 0));
  const scale = CELL_H / (maxH + 2);
  const cellH = CELL_H, cellW = Math.ceil((maxW + 2) * scale);
  const out = document.createElement('canvas');
  out.width = cellW * cols; out.height = cellH * rows;
  const o = out.getContext('2d')!;
  o.imageSmoothingEnabled = true;
  o.imageSmoothingQuality = 'high';
  boxes.forEach((b, i) => {
    if (!b) return;
    const c = i % cols, r = Math.floor(i / cols);
    const w = b.w * scale, h = b.h * scale;
    o.drawImage(src, b.x, b.y, b.w, b.h, c * cellW + (cellW - w) / 2, r * cellH + cellH - 1 - h, w, h);
  });
  return { canvas: out, cellW, cellH, cols, rows };
}

function trimToDataUrl(src: HTMLCanvasElement): string {
  const g = src.getContext('2d', { willReadFrequently: true })!;
  const b = bbox(g, 0, 0, src.width, src.height);
  if (!b) return src.toDataURL();
  const side = Math.max(b.w, b.h);
  const out = document.createElement('canvas');
  out.width = out.height = Math.min(256, side);
  const k = out.width / side;
  out.getContext('2d')!.drawImage(src, b.x, b.y, b.w, b.h, (out.width - b.w * k) / 2, out.height - b.h * k, b.w * k, b.h * k);
  return out.toDataURL();
}

export async function loadArt(): Promise<void> {
  let manifest: { sheets?: string[]; fronts?: string[]; portraits?: string[] };
  try {
    const r = await fetch(`${base()}manifest.json`, { cache: 'no-cache' });
    if (!r.ok) return;
    manifest = await r.json();
  } catch { return; }
  const jobs: Promise<void>[] = [];
  for (const id of manifest.sheets ?? []) jobs.push(loadImage(`${base()}${id}-sheet.png`).then((img) => { art.sheets.set(id, packSheet(keyOut(img), 3, 4)); }).catch((e) => console.warn(`[art] could not load ${id}-sheet.png`, e)));
  for (const id of manifest.fronts ?? []) jobs.push(loadImage(`${base()}${id}-front.png`).then((img) => { if (!art.sheets.has(id)) art.sheets.set(id, packSheet(keyOut(img), 1, 1)); }).catch((e) => console.warn(`[art] could not load ${id}-front.png`, e)));
  for (const id of manifest.portraits ?? []) jobs.push(loadImage(`${base()}${id}-portrait.png`).then((img) => { art.portraits.set(id, trimToDataUrl(keyOut(img))); }).catch((e) => console.warn(`[art] could not load ${id}-portrait.png`, e)));
  await Promise.all(jobs);
}
