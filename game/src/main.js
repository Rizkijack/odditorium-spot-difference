/**
 * The cabinet's front desk: builds the game, the two canvases and the strip
 * around them, runs the frame loop, and turns clicks, keys and buttons into
 * moves of the game. It owns no rules and no drawing of its own.
 */
import { Game, PHASE } from './game.js';
import { createHud } from './hud.js';
import { attachInput } from './input.js';
import { renderPanel, renderOverlay } from './render.js';
import { SOUND } from './audio.js';
import { stageShot } from './shots.js';

const leftCanvas = document.getElementById('canvas-left');
const rightCanvas = document.getElementById('canvas-right');
const leftCtx = leftCanvas.getContext('2d');
const rightCtx = rightCanvas.getContext('2d');

const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayText = document.getElementById('overlay-text');
const overlayBtn = document.getElementById('overlay-btn');
const overlayFoot = document.getElementById('overlay-foot');

const game = new Game(7);
const hud = createHud(game);

const shotName = new URLSearchParams(location.search).get('shot');
const shotMode = shotName !== null && stageShot(game, shotName);
/** A screenshot scene is frozen: the clock stands still and the hint ring is shown at one moment. */
const SHOT_NOW = 2;

// ---------- overlay ----------

const OVERLAY = {
  [PHASE.TITLE]: () => ({
    title: 'ODDITORIUM',
    text: 'Two pictures. A few things are not where they should be.\nFind every difference before the clock runs out.',
    button: 'Enter the cabinet',
    foot: '3 exhibits · 6, 8 and 10 differences · click either picture',
  }),
  [PHASE.CLEAR]: () => ({
    title: 'Exhibit cleared!',
    text: `${game.exhibit.name} · every difference found with ${Math.ceil(game.timeLeft)}s on the clock.\nScore ${game.score}.`,
    button: game.level + 1 < 3 ? 'Next exhibit →' : 'See the last one',
    foot: `Next: ${['Bakery at Dawn', 'The Lantern Reef', 'Observatory Nocturne'][game.level + 1] ?? 'the end'}`,
  }),
  [PHASE.WIN]: () => ({
    title: 'The cabinet is yours',
    text: `Every difference in every exhibit, found.\nFinal score ${game.score}.`,
    button: 'Visit again',
    foot: 'Thanks for playing Odditorium',
  }),
  [PHASE.OVER]: () => ({
    title: 'The clock won',
    text: `Time ran out in ${game.exhibit.name} with ${game.remaining} difference${game.remaining === 1 ? '' : 's'} left.\nScore ${game.score}.`,
    button: 'Try again',
    foot: 'Tip: a wrong click costs 4 seconds, a hint 10',
  }),
};

let shownPhase = null;

function syncOverlay() {
  const phase = game.phase;
  if (phase === shownPhase) return;
  shownPhase = phase;
  if (phase === PHASE.PLAY) {
    overlay.classList.remove('visible');
    return;
  }
  const view = OVERLAY[phase]();
  overlayTitle.textContent = view.title;
  overlayText.textContent = view.text;
  overlayText.style.whiteSpace = 'pre-line';
  overlayBtn.textContent = view.button;
  overlayFoot.textContent = view.foot;
  overlay.classList.add('visible');
}

overlayBtn.addEventListener('click', () => {
  if (game.phase === PHASE.CLEAR) {
    game.next();
    SOUND.clear();
  } else if (game.phase === PHASE.WIN || game.phase === PHASE.OVER || game.phase === PHASE.TITLE) {
    game.start();
  }
  shownPhase = null;
  syncOverlay();
});

// ---------- input ----------

const now = () => (shotMode ? SHOT_NOW : performance.now() / 1000);

attachInput([leftCanvas, rightCanvas], (x, y) => {
  if (shotMode) return;
  const result = game.click(x, y, now());
  if (result === 'found') {
    SOUND.find();
    hud.toast(game.remaining === 0 ? 'Every difference found!' : `Found! ${game.remaining} to go`, 'good');
  } else if (result === 'miss') {
    SOUND.miss();
    hud.toast('Nothing there · −4s', 'bad');
  }
});

document.getElementById('hint-btn').addEventListener('click', () => {
  if (shotMode) return;
  if (game.useHint(now()) !== null) {
    SOUND.hint();
    hud.toast('A difference glows · −10s');
  }
});

document.getElementById('restart-btn').addEventListener('click', () => {
  game.start();
  shownPhase = null;
  syncOverlay();
});

// ---------- frame loop ----------

let last = performance.now();

function frame(t) {
  const dt = Math.min(0.1, (t - last) / 1000);
  last = t;
  const at = now();
  if (!shotMode) game.tick(dt, at);

  renderPanel(leftCtx, game.left);
  renderOverlay(leftCtx, game, at);
  renderPanel(rightCtx, game.right);
  renderOverlay(rightCtx, game, at);

  hud.sync();
  syncOverlay();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
