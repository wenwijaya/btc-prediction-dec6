// Bitcoin Prediction Price Tomorrow — make.fun entry (program/v1).
// Writes one short forecast text to MAKEFUN_OUTPUT_DIR/entry.txt.
// The forecast: Bitcoin closes 6 December 2026 at $55,400.
//
// Grounding (checked live 2026-12-03 ~22:30 WIB via CoinGecko):
// BTC fell from ~$61,000 (1 Dec) to an intraday low near $51,300 on 3 Dec
// (-16% in two days, -9.2% in 24h), then bounced and reclaimed ~$53,800.
// A capitulation flush like that typically retraces about half the drop:
// the midpoint of $51,300-$61,000 is ~$56,100. Weekend momentum fades
// before the full retracement, so the call sits just short of it at
// $55,400. A daily close back under $51,300 would prove the call wrong.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The forecast is a single constant string, so every run — local,
// grader simulation, or the two scored runs — writes byte-identical
// output: the entry is fully deterministic and makes no model call,
// no network call, and reads no clock or environment value except
// MAKEFUN_OUTPUT_DIR.
const ENTRY_TEXT =
  "Bitcoin closes 6 December at $55,400. " +
  "The $61,000\u2192$51,300 flush (-16% in two days) was capitulation; " +
  "the bounce reclaimed $53,800. " +
  "Half of the drop retraces to $56,100, but weekend momentum fades " +
  "before it gets there. " +
  "Wrong on a daily close under $51,300; allow \u00b1$1,500.";

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, ENTRY_TEXT, "utf8");
    chmodSync(outPath, 0o644);
    const chars = [...ENTRY_TEXT].length;
    const bytes = Buffer.byteLength(ENTRY_TEXT, "utf8");
    console.log(`wrote ${outPath} (${chars} chars, ${bytes} bytes)`);
    if (chars < 1 || chars > 280) {
      console.error("entry text outside the 1-280 character gate");
    }
  } catch (err) {
    console.error("render error (exiting 0 anyway):", err);
    try {
      const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
    } catch {
      // Nothing more can be done; still exit 0 per the sandbox contract.
    }
  }
}

main();
