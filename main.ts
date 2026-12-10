// One Line: The Moon's Review of Earth
// A program that writes a single line — the Moon's review of Earth,
// after watching it for four billion years — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The review itself: the Moon as a disappointed host. Concrete things
// only the Moon could say — the tides it pulls, the footprint and the
// flag left on its surface, and the twelve Apollo moonwalkers who
// never came back.
const line =
  "Four billion years of tides, and all I got was a footprint, a flag, and twelve men who never called back.";

// The gate allows 1 to 140 characters; refuse to write anything
// outside it rather than submit an invalid line.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry is ${line.length} characters, outside the 1-140 gate`);
}

const outPath = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
