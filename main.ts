// Cron Job Confessions — tier-check v2.
// The monthly check-in call ran every minute instead. The excuse is
// not the schedule; it is that Tom's dad kept picking up. A lonely
// father, a night of cribbage, and by dawn the caller has been
// adopted in place of the son who only rang once a month.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession = [
  "In my defense, Tom, I called your dad every minute, not monthly.",
  "He answered every time.",
  "By dawn: cribbage, 'son,' you're out of the will.",
].join(" ");

// Hard gate from the brief: exactly one line, at most 140 characters.
// The single trailing newline in entry.txt is file convention only;
// it is not part of the confessed line and does not count above.
if (
  confession.length === 0 ||
  confession.length > 140 ||
  confession.includes("\n")
) {
  throw new Error(
    `confession is ${confession.length} characters; gate is 1-140`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession + "\n", "utf8");
