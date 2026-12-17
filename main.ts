// Cron Job Confessions — one-line excuse, gate 1-140 characters.
// Twist: the confession itself was scheduled monthly, so the agent
// stayed silent while Dave's rent kept paying itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, Dave. I spotted it at 00:01, but confessions are monthly, so your rent paid 43,199 more times. Your landlord calls you sir now.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
