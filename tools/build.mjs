// Build the Arx bundle from src/parts.
// The parts are exact byte slices of the live bundle, each with a //! header line
// that this build strips, so the output is byte-identical to what is deployed.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const manifest = JSON.parse(readFileSync(join(root, 'src/manifest.json'), 'utf8'));

let out = '';
for (const part of manifest.parts) {
  const text = readFileSync(join(root, 'src/parts', part.file), 'utf8');
  out += text.replace(/^\/\/!.*\n/gm, '');
}

const target = join(root, 'assets/app.js');
writeFileSync(target, out);

const sha = createHash('sha256').update(Buffer.from(out, 'utf8')).digest('hex');
const expected = manifest.sha256;
const ok = sha === expected;
console.log(`built ${Buffer.byteLength(out)} bytes`);
console.log(`sha256 ${sha}`);
console.log(ok ? 'IDENTICAL to the baseline bundle' : `DIFFERENT from baseline ${expected}`);
process.exit(ok ? 0 : 1);
