// Entry for make.fun "Viral AI One-Line Jokes" (u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee).
// Writes one original one-line joke to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Chosen from 18 candidates; the CrowLLM panel was unusable (403 saturation on
// all :free models, key alive), so the internal winner stands: the "be more human"
// line — three instantly recognizable human flaws, landing on "per my last email."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  'I told the AI to be more human \u2014 now it procrastinates, blames the Wi-Fi, and opens with "per my last email."';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
console.log(joke);
