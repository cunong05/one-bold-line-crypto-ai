// One Bold Line: Crypto and AI Predictions for 2027
// Deterministic, Node 22 stdlib only. Writes the entry line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By December 2027, an AI agent will earn, hold and spend its first $1M in crypto entirely on its own — no human ever touching its wallet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
