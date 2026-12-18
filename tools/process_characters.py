#!/usr/bin/env python3
"""Turn danzy's Gemini character art (art/characters_src/) into small game files.

For each character this writes, into public/characters/:
  <key>-sheet.png     3 cols x 4 rows, transparent, each pose trimmed and feet-aligned
  <key>-portrait.png  square, transparent, max 256 px
and rewrites public/characters/manifest.json.

The source sheets are JPEGs on magenta, sometimes with grid lines, 4 columns, uneven
spacing or a stray close-up drawn over some cells. Poses are found as blobs per row
instead of by a fixed grid, and oversized blobs (close-ups) are dropped; missing poses
are filled from the nearest good one.

Run:  python3 tools/process_characters.py            (all)
      python3 tools/process_characters.py andak joko (some)
"""
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'art', 'characters_src')
OUT = os.path.join(ROOT, 'public', 'characters')
CELL_H = 128  # packed pose height; the game shrinks it further

# key -> (sheet file, portrait file). Key is the speaker id, or "<state>.<id>" when
# two states share an id (Mak Engku is in Pahang and Johor).
CHARS = {
    # everywhere
    'atuk': ('Ali-S.jpeg', 'Ali-P.jpeg'),
    'long': ('Long-S.jpeg', 'Long-P.jpeg'),
    'peguam': ('Rahman-S.jpeg', 'Rahman-P.jpeg'),
    # Terengganu
    'awang': ('Awang-S.jpeg', 'Awang-P.jpeg'),
    'moknab': ('Nab-S.jpeg', 'Nab-P.jpeg'),
    'pokli': ('Li-S.jpeg', 'Li-P.jpeg'),
    'kakyah': ('Yah-S.jpeg', 'Yah-P.jpeg'),
    'pakmat': ('Mat-S.jpeg', 'Mat-P.jpeg'),
    'sofea': ('Sofea-S.jpeg', 'Sofea-P.jpeg'),
    'makteh': ('Teh-S.jpeg', 'Teh-P.jpeg'),
    # Sarawak
    'jimbai': ('Jimbai-S.jpeg', 'Jimbai-P.jpeg'),
    'usop': ('Usop-S.jpeg', 'Usop-P.jpeg'),
    'tuai': ('Tuai-S.jpg', 'Tuai-P.jpg'),
    'inik': ('Inik-S.jpg', 'Inik-P.jpg'),
    'rinda': ('Rinda-S.jpg', 'Rinda-P.jpg'),
    'jalong': ('Jalong-S.jpg', 'Jalong-P.jpg'),
    'lian': ('Lian-S.jpg', 'Lian-P.jpg'),
    'nyala': ('Apai-S.jpg', 'Apai-P.jpg'),
    # Kelantan
    'mek': ('Ros-S.jpg', 'Ros-P.jpg'),
    'moksom': ('Som-S.jpg', 'Som-P.jpg'),
    'paksu': ('Wau-S.jpg', 'Wau-P.jpg'),
    'esah': ('Esah-S.jpg', 'Esah-P.jpg'),
    'juara': ('Juara-S.jpg', 'Juara-P.jpg'),
    'awok': ('Dikir-Sheet.jpg', 'Dikir-P.jpg'),
    'tokwan': ('Daud-S.jpg', 'Daud-P.jpg'),
    'nor': ('Nor-S.jpg', 'Nor-P.jpg'),
    'mat': ('Mat-S.jpg', 'Mat-P.jpg'),
    # Pahang
    'ijat': ('Ijat-S.jpg', 'Ijat-P.jpg'),
    'lan': ('Lan-S.jpg', 'Lan-P.jpg'),
    'mail': ('Mail-S.jpg', 'Mail-P.jpg'),
    'maklong': ('Long-S.jpg', 'Long-P.jpg'),
    'ana': ('Ana-S.jpg', 'Ana-P.jpg'),
    'ngah': ('Pak Ngah-sheet.jpg', 'Pak Ngah-potrait.jpg'),
    'pemain': ('Gamelan-sheet.jpg', 'Gamelan-potrait.jpg'),
    'pahang.engku': ('Mak Engku-sheet.jpg', 'Mak Engku-potrait.jpg'),
    'siti': ('Siti-sheet.jpg', 'Siti-potrait.jpg'),
    # Melaka
    'meiling': ('Ling-sheet.jpg', 'Ling-potrait.jpg'),
    'bibik': ('Neo-Sheet.jpg', 'Neo-potrair.jpg'),
    'babakim': ('Kim-sheet.jpg', 'Kim-potair.jpg'),
    'mei': ('Mei-sheet.jpg', 'Mei-potair.jpg'),
    'maria': ('Maria-sheet.jpg', 'Maria-potrait.jpg'),
    'joe': ('Joe-sheet.jpg', 'Joe-potrait.jpg'),
    'abu': ('Abu-sheet.jpg', 'abu-potair.jpg'),
    'timah': ('Timah-sheet].jpg', 'Timah-Potrait.jpg'),
    'ros': ('Ros-sheet.jpg', 'Rose-potrait.jpg'),
    # Johor
    'dila': ('dila-sheet..jpg', 'dila-potrait.jpg'),
    'wak': ('Karto-sheet.jpg', 'karto-potrait.jpg'),
    'andak': ('Andak-sheet.jpg', 'Andak-potrait.jpg'),
    'joko': ('Joko-sheet.jpg', 'joko-potrait.jpg'),
    'hamid': ('hamid-sheet..jpg', 'hamid-potrait.jpg'),
    'din': ('din-sheet..jpg', 'din-potrait.jpg'),
    'johor.engku': ('engku-sheet.jpg', 'engku-portrait.jpg'),
    'ton': ('ton-sheet.jpg', 'ton-portrait.jpg'),
    'leman': ('leman-sheet.png.jpeg', 'leman-portrait.jpeg'),
}


def key_out(img: Image.Image) -> np.ndarray:
    """RGBA array with the magenta background (and magenta grid lines) made transparent."""
    a = np.asarray(img.convert('RGB')).astype(np.int32)
    h, w, _ = a.shape
    corners = np.array([a[2, 2], a[2, w - 3], a[h - 3, 2], a[h - 3, w - 3]])
    key = np.median(corners, axis=0)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    d = np.abs(a - key).sum(axis=2)
    alpha = np.clip((d - 70) / 80.0, 0, 1)
    # magenta-hued pixels of any brightness (grid lines, shading in the background)
    mn = np.minimum(r, b)
    hue_mag = (g < 0.3 * mn) & (mn > 28) & (np.abs(r - b) < 70)
    alpha[hue_mag] = 0
    rgba = np.zeros((h, w, 4), np.uint8)
    rgb = a.copy()
    # despill: pull magenta tint out of edge pixels
    edge = (alpha > 0) & (alpha < 1)
    lim = g + 30
    rgb[..., 0] = np.where(edge, np.minimum(r, np.maximum(lim, g + (r - g) // 3)), r)
    rgb[..., 2] = np.where(edge, np.minimum(b, np.maximum(lim, g + (b - g) // 3)), b)
    rgba[..., :3] = np.clip(rgb, 0, 255)
    rgba[..., 3] = (alpha * 255).astype(np.uint8)
    return rgba


def find_figures(mask: np.ndarray):
    """All figure boxes on the sheet: blobs, merged when they stack (hat over body, held props)."""
    H, W = mask.shape
    lab, n = ndimage.label(ndimage.binary_closing(mask, iterations=2))
    if n == 0:
        return []
    objs = ndimage.find_objects(lab)
    sizes = ndimage.sum(mask, lab, range(1, n + 1))
    big = sizes.max()
    boxes = [[sl[1].start, sl[0].start, sl[1].stop, sl[0].stop, sizes[i]] for i, sl in enumerate(objs) if sizes[i] >= big * 0.004]
    changed = True
    while changed:
        changed = False
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                a, b = boxes[i], boxes[j]
                ox = min(a[2], b[2]) - max(a[0], b[0])
                gy = max(a[1], b[1]) - min(a[3], b[3])
                if ox > 0.25 * min(a[2] - a[0], b[2] - b[0]) and (gy < H * 0.006 or (gy < H * 0.02 and min(a[4], b[4]) < 0.3 * max(a[4], b[4]))):
                    boxes[i] = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3]), a[4] + b[4]]
                    del boxes[j]
                    changed = True
                    break
            if changed:
                break
    return boxes


def kmeans_rows(ys, H, k=4):
    c = np.array([H * (i + 0.5) / k for i in range(k)], float)
    for _ in range(20):
        lab = np.argmin(np.abs(np.array(ys)[:, None] - c[None, :]), axis=1)
        for i in range(k):
            if (lab == i).any():
                c[i] = np.mean(np.array(ys)[lab == i])
    return lab



# Sheets the automatic pass can't read (close-ups over cells, 3-row or 4-column layouts).
# cols_x / rows_y: cell edges as fractions; front/left/right/back: 3 (row, col) cells each.
# A missing side is the other side mirrored.
F = lambda r: [(r, 0), (r, 1), (r, 2)]
MANUAL = {
    'long': {'cols_x': [0, 1/3, 2/3, 1], 'rows_y': [0, 1/3, 2/3, 1], 'front': [(0, 0)] * 3, 'right': [(0, 1), (0, 1), (0, 2)], 'back': [(1, 0)] * 3},
    'babakim': {'cols_x': [0, 1/3, 2/3, 1], 'rows_y': [0, 1/3, 2/3, 1], 'front': F(0), 'right': F(1), 'back': F(2)},
    'nyala': {'cols_x': [0, 1/3, 2/3, 1], 'rows_y': [0, 1/3, 2/3, 1], 'front': F(0), 'left': F(1), 'back': [(0, 0)] * 3},
    'tokwan': {'cols_x': [0, .33, .585, .765, 1], 'rows_y': [0, .345, .705, 1], 'front': [(0, 0), (0, 2), (0, 3)], 'right': [(1, 0), (1, 2), (1, 3)], 'back': [(2, 0), (2, 1), (2, 3)]},
    'tuai': {'front': F(0), 'left': F(1), 'right': [(2, 0), (2, 2), (2, 0)], 'back': [(3, 0), (3, 2), (3, 0)]},
    'jalong': {'front': F(0), 'left': F(1), 'back': [(3, 0)] * 3},
    'paksu': {'front': F(0), 'left': F(1), 'back': [(3, 0)] * 3},
    'lan': {'front': F(0), 'left': F(1), 'back': [(3, 2)] * 3},
    'andak': {'front': F(0), 'left': [(1, 0), (1, 1), (1, 0)], 'back': [(3, 0)] * 3},
    'joko': {'front': [(0, 0), (0, 2), (0, 0)], 'left': [(1, 1), (1, 2), (1, 1)], 'back': [(3, 0)] * 3},
    'ton': {'cols_x': [0, .25, .5, .75, 1], 'rows_y': [0, .25, .5, .75, 1], 'front': F(0), 'right': F(1), 'back': [(3, 0), (3, 3), (3, 0)]},
}


def cell_figure(comps, x0, y0, x1, y1):
    """Box of the figure in one cell: every blob whose centre is in the cell (close-ups excluded)."""
    cw, ch = x1 - x0, y1 - y0
    inside = [c for c in comps if x0 <= (c[0] + c[2]) / 2 < x1 and y0 <= (c[1] + c[3]) / 2 < y1
              and (c[3] - c[1]) < ch * 1.25 and (c[2] - c[0]) < cw * 1.1]
    if not inside:
        raise ValueError(f'empty cell at {x0},{y0}')
    main = max(inside, key=lambda c: c[4])
    mx, my = (main[2] - main[0]) * 0.15, (main[3] - main[1]) * 0.15
    inside = [c for c in inside if c[4] > main[4] * 0.002 and c[0] < main[2] + mx and c[2] > main[0] - mx and c[1] < main[3] + my and c[3] > main[1] - my]
    big = main[4]
    return [min(c[0] for c in inside), min(c[1] for c in inside), max(c[2] for c in inside), max(c[3] for c in inside), big]


def manual_poses(mask, cfg):
    H, W = mask.shape
    cx = [int(f * W) for f in cfg.get('cols_x', [0, 1/3, 2/3, 1])]
    ry = [int(f * H) for f in cfg.get('rows_y', [0, .25, .5, .75, 1])]
    lab, n = ndimage.label(mask)
    sizes = ndimage.sum(mask, lab, range(1, n + 1))
    comps = [[sl[1].start, sl[0].start, sl[1].stop, sl[0].stop, sizes[i]] for i, sl in enumerate(ndimage.find_objects(lab)) if sizes[i] > 30]
    box = lambda rc: cell_figure(comps, cx[rc[1]], ry[rc[0]], cx[rc[1] + 1], ry[rc[0] + 1])
    poses = [[None] * 3 for _ in range(4)]
    for ri, name in enumerate(('front', 'left', 'right', 'back')):
        if name in cfg:
            poses[ri] = [('box', box(rc)) for rc in cfg[name]]
    for ri, other in ((1, 2), (2, 1)):
        if poses[ri][0] is None:
            poses[ri] = [('flip', p[1]) for p in poses[other]]
    return poses, ['hand-picked cells']

THREE_ROWS = False


def process_sheet(path: str, key: str = ''):
    rgba = key_out(Image.open(path))
    mask = rgba[..., 3] > 128
    H, W = mask.shape
    if key in MANUAL:
        poses, notes = manual_poses(mask, MANUAL[key])
        return pack(rgba, poses), notes
    figs = find_figures(mask)
    if not figs:
        raise ValueError('no figures found')
    big = max(f[4] for f in figs)
    figs = [f for f in figs if f[4] > big * 0.12]
    hs = np.array([f[3] - f[1] for f in figs]); ws = np.array([f[2] - f[0] for f in figs])
    med_h, med_w = float(np.median(hs)), float(np.median(ws))
    notes = []
    good = [f for f in figs if (f[3] - f[1]) < med_h * 1.7 and (f[2] - f[0]) < med_w * 2.0 and (f[3] - f[1]) > med_h * 0.45]
    # a close-up fused to some poses: look for whole figures inside each grid cell it covers
    for f in figs:
        if f in good or (f[3] - f[1]) < med_h * 1.7 and (f[2] - f[0]) < med_w * 2.0:
            continue
        notes.append('close-up removed')
        cw_, ch_ = W / 3, H / 4
        for r in range(4):
            for c in range(3):
                x0, y0, x1, y1 = int(c * cw_), int(r * ch_), int((c + 1) * cw_), int((r + 1) * ch_)
                if x1 <= f[0] or x0 >= f[2] or y1 <= f[1] or y0 >= f[3]:
                    continue
                sub = mask[y0:y1, x0:x1]
                lab, n = ndimage.label(sub)
                for sl in ndimage.find_objects(lab):
                    if sl is None:
                        continue
                    ys, xs = sl
                    if xs.start <= 2 or ys.start <= 2 or xs.stop >= sub.shape[1] - 2 or ys.stop >= sub.shape[0] - 2:
                        continue
                    bh, bw = ys.stop - ys.start, xs.stop - xs.start
                    if med_h * 0.6 < bh < med_h * 1.4 and bw < med_w * 1.6:
                        good.append([x0 + xs.start, y0 + ys.start, x0 + xs.stop, y0 + ys.stop, sub[sl].sum()])
    # rows: split sorted centres at big gaps
    order = sorted(good, key=lambda f: (f[1] + f[3]) / 2)
    groups = [[order[0]]]
    for f in order[1:]:
        prev = groups[-1][-1]
        if (f[1] + f[3]) / 2 - (prev[1] + prev[3]) / 2 > med_h * 0.45:
            groups.append([f])
        else:
            groups[-1].append(f)
    if len(groups) == 4:
        row_index = [0, 1, 2, 3]
    elif len(groups) == 3 and THREE_ROWS:
        row_index = [0, 1, 3]  # front, side, back; the other side is mirrored below
        notes.append('3-row sheet')
    else:  # rows lost to a close-up: place each group by its height on the sheet
        row_index = [min(3, int(((g[0][1] + g[0][3]) / 2) / H * 4)) for g in groups]
    poses = [[None] * 3 for _ in range(4)]
    for g, ri in zip(groups, row_index):
        r = sorted(g, key=lambda f: f[0])
        if len(r) >= 3:
            for ci in range(3):
                poses[ri][ci] = ('box', r[ci])
        else:
            for f in r:
                ci = min(2, int(((f[0] + f[2]) / 2) / W * 3))
                if poses[ri][ci] is None:
                    poses[ri][ci] = ('box', f)
    for ri in range(4):
        have = [p for p in poses[ri] if p]
        for ci in range(3):
            if poses[ri][ci] is None and have:
                poses[ri][ci] = have[0]
                notes.append(f'row{ri + 1} col{ci + 1} copied')
    for ri, other in ((1, 2), (2, 1), (3, 0), (0, 3), (1, 0), (2, 0)):
        for ci in range(3):
            if poses[ri][ci] is None and poses[other][ci]:
                kind, box = poses[other][ci]
                poses[ri][ci] = ('flip' if ri in (1, 2) and other in (1, 2) else kind, box)
                notes.append(f'row{ri + 1} col{ci + 1} from row{other + 1}')
    if any(p is None for r in poses for p in r):
        raise ValueError('could not fill every pose')

    return pack(rgba, poses), notes


def pack(rgba, poses):
    tallest = max(p[1][3] - p[1][1] for r in poses for p in r)
    widest = max(p[1][2] - p[1][0] for r in poses for p in r)
    s = (CELL_H - 2) / tallest
    cw = int(np.ceil(widest * s)) + 4
    img = Image.fromarray(rgba, 'RGBA')
    out = Image.new('RGBA', (cw * 3, CELL_H * 4), (0, 0, 0, 0))
    for ri in range(4):
        for ci in range(3):
            kind, (x0, y0, x1, y1, _) = poses[ri][ci]
            crop = img.crop((x0, y0, x1, y1))
            # keep only pixels of the figure's own blobs (drops bits of neighbours)
            nw, nh = max(1, round((x1 - x0) * s)), max(1, round((y1 - y0) * s))
            crop = crop.resize((nw, nh), Image.LANCZOS)
            if kind == 'flip':
                crop = crop.transpose(Image.FLIP_LEFT_RIGHT)
            out.alpha_composite(crop, (ci * cw + (cw - nw) // 2, ri * CELL_H + CELL_H - 1 - nh))
    a = np.asarray(out).copy()
    a[..., 3] = np.where(a[..., 3] > 110, 255, 0)  # crisp pixel-art edge
    return Image.fromarray(a, 'RGBA')


# Side rows checked by eye (Gemini often draws both sides facing right, or swaps them).
# swap: exchange the left/right rows. L=R: left row = right row mirrored. R=L: the reverse.
FACING = {
    'swap': 'andak ton jalong jimbai',
    'L=R': 'ana awang dila ijat inik juara leman maklong mat mek moknab pakmat ros atuk awok bibik din esah maria moksom nor pahang.engku peguam pemain siti sofea timah',
    'R=L': 'kakyah rinda',
}


def fix_facing(img: Image.Image, key: str) -> Image.Image:
    rule = next((r for r, ks in FACING.items() if key in ks.split()), None)
    if not rule:
        return img
    W, H = img.size
    cw, ch = W // 3, H // 4
    def row(r):
        return [img.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch)) for c in range(3)]
    L, R = row(1), row(2)
    mir = lambda cells: [c.transpose(Image.FLIP_LEFT_RIGHT) for c in cells]
    if rule == 'swap':
        L, R = R, L
    elif rule == 'L=R':
        L = mir(R)
    else:
        R = mir(L)
    out = img.copy()
    for c in range(3):
        out.paste(L[c], (c * cw, ch))
        out.paste(R[c], (c * cw, 2 * ch))
    return out


def process_portrait(path: str) -> Image.Image:
    rgba = key_out(Image.open(path))
    mask = rgba[..., 3] > 128
    ys, xs = np.nonzero(mask)
    img = Image.fromarray(rgba, 'RGBA').crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    side = max(img.size)
    sq = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    sq.alpha_composite(img, ((side - img.width) // 2, side - img.height))
    return sq.resize((256, 256), Image.LANCZOS)


def main():
    only = set(sys.argv[1:])
    report = {}
    for key, (sheet, portrait) in CHARS.items():
        if only and key not in only and key.split('.')[-1] not in only:
            continue
        notes = []
        try:
            sh, notes = process_sheet(os.path.join(SRC, sheet), key)
            fix_facing(sh, key).save(os.path.join(OUT, f'{key}-sheet.png'), optimize=True)
        except Exception as e:  # noqa: BLE001
            notes.append(f'SHEET FAILED: {e}')
        try:
            process_portrait(os.path.join(SRC, portrait)).save(os.path.join(OUT, f'{key}-portrait.png'), optimize=True)
        except Exception as e:  # noqa: BLE001
            notes.append(f'PORTRAIT FAILED: {e}')
        report[key] = notes
        print(f'{key:14s} {"; ".join(notes) or "ok"}')
    keys = sorted(k for k in CHARS)
    have = lambda k, kind: os.path.exists(os.path.join(OUT, f'{k}-{kind}.png'))
    manifest = {'sheets': [k for k in keys if have(k, 'sheet')], 'fronts': [], 'portraits': [k for k in keys if have(k, 'portrait')]}
    with open(os.path.join(OUT, 'manifest.json'), 'w') as f:
        json.dump(manifest, f, indent=1)


if __name__ == '__main__':
    main()
