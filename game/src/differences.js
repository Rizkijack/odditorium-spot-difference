/**
 * Differences are small edits of the original scene, applied to a copy of it
 * for the right-hand picture: a colour turned, an object taken away or moved,
 * one grown or shrunk, one only the copy has. Each edit carries the ids of the
 * shapes it touches, so the game can turn a find into a marker on both panels.
 */

function shiftItem(item, dx, dy) {
  if (item.points) {
    for (let i = 0; i < item.points.length; i += 2) {
      item.points[i] += dx;
      item.points[i + 1] += dy;
    }
  }
  if (item.x !== undefined) item.x += dx;
  if (item.y !== undefined) item.y += dy;
  if (item.x1 !== undefined) item.x1 += dx;
  if (item.y1 !== undefined) item.y1 += dy;
  if (item.x2 !== undefined) item.x2 += dx;
  if (item.y2 !== undefined) item.y2 += dy;
}

function scaleItem(item, factor) {
  const grow = (v) => v * factor;
  if (item.points) {
    let cx = 0, cy = 0;
    const n = item.points.length / 2;
    for (let i = 0; i < item.points.length; i += 2) { cx += item.points[i]; cy += item.points[i + 1]; }
    cx /= n; cy /= n;
    for (let i = 0; i < item.points.length; i += 2) {
      item.points[i] = cx + (item.points[i] - cx) * factor;
      item.points[i + 1] = cy + (item.points[i + 1] - cy) * factor;
    }
  }
  for (const k of ['x', 'y', 'x1', 'y1', 'x2', 'y2']) {
    if (item[k] !== undefined) item[k] *= 1; // anchors stay put
  }
  for (const k of ['w', 'h', 'r', 'rx', 'ry', 'lineWidth']) {
    if (item[k] !== undefined) item[k] = grow(item[k]);
  }
}

/** Apply one difference to `items` (already a copy of the original). */
export function applyDifference(items, diff) {
  const byId = new Map(items.map((item) => [item.id, item]));
  switch (diff.op) {
    case 'color': {
      const item = byId.get(diff.id);
      if (item) item.color = diff.color;
      break;
    }
    case 'stroke': {
      const item = byId.get(diff.id);
      if (item) item.stroke = diff.stroke;
      break;
    }
    case 'remove': {
      const at = items.findIndex((item) => item.id === diff.id);
      if (at >= 0) items.splice(at, 1);
      break;
    }
    case 'move': {
      const item = byId.get(diff.id);
      if (item) shiftItem(item, diff.dx, diff.dy);
      break;
    }
    case 'scale': {
      const item = byId.get(diff.id);
      if (item) scaleItem(item, diff.factor);
      break;
    }
    case 'add': {
      items.push(structuredClone(diff.item));
      break;
    }
    default:
      break;
  }
  return items;
}

/**
 * The right-hand scene: the original items with every difference applied.
 * A difference is one visible change and may take several edits to make it
 * (a whole fish recoloured, an object taken away with every part of it):
 * `diff.ops` holds them, and a plain difference without it is one edit.
 * The original list is left untouched.
 */
export function applyDifferences(items, diffs) {
  const copy = structuredClone(items);
  for (const diff of diffs) {
    for (const op of diff.ops ?? [diff]) applyDifference(copy, op);
  }
  return copy;
}
