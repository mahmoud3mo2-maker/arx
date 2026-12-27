import re
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()
# find the Mu definition
for m in re.finditer(r'(async )?function Mu\(', s):
    print('=== Mu def at', m.start())
    print(s[m.start():m.start()+1400].replace('\n', ' '))
    print()
