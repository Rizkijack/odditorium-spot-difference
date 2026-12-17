/**
 * The picture language of the cabinet: a scene is a list of plain shape
 * records, and each record draws itself with a fill, an optional outline and
 * an alpha. drawItem returns the record's bounding box in panel pixels, which
 * the hit tester uses to decide whether a click landed on a difference.
 */

function padBox(box, pad) {
  return { x: box.x - pad, y: box.y - pad, w: box.w + pad * 2, h: box.h + pad * 2 };
}

function pointsBox(points) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (let i = 0; i < points.length; i += 2) {
    minX = Math.min(minX, points[i]);
    maxX = Math.max(maxX, points[i]);
    minY = Math.min(minY, points[i + 1]);
    maxY = Math.max(maxY, points[i + 1]);
  }
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

/** Draw one shape record and return its bounding box. */
export function drawItem(ctx, item) {
  const { type } = item;
  ctx.save();
  ctx.globalAlpha = item.alpha ?? 1;
  const fill = item.color ?? null;
  const stroke = item.stroke ?? null;
  if (fill) ctx.fillStyle = fill;
  if (stroke) ctx.strokeStyle = stroke;
  ctx.lineWidth = item.lineWidth ?? 2;
  if (item.lineCap) ctx.lineCap = item.lineCap;
  if (item.shadow) {
    ctx.shadowColor = item.shadow;
    ctx.shadowBlur = item.shadowBlur ?? 12;
  }

  let box = { x: 0, y: 0, w: 0, h: 0 };
  switch (type) {
    case 'rect': {
      box = { x: item.x, y: item.y, w: item.w, h: item.h };
      if (fill) ctx.fillRect(item.x, item.y, item.w, item.h);
      if (stroke) ctx.strokeRect(item.x, item.y, item.w, item.h);
      break;
    }
    case 'roundrect': {
      const r = Math.min(item.radius ?? 8, item.w / 2, item.h / 2);
      box = { x: item.x, y: item.y, w: item.w, h: item.h };
      ctx.beginPath();
      ctx.roundRect(item.x, item.y, item.w, item.h, r);
      if (fill) ctx.fill();
      if (stroke) ctx.stroke();
      break;
    }
    case 'circle': {
      box = { x: item.x - item.r, y: item.y - item.r, w: item.r * 2, h: item.r * 2 };
      ctx.beginPath();
      ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2);
      if (fill) ctx.fill();
      if (stroke) ctx.stroke();
      break;
    }
    case 'ellipse': {
      box = { x: item.x - item.rx, y: item.y - item.ry, w: item.rx * 2, h: item.ry * 2 };
      ctx.beginPath();
      ctx.ellipse(item.x, item.y, item.rx, item.ry, item.rotate ?? 0, 0, Math.PI * 2);
      if (fill) ctx.fill();
      if (stroke) ctx.stroke();
      break;
    }
    case 'arc': {
      const r = item.r;
      box = padBox({ x: item.x - r, y: item.y - r, w: r * 2, h: r * 2 }, 1);
      ctx.beginPath();
      ctx.arc(item.x, item.y, r, item.start ?? 0, item.end ?? Math.PI * 2);
      if (fill) ctx.fill();
      if (stroke) ctx.stroke();
      break;
    }
    case 'poly': {
      box = pointsBox(item.points);
      ctx.beginPath();
      for (let i = 0; i < item.points.length; i += 2) {
        const px = item.points[i];
        const py = item.points[i + 1];
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      if (item.closed !== false) ctx.closePath();
      if (fill) ctx.fill();
      if (stroke) ctx.stroke();
      break;
    }
    case 'line': {
      box = padBox(pointsBox([item.x1, item.y1, item.x2, item.y2]), ctx.lineWidth);
      ctx.beginPath();
      ctx.moveTo(item.x1, item.y1);
      ctx.lineTo(item.x2, item.y2);
      ctx.stroke();
      break;
    }
    case 'text': {
      const font = item.font ?? '16px Georgia';
      ctx.font = font;
      ctx.textAlign = item.align ?? 'left';
      ctx.textBaseline = item.baseline ?? 'alphabetic';
      const m = ctx.measureText(item.text);
      const size = Number((font.match(/(\d+(?:\.\d+)?)px/) ?? [])[1] ?? 16);
      const x = item.align === 'center' ? item.x - m.width / 2 : item.align === 'right' ? item.x - m.width : item.x;
      const y = item.baseline === 'middle' ? item.y - size / 2 : item.baseline === 'top' ? item.y : item.y - size * 0.8;
      box = { x, y, w: m.width, h: size };
      if (fill) ctx.fillText(item.text, item.x, item.y);
      break;
    }
    default:
      break;
  }
  ctx.restore();
  return box;
}

/** Union of two boxes. */
export function unionBox(a, b) {
  if (!a) return b;
  if (!b) return a;
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  const r = Math.max(a.x + a.w, b.x + b.w);
  const d = Math.max(a.y + a.h, b.y + b.h);
  return { x, y, w: r - x, h: d - y };
}

/**
 * The bounding box of one shape record without drawing it: the hit tester
 * needs the same boxes as the renderer, before anything is on screen.
 * Text is measured with an estimate (the exact width needs a canvas), which
 * is plenty for a click region.
 */
export function computeBox(item) {
  switch (item.type) {
    case 'rect':
    case 'roundrect':
      return { x: item.x, y: item.y, w: item.w, h: item.h };
    case 'circle':
      return { x: item.x - item.r, y: item.y - item.r, w: item.r * 2, h: item.r * 2 };
    case 'ellipse':
      return { x: item.x - item.rx, y: item.y - item.ry, w: item.rx * 2, h: item.ry * 2 };
    case 'arc':
      return { x: item.x - item.r, y: item.y - item.r, w: item.r * 2, h: item.r * 2 };
    case 'poly':
      return pointsBox(item.points);
    case 'line':
      return pointsBox([item.x1, item.y1, item.x2, item.y2]);
    case 'text': {
      const size = Number((String(item.font ?? '16px').match(/(\d+(?:\.\d+)?)px/) ?? [])[1] ?? 16);
      const w = String(item.text).length * size * 0.55;
      return { x: item.x, y: item.y - size, w, h: size };
    }
    default:
      return { x: 0, y: 0, w: 0, h: 0 };
  }
}

/** Every id's box for a whole scene, without drawing it. */
export function measureScene(items) {
  const boxes = new Map();
  for (const item of items) {
    const box = computeBox(item);
    boxes.set(item.id, boxes.has(item.id) ? unionBox(boxes.get(item.id), box) : box);
  }
  return boxes;
}

/** Draw every record of `items` and return a map id -> bounding box. */
export function drawScene(ctx, items) {
  const boxes = new Map();
  for (const item of items) {
    const box = drawItem(ctx, item);
    boxes.set(item.id, boxes.has(item.id) ? unionBox(boxes.get(item.id), box) : box);
  }
  return boxes;
}
