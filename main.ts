// Twin Tides — Dua Samudra · entrypoint for the make.fun
// "Make the best spot the difference game" bounty.
//
// The playable game is a single self-contained page at game/index.html:
// two procedural reef panels drawn with canvas paths, no assets and no
// network. This program only stages the entry for the grader — it copies
// game/ and screenshots/ into the output directory and asks the vendored
// make.fun library to summarise them into dossier.json, which is what
// the judge reads alongside the screenshots.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts    local dry run
//   node main.ts                           grader (writes /output)

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/* Caps mirror the competition gate, so a local run refuses exactly what
   the scorer would: at most 4 screenshots of 256 KiB each, game/ within
   993 entries and 48 MiB, every path within 1000 bytes. text_max_bytes
   shapes how much source text the dossier carries. */
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stageEntry(): string[] {
  if (!existsSync(join(rootDir, 'game', 'index.html'))) {
    throw new Error('twin-tides: game/index.html is missing');
  }
  const shots = readdirSync(join(rootDir, 'screenshots'))
    .filter((name) => !name.startsWith('.'))
    .sort();
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`twin-tides: need 3 or 4 screenshots, found ${shots.length}`);
  }
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(rootDir, 'game'), join(outputDir, 'game'), { recursive: true });
  cpSync(join(rootDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
  return shots;
}

const stagedShots = stageEntry();
try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, CAPS));
  console.log(
    `twin-tides: staged game/ + ${stagedShots.length} screenshots ` +
    `(${stagedShots.join(', ')}) + dossier.json -> ${outputDir}`,
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`twin-tides: dossier refused: ${err.message}`);
  process.exitCode = 1;
}
