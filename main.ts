// The Houseplant's Long Memory entry (Node 22, standard library only): writes one fixed
// passive-aggressive houseplant note to /output/entry.txt. The line is hardcoded, so both
// runs write identical bytes, and no line end is written, so the judge reads exactly the note.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry itself: one fixed line, kept as its own constant so the note can
// be checked before anything is written.
const NOTE = "Please, no rush — I've named the cracks in my soil after every day you walked past me, full glass in hand.";

// Guard the competition's length rule (1–200 characters) before writing: a
// future edit that breaks it fails loudly here instead of submitting a note
// the judge would reject. Character count, not byte count — the em dash in
// the line is one character but three UTF-8 bytes.
if (NOTE.length < 1 || NOTE.length > 200) {
  throw new Error(`NOTE must be 1-200 characters, got ${NOTE.length}`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), NOTE);
