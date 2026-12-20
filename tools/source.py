import json, os, re, hashlib, subprocess, sys

BUNDLE = 'assets/app.js'
OUT = 'src/app'
TARGET = 60000

raw = open(BUNDLE, encoding='utf-8').read()

# 1. pretty-print the whole bundle (formatting only, same program)
pretty = subprocess.run(['prettier', '--parser', 'babel'], input=raw, capture_output=True, text=True)
if pretty.returncode != 0:
    sys.exit('prettier failed: ' + pretty.stderr[:400])
src = pretty.stdout

# 2. find top-level statement boundaries inside the outer function
i = 0
n = len(src)
depth = 0
base_depth = None
cuts = []
regex_ok = True
while i < n:
    c = src[i]
    if c in '"\'`':
        q = c
        i += 1
        while i < n:
            if src[i] == '\\':
                i += 2
                continue
            if src[i] == q:
                i += 1
                break
            i += 1
        regex_ok = False
        continue
    if c == '/' and i + 1 < n and src[i+1] == '/':
        j = src.find('\n', i)
        i = n if j < 0 else j + 1
        continue
    if c == '/' and i + 1 < n and src[i+1] == '*':
        j = src.find('*/', i + 2)
        i = n if j < 0 else j + 2
        continue
    if c == '/' and regex_ok:
        i += 1
        in_class = False
        while i < n:
            ch = src[i]
            if ch == '\\':
                i += 2
                continue
            if ch == '[':
                in_class = True
            elif ch == ']':
                in_class = False
            elif ch == '/' and not in_class:
                i += 1
                break
            elif ch == '\n':
                break
            i += 1
        regex_ok = False
        continue
    if c in '([{':
        depth += 1
        if base_depth is None and c == '{':
            base_depth = depth
    elif c in ')]}':
        depth -= 1
    elif c == ';' and base_depth is not None and depth == base_depth:
        cuts.append(i + 1)
    if not c.isspace():
        regex_ok = c in '=,;:!&|?+-*%<>~^([{'
    i += 1

bounds = [0] + cuts + [n]
sections = []
start = 0
for b in bounds[1:]:
    if b - start >= TARGET:
        sections.append((start, b))
        start = b
if start < n:
    sections.append((start, n))
sections = [x for x in sections if x[1] > x[0]]

os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    os.remove(os.path.join(OUT, f))

HINTS = [('arxShareSheet', 'share-sheet'), ('arxConfirmSheet', 'confirm-sheet'),
         ('arxDeleteMediaUrls', 'delete-media'), ('async function arxShare', 'send-sheet'),
         ('W1f', 'create-flow'), ('bn-ed-canvas', 'video-editor'),
         ('bn-reel', 'reels'), ('bn-story', 'stories'), ('bn-post', 'feed'),
         ('bn-bubble', 'messages'), ('bn-set', 'profile'), ('bn-comment', 'comments'),
         ('rest/v1/listings', 'data-listings'), ('rest/v1/profiles', 'data-profiles'),
         ('auth/v1', 'auth'), ('reel_comments', 'reel-comments'), ('/stories', 'stories-data'),
         ('bn-tabs', 'navigation'), ('bn-card', 'cards'), ('i18n', 'strings')]

parts = []
for idx, (a, b) in enumerate(sections):
    chunk = src[a:b]
    labels = [label for key, label in HINTS if key in chunk]
    labels = list(dict.fromkeys(labels))
    name = '%02d-%s.js' % (idx, labels[0] if labels else 'part')
    open(os.path.join(OUT, name), 'w', encoding='utf-8').write(chunk)
    parts.append({'file': name, 'features': labels})

manifest = {
    'note': 'Ordered source files of the app. They concatenate into one function body, exactly as the original bundle did. tools/build.mjs concatenates them and minifies with the pinned esbuild.',
    'baseline_bundle_sha256': hashlib.sha256(raw.encode('utf-8')).hexdigest(),
    'baseline_bundle_bytes': len(raw.encode('utf-8')),
    'parts': parts,
}
open('src/app/manifest.json', 'w', encoding='utf-8').write(json.dumps(manifest, indent=1) + '\n')
print('parts', len(parts), 'pretty bytes', len(src.encode('utf-8')))
