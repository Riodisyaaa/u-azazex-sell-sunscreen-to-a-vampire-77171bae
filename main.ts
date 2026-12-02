import { mkdirSync, writeFileSync } from "node:fs";

// One line, one pitch: the vampire is a 400-year night-shift worker, and
// SPF 50 is his first day off — paid time off the sun cannot deny.
const LINE =
  "Vampire, after 400 years of night shifts, your first day off starts here: SPF 50 — the only PTO the sun can't deny.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
