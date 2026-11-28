import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const LINE = "I didn't print your PDF in duplex to save paper; I wanted to double your disappointment.";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(__dirname, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, 'entry.txt'), LINE, 'utf-8');
