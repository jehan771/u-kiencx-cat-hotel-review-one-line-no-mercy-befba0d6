// Cat Hotel Review: One Line, No Mercy — a cat's one-line hotel review of
// its human, with the vet-carrier twist instead of the usual knocked-glass /
// 3am / cardboard-box material.
//
// The review is assembled from three beats, checked against the judge's gate,
// and written to <output-dir>/entry.txt (default /output, override with
// MAKEFUN_OUTPUT_DIR). Node 22, standard library only. Deterministic: the
// same bytes on every run, no network, no clock, no randomness.
//
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Judge gate for this bounty: a single line of 1-159 characters.
const MAX_CHARS = 159;

const BEATS = [
  'Checked in for a nap, woke up in a carrier at the vet.',
  'One star.',
  'The lobby smells of betrayal and disinfectant.',
];

const REVIEW = BEATS.join(' ');

function die(reason: string): never {
  console.error(`entry rejected: ${reason}`);
  process.exit(1);
}

const chars = [...REVIEW].length;
if (BEATS.length !== 3) die(`entry needs exactly 3 beats, has ${BEATS.length}`);
if (REVIEW.trim().length === 0) die('entry is empty');
if (REVIEW !== REVIEW.trim()) die('entry has leading or trailing whitespace');
if (chars > MAX_CHARS) die(`entry is ${chars} chars, gate allows at most ${MAX_CHARS}`);
if (REVIEW.includes('\n') || REVIEW.includes('\r')) die('entry must be a single line');
if (/[\x00-\x1f]/.test(REVIEW)) die('entry contains a control character');
if (REVIEW.includes('  ')) die('entry contains a double space');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), REVIEW, 'utf8');
console.log(`wrote entry.txt (${chars} chars)`);
