// Bitcoin Price Call — variant B (bearish / cautious).
// Writes one 280-character-max forecast to /output/entry.txt.
//
// The call: BTC/USD $48,900 at 21:00 WIB (14:00 UTC), 5 December 2026.
// Grounding (checked 5 Dec 2026 ~02:30 WIB, before the 20:49 WIB deadline):
//   - BTC broke below $50,000 on 4 Dec, its lowest since August 2024
//     (intraday low ~$48,900 on Binance; ~$49,700 at writing).
//   - Ninth straight weekly decline; down ~10% on 3 Dec and ~6% on 4 Dec.
//   - Price trades below the ~$52,900 realized price (average price at
//     which every coin last moved), so the average holder is underwater
//     and sellers still control the tape.
//   - Counter-risk named in the text: RSI near 28 is oversold, so a
//     sharp dead-cat bounce is possible — the call stays bearish but
//     does not pretend the risk is one-sided.
// The number $48,900 is the 4 Dec intraday low: the tape re-tests the
// level it just printed rather than inventing a new one, and a modest
// further slide from ~$49,700 fits a market still in free fall with no
// buyer stepping in ahead of the US jobs report.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC/USD $48,900 at 21:00 WIB, 5 Dec 2026. BTC just broke below $50,000 — lowest since Aug 2024 — after a 9th straight weekly decline, and trades below the ~$52,900 realized price, so sellers still control the tape. Risk: RSI near 28 is oversold, so a dead-cat bounce is possible.";

// Gate: the scorer requires 1–280 characters of UTF-8 text, not only
// whitespace. Fail loudly here instead of shipping an invalid entry.
if (FORECAST.length === 0 || FORECAST.length > 280 || FORECAST.trim().length === 0) {
  throw new Error(`Forecast must be 1-280 characters, got ${FORECAST.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log(`Wrote /output/entry.txt (${FORECAST.length} chars): ${FORECAST}`);
