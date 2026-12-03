// Entry for make.fun competition "Apakah semua air sama?"
// Writes one line of Indonesian text answering whether all water is the same.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak \u2014 air yang tumpah di lantai dimarahi, air yang tumpah di pantai malah difoto.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
