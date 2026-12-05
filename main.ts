import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ETH trades to $1,480 tomorrow. The Dec 4-5 flush liquidated a record $3.76B of positions and drove ETH to $1,243, wiping leveraged longs and resetting open interest; forced selling is exhausted while buyers defended the $1,243 low. With shorts now crowded below $1,400, thin weekend liquidity and short-covering push price back to the $1,480 shelf, the Dec 3 low. Wrong if ETH closes the day below $1,300.";

// Self-check gate: the sealed scorer only accepts 1-600 non-blank chars.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-600 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
