import re
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()
m = re.search(r'function Jl\(', s)
print('idx', m.start() if m else None)
if m:
    print(s[m.start():m.start() + 1200].replace('\n', ' '))
