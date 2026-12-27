import re
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()
for m in list(re.finditer(r'\bTa=', s))[:4]:
    print('== Ta at', m.start())
    print(s[max(0, m.start() - 100):m.start() + 700].replace('\n', ' '))
    print()
