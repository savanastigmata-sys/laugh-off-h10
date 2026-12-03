// Laugh-Off H10 — a one-line joke entry for make.fun's
// "The One-Line Laugh-Off" bounty ($2, winner takes all).
// The program writes one text to /output/entry.txt (or MAKEFUN_OUTPUT_DIR
// outside the grader's container) and prints exactly that line to stdout.
//
// The line (H10 — winner of 6 mock-judge batches, 100 candidates; first
// champion-test YES in the batch series; beat the incumbent R23 by margin 2):
//   I skipped Thanksgiving with my family for 2 years. This year they mailed me a formal invitation — addressed to 'Occupant'.
// 21 words, 122 characters, one line — inside the gate (1-200 chars, no word cap).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "I skipped Thanksgiving with my family for 2 years. This year they mailed me a formal invitation — addressed to 'Occupant'.";

// Gate check (mirrors the sealed scorer): /output/entry.txt must be UTF-8
// text of 1 to 200 characters, not only white space; the line must be one
// non-blank line. Refuse to hand in a line that fails.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line length ${LINE.length} outside the 1-200 gate`);
}
if (LINE.trim().length === 0 || /\n|\r/.test(LINE)) {
  throw new Error('line must be one non-blank line');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');

const handed = readFileSync(join(out, 'entry.txt'), 'utf8');
if (handed !== LINE) {
  throw new Error('entry.txt read-back mismatch');
}
// The file the judge reads must be byte-identical to the decided line:
// exactly 122 characters (124 bytes in UTF-8 — the em-dash is 3 bytes),
// no trailing newline added.
if (Buffer.byteLength(handed, 'utf8') !== 124 || handed.endsWith('\n')) {
  throw new Error('entry.txt byte check failed');
}
console.log(LINE);
