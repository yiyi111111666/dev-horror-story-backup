// The One-Sentence Dev Horror Story — make.fun entry
// Bounty: https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9
// Reward: $2 total, 3 places (1st $1). Free entry, USDC in escrow.
// Deadline: 2026-12-11 08:10 Beijing = 2026-12-11 00:10 UTC
// Grader runs: node main.ts with MAKEFUN_OUTPUT_DIR=/output (empty, writable).
// Deterministic, no network, no env secrets, no time/random.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(new URL("./", import.meta.url).pathname, "out");
mkdirSync(outDir, { recursive: true });

const sentence =
  'On Friday night I deployed to production, watched the database vanish, and realised the only backup was a screenshot of the schema on my phone.';

writeFileSync(join(outDir, "line.txt"), sentence + "\n", "utf8");
writeFileSync(
  join(outDir, "dossier.json"),
  JSON.stringify(
    {
      title: "The One-Sentence Dev Horror Story",
      competition_url: "https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9",
      reward_total_usd: 2,
      places_paid: 3,
      entry_fee_usd: 0,
      sentence,
    },
    null,
    2,
  ) + "\n",
  "utf8",
);
console.log(sentence);
