import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027: a bold, checkable Bitcoin call for 2027 — a $500,000
// year-end close, with the bubble-callers as the punchline.
const LINE =
  "In 2027, Bitcoin closes above $500,000, and the gold bugs who laughed at $100,000 will call it a bubble all the way up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
