import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const LINE = "I didn't jam on page 12; I judged page 12.";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(__dirname, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, 'entry.txt'), LINE, 'utf-8');
