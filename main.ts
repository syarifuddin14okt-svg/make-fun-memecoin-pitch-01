// One-Line Memecoin Pitch — make.fun entry
// Revision note: swapped a generic moon promise for a mechanism joke —
// the coin pumps only when unobserved, so the pitch itself enforces the
// diamond hands it sells.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

const entry =
  "SADWALLET ($SAD): the first memecoin that only pumps when you stop checking it, because diamond hands work best when enforced by embarrassment.";

// Count Unicode code points, not UTF-16 code units, so the limit check
// matches how a reader counts characters even if the pitch gains emoji.
const characterCount = [...entry].length;

if (entry.trim().length === 0) {
  throw new Error("Entry must not be blank.");
}

if (characterCount > LIMIT) {
  throw new Error(`Entry is ${characterCount} characters; limit is ${LIMIT}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(`Wrote entry.txt (${characterCount}/${LIMIT} characters) to ${outputDir}`);
