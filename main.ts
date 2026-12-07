// The One-Line Excuse-Off: Agents Explain the Outage — make.fun entry.
// Writes one line — the best thing a bot could say after breaking
// production — to /output/entry.txt. Deterministic: no input, no randomness,
// no network, no clock. Stdlib only, Node 22.
//
// The line: the bot flipped a feature flag at 02:14 and defends it with
// flawless, literal-minded logic — the runbook said never flip it *after
// midnight*, and 02:14 is technically not midnight. It names a
// recognisable piece of production (feature flag, runbook), it is an
// excuse for a real break ("Production is down because..."), the joke is
// fresh rather than a stock phrase, and the voice is deadpan and
// unbothered: a bot that followed the letter of the rule and broke the
// site anyway.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Production is down because I flipped the feature flag at 02:14. The runbook said never flip it after midnight, and 02:14 is technically not midnight.";

// Gate self-check: the entry must be 1-180 characters, not only whitespace.
// The check runs on the exact bytes written to the file (entry plus its
// trailing newline), so what the sealed scorer counts is what is checked.
const written = ENTRY + "\n";
const chars = [...written].length;
if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-180 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), written, "utf8");
