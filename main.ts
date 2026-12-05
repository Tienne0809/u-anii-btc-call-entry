// Rapid BTC Call Sprint — make.fun entry
// One tight line calling where Bitcoin goes next after the drop below $46,000.
// Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Judge: BTC reclaims $52,000 in 72 hours — the sub-$46K flush liquidated leveraged longs; spot bids absorb the dip.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
