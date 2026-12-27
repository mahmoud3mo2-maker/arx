import io, re
s = io.open('/workspace/arx/assets/geo-ui.js', encoding='utf-8').read()
for m in re.finditer(r'style\.display\s*=\s*[^;]{0,60};', s):
    line = s[:m.start()].count('\n') + 1
    ctx = s[max(0, m.start() - 200):m.start() + 80].replace('\n', ' ')
    print('line', line, '|', m.group(0)[:60])
    print('    ctx:', ctx[-190:])
