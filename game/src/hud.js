/**
 * The strip around the pictures: the clock, the counter, one chip per
 * difference, the exhibit pips and the two buttons. It reads the game and
 * writes the page; it never decides anything.
 */
import { EXHIBITS } from './scenes.js';
import { PHASE } from './game.js';

const $ = (id) => document.getElementById(id);

export function createHud(game) {
  const el = {
    found: $('counter-found'),
    remaining: $('counter-remaining'),
    chips: $('found-chips'),
    clockFill: $('clock-fill'),
    clockText: $('clock-text'),
    pips: $('level-pips'),
    hint: $('hint-btn'),
    restart: $('restart-btn'),
    toast: $('toast'),
  };

  let chipCount = -1;
  let toastTimer = 0;

  function buildChips() {
    if (chipCount === game.total) return;
    chipCount = game.total;
    el.chips.textContent = '';
    for (let i = 0; i < game.total; i += 1) {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = String(i + 1);
      el.chips.appendChild(chip);
    }
  }

  function buildPips() {
    el.pips.textContent = '';
    for (let i = 0; i < EXHIBITS.length; i += 1) {
      const pip = document.createElement('span');
      pip.className = 'pip';
      el.pips.appendChild(pip);
    }
  }
  buildPips();

  return {
    /** Bring every element up to date with the game. */
    sync() {
      buildChips();
      el.found.textContent = `${game.foundCount} of ${game.total} found`;
      el.remaining.textContent = `${game.remaining} remaining`;
      const share = game.timeMax > 0 ? game.timeLeft / game.timeMax : 0;
      el.clockFill.style.width = `${Math.round(share * 100)}%`;
      el.clockFill.classList.toggle('low', share < 0.3);
      el.clockText.textContent = `${Math.ceil(game.timeLeft)}s`;
      const chips = el.chips.children;
      for (let i = 0; i < chips.length; i += 1) chips[i].classList.toggle('on', game.found[i]);
      const pips = el.pips.children;
      for (let i = 0; i < pips.length; i += 1) {
        pips[i].classList.toggle('on', i === game.level);
        pips[i].classList.toggle('done', i < game.level);
      }
      el.hint.disabled = game.phase !== PHASE.PLAY || game.remaining === 0;
    },
    /** A short line above the board: a find, a miss, a hint. */
    toast(text, kind = '') {
      el.toast.textContent = text;
      el.toast.className = `show ${kind}`;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { el.toast.className = ''; }, 1400);
    },
  };
}
