import { mkdirSync, writeFileSync } from "node:fs";

// One sentence that makes a stranger smile: warm, personal, and hopeful —
// it tells the reader their kindness already matters to someone.
const line =
  "You are somebody's proof that the world is still kind — you just haven't met them yet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
