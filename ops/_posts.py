import re
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()
# find where live posts are built from listings
for pat in ['authorId:', 't6=']:
    idxs = [m.start() for m in re.finditer(re.escape(pat), s)][:8]
    print('==', pat, len(idxs))
    for i in idxs:
        print('   ', s[max(0, i - 220):i + 160].replace('\n', ' ')[:360])
        print()
