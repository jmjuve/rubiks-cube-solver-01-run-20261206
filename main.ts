// Rubik's Cube solver for make.fun's rubiks-cube-solver-01-run-20261206.
//
// Herbert Kociemba's two-phase algorithm as the kit's baseline ships it
// (baselines/two-phase: cubejs 1.3.2, MIT, see NOTICE), driven past its first
// solution: per cube the search keeps going for shorter solutions until a
// fixed node budget is spent, then answers with the shortest one found.
// Node-counted, never clock-based, so two runs write the same bytes.
// Budget: 15,000,000 search nodes per cube (~7 s for 10 cubes here, 60 s wall).
//
// Local run on the practice set:
//   mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

/** Search nodes spent per cube before answering with the best solution found. */
const NODES_PER_CUBE = 15_000_000;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let { moves } = solve(cube, { maxLength: 22, nodes: NODES_PER_CUBE });
  if (moves === null) {
    // No improving search finished in budget (not seen in testing): fall back
    // to the baseline's first solution of at most 22 moves, always answered.
    ({ moves } = solve(cube, { maxLength: 22, first: true }));
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
