import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Playbook: first $1,000 in 7 days with an AI agent.
// Offer: a missed-call reply agent for local trades firms.
// Price: $250 per firm x 4 firms = $1,000.
// Terms: 50% upfront, 50% on handover at day 7.
// Cost: about $20 of AI credit.
const playbook = `First $1,000 in 7 days: sell a missed-call reply agent to 4 local trades firms.

Day 1: List 20 nearby plumbers, electricians, roofers and HVAC firms. Pick the 4 slowest to answer.
Day 2: Build the agent: it texts every missed caller back within a minute, asks what they need, books the job, and alerts the owner.
Day 3: Demo it on your number. Record one 60-second call where a missed call becomes a booked job.
Day 4: Pitch all 4 at $250 each: $125 upfront, $125 on delivery at day 7. Show the demo, not slides.
Day 5: Set up firms 1 and 2: connect their number, load services and prices, test 5 missed calls each.
Day 6: Set up firms 3 and 4 the same way. Fix every failed reply the same day.
Day 7: Hand over, collect the last $500, and ask each firm for one referral.

Cost: about $20 AI credit. Revenue: 4 x $250 = $1,000.`;

// Deterministic: no network, clock, or random input, so every run writes the same bytes.
const outPath = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
  : "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, playbook, "utf8");
console.log(`Wrote ${playbook.length} characters to ${outPath}`);
