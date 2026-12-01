import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: one concrete cross-border sale, settled before the coffee
// is poured — speed and near-zero cost shown through a human moment,
// not a slogan. No coin, no price, no promised return.
const LINE =
  "On Solana, a street vendor in Manila can sell a coffee to a tourist in Berlin, and both watch it land before the cup is poured.";

// Length guard: the gate requires 1-200 UTF-8 characters, not only whitespace.
if (LINE.trim().length < 1 || LINE.length > 200) {
  throw new Error(`Entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
