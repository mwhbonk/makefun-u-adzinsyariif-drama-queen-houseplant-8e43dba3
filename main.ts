// Drama Queen Houseplant — make.fun entry (Node 22, standard library only).
// The program copies line.txt beside this file to /output/entry.txt.
// The gate takes UTF-8 text of 1 to 140 characters that is not only white
// space, and the judge reads exactly the bytes copied, so write no line
// end you do not mean to show. The line is a fixed string: no clock, no
// randomness, no network, no iteration order — two runs write identical bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   cat out/entry.txt

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Guard the gate before writing: the entry must be 1 to 140 characters.
// A line outside that range is never judged, so fail loudly here instead
// of silently handing the grader an invalid artifact.
const line = readFileSync(new URL('./line.txt', import.meta.url), 'utf8');
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`line.txt must be 1 to 140 characters, got ${line.length}`);
}

copyFileSync(new URL('./line.txt', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt'));
