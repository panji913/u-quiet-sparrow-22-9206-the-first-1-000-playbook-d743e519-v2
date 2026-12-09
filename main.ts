// The First $1,000 Playbook — main.ts
//
// Writes one short, concrete plan for making $1,000 in the first week
// with an AI agent to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output/entry.txt). Deterministic: no network,
// no clock, no randomness — the same bytes on every run.
//
// Run locally:  MAKEFUN_OUTPUT_DIR=output node main.ts
// (Node 22.18+ runs this TypeScript file as-is.)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAYBOOK: string = "Day 1: pick one trade — plumbers, electricians, roofers. List 40 local firms from Google Maps, note the ones with no after-hours reply. Day 2: build a missed-call agent in one afternoon: it answers, takes the caller's name, job and postcode, texts a quote slot, and books it into the firm's calendar. Cost: about $20 of AI credit. Day 3: ring 20 firms, offer a 7-day trial: $250 if it books 5 real jobs. Day 4: switch on the first 2 firms that say yes, watch every call, fix the replies nightly. Day 5: ring 20 more firms with the first week's bookings as proof. Day 6: sign firms 3 and 4. Day 7: hand over the agent and the call log. Money: 50% upfront ($500) when each firm signs, 50% ($500) on handover day. 4 firms × $250 = $1,000. First action today: open Google Maps and list 10 plumbers near you.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile: string = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PLAYBOOK, "utf8");

console.log(`Wrote ${PLAYBOOK.length} characters to ${outFile}`);
