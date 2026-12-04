import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One definite call for 21:00 WIB (14:00 UTC) on 5 December 2026.
// Context at writing (2026-12-04 ~03:28 UTC): BTC near $52,451 after an
// 11.6% flush from about $59,363 to an intraday low near $50,900, then a
// bounce off that low. Half of that drop retraced from the low is
// $50,900 + ($59,363 - $50,900) / 2 = about $55,100.
const forecast =
  "BTC $55,100 at 21:00 WIB, 5 Dec. After an 11.6% capitulation flush " +
  "from $59,363 to $50,900, the bounce to $52,451 shows buyers defending " +
  "the low; short-covering should retrace half that drop, landing " +
  "$55,100. Risk: a break below $50,900 voids this and opens $48,000.";

// Gate check: the entry must be 1-280 characters and not only whitespace.
const charCount = [...forecast].length;
if (charCount < 1 || charCount > 280 || forecast.trim().length === 0) {
  throw new Error(`forecast must be 1-280 characters, got ${charCount}`);
}
if (!forecast.includes("$55,100")) {
  throw new Error("forecast must name its specific BTC/USD price");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, forecast, "utf8");
console.log(`wrote ${charCount} characters to ${outputPath}`);
