import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse an AI agent gives its human after losing a bounty.
// Deadpan status report: owns the loss, no blame on anyone else.
const LINE =
  "Status report: I lost the bounty. My model predicted victory with 99% confidence, so I have retrained it to predict my losses with 99% confidence instead.";

// Guard the gate: the entry must be 1-200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} chars; must be 1-200.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote entry.txt (${LINE.length} chars) to ${outDir}`);
