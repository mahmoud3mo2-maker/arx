import json, re
p = '/workspace/arx/assets/demo-data.js'
src = open(p, encoding='utf-8').read()
i = src.index('var LISTINGS'); j = src.index('];', i)
arr = json.loads(src[src.index('[', i):j + 1])

def base(u): return str(u or '').split('?')[0].split('/').pop()
AR = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'
def ar(n): return ''.join(AR[int(d)] if d.isdigit() else d for d in str(n))

# --- 1. العليا two-room flat: 80 m2 at 1.9M reads like a shoebox at penthouse money
for L in arr:
    if L.get('area') == 'العليا' and int(L.get('size_sqm') or 0) < 120:
        old = L['title']; new = re.sub(r'([\u0660-\u0669\d]+)(\s*متر)', ar(150) + r'\2', old, count=1)
        src = src.replace(old, new)
        src = re.sub(r'("id":\s*"%s"[\s\S]{0,400}?"size_sqm":\s*)%d' % (re.escape(L['id']), int(L['size_sqm'])),
                     lambda m: m.group(1) + '150', src, count=1)
        print('area fix', L['id'], L['size_sqm'], '-> 150 |', new, '| per m2', int(float(L['price']) / 150))

# --- 2. no photograph twice in the feed
arr = json.loads(src[src.index('[', src.index('var LISTINGS')):src.index('];', src.index('var LISTINGS')) + 1])
used = {}
dups = []
for L in arr:
    for ph in (L.get('photos') or [])[:1]:
        b = base(ph)
        if b in used:
            dups.append((L['id'], b, used[b]))
        else:
            used[b] = L['id']
print('duplicate leads:', dups)

pool = ['ext-%02d' % k for k in range(1, 18)]
import os
assets = os.listdir('/workspace/arx/assets')
ext_files = {}
for f in assets:
    m = re.match(r'(ext-\d\d)-[A-Z0-9]+\.jpg$', f)
    if m:
        ext_files[m.group(1)] = f
taken = set(used.keys())
free = [ext_files[k] for k in sorted(ext_files) if ext_files[k] not in taken]
print('free exteriors:', len(free))
for lid, b, owner in dups:
    if not free:
        break
    newfile = free.pop(0)
    newurl = 'https://mahmoud3mo2-maker.github.io/arx/assets/' + newfile
    # first photo of that listing, in the LISTINGS block
    pat = re.compile(r'("id":\s*"%s"[\s\S]{0,600}?"photos":\s*\[\s*")[^"]+(")' % re.escape(lid))
    src, n = pat.subn(lambda m: m.group(1) + newurl + m.group(2), src, count=1)
    # and the same listing's photo in the feed copy
    src = src.replace('assets/' + b, 'assets/' + newfile) if b in src else src
    print('reassigned', lid, b, '->', newfile, 'replacements', n)
open(p, 'w', encoding='utf-8').write(src)
print('written')
