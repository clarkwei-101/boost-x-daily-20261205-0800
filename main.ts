import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? './output';
const path = join(dir, 'entry.txt');
const text = 'A make.fun entry.';

const writeEntry = () => {
  mkdirSync(dir, { recursive: true });
  writeFileSync(path, text, 'utf8');
};

writeEntry();
export default { writeEntry };
