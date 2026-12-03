// Entry #396 — The One Percent Excuse (u-pad1221-the-one-percent-excuse-81abf91a)
//
// The program writes exactly one line: the funniest excuse a laptop gives
// for dying at one percent battery, spoken in the laptop's own first-person
// voice. The joke's angle: the laptop is a drama queen. It did not spend
// its last percent trying to survive — it saved it so its death would look
// dramatic in front of its user. That is the comic turn: survival was never
// the plan, the performance was.
//
// The line is a fixed, hand-written string (not generated, not copied from
// any kit example). It names the battery ("my last one percent"), the dying
// ("not to live longer", "my death") and the user ("in front of you"), and
// it lands in a single breath with no setup that needs a second sentence.

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I saved my last one percent not to live longer, but to make my death look dramatic in front of you.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // Gate guard: the entry must be 1-200 characters, not only whitespace.
  // Count in code points so the check matches the gate's character count.
  const length = [...LINE].length;
  if (length < 1 || length > 200 || LINE.trim().length === 0) {
    throw new Error(`entry length ${length} is outside the 1-200 gate`);
  }
  // Never remove the output directory itself (lesson from #352): only
  // clear its contents, then write the single entry file.
  mkdirSync(outDir, { recursive: true });
  rmSync(join(outDir, "entry.txt"), { force: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
