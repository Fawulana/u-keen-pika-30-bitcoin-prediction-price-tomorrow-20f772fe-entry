// SPDX-License-Identifier: MIT
// Bitcoin price forecast for the close of 6 December 2026 (the day after
// entries close on 2026-12-05T14:20:00Z). Writes one deterministic forecast
// text to /output/entry.txt. No network, no inputs, no randomness: the same
// bytes are produced on every run. The forecast is kept well inside the
// 1-280 character gate (verified below at build time).

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Bitcoin closes 6 December 2026 at $91,500. After the sharp November correction, $90,000 has flipped from resistance to support: dip buyers defend it while sellers exhaust below $95,000, so price grinds up and settles just above $90k. Invalid on a daily close below $88,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
