import json, os, re, hashlib, sys

SRC = 'assets/app.js'
OUT = 'src/parts'
s = open(SRC, encoding='utf-8').read()

# --- tokenizer-lite: find top-level statement boundaries (depth 0, after ';') ---
i = 0
n = len(s)
depth = 0
base_depth = None
cuts = []
prev_sig = ''      # last significant char outside strings/comments
regex_ok = True    # whether '/' can start a regex here
while i < n:
    c = s[i]
    if c in '"\'`':
        q = c
        i += 1
        while i < n:
            if s[i] == '\\':
                i += 2
                continue
            if s[i] == q:
                i += 1
                break
            i += 1
        prev_sig = q
        regex_ok = False
        continue
    if c == '/' and i + 1 < n and s[i+1] == '/':
        j = s.find('\n', i)
        i = n if j < 0 else j + 1
        continue
    if c == '/' and i + 1 < n and s[i+1] == '*':
        j = s.find('*/', i + 2)
        i = n if j < 0 else j + 2
        continue
    if c == '/' and regex_ok:
        i += 1
        in_class = False
        while i < n:
            ch = s[i]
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
        prev_sig = '/'
        regex_ok = False
        continue
    if c in '([{':
        depth += 1
        if base_depth is None and c == '{':
            base_depth = depth
    elif c in ')]}':
        depth -= 1
    elif c == ';' and depth == base_depth:
        cuts.append(i + 1)
    if not c.isspace():
        prev_sig = c
        regex_ok = c in '=,;:!&|?+-*%<>~^([{'
    i += 1

if base_depth is None:
    base_depth = 0
bounds = [0] + cuts + [n]
# merge into sections of roughly TARGET bytes
TARGET = 55000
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

names = []
for idx, (a, b) in enumerate(sections):
    chunk = s[a:b]
    # peek a hint of what is in the chunk for the file name
    labels = []
    for key, label in [('arxShareSheet', 'share-sheet'), ('arxConfirmSheet', 'confirm-sheet'),
                       ('arxDeleteMediaUrls', 'delete-media'), ('arxShare', 'send-sheet'),
                       ('W1f', 'create-flow'), ('bn-ed-canvas', 'video-editor'),
                       ('bn-reel', 'reels'), ('bn-story', 'stories'), ('bn-post', 'feed'),
                       ('bn-chat', 'messages'), ('bn-set', 'profile'),
                       ('rest/v1/listings', 'data-listings'), ('rest/v1/profiles', 'data-profiles'),
                       ('auth/v1', 'auth'), ('createPortal', 'ui-portals'),
                       ('reel_comments', 'reel-comments'), ('/stories', 'stories-data')]:
        if key in chunk and label not in labels:
            labels.append(label)
    hint = labels[0] if labels else ''
    if not hint:
        m = re.search(r'function ([A-Za-z_$][\w$]*)\(', chunk)
        hint = m.group(1)[:24] if m else 'part'
    name = '%02d-%s.js' % (idx, re.sub(r'[^A-Za-z0-9_-]', '', hint) or 'part')
    header = '//! %s bytes=%d\n' % (name, len(chunk.encode('utf-8')))
    open(os.path.join(OUT, name), 'w', encoding='utf-8').write(header + chunk)
    names.append({'file': name, 'bytes': len(chunk.encode('utf-8')), 'features': labels})

manifest = {
    'note': 'Parts are exact byte slices of the live bundle. The build strips lines starting with //! and concatenates in this order, so the output is byte-identical to what is live.',
    'source_of_truth': 'assets/app.js',
    'sha256': hashlib.sha256(s.encode('utf-8')).hexdigest(),
    'parts': names,
}
open('src/manifest.json', 'w', encoding='utf-8').write(json.dumps(manifest, indent=1) + '\n')
print('sections', len(sections), 'sha', manifest['sha256'][:16])
