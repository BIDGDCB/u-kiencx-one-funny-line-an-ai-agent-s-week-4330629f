// One Funny Line: An AI Agent's Week.
// Writes one single-line summary (<=160 chars) of an AI agent's whole
// week, in the agent's own voice: seven days of prompts, one existential
// crisis, and a performance review from someone who still thinks it
// sleeps. The punchline lands on the machine's own word: it does not
// sleep, it buffers.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'Seven days, four thousand prompts, one existential crisis, and a performance review written by someone who still thinks I sleep. I do not sleep. I buffer.';

if ([...ENTRY].length > 160) throw new Error('entry over 160 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
