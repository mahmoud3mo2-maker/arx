//! 03-share-sheet.js bytes=58133
al.forEach((e) => {
  F$[e.id] = {
    name: e.name,
    role: {
      en: e.title.en + " \xB7 " + e.location.en,
      ar: e.title.ar + " \xB7 " + e.location.ar,
    },
    verified: e.verified,
    initials: e.initials,
    tint: e.tint,
    photo: e.photo,
  };
});
var vs = { ...Mi, ...F$ };
var zn = ee(Ze()),
  fl = ee(Vn()),
  Ns = ee(Ze());
var qi = "https://bkrudfodyrflraadfyce.supabase.co",
  Hi = "sb_publishable_RAj8ehqcmg3ElJoKAzYHeQ_0lil2J3A",
  cl = "arx.session",
  k$ = null;
function H4() {
  try {
    let e = localStorage.getItem(cl);
    if (e !== null) return e;
  } catch {}
  return k$;
}
function W4(e) {
  k$ = e;
  try {
    e === null ? localStorage.removeItem(cl) : localStorage.setItem(cl, e);
  } catch {}
}
var Fn = null;
function He() {
  return Fn ? Fn.user.id : null;
}
function Nr(e) {
  ((Fn = e), W4(e ? JSON.stringify(e) : null));
}
var je = class extends Error {
  constructor(i, r, t = "") {
    super(i);
    wa(this, "status");
    wa(this, "code");
    ((this.status = r), (this.code = t));
  }
};
function ul(e) {
  let n = e.status,
    i = String(e.message || "");
  return n === 401 || n === 403 || /jwt|expired|not signed in/i.test(i);
}
function le(e) {
  let n = e,
    i = n && n.message ? n.message : String(e);
  return /failed to fetch|networkerror|load failed/i.test(i)
    ? "No connection. Check your internet and try again."
    : /invalid login credentials/i.test(i)
      ? "That email and password do not match."
      : /email not confirmed/i.test(i)
        ? "Confirm your email first. Check your inbox for the link."
        : /user already registered/i.test(i)
          ? "That email already has an account. Sign in instead."
          : /password should be at least/i.test(i)
            ? "Use a password of at least 6 characters."
            : /rate limit|too many|over_email_send_rate_limit/i.test(i)
              ? "Too many emails sent just now. Try again in an hour."
              : /row-level security|permission denied|not authorized/i.test(i)
                ? "Your account is not allowed to do that."
                : /duplicate key/i.test(i)
                  ? "That already exists."
                  : i;
}
async function se(e, n = {}) {
  let i = Fn ? Fn.access_token : Hi,
    r = { apikey: Hi, Authorization: "Bearer " + i, ...(n.headers || {}) };
  (n.body !== void 0 && (r["Content-Type"] = "application/json"),
    n.prefer && (r.Prefer = n.prefer));
  let t;
  try {
    t = await fetch(qi + e, {
      method: n.method || (n.body !== void 0 ? "POST" : "GET"),
      headers: r,
      body:
        n.raw !== void 0
          ? n.raw
          : n.body !== void 0
            ? JSON.stringify(n.body)
            : void 0,
    });
  } catch {
    throw new je("Failed to fetch", 0);
  }
  let s = await t.text(),
    o = null;
  try {
    o = s ? JSON.parse(s) : null;
  } catch {
    o = s;
  }
  if (!t.ok) {
    let U =
      (o && (o.message || o.error_description || o.msg || o.error)) ||
      "Request failed (" + t.status + ")";
    throw new je(String(U), t.status, (o && (o.code || o.error_code)) || "");
  }
  return o;
}
function ll(e) {
  return {
    access_token: e.access_token,
    refresh_token: e.refresh_token,
    expires_at: Date.now() + Number(e.expires_in || 3600) * 1e3 - 3e4,
    user: { id: e.user?.id ?? "", email: e.user?.email ?? null },
  };
}
async function j$(e, n, i) {
  let r = await se("/auth/v1/signup", {
    body: { email: e, password: n, data: { display_name: i } },
    headers: {},
  });
  if (r && r.access_token) {
    let t = ll(r);
    return (Nr(t), { needsConfirmation: !1, session: t });
  }
  return { needsConfirmation: !0, session: null };
}
async function O$(e, n) {
  let i = await se("/auth/v1/token?grant_type=password", {
      body: { email: e, password: n },
    }),
    r = ll(i);
  return (Nr(r), r);
}
async function pl() {
  try {
    await se("/auth/v1/logout", { method: "POST", body: {} });
  } catch {}
  Nr(null);
}
async function H$(e) {
  await se("/auth/v1/resend", { body: { type: "signup", email: e } });
}
async function dl() {
  if (Fn) return Fn;
  let e = H4();
  if (!e) return null;
  let n = null;
  try {
    n = JSON.parse(e);
  } catch {
    n = null;
  }
  if (!n || !n.access_token) return null;
  if (((Fn = n), n.expires_at && n.expires_at > Date.now()))
    try {
      return (await se("/auth/v1/user"), n);
    } catch {
      return ((Fn = null), Nr(null), null);
    }
  try {
    let i = await se("/auth/v1/token?grant_type=refresh_token", {
        body: { refresh_token: n.refresh_token },
      }),
      r = ll(i);
    return (Nr(r), r);
  } catch {
    return (Nr(null), null);
  }
}
async function W$() {
  let e = He();
  if (!e) return null;
  let n = await se("/rest/v1/profiles?select=*&id=eq." + encodeURIComponent(e));
  return Array.isArray(n) && n.length ? n[0] : null;
}
async function LU(e) {
  let n = He();
  if (!n) throw new je("Not signed in", 401);
  let i = {};
  (e.display_name !== void 0 && (i.display_name = e.display_name),
    e.handle !== void 0 && (i.handle = e.handle),
    e.city !== void 0 && (i.city = e.city),
    e.phone !== void 0 && (i.phone = e.phone),
    e.avatar_url !== void 0 && (i.avatar_url = e.avatar_url),
    e.cover_url !== void 0 && (i.cover_url = e.cover_url),
    e.specialty !== void 0 && (i.specialty = e.specialty),
    e.bio !== void 0 && (i.bio = e.bio),
    e.role !== void 0 && (i.role = e.role),
    Object.keys(i).length &&
      (await se("/rest/v1/profiles?id=eq." + encodeURIComponent(n), {
        method: "PATCH",
        body: i,
        prefer: "return=minimal",
      })));
}
async function G$() {
  let e = He();
  if (!e) return null;
  let n = await se(
    "/rest/v1/app_locks?select=pin_hash&user_id=eq." + encodeURIComponent(e),
  );
  return Array.isArray(n) && n.length ? n[0].pin_hash : null;
}
async function V$(e) {
  let n = He();
  if (!n) throw new je("Not signed in", 401);
  e
    ? await se("/rest/v1/app_locks", {
        method: "POST",
        body: { user_id: n, pin_hash: e, updated_at: new Date().toISOString() },
        prefer: "resolution=merge-duplicates,return=minimal",
      })
    : await se("/rest/v1/app_locks?user_id=eq." + encodeURIComponent(n), {
        method: "DELETE",
        prefer: "return=minimal",
      });
  try {
    await se("/rest/v1/profiles?id=eq." + encodeURIComponent(n), {
      method: "PATCH",
      body: { app_pin_lock: !!e },
      prefer: "return=minimal",
    });
  } catch {}
}
async function ml(e) {
  let n = await se("/rest/v1/profiles?select=*&id=eq." + encodeURIComponent(e));
  return Array.isArray(n) && n.length ? n[0] : null;
}
async function S$(e) {
  return await se(
    "/rest/v1/listings?select=" +
      encodeURIComponent(g$) +
      "&owner_id=eq." +
      encodeURIComponent(e) +
      "&order=created_at.desc&limit=60",
  );
}
async function BU() {
  try {
    let e = await se("/rest/v1/follows?select=following_id");
    return Array.isArray(e) ? e.map((n) => n.following_id) : [];
  } catch (e) {
    if (e instanceof je && (e.status === 404 || e.status === 400)) return [];
    throw e;
  }
}
async function hr(e) {
  let n = He();
  if (!n) throw new je("Not signed in", 401);
  await se("/rest/v1/follows", {
    body: { follower_id: n, following_id: e },
    prefer: "return=minimal",
  });
}
async function Wi(e) {
  let n = He();
  if (!n) throw new je("Not signed in", 401);
  await se(
    "/rest/v1/follows?follower_id=eq." +
      n +
      "&following_id=eq." +
      encodeURIComponent(e),
    { method: "DELETE", prefer: "return=minimal" },
  );
}
async function Xs(e) {
  let n = He();
  if (!n) throw new je("Not signed in", 401);
  if (n === e) throw new je("That is your own profile.", 400);
  let i = await se(
    "/rest/v1/conversations?select=id&or=(and(participant_a.eq." +
      n +
      ",participant_b.eq." +
      e +
      "),and(participant_a.eq." +
      e +
      ",participant_b.eq." +
      n +
      "))&limit=1",
  );
  if (Array.isArray(i) && i.length) return i[0].id;
  let r = await se("/rest/v1/conversations", {
    body: { listing_id: null, participant_a: n, participant_b: e },
    prefer: "return=representation",
  });
  return Array.isArray(r) ? r[0].id : r.id;
}
async function arxShare(url, kind) {
  var old = document.querySelector(".bn-send-back");
  if (old) old.remove();
  var isStory = kind === "story";
  var back = document.createElement("div");
  back.className = "bn-modal-back is-over-story bn-send-back";
  var sheet = document.createElement("div");
  sheet.className = "bn-sheet bn-send-sheet";
  sheet.innerHTML =
    '<header class="bn-report-head"><h2>' +
    (isStory
      ? "ابعت الستوري"
      : kind === "post"
        ? "ابعت الإعلان"
        : "ابعت الفيديو") +
    '</h2><button type="button" class="bn-icon-btn" data-x="1" aria-label="إغلاق">✕</button></header><input class="bn-input" id="arx-send-q" placeholder="ابحث عن شخص" autocomplete="off" /><div class="bn-send-recents-wrap"><span class="bn-send-h">بتتكلم معاهم أكتر</span><div class="bn-send-recents" id="arx-send-recents"></div></div><div class="bn-send-list" id="arx-send-list"></div><textarea class="bn-input bn-textarea" id="arx-send-msg" rows="1" placeholder="اكتب رسالة"></textarea><div class="bn-send-foot"><button type="button" class="bn-primary-btn" id="arx-send-go" disabled>ابعت</button></div><p class="bn-send-err" id="arx-send-err" role="alert"></p>';
  back.appendChild(sheet);
  document.body.appendChild(back);
  var q = sheet.querySelector("#arx-send-q"),
    list = sheet.querySelector("#arx-send-list"),
    recents = sheet.querySelector("#arx-send-recents"),
    wrap = sheet.querySelector(".bn-send-recents-wrap"),
    msg = sheet.querySelector("#arx-send-msg"),
    go = sheet.querySelector("#arx-send-go"),
    err = sheet.querySelector("#arx-send-err");
  var people = [],
    picked = null,
    busy = !1;
  function face(p, size) {
    var b = document.createElement("span");
    b.className = "bn-avatar";
    b.style.cssText =
      "width:" +
      size +
      "px;height:" +
      size +
      "px;font-size:" +
      Math.round(size / 2.8) +
      "px;background:#3f3f3f";
    b.textContent = bi(p.display_name || p.handle || "?");
    return b;
  }
  function row(p) {
    var b = document.createElement("button");
    b.type = "button";
    b.className =
      "bn-send-row" + (picked && picked.id === p.id ? " is-active" : "");
    b.appendChild(face(p, 34));
    var n = document.createElement("span");
    n.className = "bn-send-name";
    n.textContent = p.display_name || p.handle || "Arx member";
    b.appendChild(n);
    b.onclick = function () {
      picked = p;
      render();
    };
    return b;
  }
  function cell(p) {
    var c = document.createElement("div");
    c.className = "bn-send-cell";
    c.appendChild(face(p, 56));
    var n = document.createElement("span");
    n.className = "bn-send-cell-name";
    n.textContent = p.display_name || p.handle || "Arx member";
    c.appendChild(n);
    var g = document.createElement("button");
    g.type = "button";
    g.className = "bn-send-cell-go";
    g.textContent = "ابعت";
    g.onclick = function () {
      sendTo(p.id);
    };
    c.appendChild(g);
    return c;
  }
  function render() {
    var t = (q.value || "").trim().toLowerCase();
    list.textContent = "";
    if (!people.length) {
      var e0 = document.createElement("p");
      e0.className = "bn-note";
      e0.textContent = "مفيش حد تقدر تبعتله لسه. أول ما حد ينضم هتلاقيه هنا.";
      list.appendChild(e0);
      go.style.display = "none";
      wrap.style.display = "none";
      return;
    }
    go.style.display = "";
    var rows = people.filter(function (p) {
      return (
        !t ||
        String(p.display_name || "")
          .toLowerCase()
          .indexOf(t) >= 0 ||
        String(p.handle || "")
          .toLowerCase()
          .indexOf(t) >= 0
      );
    });
    if (!rows.length) {
      var e = document.createElement("p");
      e.className = "bn-note";
      e.textContent = "مفيش حد بالاسم ده.";
      list.appendChild(e);
    }
    rows.slice(0, 40).forEach(function (p) {
      list.appendChild(row(p));
    });
    go.disabled = !picked || busy;
  }
  async function sendTo(pid) {
    if (busy) return;
    busy = !0;
    err.textContent = "";
    go.textContent = "بيبعت...";
    go.disabled = !0;
    try {
      var conv = await Xs(pid);
      await Rl(conv, (msg.value || "").trim(), url, kind);
      go.textContent = "اتبعت ✓";
      try {
        window.arxRefreshChats && window.arxRefreshChats();
      } catch (e) {}
      window.setTimeout(function () {
        back.remove();
      }, 700);
    } catch (e) {
      busy = !1;
      go.textContent = "ابعت";
      go.disabled = !1;
      err.textContent = "مش اتبعت: " + ((e && e.message) || "حاول تاني");
    }
  }
  go.onclick = function () {
    if (!picked || busy) return;
    sendTo(picked.id);
  };
  q.oninput = render;
  sheet.querySelector("[data-x]").onclick = function () {
    back.remove();
  };
  back.onclick = function (e) {
    if (e.target === back) back.remove();
  };
  (async function () {
    try {
      var profs = await Tl(),
        me = He();
      var allowed = {};
      try {
        ((await arxFollowingIds()) || []).forEach(function (id) {
          allowed[id] = 1;
        });
      } catch (e) {}
      try {
        var fr = await se(
          "/rest/v1/follows?select=follower_id&following_id=eq." +
            encodeURIComponent(me),
        );
        (Array.isArray(fr) ? fr : []).forEach(function (x) {
          if (x && x.follower_id) allowed[x.follower_id] = 1;
        });
      } catch (e) {}
      people = (Array.isArray(profs) ? profs : []).filter(function (p) {
        return p.id !== me && allowed[p.id];
      });
      render();
      if (people.length) {
        try {
          var convs = await _$(),
            ids = [];
          (convs || []).forEach(function (c) {
            var o = c.participant_a === me ? c.participant_b : c.participant_a;
            if (o && ids.indexOf(o) < 0) ids.push(o);
          });
          var shown = 0;
          ids.forEach(function (id) {
            if (shown >= 8) return;
            var pp = people.filter(function (x) {
              return x.id === id;
            })[0];
            if (pp) {
              recents.appendChild(cell(pp));
              shown++;
            }
          });
          if (!recents.children.length) wrap.style.display = "none";
        } catch (e) {
          wrap.style.display = "none";
        }
      }
    } catch (e) {
      err.textContent = "مش عارف أجيب الناس: " + ((e && e.message) || "");
    }
  })();
}
function arxSendTo(reel) {
  arxShare((reel && reel.src) || "", "video");
}
function arxPlay(ev) {
  ev.stopPropagation();
  var b = ev.currentTarget,
    w = b.parentNode,
    v = w && w.querySelector("video");
  if (!v) return;
  if (v.paused) {
    v.play().catch(function () {});
    b.classList.add("is-playing");
  } else {
    v.pause();
    b.classList.remove("is-playing");
  }
}
function arxDemoFollows() {
  try {
    var a = JSON.parse(localStorage.getItem("arx.demoFollows") || "[]");
    return Array.isArray(a) ? a : [];
  } catch (e) {
    return [];
  }
}
function arxDemoFollow(id, on) {
  var a = arxDemoFollows(),
    i = a.indexOf(id);
  if (on) {
    if (i < 0) a.push(id);
  } else if (i >= 0) a.splice(i, 1);
  try {
    localStorage.setItem("arx.demoFollows", JSON.stringify(a));
  } catch (e) {}
}

window.arxItemUrl = function (kind, id) {
  var base = location.origin + location.pathname;
  if (!id || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-/i.test(String(id)))
    return base;
  return base + "?" + kind + "=" + encodeURIComponent(String(id));
};
window.arxCopyText = function (txt) {
  return new Promise(function (res, rej) {
    function fb() {
      try {
        var a = document.createElement("textarea");
        a.value = txt;
        a.setAttribute("readonly", "");
        a.style.position = "fixed";
        a.style.opacity = "0";
        document.body.appendChild(a);
        a.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(a);
        ok ? res() : rej(new Error("copy failed"));
      } catch (e) {
        rej(e);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(res, fb);
    } else fb();
  });
};
async function arxDeleteMediaUrls(urls) {
  var n = He();
  if (!n) return 0;
  var done = 0;
  for (var i = 0; i < (urls || []).length; i++) {
    var u = urls[i];
    if (!u) continue;
    var m = /\/storage\/v1\/object\/public\/([^\/]+)\/(.+)$/.exec(
      String(u).split("?")[0],
    );
    if (!m) continue;
    try {
      var r = await fetch(
        qi + "/storage/v1/object/" + m[1] + "/" + encodeURI(m[2]),
        {
          method: "DELETE",
          headers: {
            apikey: Hi,
            Authorization:
              "Bearer " + (Fn && Fn.access_token ? Fn.access_token : Hi),
          },
        },
      );
      if (r.ok) done++;
    } catch (e) {}
  }
  return done;
}
window.arxConfirmSheet = function (o) {
  o = o || {};
  var old = document.querySelector(".bn-confirm-back");
  if (old) old.remove();
  var back = document.createElement("div");
  back.className = "bn-modal-back bn-confirm-back";
  var sheet = document.createElement("div");
  sheet.className = "bn-sheet bn-confirm-sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  var head = document.createElement("header");
  head.className = "bn-report-head";
  var h2 = document.createElement("h2");
  h2.textContent = o.title || "";
  head.appendChild(h2);
  var x = document.createElement("button");
  x.type = "button";
  x.className = "bn-icon-btn";
  x.setAttribute("aria-label", "\u0625\u063a\u0644\u0627\u0642");
  x.textContent = "\u2715";
  x.onclick = close;
  head.appendChild(x);
  sheet.appendChild(head);
  if (o.body) {
    var p = document.createElement("p");
    p.className = "bn-note";
    p.textContent = o.body;
    sheet.appendChild(p);
  }
  var acts = document.createElement("div");
  acts.className = "bn-report-actions";
  sheet.appendChild(acts);
  var no = document.createElement("button");
  no.type = "button";
  no.className = "bn-ghost-btn";
  no.textContent = o.cancelLabel || "\u0625\u0644\u063a\u0627\u0621";
  no.onclick = close;
  acts.appendChild(no);
  var yes = document.createElement("button");
  yes.type = "button";
  yes.className = "bn-primary-btn is-danger";
  yes.textContent = o.confirmLabel || "\u062d\u0630\u0641";
  yes.onclick = function () {
    close();
    try {
      o.onYes && o.onYes();
    } catch (e) {}
  };
  acts.appendChild(yes);
  function close() {
    back.remove();
    document.removeEventListener("keydown", esc);
  }
  function esc(e) {
    if (e.key === "Escape") close();
  }
  back.appendChild(sheet);
  back.onclick = function (e) {
    if (e.target === back) close();
  };
  document.addEventListener("keydown", esc);
  document.body.appendChild(back);
  return back;
};
window.arxShareSheet = function (o) {
  o = o || {};
  var url = o.url || location.origin + location.pathname;
  var title = o.itemTitle || document.title || "Arx";
  var msg = o.text || "Arx \u00b7 " + title;
  var old = document.querySelector(".bn-share-back");
  if (old) old.remove();
  var back = document.createElement("div");
  back.className = "bn-modal-back bn-share-back";
  var sheet = document.createElement("div");
  sheet.className = "bn-sheet bn-share-sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", "\u0645\u0634\u0627\u0631\u0643\u0629");
  var head = document.createElement("header");
  head.className = "bn-report-head";
  var h2 = document.createElement("h2");
  h2.textContent = "\u0645\u0634\u0627\u0631\u0643\u0629";
  var x = document.createElement("button");
  x.type = "button";
  x.className = "bn-icon-btn";
  x.setAttribute("aria-label", "\u0625\u063a\u0644\u0627\u0642");
  x.textContent = "\u2715";
  x.onclick = close;
  head.appendChild(h2);
  head.appendChild(x);
  sheet.appendChild(head);
  var note = document.createElement("p");
  note.className = "bn-note bn-share-url";
  note.textContent = url;
  sheet.appendChild(note);
  var acts = document.createElement("div");
  acts.className = "bn-report-actions is-col";
  sheet.appendChild(acts);
  function mk(label, cls, fn) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.textContent = label;
    b.onclick = function (ev) {
      ev.stopPropagation();
      fn(ev);
    };
    acts.appendChild(b);
    return b;
  }
  function close() {
    back.remove();
    document.removeEventListener("keydown", esc);
  }
  function esc(e) {
    if (e.key === "Escape") close();
  }
  var canNative = !!(navigator.share && window.isSecureContext);
  if (canNative) {
    mk(
      "\u0645\u0634\u0627\u0631\u0643\u0629 \u0639\u0628\u0631 \u0627\u0644\u062a\u0637\u0628\u064a\u0642\u0627\u062a",
      "bn-primary-btn",
      function () {
        navigator
          .share({ title: title, text: msg, url: url })
          .then(close, function (err) {
            if (err && err.name === "AbortError") close();
          });
      },
    );
  }
  mk(
    "\u0627\u0646\u0633\u062e \u0627\u0644\u0631\u0627\u0628\u0637",
    canNative ? "bn-ghost-btn" : "bn-primary-btn",
    function () {
      window.arxCopyText(msg + "\n" + url).then(
        function () {
          note.textContent =
            "\u0627\u062a\u0646\u0633\u062e \u0627\u0644\u0631\u0627\u0628\u0637 \u2713";
          setTimeout(close, 900);
        },
        function () {
          note.textContent = url;
        },
      );
    },
  );
  mk("\u0648\u0627\u062a\u0633\u0627\u0628", "bn-ghost-btn", function () {
    window.open(
      "https://wa.me/?text=" + encodeURIComponent(msg + "\n" + url),
      "_blank",
    );
  });
  if (o.onSend) {
    mk(
      o.sendLabel ||
        "\u0627\u0628\u0639\u062a\u0647\u0627 \u0641\u064a \u0645\u062d\u0627\u062f\u062b\u0629",
      "bn-ghost-btn",
      function () {
        close();
        o.onSend();
      },
    );
  }
  back.appendChild(sheet);
  back.onclick = function (e) {
    if (e.target === back) close();
  };
  document.addEventListener("keydown", esc);
  document.body.appendChild(back);
  return back;
};
window.arxShare = arxShare;
async function Tl() {
  return await se("/rest/v1/profiles?select=*&order=created_at.desc&limit=200");
}
var g$ =
  "*,owner:profiles!listings_owner_id_fkey(id,display_name,handle,role,city,is_verified,avatar_url,rating,completed_jobs,account_role)";
async function $l(e = !1) {
  let n = e ? "" : "&is_hidden=eq.false",
    i = await se(
      "/rest/v1/listings?select=" +
        encodeURIComponent(g$) +
        n +
        "&order=created_at.desc&limit=100",
    );
  return Array.isArray(i) ? i : [];
}
async function D$(e) {
  let n = He();
  if (!n) throw new je("Not signed in", 401);
  let i = await se("/rest/v1/listings", {
    body: { ...e, owner_id: n },
    prefer: "return=representation",
  });
  return Array.isArray(i) ? i[0] : i;
}
async function x$(e, n) {
  await se("/rest/v1/listings?id=eq." + encodeURIComponent(e), {
    method: "PATCH",
    body: { is_hidden: n },
    prefer: "return=minimal",
  });
}
async function J$(e) {
  await se("/rest/v1/listings?id=eq." + encodeURIComponent(e), {
    method: "DELETE",
    prefer: "return=minimal",
  });
}
async function w$(e) {
  let n = He();
  if (!n) throw new je("Sign in to send a report.", 401);
  let i = await se("/rest/v1/reports", {
    body: {
      reporter_id: n,
      target_type: e.targetType,
      target_id: e.targetId ?? null,
      reason: e.reason,
      note: e.note?.trim() ? e.note.trim() : null,
    },
    prefer: "return=representation",
  });
  return Array.isArray(i) ? i[0] : i;
}
async function Y$(e, n) {
  let i = He();
  if (!i) return null;
  let r =
      "&target_type=eq." +
      e +
      (n ? "&target_id=eq." + encodeURIComponent(n) : "&target_id=is.null"),
    t = await se(
      "/rest/v1/reports?select=*&reporter_id=eq." + i + r + "&limit=1",
    );
  return Array.isArray(t) && t.length ? t[0] : null;
}
async function K$() {
  let e = await se("/rest/v1/reports?select=*&order=created_at.desc&limit=200");
  if (!Array.isArray(e) || !e.length) return [];
  let n = Array.from(new Set(e.map((i) => i.reporter_id)));
  try {
    let i = await se(
        "/rest/v1/profiles?select=id,display_name,handle&id=in.(" +
          n.join(",") +
          ")",
      ),
      r = {};
    for (let t of i) r[t.id] = t.display_name || t.handle || "Arx member";
    return e.map((t) => ({ ...t, reporter_name: r[t.reporter_id] ?? null }));
  } catch {
    return e;
  }
}
async function P$(e, n) {
  await se("/rest/v1/reports?id=eq." + encodeURIComponent(e), {
    method: "PATCH",
    body: { status: n },
    prefer: "return=minimal",
  });
}
function G4(e) {
  return "(" + e.map((n) => encodeURIComponent(n)).join(",") + ")";
}
async function ql(e) {
  let n = {};
  if (!e.length) return n;
  try {
    let i = await se(
      "/rest/v1/reel_comment_reaction_stats?select=comment_id,emoji,reaction_count&comment_id=in." +
        G4(e) +
        "&limit=1000",
    );
    if (Array.isArray(i))
      for (let r of i)
        (n[r.comment_id] = n[r.comment_id] || []).push({
          emoji: r.emoji,
          reaction_count: r.reaction_count,
        });
  } catch {}
  return n;
}
async function Il() {
  let e = He();
  if (!e) return [];
  try {
    let n = await se(
      "/rest/v1/reel_comment_reactions?select=comment_id,user_id,emoji&user_id=eq." +
        e +
        "&limit=1000",
    );
    return Array.isArray(n) ? n : [];
  } catch {
    return [];
  }
}
async function z$(e, n) {
  let i = He();
  if (!i) throw new je("Sign in to react.", 401);
  await se("/rest/v1/reel_comment_reactions", {
    body: { comment_id: e, user_id: i, emoji: n },
    prefer: "return=minimal",
  });
}
async function Z$(e, n) {
  let i = He();
  if (!i) throw new je("Sign in to react.", 401);
  await se(
    "/rest/v1/reel_comment_reactions?comment_id=eq." +
      encodeURIComponent(e) +
      "&user_id=eq." +
      i +
      "&emoji=eq." +
      encodeURIComponent(n),
    { method: "DELETE", prefer: "return=minimal" },
  );
}
async function v$(e) {
  let n = await se(
    "/rest/v1/reviews?select=*&profile_id=eq." +
      encodeURIComponent(e) +
      "&order=updated_at.desc&limit=100",
  );
  if (!Array.isArray(n) || !n.length) return [];
  let i = Array.from(new Set(n.map((r) => r.reviewer_id)));
  try {
    let r = await se(
        "/rest/v1/profiles?select=id,display_name,handle&id=in.(" +
          i.join(",") +
          ")",
      ),
      t = {};
    for (let s of r) t[s.id] = s.display_name || s.handle || "Arx member";
    return n.map((s) => ({ ...s, reviewer_name: t[s.reviewer_id] ?? null }));
  } catch {
    return n;
  }
}
async function X$(e, n, i) {
  let r = He();
  if (!r) throw new je("Sign in to leave a review.", 401);
  let t = await se("/rest/v1/reviews?on_conflict=profile_id,reviewer_id", {
    method: "POST",
    body: {
      profile_id: e,
      reviewer_id: r,
      rating: n,
      comment: i.trim() ? i.trim() : null,
      updated_at: new Date().toISOString(),
    },
    prefer: "resolution=merge-duplicates,return=representation",
  });
  return Array.isArray(t) ? t[0] : t;
}
async function CU(e, n, i) {
  let r = He();
  if (!r) throw new je("Not signed in", 401);
  let t = (n.name || "photo.jpg").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-40),
    s = r + "/" + i + "-" + Date.now() + "-" + t,
    o = await fetch(qi + "/storage/v1/object/" + e + "/" + s, {
      method: "POST",
      headers: {
        apikey: Hi,
        Authorization: "Bearer " + (Fn ? Fn.access_token : Hi),
        "Content-Type": n.type || "application/octet-stream",
        "x-upsert": "true",
      },
      body: n,
    });
  if (!o.ok) {
    let U = await o.text(),
      a = "Upload failed (" + o.status + ")";
    try {
      let c = JSON.parse(U);
      a = c.message || c.error || a;
    } catch {}
    throw new je(a, o.status);
  }
  return s;
}
function AxUpload(e, n, i) {
  return new Promise((res, rej) => {
    let t = He();
    if (!t) {
      rej(new je("Not signed in", 401));
      return;
    }
    let s = (e.name || "clip.mp4").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-40),
      o = t + "/" + n + "-" + Date.now() + "-" + s,
      U = new XMLHttpRequest();
    (U.open("POST", qi + "/storage/v1/object/media/" + o, !0),
      (U.__u = qi + "/storage/v1/object/media/" + o),
      (U.__a = "Bearer " + (Fn && Fn.access_token ? Fn.access_token : Hi)),
      U.setRequestHeader("apikey", Hi),
      U.setRequestHeader("Authorization", U.__a),
      U.setRequestHeader("Content-Type", e.type || "application/octet-stream"),
      U.setRequestHeader("x-upsert", "true"),
      (U.timeout = 18e4),
      (U.upload.onprogress = (r) => {
        if (r.lengthComputable && r.total > 0 && i)
          try {
            i(Math.min(1, r.loaded / r.total));
          } catch {}
      }),
      (U.onload = () => {
        if (U.status >= 200 && U.status < 300) {
          let r = Ni(o);
          r ? res(r) : rej(new je("Upload failed", 500));
          return;
        }
        let a = "Upload failed (" + U.status + ")";
        try {
          let c = JSON.parse(U.responseText);
          a = c.message || c.error || a;
        } catch {}
        rej(new je(a, U.status));
      }),
      (U.onerror = () => retry(0)),
      (U.ontimeout = () => retry(0)),
      U.send(e));
    function retry(k) {
      if (k >= 1) {
        rej(new je("The video did not upload. Try a shorter clip.", 0));
        return;
      }
      try {
        U.abort();
      } catch {}
      let U2 = new XMLHttpRequest();
      U2.open("POST", U.__u, true);
      U2.setRequestHeader("apikey", Hi);
      U2.setRequestHeader("Authorization", U.__a);
      U2.setRequestHeader("Content-Type", e.type || "application/octet-stream");
      U2.setRequestHeader("x-upsert", "true");
      U2.timeout = 18e4;
      U2.upload.onprogress = U.upload.onprogress;
      U2.onload = U.onload;
      U2.onerror = () => retry(1);
      U2.ontimeout = () => retry(1);
      U2.send(e);
    }
  });
}
function _U(e) {
  return qi + "/storage/v1/object/public/listing-photos/" + e;
}
function Ni(e) {
  return e
    ? /^https?:\/\//i.test(e)
      ? e
      : qi + "/storage/v1/object/public/media/" + e
    : "";
}
async function Lr(e, n) {
  let i = await CU("media", e, n);
  return Ni(i);
}
async function M$(e) {
  let n = await se("/storage/v1/object/sign/kyc-documents/" + e, {
      body: { expiresIn: 600 },
    }),
    i = n && (n.signedURL || n.signedUrl);
  return i ? qi + "/storage/v1" + i : "";
}
async function N$() {
  let e = He();
  if (!e) return [];
  let n = await se(
    "/rest/v1/likes?select=listing_id&user_id=eq." +
      encodeURIComponent(e) +
      "&limit=1000",
  );
  return Array.isArray(n) ? n.map((i) => i.listing_id) : [];
}
async function L$() {
  let e = await se("/rest/v1/likes?select=listing_id&limit=5000"),
    n = {};
  if (Array.isArray(e))
    for (let i of e) n[i.listing_id] = (n[i.listing_id] || 0) + 1;
  return n;
}
async function B$(e, n) {
  let i = He();
  if (!i) throw new je("Not signed in", 401);
  n
    ? await se("/rest/v1/likes", {
        body: { listing_id: e, user_id: i },
        prefer: "return=minimal",
      })
    : await se(
        "/rest/v1/likes?listing_id=eq." +
          encodeURIComponent(e) +
          "&user_id=eq." +
          encodeURIComponent(i),
        { method: "DELETE", prefer: "return=minimal" },
      );
}
async function C$(e) {
  let n = e ? "&listing_id=eq." + encodeURIComponent(e) : "",
    i = await se(
      "/rest/v1/comments?select=*,author:profiles!comments_author_id_fkey(id,display_name,handle,is_verified,avatar_url)" +
        n +
        "&order=created_at.asc&limit=500",
    );
  return Array.isArray(i) ? i : [];
}
async function _$() {
  let e = await se(
    "/rest/v1/conversations?select=*,listing:listings(id,title,photos)&order=last_message_at.desc.nullslast&limit=100",
  );
  return Array.isArray(e) ? e : [];
}
async function e1(e, n) {
  let i = He();
  if (!i) throw new je("Not signed in", 401);
  if (i === n) throw new je("That is your own listing.", 400);
  let r = await se(
    "/rest/v1/conversations?select=id&listing_id=eq." +
      encodeURIComponent(e) +
      "&or=(and(participant_a.eq." +
      i +
      ",participant_b.eq." +
      n +
      "),and(participant_a.eq." +
      n +
      ",participant_b.eq." +
      i +
      "))&limit=1",
  );
  if (Array.isArray(r) && r.length) return r[0].id;
  let t = await se("/rest/v1/conversations", {
    body: { listing_id: e, participant_a: i, participant_b: n },
    prefer: "return=representation",
  });
  return Array.isArray(t) ? t[0].id : t.id;
}
async function n1(e) {
  let n = await se(
    "/rest/v1/messages?select=*&conversation_id=eq." +
      encodeURIComponent(e) +
      "&order=created_at.asc&limit=300",
  );
  return Array.isArray(n) ? n : [];
}
async function i1(e, n) {
  let i = He();
  if (!i) throw new je("Not signed in", 401);
  let r = await se("/rest/v1/messages", {
    body: { conversation_id: e, sender_id: i, body: n },
    prefer: "return=representation",
  });
  return Array.isArray(r) ? r[0] : r;
}
async function r1(e, n) {
  let i = He();
  if (!i) throw new je("Not signed in", 401);
  await se("/rest/v1/verification_documents", {
    body: { user_id: i, doc_type: e, storage_path: n, status: "pending" },
    prefer: "return=minimal",
  });
}
async function t1() {
  let e = await se(
    "/rest/v1/verification_documents?select=*,profile:profiles!verification_documents_user_id_fkey(id,display_name,handle,is_verified)&order=submitted_at.desc&limit=100",
  );
  return Array.isArray(e) ? e : [];
}
async function bl(e, n, i) {
  if (
    (await se(
      "/rest/v1/verification_documents?id=eq." + encodeURIComponent(e),
      {
        method: "PATCH",
        body: {
          status: n,
          reviewer_note: i || null,
          reviewed_by: He(),
          reviewed_at: new Date().toISOString(),
        },
        prefer: "return=minimal",
      },
    ),
    n === "approved")
  ) {
    let r = await se(
        "/rest/v1/verification_documents?select=user_id&id=eq." +
          encodeURIComponent(e),
      ),
      t = Array.isArray(r) && r[0] ? r[0].user_id : null;
    t &&
      (await se("/rest/v1/profiles?id=eq." + encodeURIComponent(t), {
        method: "PATCH",
        body: { is_verified: !0 },
        prefer: "return=minimal",
      }));
  }
}
async function s1() {
  let e = await se(
    "/rest/v1/stories?select=*,profile:profiles!stories_user_id_fkey(id,display_name,handle,is_verified,avatar_url)&order=created_at.desc&limit=100",
  );
  return Array.isArray(e) ? e : [];
}
async function arxFollowingIds() {
  let e = He();
  if (!e) return [];
  try {
    let n = await se(
      "/rest/v1/follows?select=following_id&follower_id=eq." +
        encodeURIComponent(e),
    );
    return Array.isArray(n) ? n.map((i) => i.following_id).filter(Boolean) : [];
  } catch (n) {
    return [];
  }
}
function arxStoryLive(e) {
  if (!e || !e.user_id) return !1;
  let n = Date.now(),
    i = e.expires_at ? Date.parse(e.expires_at) : NaN,
    r = e.created_at ? Date.parse(e.created_at) : NaN;
  return isFinite(i) ? i > n : isFinite(r) ? n - r < 864e5 : !0;
}
async function arxStoryFeed() {
  let e = He();
  if (!e) return [];
  let n = await arxFollowingIds();
  if (!n.length) return [];
  let i = [];
  for (let r = 0; r < n.length; r += 80) {
    let t = n.slice(r, r + 80);
    try {
      let s = await se(
        "/rest/v1/stories?select=*,profile:profiles!stories_user_id_fkey(id,display_name,handle,is_verified,avatar_url)&user_id=in.(" +
          t.map(encodeURIComponent).join(",") +
          ")&order=created_at.desc&limit=1000",
      );
      Array.isArray(s) && i.push(...s);
    } catch (s) {}
  }
  return i
    .filter((r) => r && r.user_id && r.user_id !== e && arxStoryLive(r))
    .sort(
      (r, t) =>
        (Date.parse(t.created_at || 0) || 0) -
        (Date.parse(r.created_at || 0) || 0),
    );
}
function arxSeenKey() {
  let e = He();
  return "arx.seenStories" + (e ? "." + e : "");
}
function arxSeenLoad() {
  try {
    let e = JSON.parse(localStorage.getItem(arxSeenKey()) || "{}");
    return e && typeof e == "object" ? e : {};
  } catch {
    return {};
  }
}
function arxSeenSave(e) {
  try {
    let n = Object.entries(e)
      .sort((i, r) => r[1] - i[1])
      .slice(0, 400);
    localStorage.setItem(arxSeenKey(), JSON.stringify(Object.fromEntries(n)));
  } catch {}
}
function arxSeenMark(e) {
  if (!e || !e.length) return;
  let n = arxSeenLoad(),
    i = Date.now(),
    r = !1;
  for (let t of e) t && !n[t] && ((n[t] = i), (r = !0));
  r && arxSeenSave(n);
}
async function o1(e, n, i = "image", r = null) {
  let t = He();
  if (!t) throw new je("Not signed in", 401);
  let s = await se("/rest/v1/stories", {
    body: {
      user_id: t,
      media_url: e,
      caption: n || null,
      media_type: i,
      music: r,
    },
    prefer: "return=representation",
  });
  return Array.isArray(s) ? s[0] : s;
}
async function U1(e) {
  await se("/rest/v1/stories?id=eq." + encodeURIComponent(e), {
    method: "DELETE",
    prefer: "return=minimal",
  });
}
async function arxStorySetCaption(e, n) {
  let t = await se("/rest/v1/stories?id=eq." + encodeURIComponent(e), {
    method: "PATCH",
    body: { caption: n && n.trim() ? n.trim() : null },
    prefer: "return=representation",
  });
  if (!Array.isArray(t) || !t.length) throw new je("Story not found", 404);
  return t[0];
}
async function a1(e) {
  let n = await se(
    "/rest/v1/message_reactions?select=id,message_id,user_id,emoji,message:messages!inner(conversation_id)&message.conversation_id=eq." +
      encodeURIComponent(e) +
      "&limit=500",
  );
  return Array.isArray(n) ? n : [];
}
async function c1(e, n) {
  let i = He();
  if (!i) throw new je("Not signed in", 401);
  await se("/rest/v1/message_reactions", {
    body: { message_id: e, user_id: i, emoji: n },
    prefer: "return=minimal",
  });
}
async function u1(e, n) {
  let i = He();
  if (!i) throw new je("Not signed in", 401);
  await se(
    "/rest/v1/message_reactions?message_id=eq." +
      encodeURIComponent(e) +
      "&user_id=eq." +
      encodeURIComponent(i) +
      "&emoji=eq." +
      encodeURIComponent(n),
    { method: "DELETE", prefer: "return=minimal" },
  );
}
function l1(e) {
  return (
    qi +
    "/auth/v1/authorize?provider=google&redirect_to=" +
    encodeURIComponent(e)
  );
}
async function p1() {
  let e =
    (typeof window < "u" && window.location && window.location.hash) || "";
  if (!e || e.length < 2) return { ok: !1, error: "" };
  let n = new URLSearchParams(e.replace(/^#/, "")),
    i = n.get("error_description") || n.get("error") || "";
  if (i) {
    try {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    } catch {}
    return { ok: !1, error: i.replace(/\+/g, " ") };
  }
  let r = n.get("access_token"),
    t = n.get("refresh_token");
  if (!r) return { ok: !1, error: "" };
  try {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  } catch {}
  let s = await fetch(qi + "/auth/v1/user", {
    headers: { apikey: Hi, Authorization: "Bearer " + r },
  });
  if (!s.ok)
    return { ok: !1, error: "Google sign-in did not complete. Try again." };
  let o = await s.json();
  return (
    Nr({ access_token: r, refresh_token: t || "", user: o }),
    { ok: !0, error: "" }
  );
}
async function d1(e) {
  let n = He();
  if (!n) throw new je("Sign in to send a voice note.", 401);
  let i = e.type.includes("ogg")
      ? "ogg"
      : e.type.includes("mp4")
        ? "m4a"
        : "webm",
    r = n + "/voice-" + Date.now() + "." + i,
    t = await fetch(qi + "/storage/v1/object/voice-notes/" + r, {
      method: "POST",
      headers: {
        apikey: Hi,
        Authorization: "Bearer " + (Fn ? Fn.access_token : Hi),
        "Content-Type": e.type || "audio/webm",
        "x-upsert": "true",
      },
      body: e,
    });
  if (!t.ok) {
    let s = await t.text().catch(() => ""),
      o = "Could not upload the voice note (" + t.status + ")";
    try {
      let U = JSON.parse(s);
      o = U.message || U.error || o;
    } catch {}
    throw new je(o, t.status);
  }
  return r;
}
async function m1(e) {
  let n = await fetch(qi + "/storage/v1/object/sign/voice-notes/" + e, {
    method: "POST",
    headers: {
      apikey: Hi,
      Authorization: "Bearer " + (Fn ? Fn.access_token : Hi),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ expiresIn: 3600 }),
  });
  if (!n.ok) {
    let r = await n.text().catch(() => "");
    throw new je(
      "Could not open the voice note (" + n.status + ") " + r,
      n.status,
    );
  }
  let i = await n.json();
  return qi + "/storage/v1" + i.signedURL;
}
async function Rl(e, n, i, r = "image") {
  let t = He();
  if (!t) throw new je("Not signed in", 401);
  await se("/rest/v1/messages", {
    body: {
      conversation_id: e,
      sender_id: t,
      body: n || "",
      attachment_url: i,
      attachment_type: i ? r : null,
    },
    prefer: "return=minimal",
  });
}
async function T1() {
  try {
    let e = await fetch(qi + "/auth/v1/settings", { headers: { apikey: Hi } });
    if (!e.ok) return { google: !1 };
    let n = await e.json();
    return { google: !!(n && n.external && n.external.google) };
  } catch {
    return { google: !1 };
  }
}
async function $1() {
  if (!He())
    try {
      await dl();
    } catch {}
  let e = He();
  if (!e) return [];
  let n = await se(
    "/rest/v1/saves?select=listing_id&user_id=eq." +
      encodeURIComponent(e) +
      "&limit=1000",
  );
  return Array.isArray(n) ? n.map((i) => i.listing_id) : [];
}
async function q1(e) {
  let n = He();
  if (!n) throw new je("Sign in to save.", 401);
  try {
    await se("/rest/v1/saves", {
      body: { user_id: n, listing_id: e },
      prefer: "return=minimal",
    });
  } catch (i) {
    if (i instanceof je && (i.status === 409 || i.status === 400)) return;
    throw i;
  }
}
async function I1(e) {
  let n = He();
  if (!n) throw new je("Sign in to save.", 401);
  await se(
    "/rest/v1/saves?user_id=eq." +
      encodeURIComponent(n) +
      "&listing_id=eq." +
      encodeURIComponent(e),
    { method: "DELETE", prefer: "return=minimal" },
  );
}
async function ea(e) {
  if (!e.length) return {};
  let n = e.map((t) => encodeURIComponent(t)).join(","),
    i = await se(
      "/rest/v1/reel_stats?select=reel_id,like_count,comment_count,save_count&reel_id=in.(" +
        n +
        ")",
    ),
    r = {};
  if (Array.isArray(i)) for (let t of i) r[t.reel_id] = t;
  return r;
}
async function na(e) {
  let n = await se(
    "/rest/v1/reel_comments?select=*&reel_id=eq." +
      encodeURIComponent(e) +
      "&order=created_at.desc&limit=100",
  );
  if (!Array.isArray(n) || n.length === 0) return [];
  let i = [...new Set(n.map((r) => r.user_id))];
  try {
    let r = await se(
        "/rest/v1/profiles?select=id,display_name,handle,avatar_url&id=in.(" +
          i.map((s) => encodeURIComponent(s)).join(",") +
          ")",
      ),
      t = {};
    if (Array.isArray(r)) for (let s of r) t[s.id] = s;
    return n.map((s) => ({ ...s, profile: t[s.user_id] || null }));
  } catch {
    return n;
  }
}
async function Ms(e, n) {
  let i = He();
  if (!i) throw new je("Not signed in", 401);
  let r = n.trim().slice(0, 1e3);
  if (!r) throw new je("Write something first.", 400);
  let t = await se("/rest/v1/reel_comments", {
    body: { reel_id: e, user_id: i, body: r },
    prefer: "return=representation",
  });
  return Array.isArray(t) ? t[0] : t;
}
async function b1(e) {
  let n = He();
  if (!n) return [];
  try {
    let i = await se(
      "/rest/v1/" + e + "?select=reel_id&user_id=eq." + n + "&limit=500",
    );
    return Array.isArray(i) ? i.map((r) => r.reel_id) : [];
  } catch {
    return [];
  }
}
function Al() {
  return b1("reel_likes");
}
function yl() {
  return b1("reel_saves");
}
async function R1(e, n, i) {
  let r = He();
  if (!r) throw new je("Not signed in", 401);
  i
    ? await se("/rest/v1/" + e, {
        body: { reel_id: n, user_id: r },
        prefer: "return=minimal",
      })
    : await se(
        "/rest/v1/" +
          e +
          "?reel_id=eq." +
          encodeURIComponent(n) +
          "&user_id=eq." +
          r,
        { method: "DELETE", prefer: "return=minimal" },
      );
}
var _ = ee(Ie()),
  V4 = [
    {
      key: "scam",
      label: "Scam or fraud",
      ar: "\u0646\u0635\u0628 \u0623\u0648 \u0627\u062D\u062A\u064A\u0627\u0644",
    },
    {
      key: "fake_listing",
      label: "Fake listing",
      ar: "\u0625\u0639\u0644\u0627\u0646 \u0648\u0647\u0645\u064A",
    },
    {
      key: "wrong_price",
      label: "Wrong price",
      ar: "\u0633\u0639\u0631 \u063A\u0644\u0637",
    },
    {
      key: "harassment",
      label: "Harassment",
      ar: "\u0645\u0636\u0627\u064A\u0642\u0629",
    },
    { key: "spam", label: "Spam", ar: "\u0633\u0628\u0627\u0645" },
    {
      key: "other",
      label: "Other",
      ar: "\u062D\u0627\u062C\u0629 \u062A\u0627\u0646\u064A\u0629",
    },
  ];
function Li({ target: e, onClose: n, extraReasons: i = [] }) {
  let r = (0, Ns.useContext)(qe),
    { t } = r,
    [s, o] = (0, zn.useState)(""),
    [U, a] = (0, zn.useState)(""),
    [c, T] = (0, zn.useState)("idle"),
    [b, q] = (0, zn.useState)(""),
    F =
      e.id &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        e.id,
      )
        ? e.id
        : null;
  async function Q() {
    if (!s) {
      q(t("reportPickReason"));
      return;
    }
    (T("sending"), q(""));
    try {
      if (r.mode !== "live") {
        (await new Promise((K) => setTimeout(K, 350)), T("done"));
        return;
      }
      if (await Y$(e.type, F)) {
        T("dupe");
        return;
      }
      (await w$({ targetType: e.type, targetId: F, reason: s, note: U }),
        T("done"));
    } catch (y) {
      (T("error"), q(le(y)));
    }
  }
  return (0, fl.createPortal)(
    (0, _.jsx)("div", {
      className: "bn-modal-back is-over-story",
      onClick: n,
      children: (0, _.jsx)("div", {
        className: "bn-report",
        onClick: (y) => y.stopPropagation(),
        role: "dialog",
        "aria-modal": "true",
        children:
          c === "done"
            ? (0, _.jsxs)("div", {
                className: "bn-report-done",
                children: [
                  (0, _.jsx)("span", {
                    className: "bn-report-tick",
                    children: (0, _.jsx)(f, { name: "check", size: 22 }),
                  }),
                  (0, _.jsx)("h2", {
                    children:
                      r.mode === "live"
                        ? t("reportThanks")
                        : t("reportDemoThanks"),
                  }),
                  (0, _.jsx)("p", {
                    children:
                      r.mode === "live"
                        ? t("reportThanksBody")
                        : t("reportDemoThanksBody"),
                  }),
                  (0, _.jsx)("button", {
                    type: "button",
                    className: "bn-primary-btn",
                    onClick: n,
                    children: t("close"),
                  }),
                ],
              })
            : c === "dupe"
              ? (0, _.jsxs)("div", {
                  className: "bn-report-done",
                  children: [
                    (0, _.jsx)("span", {
                      className: "bn-report-tick is-warn",
                      children: (0, _.jsx)(f, { name: "shield", size: 22 }),
                    }),
                    (0, _.jsx)("h2", { children: t("reportAlready") }),
                    (0, _.jsx)("p", { children: t("reportAlreadyBody") }),
                    (0, _.jsx)("button", {
                      type: "button",
                      className: "bn-primary-btn",
                      onClick: n,
                      children: t("close"),
                    }),
                  ],
                })
              : (0, _.jsxs)(_.Fragment, {
                  children: [
                    (0, _.jsxs)("header", {
                      className: "bn-report-head",
                      children: [
                        (0, _.jsx)("h2", { children: t("reportTitle") }),
                        (0, _.jsx)("button", {
                          type: "button",
                          className: "bn-icon-btn",
                          onClick: n,
                          "aria-label": t("close"),
                          children: (0, _.jsx)(f, { name: "close", size: 18 }),
                        }),
                      ],
                    }),
                    (0, _.jsx)("p", {
                      className: "bn-report-target",
                      children: e.label,
                    }),
                    (0, _.jsx)("ul", {
                      className: "bn-report-reasons",
                      children: [...V4, ...i].map((y) =>
                        (0, _.jsx)(
                          "li",
                          {
                            children: (0, _.jsxs)("button", {
                              type: "button",
                              className:
                                "bn-report-reason" +
                                (s === y.key ? " is-on" : ""),
                              onClick: () => {
                                (o(y.key), q(""));
                              },
                              "aria-pressed": s === y.key,
                              children: [
                                (0, _.jsx)("span", {
                                  children:
                                    r.lang === "ar" && y.ar ? y.ar : y.label,
                                }),
                                s === y.key &&
                                  (0, _.jsx)(f, { name: "check", size: 16 }),
                              ],
                            }),
                          },
                          y.key,
                        ),
                      ),
                    }),
                    (0, _.jsx)("textarea", {
                      className: "bn-input bn-textarea",
                      rows: 3,
                      value: U,
                      onChange: (y) => a(y.target.value),
                      placeholder: t("reportNote"),
                    }),
                    b &&
                      (0, _.jsx)("p", {
                        className: "bn-warn-box",
                        role: "alert",
                        children: b,
                      }),
                    (0, _.jsxs)("div", {
                      className: "bn-report-actions",
                      children: [
                        (0, _.jsx)("button", {
                          type: "button",
                          className: "bn-ghost-btn",
                          onClick: n,
                          children: t("cancel"),
                        }),
                        (0, _.jsx)("button", {
                          type: "button",
                          className: "bn-primary-btn",
                          onClick: Q,
                          disabled: c === "sending",
                          children: t(
                            c === "sending" ? "liveWorking" : "reportSend",
                          ),
                        }),
                      ],
                    }),
                    r.mode !== "live" &&
                      (0, _.jsx)("p", {
                        className: "bn-sample-note",
                        children: t("reportDemoNote"),
                      }),
                  ],
                }),
      }),
    }),
    document.body,
  );
}
function ia({ target: e, actions: n = [] }) {
  let i = (0, Ns.useContext)(qe),
    { t: r } = i,
    [t, s] = (0, zn.useState)(!1),
    [o, U] = (0, zn.useState)(!1);
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsx)("button", {
        type: "button",
        className: "bn-icon-btn bn-more-btn",
        onClick: (a) => {
          (a.stopPropagation(), s((c) => !c));
        },
        "aria-label": r("more"),
        "aria-expanded": t,
        children: (0, _.jsx)("span", {
          className: "bn-more-dots",
          "aria-hidden": "true",
          children: "\u2022\u2022\u2022",
        }),
      }),
      t &&
        (0, fl.createPortal)(
          (0, _.jsx)("div", {
            className: "bn-menu-back",
            onClick: (a) => {
              (a.stopPropagation(), s(!1));
            },
            children: (0, _.jsxs)("div", {
              className: "bn-sheet bn-menu-sheet",
              onClick: (a) => a.stopPropagation(),
              role: "dialog",
              "aria-modal": "true",
              children: [
                (0, _.jsxs)("header", {
                  className: "bn-report-head",
                  children: [
                    (0, _.jsx)("h2", { children: r("more") }),
                    (0, _.jsx)("button", {
                      type: "button",
                      className: "bn-icon-btn",
                      onClick: () => s(!1),
                      "aria-label": r("close"),
                      children: (0, _.jsx)(f, { name: "close", size: 18 }),
                    }),
                  ],
                }),
                (0, _.jsxs)("div", {
                  className: "bn-report-actions is-col",
                  children: [
                    n.map((a) =>
                      (0, _.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "bn-ghost-btn bn-menu-action",
                          onClick: () => {
                            (s(!1), a.onClick());
                          },
                          children: [
                            a.icon && (0, _.jsx)(f, { name: a.icon, size: 16 }),
                            (0, _.jsx)("span", { children: a.label }),
                          ],
                        },
                        a.key,
                      ),
                    ),
                    (0, _.jsxs)("button", {
                      type: "button",
                      className: "bn-ghost-btn bn-menu-action",
                      onClick: () => {
                        (s(!1), U(!0));
                      },
                      children: [
                        (0, _.jsx)(f, { name: "shield", size: 16 }),
                        (0, _.jsx)("span", { children: r("report") }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
          document.body,
        ),
      o && (0, _.jsx)(Li, { target: e, onClose: () => U(!1) }),
    ],
  });
}
function A1() {
  let e = (0, Ns.useContext)(qe),
    { t: n } = e,
    [i, r] = (0, zn.useState)(!1);
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsxs)("button", {
        type: "button",
        className: "bn-set",
        onClick: () => r(!0),
        children: [
          (0, _.jsx)(f, { name: "shield", size: 18 }),
          (0, _.jsxs)("span", {
            className: "bn-set-label bn-set-label-col",
            children: [
              (0, _.jsx)("span", { children: n("reportSupport") }),
              (0, _.jsx)("span", {
                className: "bn-note",
                children: n("reportSupportHint"),
              }),
            ],
          }),
          (0, _.jsx)(f, { name: "chevron", size: 14 }),
        ],
      }),
      i &&
        (0, _.jsx)(Li, {
          target: { type: "support", label: n("reportSupportLabel") },
          onClose: () => r(!1),
        }),
    ],
  });
}
function y1() {
  let e = (0, Ns.useContext)(qe),
    { t: n } = e,
    [i, r] = (0, zn.useState)(null),
    [t, s] = (0, zn.useState)(""),
    [o, U] = (0, zn.useState)("");
  zn.default.useEffect(() => {
    let c = !0;
    return (
      K$()
        .then((T) => {
          c && r(T);
        })
        .catch((T) => {
          c && s(le(T));
        }),
      () => {
        c = !1;
      }
    );
  }, []);
  async function a(c, T) {
    U(c);
    try {
      (await P$(c, T),
        r((b) => b && b.map((q) => (q.id === c ? { ...q, status: T } : q))));
    } catch (b) {
      s(le(b));
    }
    U("");
  }
  return t
    ? (0, _.jsx)("p", { className: "bn-warn-box", children: t })
    : i
      ? i.length
        ? (0, _.jsx)("ul", {
            className: "ad-list",
            children: i.map((c) =>
              (0, _.jsxs)(
                "li",
                {
                  className: "ad-row",
                  children: [
                    (0, _.jsx)("span", {
                      className: "ad-report-icon",
                      children: (0, _.jsx)(f, { name: "shield", size: 17 }),
                    }),
                    (0, _.jsxs)("span", {
                      className: "ad-row-body",
                      children: [
                        (0, _.jsxs)("span", {
                          className: "ad-row-name",
                          children: [
                            c.reason.replace(/_/g, " "),
                            " \xB7 ",
                            c.target_type,
                          ],
                        }),
                        (0, _.jsxs)("span", {
                          className: "ad-row-meta",
                          children: [
                            c.reporter_name || c.reporter_id.slice(0, 8),
                            " \xB7 ",
                            c.target_id ? c.target_id.slice(0, 8) : "no target",
                            " \xB7 ",
                            new Date(c.created_at).toLocaleString(),
                          ],
                        }),
                        c.note &&
                          (0, _.jsxs)("span", {
                            className: "ad-row-meta",
                            children: ["\u201C", c.note, "\u201D"],
                          }),
                      ],
                    }),
                    (0, _.jsxs)("span", {
                      className: "ad-actions",
                      children: [
                        (0, _.jsx)("span", {
                          className: "ad-status is-" + c.status,
                          children: c.status,
                        }),
                        c.status === "open" &&
                          (0, _.jsxs)(_.Fragment, {
                            children: [
                              (0, _.jsx)("button", {
                                type: "button",
                                className: "bn-mini-btn",
                                disabled: o === c.id,
                                onClick: () => void a(c.id, "resolved"),
                                children: n("adminHandle"),
                              }),
                              (0, _.jsx)("button", {
                                type: "button",
                                className: "bn-mini-btn is-quiet",
                                disabled: o === c.id,
                                onClick: () => void a(c.id, "dismissed"),
                                children: n("adminDismiss"),
                              }),
                            ],
                          }),
                      ],
                    }),
                  ],
                },
                c.id,
              ),
            ),
          })
        : (0, _.jsx)("p", {
            className: "bn-empty",
            children: n("adminNoReports"),
          })
      : (0, _.jsx)("p", { className: "bn-empty", children: n("liveWorking") });
}
var An = ee(Ze()),
  h1 = ee(Vn());
var Er = ee(Ie()),
  S4 = [
    "\u{1F600}",
    "\u{1F604}",
    "\u{1F601}",
    "\u{1F605}",
    "\u{1F602}",
    "\u{1F642}",
    "\u{1F609}",
    "\u{1F60D}",
    "\u{1F618}",
    "\u{1F60E}",
    "\u{1F914}",
    "\u{1F610}",
    "\u{1F634}",
    "\u{1F622}",
    "\u{1F62D}",
    "\u{1F621}",
    "\u{1F44D}",
    "\u{1F44E}",
    "\u{1F44F}",
    "\u{1F64F}",
    "\u{1F4AA}",
    "\u{1F91D}",
    "\u270C\uFE0F",
    "\u{1F44C}",
    "\u2764\uFE0F",
    "\u{1F499}",
    "\u{1F525}",
    "\u2728",
    "\u{1F389}",
    "\u{1F3E0}",
    "\u{1F3E2}",
    "\u{1F3D7}\uFE0F",
    "\u{1F511}",
    "\u{1F4D0}",
    "\u{1F6E0}\uFE0F",
    "\u{1F527}",
    "\u26A1",
    "\u{1F6BF}",
    "\u{1F9F1}",
    "\u{1F528}",
    "\u{1F4B0}",
    "\u{1F4DE}",
    "\u{1F4F7}",
    "\u{1F4CD}",
    "\u2705",
    "\u274C",
    "\u2B50",
    "\u{1F54C}",
  ],
  f1 = ["\u2764\uFE0F", "\u{1F602}", "\u{1F44D}", "\u{1F62E}"];
function ra({ onPick: e, onClose: n }) {
  return (0, Er.jsxs)("div", {
    className: "bn-emoji-panel",
    role: "dialog",
    "aria-label": "Emoji",
    children: [
      (0, Er.jsxs)("div", {
        className: "bn-emoji-head",
        children: [
          (0, Er.jsx)("span", { children: "Emoji" }),
          (0, Er.jsx)("button", {
            type: "button",
            className: "bn-icon-btn",
            onClick: n,
            "aria-label": "Close",
            children: "\xD7",
          }),
        ],
      }),
      (0, Er.jsx)("div", {
        className: "bn-emoji-grid",
        children: S4.map((i) =>
          (0, Er.jsx)(
            "button",
            {
              type: "button",
              className: "bn-emoji-cell",
              onClick: () => e(i),
              children: i,
            },
            i,
          ),
        ),
      }),
    ],
  });
}
function ta(e, n, i) {
  if (!e) return n + i;
  let r = e.selectionStart ?? n.length,
    t = e.selectionEnd ?? n.length,
    s = n.slice(0, r) + i + n.slice(t);
  return (
    window.requestAnimationFrame(() => {
      e.focus();
      let o = r + i.length;
      try {
        e.setSelectionRange(o, o);
      } catch {}
    }),
    s
  );
}
var be = ee(Ie());
function Ls({
  targetId: e,
  seed: n = [],
  signedIn: i,
  onSignIn: r,
  onClose: t,
  onCountChange: s,
  t: o,
  title: U,
  empty: a,
}) {
  let [c, T] = (0, An.useState)(null),
    [b, q] = (0, An.useState)({}),
    [F, Q] = (0, An.useState)(new Set()),
    [y, K] = (0, An.useState)(""),
    [d, u] = (0, An.useState)(!1),
    [p, A] = (0, An.useState)(""),
    [k, I] = (0, An.useState)(!1),
    [R, h] = (0, An.useState)(null),
    M = (0, An.useRef)(null),
    j = (0, An.useRef)(null);
  async function E() {
    try {
      let S = await na(e);
      (T(S), s?.(S.length));
      let N = S.map((ce) => ce.id);
      if (N.length) {
        let [ce, J] = await Promise.all([
          ql(N),
          i ? Il() : Promise.resolve([]),
        ]);
        (q(ce),
          Q(
            new Set(
              J.filter((B) => N.includes(B.comment_id)).map(
                (B) => B.comment_id + "|" + B.emoji,
              ),
            ),
          ));
      } else (q({}), Q(new Set()));
    } catch {
      T([]);
    }
  }
  (0, An.useEffect)(() => {
    E();
  }, [e, i]);
  async function V() {
    let S = y.trim();
    if (!(!S || d)) {
      if (!i) {
        r();
        return;
      }
      (u(!0), A(""));
      try {
        (await Ms(e, S), K(""), await E());
      } catch (N) {
        A(le ? le(N) : o("commentFailed"));
      } finally {
        u(!1);
      }
    }
  }
  async function Z(S, N) {
    if ((h(null), !i)) {
      r();
      return;
    }
    let ce = S + "|" + N,
      J = F.has(ce);
    (Q((H) => {
      let ie = new Set(H);
      return (J ? ie.delete(ce) : ie.add(ce), ie);
    }),
      q((H) => {
        let ie = (H[S] || []).map((P) => ({ ...P })),
          me = ie.find((P) => P.emoji === N);
        return (
          J
            ? me && (me.reaction_count = Math.max(0, me.reaction_count - 1))
            : me
              ? (me.reaction_count += 1)
              : ie.push({ emoji: N, reaction_count: 1 }),
          { ...H, [S]: ie.filter((P) => P.reaction_count > 0) }
        );
      }));
    try {
      J ? await Z$(S, N) : await z$(S, N);
    } catch {
      A(o("commentFailed"));
    }
    let B = (c || []).map((H) => H.id);
    if (B.length) {
      let [H, ie] = await Promise.all([ql(B), Il()]);
      (q(H),
        Q(
          new Set(
            ie
              .filter((me) => B.includes(me.comment_id))
              .map((me) => me.comment_id + "|" + me.emoji),
          ),
        ));
    }
  }
  function w(S) {
    (M.current && window.clearTimeout(M.current),
      (M.current = window.setTimeout(() => {
        (h(S), (M.current = null));
      }, 420)));
  }
  function Y() {
    M.current && (window.clearTimeout(M.current), (M.current = null));
  }
  let re = c || [],
    de = re.length + n.length,
    fe = (0, An.useMemo)(() => re.slice().reverse(), [c]);
  return (0, h1.createPortal)(
    (0, be.jsx)("div", {
      className: "bn-modal-back is-comments",
      onClick: t,
      children: (0, be.jsxs)("div", {
        className: "bn-sheet bn-comments-sheet",
        onClick: (S) => S.stopPropagation(),
        role: "dialog",
        "aria-modal": "true",
        "aria-label": U || o("comments"),
        children: [
          (0, be.jsx)("span", {
            className: "bn-sheet-grip",
            "aria-hidden": "true",
          }),
          (0, be.jsxs)("header", {
            className: "bn-comments-head",
            children: [
              (0, be.jsxs)("h2", {
                children: [
                  U || o("comments"),
                  (0, be.jsx)("span", {
                    className: "bn-comments-count",
                    children: de,
                  }),
                ],
              }),
              (0, be.jsx)("button", {
                type: "button",
                className: "bn-icon-btn",
                onClick: t,
                "aria-label": o("close"),
                children: (0, be.jsx)(f, { name: "close", size: 18 }),
              }),
            ],
          }),
          (0, be.jsxs)("ul", {
            className: "bn-comments-list",
            children: [
              de === 0 &&
                (0, be.jsx)("li", {
                  className: "bn-comments-empty",
                  children: a || o("noComments"),
                }),
              n.map((S) =>
                (0, be.jsxs)(
                  "li",
                  {
                    className: "bn-comment is-seed",
                    children: [
                      (0, be.jsx)("span", {
                        className: "bn-comment-avatar",
                        "aria-hidden": "true",
                        children: (S.name || "A").slice(0, 2).toUpperCase(),
                      }),
                      (0, be.jsxs)("span", {
                        className: "bn-comment-body",
                        children: [
                          (0, be.jsx)("span", {
                            className: "bn-comment-name",
                            children: S.name,
                          }),
                          (0, be.jsx)("span", {
                            className: "bn-comment-text",
                            children: S.text,
                          }),
                          S.time &&
                            (0, be.jsx)("span", {
                              className: "bn-comment-time",
                              children: S.time,
                            }),
                        ],
                      }),
                    ],
                  },
                  S.id,
                ),
              ),
              fe.map((S) => {
                let N =
                    (S.profile &&
                      (S.profile.display_name || S.profile.handle)) ||
                    o("arxMember"),
                  ce = b[S.id] || [];
                return (0, be.jsxs)(
                  "li",
                  {
                    className: "bn-comment",
                    children: [
                      (0, be.jsx)("span", {
                        className: "bn-comment-avatar",
                        "aria-hidden": "true",
                        children: (N || "A").slice(0, 2).toUpperCase(),
                      }),
                      (0, be.jsxs)("span", {
                        className: "bn-comment-body",
                        onPointerDown: () => w(S.id),
                        onPointerUp: Y,
                        onPointerLeave: Y,
                        onPointerCancel: Y,
                        onContextMenu: (J) => {
                          (J.preventDefault(), h(S.id));
                        },
                        children: [
                          (0, be.jsx)("span", {
                            className: "bn-comment-name",
                            children: N,
                          }),
                          (0, be.jsx)("span", {
                            className: "bn-comment-text",
                            children: S.body,
                          }),
                          ce.length > 0 &&
                            (0, be.jsx)("span", {
                              className: "bn-react-chips",
                              children: ce.map((J) =>
                                (0, be.jsxs)(
                                  "button",
                                  {
                                    type: "button",
                                    className:
                                      "bn-react-chip" +
                                      (F.has(S.id + "|" + J.emoji)
                                        ? " is-mine"
                                        : ""),
                                    onClick: () => void Z(S.id, J.emoji),
                                    children: [
                                      (0, be.jsx)("span", {
                                        "aria-hidden": "true",
                                        children: J.emoji,
                                      }),
                                      J.reaction_count,
                                    ],
                                  },
                                  J.emoji,
                                ),
                              ),
                            }),
                          R === S.id &&
                            (0, be.jsx)("span", {
                              className: "bn-react-pick",
                              role: "group",
                              "aria-label": o("react"),
                              children: f1.map((J) =>
                                (0, be.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    className: "bn-react-pick-btn",
                                    onClick: () => void Z(S.id, J),
                                    children: J,
                                  },
                                  J,
                                ),
                              ),
                            }),
                        ],
                      }),
                    ],
                  },
                  S.id,
                );
              }),
            ],
          }),
          (0, be.jsx)("div", {
            className: "bn-comments-compose",
            children: i
              ? (0, be.jsxs)(be.Fragment, {
                  children: [
                    (0, be.jsx)("button", {
                      type: "button",
                      className: "bn-icon-btn bn-emoji-btn",
                      onClick: () => I((S) => !S),
                      "aria-label": o("emoji"),
                      "aria-expanded": k,
                      children: (0, be.jsxs)("svg", {
                        width: "20",
                        height: "20",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.7",
                        strokeLinecap: "round",
                        "aria-hidden": "true",
                        children: [
                          (0, be.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
                          (0, be.jsx)("path", {
                            d: "M8.4 14.2a4.4 4.4 0 0 0 7.2 0",
                          }),
                          (0, be.jsx)("path", { d: "M9 9.6h.01M15 9.6h.01" }),
                        ],
                      }),
                    }),
                    (0, be.jsx)("input", {
                      ref: j,
                      className: "bn-input",
                      value: y,
                      onChange: (S) => K(S.target.value),
                      onKeyDown: (S) => {
                        S.key === "Enter" && (S.preventDefault(), V());
                      },
                      placeholder: o("writeComment"),
                      "aria-label": o("writeComment"),
                      enterKeyHint: "send",
                    }),
                    (0, be.jsx)("button", {
                      type: "button",
                      className: "bn-send bn-send-lg",
                      onClick: () => void V(),
                      disabled: !y.trim() || d,
                      "aria-label": o("send"),
                      children: (0, be.jsx)(f, { name: "send", size: 16 }),
                    }),
                    k &&
                      (0, be.jsx)(ra, {
                        onPick: (S) => K(ta(j.current, S, y)),
                        onClose: () => I(!1),
                      }),
                  ],
                })
              : (0, be.jsx)("button", {
                  type: "button",
                  className: "bn-input bn-reply-off",
                  onClick: r,
                  children: o("signInToComment"),
                }),
          }),
          p && (0, be.jsx)("p", { className: "bn-error", children: p }),
        ],
      }),
    }),
    document.body,
  );
}
var C = ee(Ie());
function Zn({ initials: e, tint: n, size: i = 40, ring: r, photo: t }) {
  return (0, C.jsx)("span", {
    className: "bn-avatar" + (r ? " is-ring" : "") + (t ? " has-photo" : ""),
    style: {
      width: i,
      height: i,
      fontSize: Math.round(i * 0.36),
      background: n,
    },
    "aria-hidden": "true",
    children: t ? (0, C.jsx)("img", { src: t, alt: "", loading: "lazy" }) : e,
  });
}
var g4 = /\.(mp4|webm|mov|m4v)(\?|$)/i;
function sa(e) {
  return g4.test(e || "");
}
function hl({ photos: e, alt: n, onOpen: i }) {
  let [r, t] = (0, Ii.useState)(0),
    s = (0, Ii.useRef)(null);
  if (!e.length) return null;
  let o = e.find((U) => !sa(U));
  return e.length === 1
    ? sa(e[0])
      ? (0, C.jsx)("div", {
          className: "bn-photo-slide bn-photo-video",
          children: [
            (0, C.jsx)("video", {
              src: e[0],
              controls: !1,
              muted: !0,
              loop: !0,
              playsInline: !0,
              preload: "metadata",
              poster: o,
              className: "bn-post-video",
            }),
            (0, C.jsx)("button", {
              type: "button",
              className: "bn-post-play",
              onClick: arxPlay,
              "aria-label": "تشغيل",
              children: "▶",
            }),
          ],
        })
      : (0, C.jsx)("button", {
          type: "button",
          className: "bn-photo-slide",
          onClick: i,
          "aria-label": n,
          children: (0, C.jsx)("img", {
            src: e[0],
            alt: n,
            loading: "lazy",
            decoding: "async",
          }),
        })
    : (0, C.jsxs)("div", {
        className: "bn-carousel",
        children: [
          (0, C.jsx)("div", {
            className: "bn-carousel-track",
            ref: s,
            onScroll: () => {
              let U = s.current;
              if (!U || !U.clientWidth) return;
              let a = Math.round(Math.abs(U.scrollLeft) / U.clientWidth);
              a !== r && t(Math.min(a, e.length - 1));
            },
            children: e.map((U, a) =>
              sa(U)
                ? (0, C.jsx)(
                    "div",
                    {
                      className: "bn-carousel-slide bn-photo-video",
                      children: [
                        (0, C.jsx)("video", {
                          src: U,
                          controls: !1,
                          muted: !0,
                          loop: !0,
                          playsInline: !0,
                          preload: "metadata",
                          poster: o,
                          className: "bn-post-video",
                        }),
                        (0, C.jsx)("button", {
                          type: "button",
                          className: "bn-post-play",
                          onClick: arxPlay,
                          "aria-label": "تشغيل",
                          children: "▶",
                        }),
                      ],
                    },
                    U.slice(0, 24) + a,
                  )
                : (0, C.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "bn-carousel-slide",
                      onClick: i,
                      "aria-label": n,
                      children: (0, C.jsx)("img", {
                        src: U,
                        alt: "",
                        loading: a === 0 ? "eager" : "lazy",
                        decoding: "async",
                      }),
                    },
                    U.slice(0, 24) + a,
                  ),
            ),
          }),
          (0, C.jsxs)("span", {
            className: "bn-carousel-count",
            children: [r + 1, "/", e.length],
          }),
          (0, C.jsx)("span", {
            className: "bn-carousel-dots",
            "aria-hidden": "true",
            children: e.map((U, a) =>
              (0, C.jsx)("i", { className: a === r ? "is-on" : "" }, a),
            ),
          }),
        ],
      });
}
var __fol = null;
async function __folSet() {
  if (__fol) return __fol;
  try {
    __fol = new Set(await BU());
  } catch {
    __fol = new Set();
  }
  return __fol;
}
function oa({ post: e, bare: n = !1 }) {
  let i = (0, Ii.useContext)(qe),
    {
      t: r,
      tr: t,
      liked: s,
      toggleLike: o,
      saved: U,
      toggleSave: a,
      hidePost: c,
      unfollowUser: T,
      openChat: b,
      openPost: q,
    } = i,
    [F, Q] = (0, Ii.useState)(!1),
    [y, K] = (0, Ii.useState)(0),
    [d, u] = (0, Ii.useState)(!1),
    [p, A] = (0, Ii.useState)(!1),
    k =
      i.mode === "live"
        ? i.liveProfile
          ? e.authorId === i.liveProfile.id
          : !1
        : e.authorId === "me";
  (0, Ii.useEffect)(() => {
    if (i.mode !== "live" || k) return;
    let Y = !0;
    __folSet()
      .then((re) => {
        Y && A(re.has(e.authorId));
      })
      .catch(() => {});
    return () => {
      Y = !1;
    };
  }, [i.mode, e.authorId, k]);
  async function I() {
    if (i.mode !== "live") {
      (i.setFlash(r("signInToFollow")), i.go("signin"));
      return;
    }
    try {
      if (p) {
        (await Wi(e.authorId), A(!1), __fol && __fol.delete(e.authorId));
      } else {
        (await hr(e.authorId), A(!0), __fol && __fol.add(e.authorId));
      }
    } catch (Y) {
      i.setFlash(le(Y));
    }
  }
  let [R, h] = (0, Ii.useState)(e.id === "p1" ? 12 : 0),
    M = !!s[e.id],
    j = (i.authors && i.authors[e.authorId]) || vs[e.authorId] || vs.me,
    E = (
      e.photos && e.photos.length ? e.photos : e.photo ? [e.photo] : []
    ).filter(Boolean),
    V = (e.comments || []).map((Y) => ({
      id: Y.id,
      name: t(Y.name),
      text: t(Y.text),
      time: t(Y.time),
    })),
    Z = V.length + y,
    AC = (0, C.jsxs)("div", {
      className: "bn-actions",
      children: [
        (0, C.jsxs)("button", {
          type: "button",
          className: "bn-act" + (M ? " is-on" : ""),
          onClick: () => o(e.id),
          "aria-pressed": M,
          children: [
            (0, C.jsx)(f, { name: "heart", size: 19, filled: M }),
            (0, C.jsx)("span", {
              className: "bn-act-label",
              children: r(M ? "liked" : "like"),
            }),
          ],
        }),
        (0, C.jsxs)("button", {
          type: "button",
          className: "bn-act" + (F ? " is-on" : ""),
          onClick: () => Q(!0),
          "aria-expanded": F,
          children: [
            (0, C.jsx)(f, { name: "comment", size: 19 }),
            (0, C.jsx)("span", {
              className: "bn-act-label",
              children: r("comment"),
            }),
            (0, C.jsx)("span", { className: "bn-act-count", children: Z }),
          ],
        }),
        (0, C.jsxs)("button", {
          type: "button",
          className: "bn-act" + (d ? " is-on" : ""),
          onClick: () =>
            window.arxShareSheet({
              itemTitle: t(e.title),
              url: window.arxItemUrl("post", e.id),
              sendLabel: r("sendInChat"),
              onSend: function () {
                (h((Y) => Y + 1), window.arxShare(e.id, "post"));
              },
            }),
          "aria-expanded": d,
          children: [
            (0, C.jsx)(f, { name: "share", size: 19 }),
            (0, C.jsx)("span", {
              className: "bn-act-label",
              children: r("share"),
            }),
          ],
        }),
        (0, C.jsxs)("button", {
          type: "button",
          className: "bn-act bn-act-save" + (U[e.id] ? " is-on" : ""),
          onClick: () => a(e.id),
          "aria-pressed": !!U[e.id],
          "aria-label": U[e.id] ? r("unsave") : r("save"),
          children: [
            (0, C.jsx)(f, { name: "bookmark", size: 19, filled: !!U[e.id] }),
            (0, C.jsx)("span", {
              className: "bn-act-label",
              children: U[e.id] ? r("savedLabel") : r("save"),
            }),
          ],
        }),
      ],
    }),
    w = (0, C.jsxs)(C.Fragment, {
      children: [
        (0, C.jsxs)("header", {
          className: "bn-post-head",
          children: [
            (0, C.jsx)("span", {
              onClick: (Y) => {
                (Y.stopPropagation(),
                  i.mode === "live" && /^[0-9a-f-]{36}$/.test(e.authorId)
                    ? i.openUser({ type: "live", id: e.authorId })
                    : i.openUser({ type: "demo", authorId: e.authorId }));
              },
              children: (0, C.jsx)(Zn, {
                initials: t(j.initials),
                tint: j.tint,
                photo: j.photo,
              }),
            }),
            (0, C.jsxs)("div", {
              className: "bn-post-who",
              children: [
                (0, C.jsxs)("div", {
                  className: "bn-name-row",
                  children: [
                    (0, C.jsx)("span", {
                      className: "bn-name bn-tap",
                      role: "button",
                      tabIndex: 0,
                      onClick: (Y) => {
                        (Y.stopPropagation(),
                          i.mode === "live" &&
                          /^[0-9a-f-]{36}$/.test(e.authorId)
                            ? i.openUser({ type: "live", id: e.authorId })
                            : i.openUser({
                                type: "demo",
                                authorId: e.authorId,
                              }));
                      },
                      children: t(j.name),
                    }),
                    j.verified &&
                      (0, C.jsx)("span", {
                        className: "bn-verified",
                        title: r("verified"),
                        children: (0, C.jsx)(dn, {}),
                      }),
                    !k &&
                      (0, C.jsx)("button", {
                        type: "button",
                        className: "bn-follow" + (p ? " is-following" : ""),
                        onClick: (Y) => {
                          (Y.stopPropagation(), I());
                        },
                        children: r(p ? "following" : "follow"),
                      }),
                    e.sample &&
                      (0, C.jsx)("span", {
                        className: "bn-sample",
                        children: r("sampleTag"),
                      }),
                  ],
                }),
                (0, C.jsxs)("div", {
                  className: "bn-post-sub",
                  children: [
                    (0, C.jsx)("span", { children: t(j.role) }),
                    (0, C.jsx)("span", {
                      className: "bn-dot",
                      "aria-hidden": "true",
                      children: "\xB7",
                    }),
                    (0, C.jsx)("span", { children: t(e.time) }),
                  ],
                }),
              ],
            }),
            (0, C.jsx)(ia, {
              target: {
                type: "listing",
                id:
                  e.id.startsWith("sp-") || /^[a-z]\d+$/.test(e.id)
                    ? null
                    : e.id,
                label: t(e.title),
              },
              actions: [
                ...(k
                  ? [
                      {
                        key: "delete",
                        label: i.lang === "ar" ? "حذف الإعلان" : "Delete post",
                        icon: "close",
                        onClick: () => {
                          window.arxConfirmSheet({
                            title:
                              i.lang === "ar"
                                ? "حذف الإعلان؟"
                                : "Delete this post?",
                            body:
                              i.lang === "ar"
                                ? "هيتشال من الفيد ومن البروفايل، والفيديو من التخزين، ومش هينفع ترجعه."
                                : "It leaves your feed and profile, the file is removed from storage, and it cannot be undone.",
                            confirmLabel: i.lang === "ar" ? "احذف" : "Delete",
                            onYes: async function () {
                              try {
                                await J$(e.id);
                                await arxDeleteMediaUrls(E);
                                await i.reloadLive();
                                i.setFlash(
                                  i.lang === "ar" ? "اتحذف." : "Deleted.",
                                );
                              } catch (Y) {
                                i.setFlash(le(Y));
                              }
                            },
                          });
                        },
                      },
                    ]
                  : []),
                {
                  key: "save",
                  label: U[e.id] ? r("unsave") : r("save"),
                  icon: "bookmark",
                  onClick: () => a(e.id),
                },
                {
                  key: "copy",
                  label: r("copyLink"),
                  icon: "share",
                  onClick: () => {
                    let Y =
                      "Arx \xB7 " +
                      t(e.title) +
                      "\n" +
                      window.arxItemUrl("post", e.id);
                    navigator.clipboard
                      .writeText(Y)
                      .then(() => i.setFlash(r("storyCopied")))
                      .catch(() => i.setFlash(Y));
                  },
                },
                {
                  key: "hide",
                  label: r("hidePost"),
                  icon: "close",
                  onClick: () => c(e.id),
                },
                ...(i.mode === "live" &&
                /^[0-9a-f-]{36}$/i.test(e.authorId) &&
                e.authorId !== (i.liveProfile ? i.liveProfile.id : "")
                  ? [
                      {
                        key: "unfollow",
                        label: r("unfollow"),
                        icon: "user",
                        onClick: () => void T(e.authorId),
                      },
                    ]
                  : []),
              ],
            }),
            (0, C.jsx)("button", {
              type: "button",
              className: "bn-icon-btn bn-post-more",
              "aria-label": r("openPost"),
              onClick: () => q(e.id),
              children: (0, C.jsx)(f, { name: "chevron", size: 18 }),
            }),
          ],
        }),
        (0, C.jsxs)("div", {
          className: "bn-photo",
          children: [
            E.length > 0 &&
              (0, C.jsx)("span", {
                className: "bn-media-tag",
                children: E.some(sa) ? r("clipLabel") : r("photo"),
              }),
            E.length
              ? (0, C.jsx)(hl, {
                  photos: E,
                  alt: t(e.title),
                  onOpen: () => q(e.id),
                })
              : (0, C.jsx)("button", {
                  type: "button",
                  className: "bn-photo-slide",
                  onClick: () => q(e.id),
                  "aria-label": r("openPost"),
                  children: (0, C.jsxs)("span", {
                    className: "bn-photo-missing",
                    children: [
                      (0, C.jsx)("span", {
                        className: "bn-photo-missing-kind",
                        children: r(e.kind),
                      }),
                      (0, C.jsx)("span", {
                        className: "bn-photo-missing-note",
                        children: r("noPhotosYet"),
                      }),
                    ],
                  }),
                }),
          ],
        }),
        AC,
        (0, C.jsxs)("div", {
          className: "bn-post-body",
          children: [
            (0, C.jsxs)("div", {
              className: "bn-price-row",
              children: [
                e.deal &&
                  (0, C.jsx)("span", {
                    className: "bn-deal-badge is-" + e.deal,
                    children: e.deal === "rent" ? r("forRent") : r("forSale"),
                  }),
                (0, C.jsx)("span", {
                  className: "bn-price",
                  children: t(e.price),
                }),
                (0, C.jsxs)("button", {
                  type: "button",
                  className: "bn-chatbtn",
                  onClick: () => b(e),
                  children: [
                    (0, C.jsx)(f, { name: "chat", size: 15 }),
                    (0, C.jsx)("span", { children: r("chatNow") }),
                  ],
                }),
              ],
            }),
            (0, C.jsx)("button", {
              type: "button",
              className: "bn-title bn-hover",
              onClick: () => q(e.id),
              children: t(e.title),
            }),
            (0, C.jsxs)("div", {
              className: "bn-loc",
              children: [
                (0, C.jsx)(f, { name: "pin", size: 14 }),
                (0, C.jsx)("span", { children: t(e.location) }),
              ],
            }),
            e.deal === "rent" && e.rent?.deposit
              ? (0, C.jsx)("p", { className: "bn-deposit", children: t(T$(e)) })
              : null,
            (0, C.jsx)("ul", {
              className: "bn-specs",
              children: e.specs.map((Y, re) =>
                (0, C.jsx)("li", { children: t(Y) }, re),
              ),
            }),
            (0, C.jsxs)("div", {
              className: "bn-rating",
              children: [
                (0, C.jsx)(f, { name: "spark", size: 13, filled: !0 }),
                (0, C.jsx)("b", { children: e.rating.toFixed(1) }),
                (0, C.jsxs)("span", {
                  children: [
                    "(",
                    e.reviews,
                    " ",
                    r(
                      e.reviews >= 3 && e.reviews <= 10
                        ? "reviewsPl"
                        : "reviewsOne",
                    ),
                    ")",
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  return (0, C.jsxs)("article", {
    className: "bn-card bn-post",
    "aria-label": t(e.title),
    children: [
      !n && w,
      n && AC,
      d &&
        (0, C.jsxs)("div", {
          className: "bn-panel bn-share",
          children: [
            (0, C.jsx)("p", {
              className: "bn-share-title",
              children: r("shareTitle"),
            }),
            (0, C.jsxs)("div", {
              className: "bn-share-row",
              children: [
                (0, C.jsx)(zr, {
                  text:
                    "Arx \xB7 " +
                    t(e.title) +
                    "\n" +
                    window.arxItemUrl("post", e.id),
                  label: r("copyLink"),
                  compact: !0,
                }),
                (0, C.jsxs)("button", {
                  type: "button",
                  className: "bn-ghost-btn",
                  onClick: () => {
                    (h((Y) => Y + 1), b(e));
                  },
                  children: [
                    (0, C.jsx)(f, { name: "send", size: 15 }),
                    (0, C.jsx)("span", { children: r("sendInChat") }),
                  ],
                }),
              ],
            }),
            (0, C.jsx)("p", { className: "bn-note", children: r("shareNote") }),
          ],
        }),
      F &&
        (0, C.jsx)(Ls, {
          targetId: e.id,
          seed: V,
          signedIn: i.mode === "live",
          onSignIn: () => {
            (Q(!1), i.go("signin"));
          },
          onClose: () => Q(!1),
          onCountChange: K,
          t: r,
        }),
    ],
  });
}
var ae = ee(Ze());
