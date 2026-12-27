import io, re
p = '/workspace/arx/assets/geo-ui.js'
s = io.open(p, encoding='utf-8').read()
start_marker = '/* ---- a write that fails is kept, not lost ----'
end_marker = '/* ---- keep both databases awake ----'
a = s.index(start_marker)
b = s.index(end_marker)
new = io.open('/workspace/arx/ops/_queue_block.js', encoding='utf-8').read().rstrip() + '\n\n'
s2 = s[:a] + new + s[b:]
# 409 on a first attempt means the row is already there: read it as success
old = """    return p.then(function (r) {
      if (r.ok || r.status < 500 || r.status === 409) return r;"""
new2 = """    return p.then(function (r) {
      if (r.ok) return r;
      /* the row is already in: same id, so this is a duplicate, not a failure */
      if (r.status === 409) return synth(sendInit, stamped) || r;
      if (r.status < 500) return r;"""
assert old in s2
s2 = s2.replace(old, new2)
io.open(p, 'w', encoding='utf-8').write(s2)
print('spliced, old block', b - a, 'bytes -> new', len(new))
