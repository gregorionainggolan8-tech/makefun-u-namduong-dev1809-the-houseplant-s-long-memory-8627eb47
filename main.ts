// The Houseplant's Long Memory entry (Node 22, standard library only): writes one fixed
// passive-aggressive houseplant note to /output/entry.txt. The line is hardcoded, so both
// runs write identical bytes, and no line end is written, so the judge reads exactly the note.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), "Please, no rush — I've named the cracks in my soil after every day you walked past me, full glass in hand.");
