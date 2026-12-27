import re, sys
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()
print('len', len(s))
for m in re.finditer(r'method:"POST"', s):
    a = max(0, m.start() - 800)
    b = min(len(s), m.end() + 400)
    seg = s[a:b]
    tabs = re.findall(r'rest/v1/([a-z_]+)', seg)
    print('--- POST at', m.start(), 'tables', tabs[-2:] if tabs else [])
    print('   ', seg[-380:].replace('\n', ' '))
