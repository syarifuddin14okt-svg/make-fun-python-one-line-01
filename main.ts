import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision of the draft (which printed one raw 81-digit string via an opaque
// box-slice formula): the peer set is now plain row/column/box arithmetic a
// reader can verify, each recursion keeps at most two solutions ([:2]) so
// finishing with exactly one proves the puzzle unique, and the result prints
// as a board with box dividers plus that verdict. Swap the puzzle string
// (0 = blank) to solve and check any other Sudoku.
const line =
  "solve=lambda g:[g]if(i:=g.find('0'))<0 else[r for d in'123456789'if d not in{g[j]for j in range(81)if j//9==i//9 or j%9==i%9 or(j//27,j%9//3)==(i//27,i%9//3)}for r in solve(g[:i]+d+g[i+1:])][:2];s=(a:=solve('530070000600195000098000060800060003400803001700020006060000280000419005000080079'))[0];print('\\n'.join(' | '.join(' '.join(s[r*9+c*3:][:3])for c in range(3))+('\\n------+-------+------'if r in(2,5)else'')for r in range(9))+('\\nunique'if len(a)<2 else'\\nnot unique')) # swap puzzle; 0=blank";

if (!line.trim() || line.includes("\n") || line.length > 500) {
  throw new Error(`invalid one-liner: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
console.log(`entry.txt written: ${line.length} chars, single line`);
