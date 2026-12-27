/* ---- a write that fails is kept, not lost ----
   Every write goes to the primary database. If the network drops, or the
   database answers 5xx, the request is kept in the browser and replayed until
   it lands, so a comment or a listing is not lost to a blip. A 4xx answer means
   the server refused it, and replaying that would be wrong.
   A queued write survives closing the tab, and is lost if site data is cleared.
   Large bodies (photos, voice notes) are not queued: they are refused loudly
   instead of pretending to have saved.

   A replay must never post the same thing twice. Every insert is given its own
   uuid id at the moment the user acts, before the first attempt, and the id is
   sent with the request. Those tables all have a uuid id primary key, so a
   second insert of the same id is refused by the database (409) instead of
   becoming a second row, and a 409 is treated as "already there". The few
   tables without an id are checked for the row before a replay instead.
   Nothing is thrown back at the app for a write that was kept: it answers with
   what the server would have answered, and the banner says it is not sent yet. */
(function () {
  if (!window.fetch || window.__arxQueueOn) return;
  window.__arxQueueOn = true;
  var KEY = "arx.queue", MAX_ITEMS = 50, MAX_BYTES = 1000000, RETRY_MS = 15000;
  var ID_TABLES = {
    comments: 1, listings: 1, messages: 1, stories: 1, reports: 1, reviews: 1, likes: 1,
    listing_events: 1, conversations: 1, comment_reactions: 1, reel_comments: 1,
    reel_comment_reactions: 1, message_reactions: 1, verification_documents: 1, profiles: 1
  };
  var real = window.fetch.bind(window);
  var timer = null, banner = null, flash = null;

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function save(q) {
    try { localStorage.setItem(KEY, JSON.stringify(q)); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent("arx:queued", { detail: { count: q.length } })); } catch (e) {}
    arm(q);
    paint(q);
  }
  function sizeOf(q) { try { return JSON.stringify(q).length; } catch (e) { return 0; } }
  function uuid() {
    try { if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID(); } catch (e) {}
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0, v = c === "x" ? r : ((r & 0x3) | 0x8);
      return v.toString(16);
    });
  }
  function tableOf(url) { var m = /\/rest\/v1\/([a-z_]+)/.exec(url); return m ? m[1] : ""; }
  function preferOf(init) {
    var h = (init && init.headers) || {};
    var v = "";
    try { Object.keys(h).forEach(function (k) { if (String(k).toLowerCase() === "prefer") v = String(h[k]); }); } catch (e) {}
    return v;
  }
  /* the id is chosen here, before the first attempt, so the first attempt and
     every replay carry the same one */
  function stamp(body, table) {
    if (!ID_TABLES[table] || typeof body !== "string") return null;
    var rows, single = false;
    try { rows = JSON.parse(body); } catch (e) { return null; }
    if (!rows || typeof rows !== "object") return null;
    if (!Array.isArray(rows)) { rows = [rows]; single = true; }
    var ids = [];
    rows.forEach(function (row) {
      if (!row || typeof row !== "object") return;
      if (!row.id) row.id = uuid();
      ids.push(row.id);
    });
    if (!ids.length) return null;
    return { body: JSON.stringify(single ? rows[0] : rows), rows: rows, single: single, ids: ids };
  }
  function keep(url, init, method, stamped) {
    var body = stamped ? stamped.body : (init && init.body);
    if (typeof body === "string" && body.length > MAX_BYTES / 10) return false;
    if (body && typeof body !== "string") return false;
    var q = load();
    if (q.length >= MAX_ITEMS || sizeOf(q) > MAX_BYTES) return false;
    var headers = {};
    try { Object.keys((init && init.headers) || {}).forEach(function (k) { headers[k] = init.headers[k]; }); } catch (e) {}
    q.push({
      url: url, method: method, headers: headers, body: body || null, at: Date.now(),
      key: stamped && stamped.ids.length ? stamped.ids[0] : null,
      table: tableOf(url)
    });
    save(q);
    return true;
  }
  /* what the server would have answered, so the app renders the row instead of
     an error. Nothing here pretends the row is in the database: the banner says
     it is not sent yet, and it is replaced by the real row once the replay lands. */
  function synth(init, stamped) {
    var rep = /return=representation/i.test(preferOf(init));
    var body = "";
    if (rep && stamped && stamped.rows) {
      var now = new Date().toISOString();
      var rows = stamped.rows.map(function (r) {
        var o = {};
        Object.keys(r).forEach(function (k) { o[k] = r[k]; });
        if (!o.created_at) o.created_at = now;
        return o;
      });
      body = JSON.stringify(stamped.single ? rows[0] : rows);
    }
    return new Response(body, { status: 201, headers: { "Content-Type": "application/json" } });
  }
  function replay() {
    var q = load();
    if (!q.length) return;
    var left = [], landed = 0, refused = 0, pending = q.length;
    q.forEach(function (item) {
      var send;
      if (item.table === "follows" && item.body) {
        /* follows has no id column, so ask whether the row is already there */
        var b = {};
        try { b = JSON.parse(item.body) || {}; } catch (e) {}
        if (b.follower_id && b.following_id) {
          send = real(item.url + (item.url.indexOf("?") >= 0 ? "&" : "?") + "select=follower_id&limit=1&follower_id=eq." +
            encodeURIComponent(b.follower_id) + "&following_id=eq." + encodeURIComponent(b.following_id),
            { method: "GET", headers: item.headers })
            .then(function (r) {
              if (!r.ok) return r;
              return r.json().then(function (rows) {
                if (Array.isArray(rows) && rows.length) return { ok: true, status: 200 };
                return real(item.url, { method: item.method, headers: item.headers, body: item.body });
              });
            });
        }
      }
      if (!send) send = real(item.url, { method: item.method, headers: item.headers, body: item.body });
      send.then(function (r) {
        /* 409 is the database refusing a second row with the same id: the first
           one is already in, which is exactly what a replay wants */
        if (r && (r.ok || r.status === 409)) { landed++; return; }
        if (r && r.status >= 400 && r.status < 500) { refused++; return; }
        left.push(item);
      }).catch(function () { left.push(item); })
        .then(function () {
          if (--pending === 0) {
            save(left);
            if (!left.length) {
              try { window.dispatchEvent(new CustomEvent("arx:queue-empty", { detail: { landed: landed, refused: refused } })); } catch (e) {}
              if (landed) say("تم إرسال ما كان محفوظًا", true);
            }
          }
        });
    });
  }
  function arm(q) {
    if (q.length && !timer) {
      /* a database outage with the network up is the case the online event never
         fires for, so the queue retries on its own clock. Nothing is sent while
         the queue is empty: the interval is cleared. */
      timer = setInterval(function () {
        if (document.visibilityState === "hidden") return;
        if (!load().length) { clearInterval(timer); timer = null; return; }
        replay();
      }, RETRY_MS);
    }
    if (!q.length && timer) { clearInterval(timer); timer = null; }
  }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[Number(d)]; }); }
  function el() {
    if (banner && document.body.contains(banner)) return banner;
    banner = document.createElement("div");
    banner.id = "arx-unsent";
    banner.setAttribute("dir", "rtl");
    banner.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:2147483000;" +
      "max-width:min(92vw,420px);background:#0b2038;color:#fff;border-radius:14px;padding:10px 14px;" +
      "font:600 13px/1.5 Cairo,system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.28);display:none;" +
      "text-align:right;direction:rtl";
    banner.innerHTML = '<div data-t style="display:flex;gap:8px;align-items:center;justify-content:flex-start">' +
      '<span data-n style="background:#f5b942;color:#0b2038;border-radius:9px;padding:1px 7px;font-weight:800;min-width:18px;text-align:center">٠</span>' +
      '<span data-m></span></div>' +
      '<div data-s style="font:500 11px/1.4 Cairo,system-ui,sans-serif;opacity:.78;margin-top:3px">ARX</div>';
    document.body.appendChild(banner);
    return banner;
  }
  function say(text, done) {
    var b = el();
    b.querySelector("[data-m]").textContent = text;
    b.querySelector("[data-n]").style.display = done ? "none" : "";
    b.style.display = "block";
    if (flash) clearTimeout(flash);
    if (done) flash = setTimeout(function () { b.style.display = "none"; }, 4000);
  }
  function markRows(q) {
    var old = document.querySelectorAll(".arx-unsent-chip");
    for (var i = 0; i < old.length; i++) if (old[i].parentNode) old[i].parentNode.removeChild(old[i]);
    q.forEach(function (item) {
      var text = "";
      try { var b = JSON.parse(item.body || "{}"); text = (b && (b.body || b.title || b.caption)) || ""; } catch (e) {}
      if (!text || text.length < 2) return;
      var nodes = document.querySelectorAll("p,span,div");
      for (var j = nodes.length - 1; j >= 0; j--) {
        var n = nodes[j];
        if (!n.children.length && n.textContent.trim() === String(text).trim()) {
          var chip = document.createElement("span");
          chip.className = "arx-unsent-chip";
          chip.textContent = " · لم يُرسل بعد";
          chip.style.cssText = "color:#b4761a;font-weight:700;white-space:nowrap";
          n.appendChild(chip);
          break;
        }
      }
    });
  }
  function paint(q) {
    if (!q.length) { markRows([]); return; }
    say("لم يُرسل بعد — محفوظ، وسيُرسل تلقائيًا عند عودة الاتصال", false);
    var n = banner && banner.querySelector("[data-n]");
    if (n) n.textContent = ar(q.length);
    markRows(q);
    /* the row React draws arrives a moment after the promise resolves */
    setTimeout(function () { markRows(load()); }, 400);
    setTimeout(function () { markRows(load()); }, 1500);
  }
  window.addEventListener("online", replay);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && load().length) replay();
  });
  function boot() {
    var q = load();
    arm(q);
    if (q.length) { paint(q); setTimeout(replay, 1500); }
    else setTimeout(replay, 6000);
  }
  if (document.readyState === "complete") boot();
  else window.addEventListener("load", boot);
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    var method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
    if (url.indexOf("supabase.co") < 0 || method === "GET" || method === "HEAD") return real(input, init);
    var stamped = null, sendInit = init;
    if (method === "POST" && init && typeof init.body === "string") {
      stamped = stamp(init.body, tableOf(url));
      if (stamped) {
        sendInit = {};
        Object.keys(init).forEach(function (k) { sendInit[k] = init[k]; });
        sendInit.body = stamped.body;
      }
    }
    var p = real(input, sendInit);
    function kept() {
      if (!keep(url, sendInit, method, stamped)) return null;
      return synth(sendInit, stamped);
    }
    return p.then(function (r) {
      if (r.ok || r.status < 500 || r.status === 409) return r;
      /* the database is up but failing: keep it too, a 5xx is not a refusal */
      return kept() || r;
    }).catch(function (err) {
      var s = kept();
      if (s) return s;
      throw err;
    });
  };
})();
