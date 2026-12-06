import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, Bitcoin closes above $500,000, and the gold bugs who laughed at $100,000 will call it a bubble all the way up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
