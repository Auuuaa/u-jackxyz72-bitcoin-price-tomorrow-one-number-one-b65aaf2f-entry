import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Tomorrow: One Number, One Reason
// Call for the Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026.
// Live check on 6 Dec 2026 ~02:51 UTC: BTC ~$43,150-$43,500 (Coinbase $43,152,
// Binance ~$43,190), after a sharp sell-off: Dec 4 close $45,500, Dec 5 close
// $45,028, intraday low $40,832 on Dec 6. The breakdown below the Dec 4 close
// and the faded bounce put sellers in control into the close, so the call is
// a modest further drift down toward the intraday low: $42,800.
// The text carries exactly one price and one sentence of reasoning, no
// ranges, no second numbers, and stays well inside the 280-character gate.
const entry =
  "$42,800\n\n" +
  "Bitcoin broke down below its December 4 close, swept the intraday low, and the relief bounce is fading as sellers stay in control into the close.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
