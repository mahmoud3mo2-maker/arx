import re
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()
calls = []
for m in re.finditer(r'Mu\(', s):
    seg = s[m.start():m.start()+260]
    tm = re.search(r'/rest/v1/([a-z_]+)', seg)
    if not tm:
        continue
    table = tm.group(1)
    method = 'POST?' if 'method:"PATCH"' not in seg[:160] and 'method:"DELETE"' not in seg[:160] else ('PATCH' if 'method:"PATCH"' in seg[:160] else 'DELETE')
    body = 'body:' in seg
    calls.append((table, method, body, seg[:150].replace('\n', ' ')))
for c in calls:
    print(c[0], '|', c[1], '| body:', c[2])
print()
print('distinct tables:', sorted(set(c[0] for c in calls)))
print()
for c in calls:
    if c[2]:
        print('BODY ->', c[3])
