// Publish the preview build under /arx/staging/ for a live check before promoting.
// Same page as the root, its own bundle and stylesheet, absolute paths so nothing
// resolves differently than it does at the root.
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const js = readFileSync(join(root, 'preview/assets/app.js'));
const css = readFileSync(join(root, 'preview/assets/app.css'));
const js10 = createHash('sha256').update(js).digest('hex').slice(0, 10);
const css10 = createHash('sha256').update(css).digest('hex').slice(0, 10);

mkdirSync(join(root, 'staging/assets'), { recursive: true });
writeFileSync(join(root, 'staging/assets/app.js'), js);
writeFileSync(join(root, 'staging/assets/app.css'), css);

let html = readFileSync(join(root, 'index.html'), 'utf8');
html = html.replace('<head>', '<head>\n    <base href="/arx/" />');
html = html.replace(/href="[^"]*app\.css[^"]*"/, 'href="/arx/staging/assets/app.css?v=' + css10 + '"');
html = html.replace(/src="[^"]*app\.js[^"]*"/, 'src="/arx/staging/assets/app.js?v=' + js10 + '"');
writeFileSync(join(root, 'staging/index.html'), html);
console.log('staging: app.js?v=' + js10 + ' app.css?v=' + css10);
