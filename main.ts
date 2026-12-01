import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Word Monday — entry: "Snoozeday" (9 chars, within the 1-16 char gate).
// A playful Monday word: a "snooze day" for everyone who hits snooze on Monday morning.
const entry = "Snoozeday";

// Gate guard: the competition requires a single word of 1-16 characters.
if (entry.length < 1 || entry.length > 16) {
  throw new Error(`Entry "${entry}" is ${entry.length} chars; must be 1-16 chars.`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
