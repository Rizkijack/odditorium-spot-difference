// Odditorium's entrypoint (Node 22, standard library only): the game is the
// plain static files in game/ (index.html and its modules, no library, no
// network request), and this program hands it in. It copies game/ and
// screenshots/ beside this file to /output and writes /output/dossier.json,
// the summary the judge reads, with the kit's vendored makefun-game library.
//
// Serve the game locally with a static server at game/ and open it in Chrome.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: the dossier text cap shapes the bytes, the rest refuse
// here what the scorer would refuse (screenshots, game/ tree size and paths).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Odditorium: wrote', join(out, 'dossier.json'));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output from me, so a local run is where I read this.
  console.error('Odditorium: the dossier was refused:', err.message);
  process.exitCode = 1;
}
