import re
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()
i = s.find('profiles?id=eq.')
while i > 0:
    seg = s[max(0, i - 700):i + 260]
    if 'PATCH' in seg or 'method:"PATCH"' in seg:
        print('=== site', i)
        print(seg.replace('\n', ' '))
        print()
    i = s.find('profiles?id=eq.', i + 1)
