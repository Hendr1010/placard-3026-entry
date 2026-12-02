import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Allen key, 2026, bent steel, 4 mm: shipped with a flat-pack shelf, turned once, then kept in the kitchen drawer for the rest of its owner's life, in case the shelf needed tightening again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}
if ((entry.match(/\./g) ?? []).length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a single period");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
