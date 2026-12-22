  // Story archive and highlights for the signed-in user.
  var AB = window.arxApi || {};
  function arxEl(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function arxNum(n) {
    try {
      return Number(n || 0).toLocaleString(arxLocale());
    } catch (e) {
      return String(n || 0);
    }
  }
  function arxHost() {
    var host = document.querySelector(".bn-shell") || document.body;
    if (getComputedStyle(host).position === "static")
      host.style.position = "relative";
    return host;
  }
  function arxStoryCount(n) {
    if (!n) return "فاضية";
    if (n === 1) return "ستوري واحدة";
    return arxNum(n) + " ستوري";
  }
  async function arxMyStories() {
    var me = AB.me && AB.me();
    if (!me) return [];
    try {
      var r = await AB.se(
        "/rest/v1/stories?select=id,media_url,media_type,caption,created_at,expires_at&user_id=eq." +
          encodeURIComponent(me) +
          "&order=created_at.desc&limit=200",
      );
      return Array.isArray(r) ? r : [];
    } catch (e) {
      return [];
    }
  }
  async function arxMyHighlights() {
    var me = AB.me && AB.me();
    if (!me) return [];
    try {
      var r = await AB.se(
        "/rest/v1/story_highlights?select=id,title,cover_url,story_ids,created_at&user_id=eq." +
          encodeURIComponent(me) +
          "&order=created_at.desc&limit=40",
      );
      return Array.isArray(r) ? r : [];
    } catch (e) {
      return [];
    }
  }
  function arxDay(iso) {
    var t = Date.parse(iso || "");
    if (!t) return "";
    try {
      return new Date(t).toLocaleDateString(arxLocale(), {
        day: "numeric",
        month: "long",
      });
    } catch (e) {
      return "";
    }
  }
  function arxUrls(list, ids) {
    var byId = {};
    (list || []).forEach(function (s) {
      byId[s.id] = s;
    });
    var out = [];
    (ids || []).forEach(function (id) {
      var s = byId[id];
      if (s && s.media_url) out.push(s.media_url);
    });
    return out;
  }
  function arxViewStories(urls, start) {
    if (!urls || !urls.length) return;
    var host = arxHost();
    var old = document.getElementById("arx-story-view");
    if (old) old.remove();
    var i = start || 0;
    var back = arxEl("div");
    back.id = "arx-story-view";
    back.style.cssText =
      "position:absolute;inset:0;z-index:80;background:#000;display:flex;align-items:center;justify-content:center;";
    var media = arxEl("img");
    media.alt = "";
    media.style.cssText =
      "max-width:100%;max-height:100%;object-fit:contain;cursor:pointer;";
    var bars = arxEl("div");
    bars.style.cssText =
      "position:absolute;top:10px;right:12px;left:56px;display:flex;gap:4px;z-index:2;";
    urls.forEach(function () {
      var b = arxEl("span");
      b.style.cssText =
        "flex:1;height:2px;border-radius:2px;background:#fff;opacity:.35;";
      bars.appendChild(b);
    });
    function paint() {
      var url = urls[i] || urls[0];
      var isVid = /\.(mp4|webm|mov)(\?|$)/i.test(url || "");
      if (isVid) {
        if (media.tagName !== "VIDEO") {
          var v = arxEl("video");
          v.controls = true;
          v.autoplay = true;
          v.playsInline = true;
          v.style.cssText =
            "max-width:100%;max-height:100%;cursor:pointer;";
          v.onclick = media.onclick;
          back.replaceChild(v, media);
          media = v;
        }
        media.src = url;
      } else {
        if (media.tagName !== "IMG") {
          var im = arxEl("img");
          im.alt = "";
          im.style.cssText =
            "max-width:100%;max-height:100%;object-fit:contain;cursor:pointer;";
          im.onclick = media.onclick;
          back.replaceChild(im, media);
          media = im;
        }
        media.src = url;
      }
      bars.childNodes.forEach(function (b, k) {
        b.style.opacity = k === i ? "1" : ".35";
      });
    }
    var x = arxEl("button", "bn-icon-btn", "✕");
    x.type = "button";
    x.setAttribute("aria-label", "إغلاق");
    x.style.cssText =
      "position:absolute;top:14px;left:14px;background:rgba(255,255,255,.16);color:#fff;border:0;border-radius:50%;width:34px;height:34px;cursor:pointer;z-index:2;";
    x.onclick = function () {
      back.remove();
    };
    media.onclick = function () {
      if (i < urls.length - 1) {
        i += 1;
        paint();
      } else back.remove();
    };
    back.appendChild(media);
    back.appendChild(bars);
    back.appendChild(x);
    host.appendChild(back);
    paint();
  }
  function arxViewStory(url, type) {
    if (!url) return;
    var host = arxHost();
    var old = document.getElementById("arx-story-view");
    if (old) old.remove();
    var back = arxEl("div");
    back.id = "arx-story-view";
    back.style.cssText =
      "position:absolute;inset:0;z-index:80;background:#000;display:flex;align-items:center;justify-content:center;";
    var media;
    if (/\.(mp4|webm|mov)(\?|$)/i.test(url) || type === "video") {
      media = arxEl("video");
      media.src = url;
      media.controls = true;
      media.autoplay = true;
      media.playsInline = true;
      media.style.cssText = "max-width:100%;max-height:100%;";
    } else {
      media = arxEl("img");
      media.src = url;
      media.alt = "";
      media.style.cssText = "max-width:100%;max-height:100%;object-fit:contain;";
    }
    var x = arxEl("button", "bn-icon-btn", "✕");
    x.type = "button";
    x.setAttribute("aria-label", "إغلاق");
    x.style.cssText =
      "position:absolute;top:14px;left:14px;background:rgba(255,255,255,.16);color:#fff;border:0;border-radius:50%;width:34px;height:34px;cursor:pointer;";
    x.onclick = function () {
      back.remove();
    };
    back.appendChild(media);
    back.appendChild(x);
    host.appendChild(back);
  }
  async function arxCreateHighlight(story, title) {
    var me = AB.me && AB.me();
    if (!me || !story) return null;
    try {
      var r = await AB.se("/rest/v1/story_highlights", {
        body: {
          user_id: me,
          title: title || "هايلايت",
          cover_url: story.media_url,
          story_ids: [story.id],
        },
        prefer: "return=representation",
      });
      return Array.isArray(r) && r[0] ? r[0] : null;
    } catch (e) {
      return null;
    }
  }
  async function arxUpdateHighlight(id, patch) {
    var me = AB.me && AB.me();
    if (!me || !id) return false;
    try {
      await AB.se(
        "/rest/v1/story_highlights?id=eq." +
          encodeURIComponent(id) +
          "&user_id=eq." +
          encodeURIComponent(me),
        { method: "PATCH", body: patch, prefer: "return=minimal" },
      );
      return true;
    } catch (e) {
      return false;
    }
  }
  async function arxDeleteHighlight(id) {
    var me = AB.me && AB.me();
    if (!me || !id) return false;
    try {
      await AB.se(
        "/rest/v1/story_highlights?id=eq." +
          encodeURIComponent(id) +
          "&user_id=eq." +
          encodeURIComponent(me),
        { method: "DELETE", prefer: "return=minimal" },
      );
      return true;
    } catch (e) {
      return false;
    }
  }
  function arxSheet(id, title) {
    var host = arxHost();
    var old = document.getElementById(id);
    if (old) old.remove();
    var back = arxEl("div");
    back.id = id;
    back.style.cssText =
      "position:absolute;inset:0;z-index:75;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;";
    var sheet = arxEl("div", "bn-sheet");
    sheet.style.cssText =
      "box-sizing:border-box;width:100%;max-width:390px;max-height:82%;overflow:auto;background:var(--bn-surface,#fff);color:var(--bn-ink,#111);border-radius:18px 18px 0 0;box-shadow:0 -8px 30px rgba(0,0,0,.28);";
    var head = arxEl("header");
    head.style.cssText =
      "display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--bn-line,#e6e6e6);position:sticky;top:0;background:var(--bn-surface,#fff);";
    var h = arxEl("h2", null, title);
    h.style.cssText = "margin:0;font-size:16px;color:var(--bn-ink,#111);";
    var x = arxEl("button", "bn-icon-btn", "×");
    x.type = "button";
    x.setAttribute("aria-label", "إغلاق");
    x.onclick = function () {
      back.remove();
    };
    head.appendChild(h);
    head.appendChild(x);
    sheet.appendChild(head);
    var body = arxEl("div");
    body.style.cssText = "padding:8px 0 18px;";
    sheet.appendChild(body);
    back.appendChild(sheet);
    host.appendChild(back);
    back.addEventListener("click", function (e) {
      if (e.target === back) back.remove();
    });
    return { back: back, body: body };
  }
  function arxRow(parent, label, sub, onClick, danger) {
    var b = arxEl("button");
    b.type = "button";
    b.style.cssText =
      "display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:14px 16px;border:0;border-bottom:1px solid var(--bn-line,#e6e6e6);background:transparent;text-align:right;cursor:pointer;color:" +
      (danger ? "#d93025" : "var(--bn-ink,#111)") +
      ";font-size:14px;font-family:inherit;";
    var t = arxEl("span", null, label);
    t.style.cssText = "flex:1;";
    b.appendChild(t);
    if (sub) {
      var s = arxEl("span", null, sub);
      s.style.cssText = "font-size:12px;color:var(--bn-ink-3,#888);";
      b.appendChild(s);
    }
    b.onclick = onClick;
    parent.appendChild(b);
    return b;
  }
  function arxPickHighlight(story, hls, onDone) {
    var s = arxSheet("arx-pick-hl", "أضف للهايلايت");
    arxRow(s.body, "هايلايت جديد", "", async function () {
      s.back.remove();
      var row = await arxCreateHighlight(story, "هايلايت");
      onDone(row);
    });
    hls.forEach(function (hl) {
      var ids = hl.story_ids || [];
      if (ids.indexOf(story.id) >= 0) return;
      arxRow(
        s.body,
        hl.title || "هايلايت",
        arxStoryCount(ids.length),
        async function () {
          s.back.remove();
          var ok = await arxUpdateHighlight(hl.id, {
            story_ids: ids.concat([story.id]),
          });
          onDone(ok ? hl : null);
        },
      );
    });
  }
  function arxEditHighlight(hl, onDone) {
    var s = arxSheet("arx-edit-hl", "تعديل الهايلايت");
    var wrap = arxEl("div");
    wrap.style.cssText = "padding:14px 16px 6px;";
    var input = arxEl("input");
    input.type = "text";
    input.value = hl.title || "هايلايت";
    input.maxLength = 20;
    input.setAttribute("aria-label", "اسم الهايلايت");
    input.style.cssText =
      "width:100%;box-sizing:border-box;padding:12px;border:1px solid var(--bn-line,#e6e6e6);border-radius:12px;background:var(--bn-surface,#fff);color:var(--bn-ink,#111);font-size:14px;font-family:inherit;text-align:right;";
    var save = arxEl("button", "bn-btn", "حفظ");
    save.type = "button";
    save.style.cssText =
      "margin:12px 0 4px;width:100%;padding:12px;border:0;border-radius:12px;background:var(--bn-ink,#111);color:var(--bn-surface,#fff);font-size:14px;font-family:inherit;cursor:pointer;";
    save.onclick = async function () {
      var t = (input.value || "").trim() || "هايلايت";
      save.disabled = true;
      save.textContent = "بيتحفظ…";
      var ok = await arxUpdateHighlight(hl.id, { title: t });
      if (ok) {
        s.back.remove();
        onDone(t);
      } else {
        save.disabled = false;
        save.textContent = "مش اتحفظ. جرّب تاني.";
      }
    };
    wrap.appendChild(input);
    wrap.appendChild(save);
    s.body.appendChild(wrap);
    arxRow(
      s.body,
      "حذف الهايلايت",
      "",
      async function () {
        var ok = await arxDeleteHighlight(hl.id);
        if (ok) {
          s.back.remove();
          onDone(null);
        }
      },
      true,
    );
    setTimeout(function () {
      input.focus();
    }, 60);
  }
  async function arxFollowList(kind) {
    var me = AB.me && AB.me();
    if (!me) return;
    var followers = kind === "followers";
    var title = followers ? "المتابعون" : "يتابع";
    var s = arxSheet("arx-follows", title);
    var body = s.body;
    var loading = arxEl("p", "bn-empty", "بيتحمّل…");
    body.appendChild(loading);
    var rows = [];
    try {
      rows =
        (await AB.se(
          "/rest/v1/follows?select=follower_id,following_id&" +
            (followers ? "following_id" : "follower_id") +
            "=eq." +
            encodeURIComponent(me) +
            "&limit=300",
        )) || [];
    } catch (e) {
      rows = [];
    }
    var ids = rows.map(function (r) {
      return followers ? r.follower_id : r.following_id;
    });
    var profs = [];
    if (ids.length) {
      try {
        profs =
          (await AB.se(
            "/rest/v1/profiles?select=id,display_name,handle,avatar_url,is_verified&id=in.(" +
              ids.map(encodeURIComponent).join(",") +
              ")",
          )) || [];
      } catch (e) {
        profs = [];
      }
    }
    loading.remove();
    if (!profs.length) {
      body.appendChild(
        arxEl(
          "p",
          "bn-empty",
          followers ? "لسه مفيش متابعين." : "لسه مش متابع حد.",
        ),
      );
      return;
    }
    profs.forEach(function (p) {
      var b = arxEl("button");
      b.type = "button";
      b.style.cssText =
        "display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:12px 16px;border:0;border-bottom:1px solid var(--bn-line,#e6e6e6);background:transparent;text-align:right;cursor:pointer;color:var(--bn-ink,#111);font-size:14px;font-family:inherit;";
      var av = arxEl("span");
      av.style.cssText =
        "width:38px;height:38px;border-radius:50%;background-size:cover;background-position:center;background-color:var(--bn-sunken,#f4f4f4);flex:0 0 auto;display:block;";
      if (p.avatar_url) av.style.backgroundImage = "url(" + p.avatar_url + ")";
      var nm = arxEl("span", null, p.display_name || p.handle || "عضو أركس");
      nm.style.cssText = "flex:1;";
      b.appendChild(av);
      b.appendChild(nm);
      b.onclick = function () {
        s.back.remove();
        if (window.arxOpenUser) window.arxOpenUser(p.id);
      };
      body.appendChild(b);
    });
  }
  async function arxOpenHighlight(hl) {
    if (!hl) return;
    var row = hl;
    if (!row.story_ids || !row.story_ids.length) {
      try {
        var q = await AB.se(
          "/rest/v1/story_highlights?select=id,title,cover_url,story_ids&id=eq." +
            encodeURIComponent(hl.id) +
            "&limit=1",
        );
        if (Array.isArray(q) && q[0]) row = q[0];
      } catch (e) {}
    }
    var stories = await arxMyStories();
    var urls = arxUrls(stories, row.story_ids || []);
    if (!urls.length && row.cover_url) urls = [row.cover_url];
    arxViewStories(urls, 0);
  }
  async function arxOpenArchive() {
    var host = arxHost();
    var old = document.getElementById("arx-archive");
    if (old) old.remove();
    var back = arxEl("div");
    back.id = "arx-archive";
    back.style.cssText =
      "position:absolute;inset:0;z-index:70;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;";
    var sheet = arxEl("div", "bn-sheet");
    sheet.style.cssText =
      "box-sizing:border-box;width:100%;max-width:390px;max-height:82%;overflow:auto;background:var(--bn-surface,#fff);color:var(--bn-ink,#111);border-radius:18px 18px 0 0;box-shadow:0 -8px 30px rgba(0,0,0,.28);";
    var head = arxEl("header");
    head.style.cssText =
      "display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--bn-line,#e6e6e6);position:sticky;top:0;background:var(--bn-surface,#fff);";
    var h = arxEl("h2", null, "الأرشيف");
    h.style.cssText = "margin:0;font-size:16px;color:var(--bn-ink,#111);";
    var x = arxEl("button", "bn-icon-btn", "×");
    x.type = "button";
    x.setAttribute("aria-label", "إغلاق");
    x.onclick = function () {
      back.remove();
    };
    head.appendChild(h);
    head.appendChild(x);
    sheet.appendChild(head);
    var body = arxEl("div");
    body.style.cssText = "padding:10px 12px 18px;";
    body.textContent = "بيتحمّل…";
    sheet.appendChild(body);
    back.appendChild(sheet);
    host.appendChild(back);
    back.addEventListener("click", function (e) {
      if (e.target === back) back.remove();
    });
    var stories = await arxMyStories();
    var hls = await arxMyHighlights();
    var hlByStory = {};
    function reindex() {
      hlByStory = {};
      hls.forEach(function (hl) {
        (hl.story_ids || []).forEach(function (sid) {
          hlByStory[sid] = hl;
        });
      });
    }
    reindex();
    body.textContent = "";
    if (!stories.length && !hls.length) {
      body.appendChild(
        arxEl(
          "p",
          "bn-empty",
          "لسه مفيش ستوريز في الأرشيف. أي ستوري بتنزله بيتحفظ هنا بعد ما يخلص.",
        ),
      );
      return;
    }
    var strip = null;
    var addButtons = {};
    function redrawTiles() {
      Object.keys(addButtons).forEach(function (sid) {
        var bt = addButtons[sid];
        var hit = hlByStory[sid];
        bt.textContent = hit ? "✓" : "+";
        bt.setAttribute(
          "aria-label",
          hit ? "شيل من الهايلايت" : "أضف للهايلايت",
        );
      });
    }
    function drawStrip() {
      if (strip) strip.remove();
      strip = null;
      if (!hls.length) return;
      strip = arxEl("div");
      strip.id = "arx-hl-strip";
      strip.style.cssText =
        "display:flex;gap:10px;overflow-x:auto;padding:4px 2px 12px;";
      hls.forEach(function (hl) {
        var b = arxEl("button");
        b.type = "button";
        b.dataset.hl = hl.id;
        b.style.cssText =
          "position:relative;flex:0 0 auto;border:0;background:transparent;padding:0;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;color:var(--bn-ink,#111);";
        var ring = arxEl("span");
        ring.style.cssText =
          "width:56px;height:56px;border-radius:50%;border:2px solid var(--bn-line,#e6e6e6);background-size:cover;background-position:center;background-color:var(--bn-sunken,#f4f4f4);display:block;";
        var covVid = /\.(mp4|webm|mov)(\?|$)/i.test(hl.cover_url || "");
        if (hl.cover_url && !covVid)
          ring.style.backgroundImage = "url(" + hl.cover_url + ")";
        if (covVid) {
          var cov = arxEl("video");
          cov.src = hl.cover_url;
          cov.muted = true;
          cov.playsInline = true;
          cov.preload = "metadata";
          cov.style.cssText =
            "width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;";
          ring.appendChild(cov);
        }
        var cap = arxEl("span", null, hl.title || "هايلايت");
        cap.style.cssText = "font-size:11px;";
        var pen = arxEl("span", null, "✎");
        pen.style.cssText =
          "position:absolute;top:0;left:0;width:20px;height:20px;border-radius:50%;background:var(--bn-ink,#111);color:var(--bn-surface,#fff);font-size:11px;display:grid;place-items:center;";
        pen.onclick = function (ev) {
          ev.stopPropagation();
          arxEditHighlight(hl, function () {
            refresh();
          });
        };
        b.appendChild(ring);
        b.appendChild(cap);
        b.appendChild(pen);
        b.onclick = function () {
          arxOpenHighlight(hl);
        };
        strip.appendChild(b);
      });
      body.insertBefore(strip, body.firstChild);
    }
    async function refresh() {
      hls = await arxMyHighlights();
      reindex();
      drawStrip();
      redrawTiles();
    }
    drawStrip();
    if (stories.length) {
      var grid = arxEl("div");
      grid.style.cssText =
        "display:grid;grid-template-columns:repeat(3,1fr);gap:6px;";
      stories.forEach(function (st) {
        var cell = arxEl("div");
        cell.style.cssText = "position:relative;";
        var tile = arxEl("button");
        tile.type = "button";
        tile.style.cssText =
          "width:100%;aspect-ratio:1/1;border:0;padding:0;border-radius:10px;overflow:hidden;background:var(--bn-sunken,#f4f4f4);cursor:pointer;position:relative;";
        var isVid = /\.(mp4|webm|mov)(\?|$)/i.test(st.media_url || "");
        if (isVid) {
          var v = arxEl("video");
          v.src = st.media_url;
          v.muted = true;
          v.playsInline = true;
          v.style.cssText = "width:100%;height:100%;object-fit:cover;";
          tile.appendChild(v);
        } else {
          var img = arxEl("img");
          img.src = st.media_url;
          img.alt = "";
          img.style.cssText = "width:100%;height:100%;object-fit:cover;";
          tile.appendChild(img);
        }
        var when = arxEl("span", null, arxDay(st.created_at));
        when.style.cssText =
          "position:absolute;bottom:4px;right:6px;font-size:10px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.7);";
        tile.appendChild(when);
        tile.onclick = function () {
          arxViewStory(st.media_url, st.media_type);
        };
        var hit = hlByStory[st.id];
        var add = arxEl("button", null, hit ? "✓" : "+");
        add.type = "button";
        add.setAttribute(
          "aria-label",
          hit ? "شيل من الهايلايت" : "أضف للهايلايت",
        );
        add.style.cssText =
          "position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:15px;line-height:1;cursor:pointer;";
        addButtons[st.id] = add;
        add.onclick = async function (ev) {
          ev.stopPropagation();
          if (add.dataset.busy === "1") return;
          add.dataset.busy = "1";
          if (hlByStory[st.id]) {
            var gone = await arxDeleteHighlight(hlByStory[st.id].id);
            if (!gone) add.textContent = "!";
            await refresh();
          } else {
            arxPickHighlight(st, hls, async function (row) {
              if (!row) add.textContent = "!";
              await refresh();
            });
          }
          add.dataset.busy = "";
        };
        cell.appendChild(tile);
        cell.appendChild(add);
        grid.appendChild(cell);
      });
      body.appendChild(grid);
    }
  }
  try {
    window.arxOpenArchive = arxOpenArchive;
    window.arxViewStory = arxViewStory;
    window.arxViewStories = arxViewStories;
    window.arxOpenHighlight = arxOpenHighlight;
    window.arxMyHighlights = arxMyHighlights;
    window.arxFollowList = arxFollowList;
  } catch (e) {}
