import json, re

# 1. the search grid clears the phone tab bar
css = '''
/* the last row must clear the tab bar and the home indicator */
@media(max-width:899px){.arx-srch{padding-bottom:calc(104px + env(safe-area-inset-bottom))}}
'''
p = '/workspace/arx/assets/geo.css'
s = open(p, encoding='utf-8').read()
if 'the last row must clear' not in s:
    open(p, 'a', encoding='utf-8').write(css)

# 2. chalets get chalet-sized areas, with price over area left believable
TARGET = {'EG': 25000, 'SA': 7000, 'AE': 15000}
p2 = '/workspace/arx/assets/demo-data.js'
src = open(p2, encoding='utf-8').read()
i = src.index('var LISTINGS')
j = src.index('];', i)
arr = json.loads(src[src.index('[', i):j + 1])
changes = []
for L in arr:
    if str(L.get('kind')) != 'chalet':
        continue
    area = int(L.get('size_sqm') or 0)
    if area >= 80:
        continue
    price = float(L.get('price') or 0)
    tgt = TARGET.get(L.get('country'), 20000)
    new = int(round((price / tgt) / 5.0) * 5)
    new = max(80, min(250, new))
    old_title = L['title']
    m = re.search(r'([\u0660-\u0669\d]+)\s*متر', old_title)
    if not m:
        continue
    def ar(n):
        return ''.join('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[int(d)] if d.isdigit() else d for d in str(n))
    new_title = old_title[:m.start(1)] + ar(new) + old_title[m.end(1):]
    changes.append((L['id'], area, new, old_title, new_title, int(price / new)))
    src = src.replace(old_title, new_title)
    src = re.sub(r'("id":\s*"%s"[\s\S]{0,400}?"size_sqm":\s*)%d' % (re.escape(L['id']), area),
                 lambda mm: mm.group(1) + str(new), src, count=1)
open(p2, 'w', encoding='utf-8').write(src)
for c in changes:
    print(c[0], 'area', c[1], '->', c[2], '| per m2', c[5], '|', c[4])
print('chalets changed:', len(changes))
