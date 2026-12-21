// "She Reports the Suspicious Ones" — the funniest text a grandpa would
// send (Node 22, standard library only). The program writes the single
// line to entry.txt in the output directory, after checking it against
// the gate: 1 to 200 characters, one line, UTF-8.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// No gadget on his wrist and no app counting anything: grandma has been
// keeping the household ledger for decades, and a detour past the pie
// does not go unfiled.
const LINE =
  "I don't need a fitness tracker. Your grandma counts my steps and reports the suspicious ones.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..200 gate`);
}
if (LINE.includes('\n') || LINE.trim() !== LINE) {
  throw new Error('line must be a single line with no padding');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(
  `wrote ${join(outDir, 'entry.txt')} (${LINE.length} characters) — suspicious ones reported`,
);
