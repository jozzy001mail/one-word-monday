import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Word Monday — entry: "Snoozeday" (9 chars, within the 1-16 char gate).
const entry = "Snoozeday";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
