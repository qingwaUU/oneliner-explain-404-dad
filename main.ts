// One-line 404 explanation for Dad: plain words, no jargon, ends with what to do next.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const ENTRY = `The page isn't at this address. The link was wrong, or the page moved or was removed. It's not your fault. Go back and search the site for it.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
