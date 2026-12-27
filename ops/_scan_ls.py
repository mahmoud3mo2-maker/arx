import re
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()
for m in re.finditer(r'localStorage\.(get|set|remove)Item\(([^)]{0,60})', s):
    print(m.group(0)[:90])
print('---- id() ----')
m = re.search(r'function id\(\)', s)
if m: print(s[m.start():m.start()+300])
print('---- arx.session keys ----')
for k in set(re.findall(r'"(arx[^"]{0,30})"', s)):
    print(k)
