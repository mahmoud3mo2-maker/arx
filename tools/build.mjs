// Rebuild the last shipped bundle from its byte slices, for comparison only.
// This does not touch assets/app.js; the deployable build is tools/build-app.mjs.
// The parts are exact byte slices of the live bundle, each with a //! header line
// that this build strips, so the output is byte-identical to what is deployed.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const manifest = JSON.parse(readFileSync(join(root, 'src/manifest.json'), 'utf8'));

let out = '';
for (const part of manifest.parts) {
  const text = readFileSync(join(root, 'src/parts', part.file), 'utf8');
  out += text.replace(/^\/\/!.*\n/gm, '');
}

const target = join(root, 'reference/app.baseline.js');
mkdirSync(join(root, 'reference'), { recursive: true });
writeFileSync(target, out);

const sha = createHash('sha256').update(Buffer.from(out, 'utf8')).digest('hex');
const expected = manifest.sha256;
const ok = sha === expected;
console.log(`built ${Buffer.byteLength(out)} bytes`);
console.log(`sha256 ${sha}`);
console.log(ok ? 'IDENTICAL to the baseline bundle' : `DIFFERENT from baseline ${expected}`);
process.exit(ok ? 0 : 1);
