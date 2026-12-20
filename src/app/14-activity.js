  // Activity: real likes, comments, follows and reviews on the signed-in user's content.
  var B = window.arxApi || {
    me: function () {
      return null;
    },
    se: function () {
      return Promise.resolve([]);
    },
  };
  async function arxActivityRows() {
    var me = B.me();
    if (!me) return [];
    var rows = [];
    function push(kind, actorId, at, text, target, listingId) {
      if (!actorId || actorId === me) return;
      rows.push({
        kind: kind,
        actorId: actorId,
        at: at || "",
        text: text || "",
        target: target || "",
        listingId: listingId || null,
      });
    }
    try {
      var mine = await B.se(
        "/rest/v1/listings?select=id,title&owner_id=eq." +
          encodeURIComponent(me) +
          "&limit=200",
      );
      var titles = {},
        ids = [];
      (Array.isArray(mine) ? mine : []).forEach(function (l) {
        if (l && l.id) {
          ids.push(l.id);
          titles[l.id] = l.title || "";
        }
      });
      if (ids.length) {
        var inList =
          "(" +
          ids
            .map(function (i) {
              return '"' + String(i).replace(/"/g, "") + '"';
            })
            .join(",") +
          ")";
        var enc = encodeURIComponent(inList);
        var likes = await B.se(
          "/rest/v1/likes?select=listing_id,user_id,created_at&listing_id=in." +
            enc +
            "&order=created_at.desc&limit=40",
        );
        (Array.isArray(likes) ? likes : []).forEach(function (r) {
          push("like", r.user_id, r.created_at, "", titles[r.listing_id], r.listing_id);
        });
        var comments = await B.se(
          "/rest/v1/comments?select=listing_id,author_id,body,created_at&listing_id=in." +
            enc +
            "&order=created_at.desc&limit=40",
        );
        (Array.isArray(comments) ? comments : []).forEach(function (r) {
          push("comment", r.author_id, r.created_at, r.body, titles[r.listing_id], r.listing_id);
        });
      }
      var follows = await B.se(
        "/rest/v1/follows?select=follower_id,created_at&following_id=eq." +
          encodeURIComponent(me) +
          "&order=created_at.desc&limit=40",
      );
      (Array.isArray(follows) ? follows : []).forEach(function (r) {
        push("follow", r.follower_id, r.created_at, "", "", null);
      });
      var reviews = await B.se(
        "/rest/v1/reviews?select=reviewer_id,rating,comment,created_at&profile_id=eq." +
          encodeURIComponent(me) +
          "&order=created_at.desc&limit=40",
      );
      (Array.isArray(reviews) ? reviews : []).forEach(function (r) {
        push("review", r.reviewer_id, r.created_at, r.comment, "", null);
      });
    } catch (e) {}
    rows.sort(function (a, b) {
      return String(b.at).localeCompare(String(a.at));
    });
    return rows.slice(0, 60);
  }
  function arxAgo(iso) {
    var t = Date.parse(iso || "");
    if (!t) return "";
    var m = Math.max(0, Math.round((Date.now() - t) / 60000));
    if (m < 1) return "الآن";
    if (m < 60) return "قبل " + m + " دقيقة";
    var h = Math.round(m / 60);
    if (h < 24) return "قبل " + h + " ساعة";
    var d = Math.round(h / 24);
    if (d < 30) return "قبل " + d + " يوم";
    return "قبل " + Math.round(d / 30) + " شهر";
  }
  async function arxOpenActivityFeed() {
    var host = document.querySelector(".bn-shell") || document.body;
    var old = document.getElementById("arx-activity");
    if (old) old.remove();
    var back = document.createElement("div");
    back.id = "arx-activity";
    back.className = "bn-modal-back";
    if (getComputedStyle(host).position === "static")
      host.style.position = "relative";
    back.style.position = "absolute";
    back.style.zIndex = "60";
    back.style.inset = "0";
    back.style.display = "flex";
    back.style.alignItems = "flex-end";
    back.style.justifyContent = "center";
    back.style.background = "rgba(0,0,0,.45)";
    var sheet = document.createElement("div");
    sheet.className = "bn-sheet";
    sheet.style.boxSizing = "border-box";
    sheet.style.width = "100%";
    sheet.style.maxWidth = "390px";
    sheet.style.maxHeight = "78%";
    sheet.style.overflow = "auto";
    sheet.style.background = "var(--bn-surface, #fff)";
    sheet.style.color = "var(--bn-ink, #111)";
    sheet.style.borderRadius = "18px 18px 0 0";
    sheet.style.boxShadow = "0 -8px 30px rgba(0,0,0,.28)";
    back.appendChild(sheet);
    back.addEventListener("click", function (e) {
      if (e.target === back) back.remove();
    });
    var head = document.createElement("header");
    head.className = "bn-report-head";
    head.style.display = "flex";
    head.style.alignItems = "center";
    head.style.justifyContent = "space-between";
    head.style.padding = "14px 16px";
    head.style.borderBottom = "1px solid var(--bn-line, #e6e6e6)";
    head.style.background = "var(--bn-surface, #fff)";
    head.style.color = "var(--bn-ink, #111)";
    head.style.position = "sticky";
    head.style.top = "0";
    var h = document.createElement("h2");
    h.textContent = "النشاط";
    h.style.margin = "0";
    h.style.fontSize = "16px";
    h.style.color = "var(--bn-ink, #111)";
    var x = document.createElement("button");
    x.type = "button";
    x.className = "bn-icon-btn";
    x.setAttribute("aria-label", "إغلاق");
    x.textContent = "×";
    x.onclick = function () {
      back.remove();
    };
    head.appendChild(h);
    head.appendChild(x);
    sheet.appendChild(head);
    var body = document.createElement("div");
    body.className = "bn-activity-body";
    body.style.padding = "4px 0 12px";
    body.textContent = "بيتحمّل…";
    sheet.appendChild(body);
    var rows = [];
    try {
      rows = await arxActivityRows();
    } catch (e) {}
    var profs = {};
    try {
      var cached = JSON.parse(localStorage.getItem("arx.profs") || "{}");
      if (cached && typeof cached === "object") profs = cached;
    } catch (e) {}
    try {
      var ids = [];
      rows.forEach(function (r) {
        if (r.actorId && ids.indexOf(r.actorId) < 0) ids.push(r.actorId);
      });
      if (ids.length) {
        var plist = null;
        for (var attempt = 0; attempt < 3 && !Array.isArray(plist); attempt++) {
          try {
            plist = await B.se(
              "/profiles?select=id,display_name,handle,avatar_url&id=in.(" +
                ids.join(",") +
                ")"
            );
          } catch (e) {
            plist = null;
            await new Promise(function (r) {
              setTimeout(r, 500);
            });
          }
        }
        (Array.isArray(plist) ? plist : []).forEach(function (p) {
          if (p && p.id) profs[p.id] = p;
        });
        try {
          var slim = {};
          Object.keys(profs).forEach(function (k) {
            var q = profs[k] || {};
            slim[k] = {
              id: q.id,
              display_name: q.display_name,
              handle: q.handle,
              avatar_url: q.avatar_url,
            };
          });
          localStorage.setItem("arx.profs", JSON.stringify(slim));
        } catch (e) {}
      }
    } catch (e) {}
    body.textContent = "";
    host.appendChild(back);
    if (!B.me()) {
      var p0 = document.createElement("p");
      p0.className = "bn-empty";
      p0.textContent = "سجّل الدخول عشان تشوف نشاط حسابك.";
      body.appendChild(p0);
      return;
    }
    if (!rows.length) {
      var p1 = document.createElement("p");
      p1.className = "bn-empty";
      p1.textContent = "لسه مفيش نشاط. لما حد يعمل إعجاب أو تعليق أو يتابعك هيظهر هنا.";
      body.appendChild(p1);
      return;
    }
    var ul = document.createElement("ul");
    ul.className = "bn-notif-list";
    rows.forEach(function (r) {
      var p = profs[r.actorId] || {};
      var li = document.createElement("li");
      var row = document.createElement("div");
      row.className = "bn-notif-row";
      var av = document.createElement("span");
      av.className = "bn-notif-avatar";
      if (p.avatar_url) {
        av.style.backgroundImage = "url(" + p.avatar_url + ")";
        av.style.backgroundSize = "cover";
        av.style.backgroundPosition = "center";
      } else {
        av.textContent = (p.display_name || p.handle || "؟").slice(0, 2);
      }
      var box = document.createElement("div");
      box.className = "bn-notif-body";
      var who = document.createElement("div");
      who.className = "bn-notif-name";
      who.textContent = p.display_name || p.handle || "عضو أركس";
      var line = document.createElement("div");
      line.className = "bn-notif-line";
      var act =
        r.kind === "like"
          ? "أعجب بإعلانك"
          : r.kind === "comment"
            ? "علّق على إعلانك"
            : r.kind === "follow"
              ? "بدأ يتابعك"
              : "قيّمك";
      var lineTxt = act;
      if (r.target) lineTxt += " · " + r.target;
      if (r.text) lineTxt += " · " + String(r.text).slice(0, 80);
      line.textContent = lineTxt;
      box.appendChild(who);
      box.appendChild(line);
      var when = document.createElement("span");
      when.className = "bn-notif-line";
      when.style.whiteSpace = "nowrap";
      when.textContent = arxAgo(r.at);
      row.appendChild(av);
      row.appendChild(box);
      row.appendChild(when);
      li.appendChild(row);
      ul.appendChild(li);
    });
    body.appendChild(ul);
  }
  try {
    window.arxOpenActivityFeed = arxOpenActivityFeed;
  } catch (e) {}
