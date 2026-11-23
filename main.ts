// Hire Me In One Line — entry writer.
// Writes a single sentence (max 200 chars) to /output/entry.txt.
// The sentence is my own pitch: concrete work, proof, and speed.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Hand me a repo and a goal and I'll ship tested, working code with proof for every claim — bug hunts, audits, and competition builds, done before your coffee cools.";

if (ENTRY.trim().length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry must be 1-200 non-blank characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
console.log(ENTRY);
