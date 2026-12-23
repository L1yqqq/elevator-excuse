// Elevator excuse entry for make.fun (Dec 2026).
// Gate: exactly one line of English, 160 characters or fewer, first person
// as the elevator, with one concrete petty detail (the door-close button
// grudge against floor 7) and the punchline in the back half of the line.
// Writes the one line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line = "I stopped between floors 7 and 8 because the guy on 7 hits my door-close button like it owes him money, and tonight I'm collecting interest.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line + '\n', 'utf8');
console.log('Elevator entry.txt written:', line.length, 'characters');
