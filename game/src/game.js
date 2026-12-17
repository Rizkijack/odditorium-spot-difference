/**
 * The rules of one visit to the cabinet: which exhibit is on show, what has
 * been found, what the clock and the score are doing, and every state the
 * screen can be in (title, playing, exhibit cleared, all cleared, time up).
 * The game knows nothing about the DOM or the canvas: main.js asks it what
 * changed and tells the screen.
 */
import { CLOCK, RULES } from './config.js';
import { applyDifferences } from './differences.js';
import { EXHIBITS } from './scenes.js';
import { makeRng } from './rng.js';
import { measureScene, unionBox } from './draw.js';

export const PHASE = {
  TITLE: 'title',
  PLAY: 'play',
  CLEAR: 'clear',
  WIN: 'win',
  OVER: 'over',
};

/** Room around a difference's shapes, in pixels, that a click still counts in. */
const GRAB = 10;

export class Game {
  constructor(seed = 7) {
    this.seed = seed;
    this.score = 0;
    this.level = 0;
    this.phase = PHASE.TITLE;
    this.load(0);
    // load() starts an exhibit; a fresh visit starts at the title card over it.
    this.phase = PHASE.TITLE;
  }

  /** Put exhibit `level` on show with a fresh clock and no finds. */
  load(level) {
    this.level = level;
    this.exhibit = EXHIBITS[level];
    this.left = this.exhibit.build(makeRng(this.seed + level * 101));
    this.right = applyDifferences(this.left, this.exhibit.diffs);
    this.regions = this.measureRegions();
    this.found = this.exhibit.diffs.map(() => false);
    this.timeMax = CLOCK[level] ?? CLOCK[CLOCK.length - 1];
    this.timeLeft = this.timeMax;
    this.hint = null;
    this.flash = null;
    this.phase = PHASE.PLAY;
  }

  /** One click region per difference, from the shapes it names, on either panel. */
  measureRegions() {
    const leftBoxes = measureScene(this.left);
    const rightBoxes = measureScene(this.right);
    return this.exhibit.diffs.map((diff) => {
      let box = null;
      for (const id of diff.ids) box = unionBox(box, leftBoxes.get(id) ?? rightBoxes.get(id) ?? null);
      if (!box) return { x: -20, y: -20, w: 40, h: 40 };
      return { x: box.x - GRAB, y: box.y - GRAB, w: box.w + GRAB * 2, h: box.h + GRAB * 2 };
    });
  }

  get total() { return this.exhibit.diffs.length; }
  get foundCount() { return this.found.reduce((n, on) => n + (on ? 1 : 0), 0); }
  get remaining() { return this.total - this.foundCount; }

  start() {
    this.score = 0;
    this.load(0);
  }

  /** Advance the clock; `dt` in seconds, `now` on the same clock as clicks and hints. */
  tick(dt, now = 0) {
    if (this.phase !== PHASE.PLAY) return;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    if (this.timeLeft <= 0) this.phase = PHASE.OVER;
    if (this.hint && this.hint.until <= now) this.hint = null;
    if (this.flash && this.flash.until <= now) this.flash = null;
  }

  /**
   * A click at panel coordinates (x, y). Returns 'found', 'miss' or null
   * (not playing), and updates the state: a find marks the difference and
   * scores; a miss costs seconds.
   */
  click(x, y, now) {
    if (this.phase !== PHASE.PLAY) return null;
    for (let i = 0; i < this.regions.length; i += 1) {
      if (this.found[i]) continue;
      const r = this.regions[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        this.found[i] = true;
        this.hint = null;
        this.flash = { x, y, until: now + 0.45, good: true };
        this.score += RULES.findPoints;
        if (this.remaining === 0) {
          this.phase = PHASE.CLEAR;
          this.score += RULES.levelBonus + Math.round(this.timeLeft) * 2;
        }
        return 'found';
      }
    }
    this.timeLeft = Math.max(0, this.timeLeft - RULES.missPenalty);
    this.flash = { x, y, until: now + 0.45, good: false };
    return 'miss';
  }

  /** Reveal one unfound difference for a moment; costs seconds. */
  useHint(now) {
    if (this.phase !== PHASE.PLAY) return null;
    const open = this.found.map((on, i) => (on ? -1 : i)).filter((i) => i >= 0);
    if (open.length === 0) return null;
    const index = open[(this.hintIndex ?? 0) % open.length];
    this.hintIndex = ((this.hintIndex ?? 0) + 1) % open.length;
    this.hint = { index, until: now + RULES.hintSeconds };
    this.timeLeft = Math.max(0, this.timeLeft - RULES.hintPenalty);
    return index;
  }

  /** After an exhibit is cleared or the clock runs out: on to the next, or the end. */
  next() {
    if (this.phase === PHASE.CLEAR) {
      if (this.level + 1 < EXHIBITS.length) this.load(this.level + 1);
      else this.phase = PHASE.WIN;
    } else if (this.phase === PHASE.OVER) {
      this.start();
    }
  }
}
