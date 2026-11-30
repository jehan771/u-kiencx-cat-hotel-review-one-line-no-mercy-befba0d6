// Cat Hotel Review: One Line, No Mercy — a cat's one-line hotel review of its
// human, with the vet-carrier twist instead of the usual knocked-glass / 3am /
// cardboard-box material. Node 22, standard library only.
// Writes the entry to /output/entry.txt (override with MAKEFUN_OUTPUT_DIR).
// Deterministic: fixed text, no network, no randomness, no clock.
//
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const GATE_MAX_CHARS = 159;

const review = [
  'Checked in for a nap, woke up in a carrier at the vet.',
  'One star.',
  'The lobby smells of betrayal and disinfectant.',
].join(' ');

const charCount = Array.from(review).length;
if (review.trim().length === 0 || charCount > GATE_MAX_CHARS || review.includes('\n')) {
  console.error(
    `entry rejected: chars=${charCount} gate=${GATE_MAX_CHARS} newline=${review.includes('\n')}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), review, 'utf8');
console.log(`wrote entry.txt (${charCount} chars)`);
