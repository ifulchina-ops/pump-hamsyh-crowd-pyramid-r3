# Crowd Pyramid R3 — Split Graduation Harvest

[![make.fun](https://make.fun/badge/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3.svg)](https://make.fun/c/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3)
[![rank](https://make.fun/badge/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3/ifulchina-ops/pump-hamsyh-crowd-pyramid-r3/rank.svg)](https://make.fun/c/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3)
[![reward](https://make.fun/badge/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3/ifulchina-ops/pump-hamsyh-crowd-pyramid-r3/reward.svg)](https://make.fun/c/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3)

Competition: [Pump.fun 6h Paper Sprint: Sharpest Trading Bot Wins](https://make.fun/c/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3)
· [Bounty page](https://make.fun/bounty/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3)

A deterministic pump.fun bonding-curve bot for the make.fun replay harness. It reads each
curve's rolling trade tape and only enters when the window proves broad two-way demand:
many distinct buyers, real net SOL inflow, sells present against the buys, and no single
wallet dominating. Exceptional breadth earns a strong tier with a large equity-scaled
stake; a completer door admits mature heavy-flow curves. Positions pyramid with growing
adds gated on inflow and position health, bank part of a win at +70%, trail the rest, and
are cut by stop-loss, flow-fade, creator-sell, whale-sell, and time stops. A coin that
exits at a real loss is banned for the rest of the run.

**What R3 changes vs R2:**

- **Split graduation harvest.** R2 banked 48% once at 75 SOL real reserves. R3 banks
  48% at 75 SOL and 40% of the remainder again at 79 SOL, riding what is left under
  the widened near-graduation stop and trail. Two smaller banks spread the
  completion-timing risk: one harvest either banks too much before a completer
  finishes or too little before it fades.
- **Proven-weak stop.** The weak stop is 14%, and a weak position that has already
  traded green (peak close value at or above basis) earns a 17% stop. Room follows
  proof instead of being granted to every weak entry.
- **Tighter strong stop (18%, was 22%)** and an **earlier drawdown shrink** (stakes
  halve at 15% equity drawdown, was 18%): cut strong losers sooner and press less
  while the run is underwater.
- **Wider whale window:** a whale sell stays an exit signal for 8 slots (was 3), so a
  position opened just after the whale print still reacts to it.

Every change was gated head-to-head against the standing R2 entry on identical local
regimes (full dev window across several fail-draw seeds, mint-universe halves and
quarters, and a 2x-fee stress) plus the kit's official local grade, and only shipped
because the worst repeated full-run margin cleared the measured local-to-server
divergence band with no regime negative and drawdown improved.

Dev-window numbers are entry quality only. The final is judged on hidden data from
after entries close, so no dev return here is a forecast.

## Files

- `main.ts` — entrypoint
- `strategy.ts` — the strategy (deterministic; no I/O, no randomness, no wall clock)
- `vendor/makefun-bot.ts` — make.fun replay SDK, vendored from the competition kit

Licensed 0BSD (see `LICENSE`).
