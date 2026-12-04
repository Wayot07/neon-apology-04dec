// The Apology After the Wrong Fix — make.fun entry (program/v1, Node 22).
// Writes ONE apology line to the absolute path /output/entry.txt.
// No network, no input, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry — I spent three hours confidently fixing the typo in the error message while the real bug charged your card twice.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace. Count characters (code points), not UTF-16 units,
// and fail loudly rather than writing a bad entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 chars, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
