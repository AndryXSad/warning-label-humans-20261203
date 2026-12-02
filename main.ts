// The Most Honest Warning Label for Humans — make.fun bounty entry.
//
// The entry is a single warning label for the box a human being comes in:
// one line of plain text, at most 25 words. The program writes exactly that
// label, and nothing else, to entry.txt in the output directory.
//
// Design (see DESIGN.md for the candidates and the scoring): the label is a
// defect notice in the voice of a real warning label. Its joke is structural
// — a three-beat escalation (read / ignore / blame) where the third beat
// reverses the first, carried by the triple repetition of "the instructions".
// It names a habit almost everyone recognises in themselves, needs no slang,
// no date, and no second reading.
//
// The output is fully deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: This human will read the instructions, ignore the instructions, then blame the instructions.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LABEL, "utf8");
console.log(LABEL);
