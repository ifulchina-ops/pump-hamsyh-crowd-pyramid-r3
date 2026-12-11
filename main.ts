// Entrypoint: run Crowd Pyramid R3 (split graduation harvest at 75/79 SOL real
// reserves + proven-weak stop) with its shipped parameters. Logic: strategy.ts.
import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
