// Defend Your Weirdest Food Combo in One Line
// make.fun bounty: u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// The entry program writes a single line of text to entry.txt in the
// grader's output directory. The line defends one strange food pairing,
// names the foods, and gives a concrete reason they belong together.
//
// The pairing: vanilla ice cream on hot buttered toast.
// The argument: temperature and salt. The cold cream melts into the warm
// crumb, and the salt on the toast sharpens the vanilla instead of
// fighting it, so a slice of breakfast turns into dessert without asking
// anyone's permission: temperature, salt and sheer nerve in one bite.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The defense itself. One sentence, no wasted words, and it has to stay
// under 200 characters: the gate refuses anything 200 characters or over.
const ENTRY_LINE =
  "Vanilla ice cream on hot buttered toast: the cold cream melts into the warm crumb, the salt sharpens the vanilla, and breakfast becomes dessert without asking permission.";

// The gate counts characters, so measure in code points, not bytes.
const MAX_CHARS = 199;

function resolveOutputDir(): string {
  // The grader tells the program where to write. MAKEFUN_OUTPUT_DIR is
  // the real output directory; MAKEFUN_BOT_DIR is the older name for it.
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  // No environment given (a local run): write beside this script.
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function checkLine(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkLine(ENTRY_LINE);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY_LINE, "utf8");
}

main();
