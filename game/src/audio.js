/**
 * Small synthesized sounds, one per moment: a find, a miss, a hint, an
 * exhibit cleared, the whole cabinet cleared, the clock running out. No
 * files: each is a couple of short oscillator notes through a gain envelope.
 */

let ctx = null;

function audio() {
  if (!ctx) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    ctx = Ctor ? new Ctor() : null;
  }
  return ctx;
}

function note(freq, start, length, { type = 'sine', gain = 0.06, slide = 0 } = {}) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t0 + length);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.02);
}

export const SOUND = {
  find() {
    note(660, 0, 0.12, { type: 'triangle', gain: 0.07 });
    note(990, 0.07, 0.18, { type: 'triangle', gain: 0.05 });
  },
  miss() {
    note(220, 0, 0.16, { type: 'sawtooth', gain: 0.03, slide: -80 });
  },
  hint() {
    note(520, 0, 0.1, { type: 'sine', gain: 0.04 });
    note(780, 0.09, 0.12, { type: 'sine', gain: 0.03 });
  },
  clear() {
    for (const [i, f] of [523, 659, 784, 1047].entries()) note(f, i * 0.09, 0.22, { type: 'triangle', gain: 0.05 });
  },
  win() {
    for (const [i, f] of [523, 659, 784, 1047, 1319].entries()) note(f, i * 0.11, 0.3, { type: 'triangle', gain: 0.05 });
  },
  over() {
    note(330, 0, 0.25, { type: 'sawtooth', gain: 0.03, slide: -120 });
    note(220, 0.18, 0.4, { type: 'sawtooth', gain: 0.03, slide: -100 });
  },
};
