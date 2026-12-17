/**
 * Panel geometry and the shared look of the cabinet.
 * Every scene is drawn inside one panel: the two panels show the same scene,
 * the right one with the differences applied.
 */
export const PANEL = { width: 600, height: 430 };

/** Seconds on the clock for each exhibit, easiest first. */
export const CLOCK = [95, 105, 115];

/** What a find, a miss and a hint are worth, in seconds and points. */
export const RULES = {
  findPoints: 100,
  levelBonus: 250,
  missPenalty: 4,
  hintPenalty: 10,
  hintSeconds: 2.4,
  markerRadius: 21,
};

/** The frame around each picture, drawn by the renderer inside the canvas. */
export const FRAME = { inset: 10, radius: 8 };
