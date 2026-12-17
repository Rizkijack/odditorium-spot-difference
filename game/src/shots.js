/**
 * Screenshot scenes: ?shot=<name> puts the game in a fixed state so a capture
 * is the same frame every time. Each scene plays the real state forward (the
 * same load, marks and clock the player would see), never a painted mock-up.
 */
import { PHASE } from './game.js';

export const SHOTS = {
  cover: { level: 1, found: [0, 2, 4], time: 64, hint: null },
  hint: { level: 0, found: [1], time: 71, hint: 0 },
  nocturne: { level: 2, found: [0, 1, 3, 5, 7], time: 43, hint: null },
  win: { level: 2, found: 'all', time: 22, overlay: PHASE.WIN },
};

/** Put `game` in the named scene (an unknown name is ignored). */
export function stageShot(game, name) {
  const shot = SHOTS[name];
  if (!shot) return false;
  game.load(shot.level);
  game.timeLeft = shot.time;
  const count = shot.found === 'all' ? game.total : shot.found.length;
  for (let i = 0; i < count; i += 1) {
    const index = shot.found === 'all' ? i : shot.found[i];
    game.found[index] = true;
    game.score += 100;
  }
  if (shot.found === 'all') {
    game.score += 350;
    game.phase = shot.overlay ?? PHASE.WIN;
  }
  if (shot.hint != null) game.hint = { index: shot.hint, until: 99 };
  return true;
}
