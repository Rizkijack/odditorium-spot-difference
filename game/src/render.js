/**
 * Painting the two frames: the exhibit's shapes, then the layer the player
 * adds while playing: a numbered ring on every difference found, a pulsing
 * ring for a hint, a quick ring where a click landed. Both panels get the
 * same decorations at the same coordinates, since the pictures differ only
 * by the differences.
 */
import { PANEL, RULES } from './config.js';
import { drawScene } from './draw.js';

function centre(box) {
  return { x: box.x + box.w / 2, y: box.y + box.h / 2 };
}

/** A soft vignette so each picture sits inside its frame. */
function vignette(ctx) {
  const g = ctx.createRadialGradient(
    PANEL.width / 2, PANEL.height / 2, PANEL.height * 0.35,
    PANEL.width / 2, PANEL.height / 2, PANEL.width * 0.72,
  );
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL.width, PANEL.height);
}

/** Draw one panel of the exhibit. */
export function renderPanel(ctx, items) {
  ctx.clearRect(0, 0, PANEL.width, PANEL.height);
  ctx.fillStyle = '#0d0b08';
  ctx.fillRect(0, 0, PANEL.width, PANEL.height);
  drawScene(ctx, items);
  vignette(ctx);
}

/** A numbered gold ring on a found difference. */
function marker(ctx, box, number) {
  const { x, y } = centre(box);
  const r = RULES.markerRadius;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(232, 181, 69, 0.16)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#e8b545';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + r * 0.72, y - r * 0.72, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#e8b545';
  ctx.fill();
  ctx.fillStyle = '#201a10';
  ctx.font = '700 12px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), x + r * 0.72, y - r * 0.72 + 0.5);
  ctx.restore();
}

/** The dashed ring a hint leaves, turning slowly while it lasts. */
function hintRing(ctx, box, now, until) {
  const { x, y } = centre(box);
  const left = Math.max(0, until - now);
  const pulse = 1 + 0.12 * Math.sin(now * 9);
  ctx.save();
  ctx.globalAlpha = Math.min(1, left * 2);
  ctx.beginPath();
  ctx.arc(x, y, (RULES.markerRadius + 8) * pulse, 0, Math.PI * 2);
  ctx.setLineDash([7, 7]);
  ctx.lineDashOffset = -now * 40;
  ctx.strokeStyle = '#7fd1e0';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

/** A ring that blooms where a click landed: gold for a find, red for a miss. */
function clickRing(ctx, flash, now) {
  const left = Math.max(0, flash.until - now);
  const t = 1 - left / 0.45;
  ctx.save();
  ctx.globalAlpha = 1 - t;
  ctx.beginPath();
  ctx.arc(flash.x, flash.y, 8 + t * 30, 0, Math.PI * 2);
  ctx.strokeStyle = flash.good ? '#e8b545' : '#e0603f';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

/** Everything the player has added to a picture, over either panel. */
export function renderOverlay(ctx, game, now) {
  for (let i = 0; i < game.found.length; i += 1) {
    if (game.found[i]) marker(ctx, game.regions[i], i + 1);
  }
  if (game.hint) hintRing(ctx, game.regions[game.hint.index], now, game.hint.until);
  if (game.flash) clickRing(ctx, game.flash, now);
}
