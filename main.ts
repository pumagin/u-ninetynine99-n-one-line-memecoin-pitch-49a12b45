// One-Line Memecoin Pitch — u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// Writes a single invented memecoin pitch (one sentence, 140 chars)
// to <output-dir>/entry.txt. The output directory comes from
// MAKEFUN_OUTPUT_DIR when set, otherwise ./out next to this file.
// This program never deletes anything: it only creates the output
// directory if missing and writes entry.txt inside it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));

const ENTRY =
  "SORRYLATER ($SORRY) is the only memecoin that apologizes to your future self in advance, so when it crashes, the apology is already on time.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env === undefined || env === "") {
    return join(ROOT, "out");
  }
  if (isAbsolute(env)) {
    return env;
  }
  return resolve(ROOT, env);
}

const dir = outputDir();

// The gate accepts 1–160 characters of non-blank UTF-8 text; refuse
// loudly instead of writing an entry the scorer would reject.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  console.error(`Entry is ${ENTRY.length} chars; must be 1-160 non-blank chars.`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(dir, "entry.txt")}`);
