import io
p = '/workspace/arx/assets/geo-ui.js'
s = io.open(p, encoding='utf-8').read()

old = """  function replay() {
    var q = load();
    if (!q.length) return;
    var left = [], landed = 0, refused = 0, pending = q.length;"""
new = """  /* a queued write can sit long enough for the session token to expire, so the
     token is taken fresh from the stored session at replay time, never from the
     copy that was frozen into the queue when the write failed */
  function freshToken() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i), v = localStorage.getItem(k);
        if (!v || v.indexOf("access_token") < 0) continue;
        try { var o = JSON.parse(v); if (o && o.access_token) return o.access_token; } catch (e) {}
      }
    } catch (e) {}
    return null;
  }
  function sendHeaders(item) {
    var h = {};
    try { Object.keys(item.headers || {}).forEach(function (k) { h[k] = item.headers[k]; }); } catch (e) {}
    var t = freshToken();
    if (t) Object.keys(h).forEach(function (k) { if (k.toLowerCase() === "authorization") h[k] = "Bearer " + t; });
    return h;
  }
  function replay() {
    var q = load();
    if (!q.length) return;
    var left = [], landed = 0, refused = 0, pending = q.length;"""
assert old in s
s = s.replace(old, new)

old2 = """      if (!send) send = real(item.url, { method: item.method, headers: item.headers, body: item.body });
      send.then(function (r) {
        /* 409 is the database refusing a second row with the same id: the first
           one is already in, which is exactly what a replay wants */
        if (r && (r.ok || r.status === 409)) { landed++; return; }
        if (r && r.status >= 400 && r.status < 500) { refused++; return; }
        left.push(item);
      }).catch(function () { left.push(item); })"""
new2 = """      var hd = sendHeaders(item);
      if (!send) send = real(item.url, { method: item.method, headers: hd, body: item.body });
      send.then(function (r) {
        /* 409 is the database refusing a second row with the same id: the first
           one is already in, which is exactly what a replay wants */
        if (r && (r.ok || r.status === 409)) { landed++; return; }
        item.tries = (item.tries || 0) + 1;
        /* 401/403 is a stale token, not a refusal: try again next tick */
        if (r && (r.status === 401 || r.status === 403)) { if (item.tries < 40) left.push(item); else refused++; return; }
        if (r && r.status >= 400 && r.status < 500) { refused++; return; }
        if (item.tries > 400) { refused++; return; }
        left.push(item);
      }).catch(function () { left.push(item); })"""
assert old2 in s
s = s.replace(old2, new2)

old3 = """              if (Array.isArray(rows) && rows.length) return { ok: true, status: 200 };
                return real(item.url, { method: item.method, headers: item.headers, body: item.body });"""
if old3 not in s:
    old3 = """                if (Array.isArray(rows) && rows.length) return { ok: true, status: 200 };
                return real(item.url, { method: item.method, headers: item.headers, body: item.body });"""
new3 = """                if (Array.isArray(rows) && rows.length) return { ok: true, status: 200 };
                return real(item.url, { method: item.method, headers: sendHeaders(item), body: item.body });"""
assert old3 in s, 'follows send line not found'
s = s.replace(old3, new3)

old4 = """            { method: "GET", headers: item.headers })"""
new4 = """            { method: "GET", headers: sendHeaders(item) })"""
assert old4 in s
s = s.replace(old4, new4)

io.open(p, 'w', encoding='utf-8').write(s)
print('patched replay')
