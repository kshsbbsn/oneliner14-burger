// One-Line Cheeseburger Recipe — make.fun bounty entry
// Writes the single-line recipe to /output/entry.txt (fallback ./entry.txt).
// Classic build: toasted soft bun, thin seared patty, American cheese,
// pickle, minced onion, ketchup and mustard, briefly wrapped to steam.

const entry =
  "Toast a soft bun, smash-sear a thin salted beef patty, melt American cheese over it, layer pickle, minced onion, ketchup and mustard, then wrap 30s to steam.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outPath = "/output/entry.txt";
try {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry + "\n");
} catch {
  writeFileSync("./entry.txt", entry + "\n");
}

console.log(entry);
console.log(`(${entry.length} characters)`);
