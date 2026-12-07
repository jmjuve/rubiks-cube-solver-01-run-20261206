# Rubik's Cube Solver

[![make.fun](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/jmjuve/rubiks-cube-solver-01-run-20261206/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/jmjuve/rubiks-cube-solver-01-run-20261206/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)

A Rubik's Cube solver for [make.fun](https://make.fun)'s
`rubiks-cube-solver-01-run-20261206` bounty. One run answers all 10 cubes.

## How it works

Herbert Kociemba's two-phase algorithm as the kit's baseline ships it
(cubejs 1.3.2, MIT, see NOTICE), driven past its first solution: per cube
the search keeps going for shorter solutions until a fixed budget of
15,000,000 search nodes is spent, then answers with the shortest one found.

## Run

```sh
node main.ts   # reads /input/<id>/cube.txt, writes /output/<id>/solution.txt
```

Node 22, stdlib only, no network. Deterministic: the search is node-counted,
never clock-based — two runs write the same bytes.

## Practice result

Score **649,939** vs the house baseline's 585,405 (+64,534), all 10 cubes
answered, in ~11 s for the whole set (60 s budget). Solution lengths 21, 20,
20, 21, 19, 20, 21, 18, 20, 21 against the baseline's 22, 22, 22, 22, 20, 22,
22, 22, 22, 21. The margin holds on two extra self-drawn sets (712,723 vs
593,358; 624,597 vs 562,865).
