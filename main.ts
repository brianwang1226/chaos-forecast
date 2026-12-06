import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The 2027 Chaos Forecast Open ($2 winner-take-all, gate 1-140 chars): one line forecasting how chaotic the 2027 economic crisis will be. Shell copied from the board's visible winners (ATM line / egg shelf / factory gate): "2027: <scene>, <number>, and <voice> says: <quote>". Two beats (2,000 people queue for 12 warehouse shifts -> the guard tells them to come back cheaper), countable (2,000, 12), kicker 3 words, no explaining. Entry verified 90 chars (64.3% of the 140 cap) by check-draft.py static + --run; avoids the visible board premises (ATM line 400 people, egg shelf $14, rice Rp120,000, factory gate 3,200 pink slips, power bill $480, mortgage 14%, card declines $18, food bank line, petrol queue, delivery app $1.10).
const entry = "2027: 2,000 people queue for 12 warehouse shifts, and the guard says: \"Come back cheaper.\"";
// Gate guard: the competition accepts 1-140 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 140) throw new Error(`entry is ${[...entry].length} chars, outside the 1-140 gate`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
