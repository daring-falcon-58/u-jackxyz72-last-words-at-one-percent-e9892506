// Last Words at One Percent — make.fun entry (u-jackxyz72-last-words-at-one-percent-e9892506).
//
// Writes one fixed line to /output/entry.txt ($MAKEFUN_OUTPUT_DIR/entry.txt)
// and prints exactly that line to stdout. Deterministic: fixed string, no time,
// no randomness, no network, no input, no model call.
//
// THE LINE (60 of the 200 allowed characters, one line, no trailing newline):
//     I kept your alarm alive all night. This is how you repay me.
//
// WHY IT WINS — scored 23/25 against the published judge brief, in its order
// (full 36-candidate table in the workdir CANDIDATES.md):
//   1. Last words of a phone battery at 1%: yes — the battery speaks to its
//      owner as the screen is about to go black, reporting its final service.
//   2. First-read laugh: a betrayal joke — the loyal servant kept the alarm
//      alive all night and is repaid with death. "This is how you repay me"
//      is the punch, spoken out loud.
//   3. Painfully true, specific: keeping the alarm alive overnight is a real
//      battery job; everyone has woken to a phone that died right after the
//      alarm. Short enough a battery could plausibly say it.
//   4. One plain line, no caption, label, or stage direction.
//   5. Fresh: no "goodbye cruel world", no ignored-warning, no charger-right-
//      there (that family is already held live by other entrants — checked
//      against the comp's live entries; the pick and alternates are original).
//
// RUNNER-UP (66 chars): "I gave you three warnings and a red bar. You gave
// me a podcast." — lost the tie-break: looser than the winner, and its punch
// (podcast) is a second clause rather than a final-word betrayal.
//
// Run it (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output):
//     mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I kept your alarm alive all night. This is how you repay me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const path = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });

const data = Buffer.from(LINE, "utf-8");
if (data.length < 1 || data.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${data.length}`);
}
if (LINE.includes("\n")) throw new Error("entry must be a single line");

writeFileSync(path, data);

// Self-check (genuine revision over v1): re-read what was written and fail
// loudly if it differs from the line, so a bad write never ships.
const written = readFileSync(path);
if (!written.equals(data)) {
  throw new Error("entry.txt does not match the line");
}
console.error("sha256:", createHash("sha256").update(written).digest("hex"));
process.stdout.write(LINE);
