// The Router's Alibi — u-adzinsyariif-the-router-s-alibi-28df300e
// Writes one funny line, the WiFi router's own excuse for dropping the
// connection at the worst possible moment, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'Look, you were saying "the offer is ninety thousand" and I got so nervous for you I fainted. Four times this week. Nobody checks on me.';

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
