// Build the app bundle from the source tree in src/app.
// Concatenates the parts (they form one function body, as the original bundle did)
// and minifies with the esbuild version pinned in package.json.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { buildSync } from 'esbuild';

const root = new URL('..', import.meta.url).pathname;
const target = process.argv[2] || 'preview';
const live = target === 'live';
const manifest = JSON.parse(readFileSync(join(root, 'src/app/manifest.json'), 'utf8'));

let source = '';
for (const part of manifest.parts) source += readFileSync(join(root, 'src/app', part.file), 'utf8');

const result = buildSync({
  stdin: { contents: source, resolveDir: root, loader: 'js' },
  write: false,
  minify: true,
  target: ['es2020'],
  legalComments: 'inline',
  charset: 'utf8',
});

const code = Buffer.from(result.outputFiles[0].contents);
if (live) {
  // promote to the live site: replace the bundle and point index.html at it
  writeFileSync(join(root, 'assets/app.js'), code);
  const sha10 = createHash('sha256').update(code).digest('hex').slice(0, 10);
  const css10 = createHash('sha256').update(readFileSync(join(root, 'assets/app.css'))).digest('hex').slice(0, 10);
  let page = readFileSync(join(root, 'index.html'), 'utf8');
  page = page
    .replace(/app\.js\?v=[a-f0-9]+/g, 'app.js?v=' + sha10)
    .replace(/app\.css\?v=[a-f0-9]+/g, 'app.css?v=' + css10);
  writeFileSync(join(root, 'index.html'), page);
  console.log(`live: assets/app.js ${code.length} bytes, app.js?v=${sha10}, app.css?v=${css10}`);
  process.exit(0);
}

const outDir = join(root, target, 'assets');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'app.js'), code);
copyFileSync(join(root, 'assets/app.css'), join(outDir, 'app.css'));
// the stylesheet loads its fonts relative to itself
for (const f of readdirSync(join(root, 'assets'))) {
  if (/\.(woff2?|ttf|otf)$/i.test(f)) copyFileSync(join(root, 'assets', f), join(outDir, f));
}

// preview page: same markup, its own asset paths and a noindex
const sha = createHash('sha256').update(code).digest('hex');
const cssSha = createHash('sha256').update(readFileSync(join(root, 'assets/app.css'))).digest('hex');

// The preview page lives at /arx/preview/ and borrows every asset from the root,
// except the bundle and stylesheet it is testing, which come from preview/assets.
let html = readFileSync(join(root, 'index.html'), 'utf8');
html = html
  .replace(/src="[^"]*app\.js[^"]*"/, 'src="./preview/assets/app.js?v=' + sha.slice(0, 10) + '"')
  .replace(/href="[^"]*app\.css[^"]*"/, 'href="./preview/assets/app.css?v=' + cssSha.slice(0, 10) + '"')
  .replace('<head>', '<head>\n<base href="../">\n<meta name="robots" content="noindex">');
writeFileSync(join(root, target, 'index.html'), html);
console.log(`built ${code.length} bytes -> ${target}/assets/app.js`);
console.log(`sha256 ${sha}`);
console.log(`baseline bundle was ${manifest.baseline_bundle_bytes} bytes (${manifest.baseline_bundle_sha256.slice(0, 10)})`);
