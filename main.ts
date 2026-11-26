// One Star, Five Stars for the Food — make.fun entry (v2, revised)
// An alien visitor's one-star review of Earth: the weather, the
// traffic and the gravity all misbehave, yet the street food alone
// is worth staying for. The program writes that exact review to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node stdlib only, no network, deterministic, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review is built from three fragments so the assembly itself
// reads like the review's own rhythm: complaint, complaint, verdict.
const ENTRY = [
  "One star: the rain falls sideways, ",
  "the locals pay to sit in metal boxes that don't move, and the gravity keeps dropping my snacks ",
  "\u2014 but the street tacos were so good I stayed anyway.",
].join("");

// The review is fixed at exactly 182 characters with no trailing
// newline; refuse to write anything else rather than emit a wrong
// or padded entry.
if (ENTRY.length !== 182) {
  throw new Error(`entry must be exactly 182 characters, got ${ENTRY.length}`);
}
if (ENTRY.endsWith("\n")) {
  throw new Error("entry must not end with a trailing newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
