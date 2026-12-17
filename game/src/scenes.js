/**
 * The three exhibits of the cabinet. Each one is a plain list of shapes (see
 * draw.js) plus the differences that edit it for the right-hand picture. Ids
 * are what differences name, so every shape a difference can touch has its
 * own meaningful id.
 */

// ---------- shared little builders ----------

const star = (id, x, y, r, color = '#f6e7b0') => ({ id, type: 'circle', x, y, r, color });

function sparkles(rng, prefix, count, x0, y0, x1, y1) {
  const out = [];
  for (let i = 0; i < count; i += 1) {
    const x = x0 + rng() * (x1 - x0);
    const y = y0 + rng() * (y1 - y0);
    out.push({ id: `star-${prefix}-${i}`, type: 'circle', x, y, r: rng() < 0.25 ? 2.2 : 1.4, color: rng() < 0.3 ? '#f6d9a0' : '#dfe8ff', alpha: 0.55 + rng() * 0.45 });
  }
  return out;
}

function fish(id, x, y, s, color) {
  return [
    { id: `${id}-tail`, type: 'poly', points: [x + 26 * s, y, x + 42 * s, y - 14 * s, x + 42 * s, y + 14 * s], color },
    { id: `${id}-body`, type: 'ellipse', x, y, rx: 28 * s, ry: 15 * s, color },
    { id: `${id}-fin`, type: 'poly', points: [x - 4 * s, y - 12 * s, x + 8 * s, y - 22 * s, x + 12 * s, y - 10 * s], color },
    { id: `${id}-eye`, type: 'circle', x: x - 13 * s, y: y - 3 * s, r: 2.6 * s, color: '#201a14' },
    { id: `${id}-stripe`, type: 'ellipse', x: x + 4 * s, y, rx: 5 * s, ry: 11 * s, color: '#ffffff', alpha: 0.28 },
  ];
}

// ---------- exhibit 1: bakery at dawn ----------

function bakery() {
  return [
    { id: 'wall', type: 'rect', x: 0, y: 0, w: 600, h: 430, color: '#efdcb6' },
    { id: 'wall-glow', type: 'circle', x: 300, y: 130, r: 210, color: '#f7e9c6', alpha: 0.55 },
    { id: 'wainscot', type: 'rect', x: 0, y: 252, w: 600, h: 96, color: '#e0c49a' },
    { id: 'wainscot-line', type: 'rect', x: 0, y: 252, w: 600, h: 4, color: '#c9a877' },
    { id: 'floor', type: 'rect', x: 0, y: 348, w: 600, h: 82, color: '#a9764a' },
    { id: 'floor-line-1', type: 'line', x1: 0, y1: 374, x2: 600, y2: 374, stroke: '#8f5f38', lineWidth: 3 },
    { id: 'floor-line-2', type: 'line', x1: 0, y1: 404, x2: 600, y2: 404, stroke: '#8f5f38', lineWidth: 3 },

    { id: 'window-frame', type: 'roundrect', x: 36, y: 34, w: 196, h: 156, radius: 12, color: '#7a5230' },
    { id: 'window-sky', type: 'roundrect', x: 44, y: 42, w: 180, h: 140, radius: 8, color: '#ffe3a8' },
    { id: 'window-sun', type: 'circle', x: 168, y: 92, r: 27, color: '#ffb347' },
    { id: 'window-hill', type: 'ellipse', x: 110, y: 182, rx: 110, ry: 40, color: '#e8b96a' },
    { id: 'window-mullion-v', type: 'rect', x: 130, y: 42, w: 8, h: 140, color: '#7a5230' },
    { id: 'window-mullion-h', type: 'rect', x: 44, y: 108, w: 180, h: 8, color: '#7a5230' },
    { id: 'window-sill', type:  'rect', x: 28, y: 190, w: 212, h: 12, color: '#5e3c22' },

    { id: 'shelf-plank', type: 'rect', x: 330, y: 100, w: 234, h: 10, color: '#6b4526' },
    { id: 'shelf-bracket-l', type: 'poly', points: [344, 110, 344, 134, 366, 110], color: '#6b4526' },
    { id: 'shelf-bracket-r', type: 'poly', points: [550, 110, 550, 134, 528, 110], color: '#6b4526' },
    { id: 'loaf-round', type: 'roundrect', x: 348, y: 64, w: 72, h: 36, radius: 17, color: '#c98a4b' },
    { id: 'loaf-round-score-1', type: 'line', x1: 362, y1: 78, x2: 378, y2: 72, stroke: '#a26a32', lineWidth: 3 },
    { id: 'loaf-round-score-2', type: 'line', x1: 384, y1: 76, x2: 400, y2: 70, stroke: '#a26a32', lineWidth: 3 },
    { id: 'loaf-long', type: 'roundrect', x: 434, y: 68, w: 62, h: 32, radius: 14, color: '#b57a3f' },
    { id: 'jar', type: 'roundrect', x: 512, y: 58, w: 36, h: 42, radius: 7, color: '#dcebe4' },
    { id: 'jar-lid', type: 'rect', x: 510, y: 50, w: 40, h: 10, radius: 3, color: '#8a5a34' },
    { id: 'jar-label', type: 'rect', x: 518, y: 72, w: 24, h: 14, color: '#e8c98a' },

    { id: 'lamp-cord', type: 'line', x1: 280, y1: 0, x2: 280, y2: 88, stroke: '#3a2c1c', lineWidth: 3 },
    { id: 'lamp-shade', type: 'poly', points: [244, 128, 316, 128, 300, 88, 260, 88], color: '#3f6b5a' },
    { id: 'lamp-shade-trim', type: 'rect', x: 242, y: 124, w: 76, h: 6, color: '#2c4c40' },
    { id: 'lamp-glow', type: 'circle', x: 280, y: 150, r: 52, color: '#ffe9a8', alpha: 0.28 },
    { id: 'lamp-bulb', type: 'circle', x: 280, y: 138, r: 10, color: '#ffe9a8' },

    { id: 'counter-top', type: 'roundrect', x: 0, y: 300, w: 600, h: 26, radius: 6, color: '#7a4e2c' },
    { id: 'counter-front', type: 'rect', x: 0, y: 326, w: 600, h: 104, color: '#8a5a34' },
    { id: 'counter-panel-1', type: 'roundrect', x: 40, y: 344, w: 150, h: 62, radius: 8, stroke: '#6b4326', lineWidth: 4, color: null },
    { id: 'counter-panel-2', type: 'roundrect', x: 230, y: 344, w: 150, h: 62, radius: 8, stroke: '#6b4326', lineWidth: 4, color: null },

    { id: 'saucer', type: 'ellipse', x: 104, y: 300, rx: 36, ry: 9, color: '#e8e0d0' },
    { id: 'cup', type: 'roundrect', x: 80, y: 262, w: 48, h: 38, radius: 9, color: '#fdf8ee' },
    { id: 'cup-band', type: 'rect', x: 80, y: 276, w: 48, h: 6, color: '#d9a44a' },
    { id: 'cup-handle', type: 'arc', x: 128, y: 280, r: 13, start: -Math.PI / 2, end: Math.PI / 2, stroke: '#fdf8ee', lineWidth: 6, color: null },
    { id: 'steam-1', type: 'arc', x: 96, y: 246, r: 8, start: Math.PI * 0.2, end: Math.PI * 0.9, stroke: '#cbb79c', lineWidth: 3, color: null },
    { id: 'steam-2', type: 'arc', x: 112, y: 240, r: 8, start: Math.PI * 0.2, end: Math.PI * 0.9, stroke: '#cbb79c', lineWidth: 3, color: null },

    { id: 'cat-body', type: 'ellipse', x: 470, y: 288, rx: 42, ry: 22, color: '#c97b3c' },
    { id: 'cat-head', type: 'circle', x: 504, y: 262, r: 22, color: '#c97b3c' },
    { id: 'cat-ear-l', type: 'poly', points: [490, 246, 494, 228, 504, 244], color: '#c97b3c' },
    { id: 'cat-ear-r', type: 'poly', points: [514, 244, 522, 228, 526, 248], color: '#c97b3c' },
    { id: 'cat-eye-l', type: 'circle', x: 497, y: 260, r: 2.6, color: '#201a14' },
    { id: 'cat-eye-r', type: 'circle', x: 511, y: 260, r: 2.6, color: '#201a14' },
    { id: 'cat-nose', type: 'poly', points: [502, 268, 506, 268, 504, 271], color: '#8a3a2a' },
    { id: 'cat-tail', type: 'arc', x: 432, y: 272, r: 18, start: Math.PI * 0.55, end: Math.PI * 1.45, stroke: '#c97b3c', lineWidth: 9, color: null },
    { id: 'cat-stripe-1', type: 'line', x1: 458, y1: 276, x2: 466, y2: 288, stroke: '#a8622c', lineWidth: 4 },
    { id: 'cat-stripe-2', type: 'line', x1: 470, y1: 272, x2: 478, y2: 286, stroke: '#a8622c', lineWidth: 4 },

    { id: 'plant-pot', type: 'poly', points: [48, 258, 92, 258, 86, 298, 54, 298], color: '#b45f3a' },
    { id: 'plant-pot-rim', type: 'rect', x: 44, y: 252, w: 52, h: 10, radius: 3, color: '#9a4c2c' },
    { id: 'plant-leaf-1', type: 'ellipse', x: 56, y: 234, rx: 9, ry: 20, rotate: -0.5, color: '#4f8a52' },
    { id: 'plant-leaf-2', type: 'ellipse', x: 72, y: 226, rx: 9, ry: 24, rotate: -0.1, color: '#5d9a5e' },
    { id: 'plant-leaf-3', type: 'ellipse', x: 88, y: 236, rx: 9, ry: 18, rotate: 0.5, color: '#4f8a52' },

    { id: 'cake-stand-stem', type: 'rect', x: 238, y: 276, w: 8, h: 24, color: '#c9a24a' },
    { id: 'cake-stand-base', type: 'ellipse', x: 242, y: 300, rx: 30, ry: 7, color: '#c9a24a' },
    { id: 'cake-stand-plate', type: 'ellipse', x: 242, y: 274, rx: 44, ry: 9, color: '#d9b45e' },
    { id: 'cake', type: 'roundrect', x: 208, y: 238, w: 68, h: 36, radius: 8, color: '#f2d8c0' },
    { id: 'cake-frosting', type: 'roundrect', x: 208, y: 232, w: 68, h: 14, radius: 7, color: '#f8b7c8' },
    { id: 'cake-cherry', type: 'circle', x: 242, y: 228, r: 6, color: '#c93a3a' },
    { id: 'cake-candle', type: 'rect', x: 240, y: 216, w: 4, h: 12, color: '#8a6ad0' },

    { id: 'mouse', type: 'ellipse', x: 360, y: 370, rx: 16, ry: 9, color: '#9a9a9a' },
    { id: 'mouse-head', type: 'circle', x: 374, y: 364, r: 7, color: '#9a9a9a' },
    { id: 'mouse-ear', type: 'circle', x: 372, y: 356, r: 4, color: '#c9a9a9' },
    { id: 'mouse-tail', type: 'arc', x: 344, y: 368, r: 8, start: Math.PI * 0.4, end: Math.PI * 1.2, stroke: '#8a8a8a', lineWidth: 2, color: null },
  ];
}

const bakeryDiffs = [
  { op: 'move', id: 'window-sun', dx: -22, dy: 10, ids: ['window-sun'] },
  { op: 'color', id: 'lamp-shade', color: '#b0562f', ids: ['lamp-shade'] },
  { op: 'remove', id: 'cat-tail', ids: ['cat-tail'] },
  { op: 'color', id: 'jar-lid', color: '#4a7a9a', ids: ['jar-lid'] },
  { op: 'remove', id: 'steam-2', ids: ['steam-2'] },
  { op: 'color', id: 'cake-cherry', color: '#6a9a3a', ids: ['cake-cherry'] },
];

// ---------- exhibit 2: the lantern reef ----------

function reef() {
  const items = [
    { id: 'water', type: 'rect', x: 0, y: 0, w: 600, h: 430, color: '#0e4a5c' },
    { id: 'water-deep', type: 'rect', x: 0, y: 250, w: 600, h: 180, color: '#125568' },
    { id: 'ray-1', type: 'poly', points: [120, 0, 200, 0, 300, 430, 180, 430], color: '#bfe8e0', alpha: 0.06 },
    { id: 'ray-2', type: 'poly', points: [360, 0, 420, 0, 480, 430, 400, 430], color: '#bfe8e0', alpha: 0.05 },
    { id: 'sand', type: 'roundrect', x: -20, y: 356, w: 640, h: 100, radius: 30, color: '#d9c48a' },
    { id: 'sand-shadow', type: 'ellipse', x: 300, y: 400, rx: 320, ry: 40, color: '#c4ae72', alpha: 0.6 },
    { id: 'rock', type: 'ellipse', x: 500, y: 368, rx: 66, ry: 24, color: '#3f5568' },
    { id: 'rock-2', type: 'ellipse', x: 470, y: 378, rx: 30, ry: 14, color: '#4d657a' },

    { id: 'coral-a', type: 'poly', points: [60, 366, 76, 300, 88, 366], color: '#e0607a' },
    { id: 'coral-a2', type: 'poly', points: [40, 366, 52, 320, 66, 366], color: '#e0607a' },
    { id: 'coral-a3', type: 'poly', points: [84, 366, 96, 322, 108, 366], color: '#e8798f' },
    { id: 'coral-b', type: 'poly', points: [150, 372, 166, 296, 176, 330, 190, 372], color: '#f0a050' },
    { id: 'coral-b2', type: 'poly', points: [176, 372, 190, 322, 204, 372], color: '#f6b46a' },
    { id: 'coral-c', type: 'poly', points: [300, 372, 312, 322, 320, 352, 330, 372], color: '#8f6ad0' },
    { id: 'coral-c2', type: 'poly', points: [324, 372, 338, 334, 350, 372], color: '#a583e0' },

    { id: 'weed-1', type: 'poly', points: [226, 372, 234, 300, 242, 340, 250, 372], color: '#3f8a5c' },
    { id: 'weed-2', type: 'poly', points: [252, 372, 260, 316, 268, 348, 276, 372], color: '#4f9a6a' },
    { id: 'weed-3', type: 'poly', points: [400, 372, 406, 330, 412, 352, 418, 372], color: '#3f8a5c' },

    { id: 'chest-body', type: 'roundrect', x: 430, y: 316, w: 96, h: 52, radius: 6, color: '#7a4a2a' },
    { id: 'chest-lid', type: 'arc', x: 478, y: 318, r: 48, start: Math.PI, end: Math.PI * 2, color: '#8f5a33' },
    { id: 'chest-band', type: 'rect', x: 470, y: 316, w: 16, h: 52, color: '#c9a24a' },
    { id: 'chest-lock', type: 'roundrect', x: 470, y: 330, w: 16, h: 16, radius: 3, color: '#e8c96a' },
    { id: 'chest-key', type: 'circle', x: 478, y: 337, r: 3, color: '#7a4a2a' },

    { id: 'starfish', type: 'poly', points: [380, 396, 386, 384, 392, 396, 404, 396, 394, 404, 397, 416, 386, 410, 375, 416, 378, 404, 368, 396], color: '#e8a050' },
    { id: 'starfish-2', type: 'circle', x: 390, y: 400, r: 3, color: '#c97f33' },

    { id: 'jelly-dome', type: 'arc', x: 520, y: 96, r: 30, start: Math.PI, end: Math.PI * 2, color: '#e79ad0', alpha: 0.9 },
    { id: 'jelly-dome-2', type: 'arc', x: 520, y: 96, r: 18, start: Math.PI, end: Math.PI * 2, color: '#f2b8de', alpha: 0.8 },
    { id: 'jelly-tent-1', type: 'line', x1: 506, y1: 98, x2: 500, y2: 138, stroke: '#e79ad0', lineWidth: 3 },
    { id: 'jelly-tent-2', type: 'line', x1: 514, y1: 100, x2: 512, y2: 146, stroke: '#e79ad0', lineWidth: 3 },
    { id: 'jelly-tent-3', type: 'line', x1: 522, y1: 100, x2: 526, y2: 142, stroke: '#e79ad0', lineWidth: 3 },
    { id: 'jelly-tent-4', type: 'line', x1: 530, y1: 98, x2: 536, y2: 134, stroke: '#e79ad0', lineWidth: 3 },

    ...fish('fish-1', 150, 120, 1.0, '#f2c14e'),
    ...fish('fish-2', 420, 90, 0.9, '#e0603f'),
    ...fish('fish-3', 330, 190, 0.8, '#7fd1e0'),
    ...fish('fish-4', 500, 220, 0.7, '#c9e06a'),

    { id: 'bubble-1', type: 'circle', x: 250, y: 90, r: 6, stroke: '#bfe8f0', lineWidth: 2, color: null },
    { id: 'bubble-2', type: 'circle', x: 264, y: 70, r: 4, stroke: '#bfe8f0', lineWidth: 2, color: null },
    { id: 'bubble-3', type: 'circle', x: 244, y: 58, r: 3, stroke: '#bfe8f0', lineWidth: 2, color: null },
    { id: 'bubble-4', type: 'circle', x: 262, y: 108, r: 3, stroke: '#bfe8f0', lineWidth: 2, color: null },

    { id: 'lamp-1', type: 'circle', x: 80, y: 60, r: 8, color: '#ffe9a8', shadow: '#ffe9a8', shadowBlur: 18 },
    { id: 'lamp-2', type: 'circle', x: 110, y: 48, r: 5, color: '#ffe9a8', shadow: '#ffe9a8', shadowBlur: 14 },
  ];
  return items;
}

const reefDiffs = [
  { ops: ['fish-2-body', 'fish-2-tail', 'fish-2-fin'].map((id) => ({ op: 'color', id, color: '#7a4ae0' })), ids: ['fish-2-body', 'fish-2-tail', 'fish-2-fin'] },
  { op: 'remove', id: 'weed-3', ids: ['weed-3'] },
  { op: 'scale', id: 'chest-lock', factor: 0.55, ids: ['chest-lock'] },
  { op: 'move', id: 'starfish', dx: 18, dy: -10, ids: ['starfish'] },
  { op: 'remove', id: 'jelly-tent-3', ids: ['jelly-tent-3'] },
  { op: 'color', id: 'coral-c', color: '#e05a5a', ids: ['coral-c'] },
  { ops: ['fish-4-body', 'fish-4-tail', 'fish-4-fin', 'fish-4-eye', 'fish-4-stripe'].map((id) => ({ op: 'remove', id })), ids: ['fish-4-body', 'fish-4-tail', 'fish-4-fin', 'fish-4-eye', 'fish-4-stripe'] },
  { op: 'remove', id: 'bubble-4', ids: ['bubble-4'] },
];

// ---------- exhibit 3: observatory nocturne ----------

function observatory(rng) {
  return [
    { id: 'sky', type: 'rect', x: 0, y: 0, w: 600, h: 430, color: '#1a2440' },
    { id: 'sky-band', type: 'ellipse', x: 300, y: 140, rx: 340, ry: 120, color: '#23305c', alpha: 0.7 },
    ...sparkles(rng, 'sky', 26, 0, 0, 600, 280),
    { id: 'moon-glow', type: 'circle', x: 470, y: 92, r: 64, color: '#f4ecc8', alpha: 0.16 },
    { id: 'moon', type: 'circle', x: 470, y: 92, r: 42, color: '#f4ecc8' },
    { id: 'moon-crater-1', type: 'circle', x: 458, y: 84, r: 8, color: '#ddd3a8' },
    { id: 'moon-crater-2', type: 'circle', x: 482, y: 104, r: 6, color: '#ddd3a8' },
    { id: 'moon-crater-3', type: 'circle', x: 478, y: 74, r: 4, color: '#ddd3a8' },

    { id: 'planet', type: 'circle', x: 120, y: 80, r: 30, color: '#d08a5a' },
    { id: 'planet-band', type: 'ellipse', x: 120, y: 80, rx: 30, ry: 9, color: '#b06a3f', alpha: 0.8 },
    { id: 'planet-ring', type: 'ellipse', x: 120, y: 82, rx: 48, ry: 12, stroke: '#e8c98a', lineWidth: 3, color: null },

    { id: 'hill', type: 'ellipse', x: 300, y: 480, rx: 420, ry: 140, color: '#26304a' },
    { id: 'dome', type: 'arc', x: -20, y: 330, r: 130, start: Math.PI, end: Math.PI * 2, color: '#2c3a5c' },
    { id: 'dome-slit', type: 'rect', x: 92, y: 180, w: 12, h: 80, color: '#141c30', alpha: 0.9 },
    { id: 'dome-base', type: 'rect', x: -140, y: 320, w: 250, h: 26, color: '#22304c' },

    { id: 'telescope-leg-1', type: 'line', x1: 300, y1: 300, x2: 268, y2: 400, stroke: '#8a6a42', lineWidth: 7 },
    { id: 'telescope-leg-2', type: 'line', x1: 300, y1: 300, x2: 336, y2: 400, stroke: '#8a6a42', lineWidth: 7 },
    { id: 'telescope-leg-3', type: 'line', x1: 300, y1: 306, x2: 300, y2: 396, stroke: '#6b5232', lineWidth: 6 },
    { id: 'telescope-tube', type: 'poly', points: [272, 282, 300, 258, 372, 178, 350, 158], color: '#c9a24a' },
    { id: 'telescope-tube-dark', type: 'poly', points: [292, 266, 310, 250, 362, 190, 350, 180], color: '#8a6a32' },
    { id: 'telescope-lens', type: 'ellipse', x: 362, y: 168, rx: 14, ry: 20, rotate: -0.75, color: '#bfe0e8' },
    { id: 'telescope-lens-glint', type: 'circle', x: 366, y: 162, r: 4, color: '#ffffff', alpha: 0.8 },
    { id: 'telescope-knob', type: 'circle', x: 296, y: 280, r: 6, color: '#6b5232' },

    { id: 'rocket-body', type: 'poly', points: [520, 300, 540, 340, 540, 388, 500, 388, 500, 340], color: '#e8e0d0' },
    { id: 'rocket-nose', type: 'poly', points: [520, 300, 540, 340, 500, 340], color: '#e0603f' },
    { id: 'rocket-window', type: 'circle', x: 520, y: 356, r: 10, color: '#7fd1e0' },
    { id: 'rocket-fin-l', type: 'poly', points: [500, 388, 482, 404, 500, 368], color: '#e0603f' },
    { id: 'rocket-fin-r', type: 'poly', points: [540, 388, 558, 404, 540, 368], color: '#e0603f' },
    { id: 'rocket-flame', type: 'poly', points: [508, 390, 520, 418, 532, 390], color: '#ffb347' },
    { id: 'rocket-flame-core', type: 'poly', points: [513, 390, 520, 408, 527, 390], color: '#ffe9a8' },

    { id: 'comet-core', type: 'circle', x: 410, y: 60, r: 7, color: '#e8f0ff' },
    { id: 'comet-tail', type: 'poly', points: [410, 60, 460, 42, 452, 58, 470, 66, 412, 68], color: '#bfd0ff', alpha: 0.35 },

    { id: 'desk', type: 'rect', x: 60, y: 396, w: 480, h: 34, color: '#4a3a2a' },
    { id: 'desk-leg-l', type: 'rect', x: 80, y: 430, w: 14, h: 0, color: '#3a2c1c' },
    { id: 'book-1', type: 'roundrect', x: 120, y: 372, w: 70, h: 14, radius: 3, color: '#8a4a4a' },
    { id: 'book-2', type: 'roundrect', x: 128, y: 360, w: 58, h: 12, radius: 3, color: '#4a6a8a' },
    { id: 'book-3', type: 'roundrect', x: 134, y: 350, w: 46, h: 10, radius: 3, color: '#6a8a4a' },
    { id: 'mug', type: 'roundrect', x: 210, y: 366, w: 30, h: 30, radius: 6, color: '#d9c9a8' },
    { id: 'mug-handle', type: 'arc', x: 242, y: 380, r: 9, start: -Math.PI / 2, end: Math.PI / 2, stroke: '#d9c9a8', lineWidth: 5, color: null },
    { id: 'mug-steam', type: 'arc', x: 222, y: 352, r: 7, start: Math.PI * 0.2, end: Math.PI * 0.9, stroke: '#cbb79c', lineWidth: 2.5, color: null },

    { id: 'lantern-frame', type: 'roundrect', x: 330, y: 330, w: 40, h: 52, radius: 6, stroke: '#c9a24a', lineWidth: 3, color: null },
    { id: 'lantern-glow', type: 'circle', x: 350, y: 356, r: 46, color: '#ffe9a8', alpha: 0.18 },
    { id: 'lantern-flame', type: 'circle', x: 350, y: 356, r: 9, color: '#ffe9a8' },
    { id: 'lantern-top', type: 'poly', points: [336, 330, 364, 330, 350, 314], color: '#c9a24a' },

    { id: 'cat-body', type: 'ellipse', x: 120, y: 330, rx: 30, ry: 16, color: '#2c2c34' },
    { id: 'cat-head', type: 'circle', x: 94, y: 312, r: 15, color: '#2c2c34' },
    { id: 'cat-ear-l', type: 'poly', points: [84, 302, 86, 290, 92, 300], color: '#2c2c34' },
    { id: 'cat-ear-r', type: 'poly', points: [96, 300, 102, 289, 104, 302], color: '#2c2c34' },
    { id: 'cat-eye-l', type: 'circle', x: 89, y: 311, r: 2.2, color: '#e8c96a' },
    { id: 'cat-eye-r', type: 'circle', x: 99, y: 311, r: 2.2, color: '#e8c96a' },
    { id: 'cat-tail', type: 'arc', x: 150, y: 320, r: 16, start: Math.PI * 0.5, end: Math.PI * 1.6, stroke: '#2c2c34', lineWidth: 7, color: null },
  ];
}

const observatoryDiffs = [
  { op: 'remove', id: 'moon-crater-3', ids: ['moon-crater-3'] },
  { op: 'stroke', id: 'planet-ring', stroke: '#e0603f', ids: ['planet-ring'] },
  { op: 'color', id: 'rocket-window', color: '#e8a050', ids: ['rocket-window'] },
  { op: 'remove', id: 'book-3', ids: ['book-3'] },
  { op: 'scale', id: 'telescope-lens', factor: 0.55, ids: ['telescope-lens'] },
  { op: 'move', id: 'cat-tail', dx: 14, dy: -22, ids: ['cat-tail'] },
  { op: 'remove', id: 'star-sky-7', ids: ['star-sky-7'] },
  { op: 'color', id: 'lantern-flame', color: '#7fe0d0', ids: ['lantern-flame'] },
  { op: 'remove', id: 'comet-tail', ids: ['comet-tail'] },
  { op: 'add', item: { id: 'extra-star', type: 'circle', x: 206, y: 58, r: 3, color: '#f6e7b0' }, ids: ['extra-star'] },
];

// ---------- the cabinet ----------

export const EXHIBITS = [
  {
    id: 'bakery',
    name: 'Bakery at Dawn',
    blurb: 'A warm counter, a sleeping cat and a window full of morning.',
    build: bakery,
    diffs: bakeryDiffs,
  },
  {
    id: 'reef',
    name: 'The Lantern Reef',
    blurb: 'Late light under water: fish, coral and a chest nobody locked.',
    build: reef,
    diffs: reefDiffs,
  },
  {
    id: 'observatory',
    name: 'Observatory Nocturne',
    blurb: 'A telescope, a cat and the whole sky keeping its own company.',
    build: observatory,
    diffs: observatoryDiffs,
  },
];
