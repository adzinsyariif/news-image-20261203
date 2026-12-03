// news-image-20261203 entry: copies the poster beside this file to the output dir.
// Node 22, standard library only. Paths resolve relative to this script, never cwd.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = join(here, 'entry.png');
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));

// Local guard: warn on stderr if the poster ever drifts past the gate's 1 MiB cap.
const bytes = statSync(src).size;
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, past the 1 MiB gate cap`);
