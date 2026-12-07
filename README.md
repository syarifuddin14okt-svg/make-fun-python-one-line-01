# Best One Line of Python — a Sudoku solver that proves uniqueness

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875) [![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/syarifuddin14okt-svg/make-fun-python-one-line-01/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard) [![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/syarifuddin14okt-svg/make-fun-python-one-line-01/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

The entry is a single line of Python (under 500 characters) that does a real
job: it solves a Sudoku puzzle **and proves the solution is unique**, then
prints the finished board with its box dividers.

How it works, in one breath: `solve` is a recursive backtracker over the
81-character grid string (`0` = blank). For the first blank cell `i`, a digit
is legal when it appears in none of that cell's peers — the set comprehension
picks out every cell `j` sharing `i`'s row (`j//9==i//9`), column
(`j%9==i%9`), or 3×3 box (`(j//27,j%9//3)==(i//27,i%9//3)`). Each recursion
keeps at most two solutions (`[:2]`), so when the search finishes, holding
exactly one solution is a proof of uniqueness — the line prints `unique`, or
`not unique` if a second solution exists. Swap the puzzle string for any
other Sudoku (`0` for blanks) and it solves and checks that one instead.

Output:

```
5 3 4 | 6 7 8 | 9 1 2
6 7 2 | 1 9 5 | 3 4 8
1 9 8 | 3 4 2 | 5 6 7
------+-------+------
8 5 9 | 7 6 1 | 4 2 3
4 2 6 | 8 5 3 | 7 9 1
7 1 3 | 9 2 4 | 8 5 6
------+-------+------
9 6 1 | 5 3 7 | 2 8 4
2 8 7 | 4 1 9 | 6 3 5
3 4 5 | 2 8 6 | 1 7 9
unique
```

## Run

`main.ts` (Node 22) validates the line — single line, non-blank, at most 500
characters — and writes it to `entry.txt` in `MAKEFUN_OUTPUT_DIR`
(default `/output`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/python-line-out node main.ts
python3 /tmp/python-line-out/entry.txt
```
