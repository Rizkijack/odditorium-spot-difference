/**
 * A tiny seeded generator (mulberry32) so every exhibit, and every screenshot
 * scene, draws exactly the same pixels on every run.
 */
export function makeRng(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** An integer in [min, max] from the generator. */
export function pickInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

/** One element of `list` from the generator. */
export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}
