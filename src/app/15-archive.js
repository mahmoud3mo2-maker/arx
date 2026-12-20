  // Story archive and highlights for the signed-in user.
  var AB = window.arxApi || {};
  function arxEl(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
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
      return new Date(t).toLocaleDateString("ar-EG", {
        day: "numeric",
        month: "long",
      });
    } catch (e) {
      return "";
    }
  }
  function arxViewStory(url, type) {
    if (!url) return;
    var host = document.querySelector(".bn-shell") || document.body;
    var old = document.getElementById("arx-story-view");
    if (old) old.remove();
    if (getComputedStyle(host).position === "static")
      host.style.position = "relative";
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
  async function arxAddHighlight(story) {
    var me = AB.me && AB.me();
    if (!me || !story) return false;
    try {
      await AB.se("/rest/v1/story_highlights", {
        body: {
          user_id: me,
          title: "هايلايت",
          cover_url: story.media_url,
          story_ids: [story.id],
        },
        prefer: "return=minimal",
      });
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
  async function arxOpenArchive() {
    var host = document.querySelector(".bn-shell") || document.body;
    var old = document.getElementById("arx-archive");
    if (old) old.remove();
    if (getComputedStyle(host).position === "static")
      host.style.position = "relative";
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
    hls.forEach(function (hl) {
      (hl.story_ids || []).forEach(function (sid) {
        hlByStory[sid] = hl;
      });
    });
    body.textContent = "";
    if (!stories.length && !hls.length) {
      var empty = arxEl(
        "p",
        "bn-empty",
        "لسه مفيش ستوريز في الأرشيف. أي ستوري بتنزله بيتحفظ هنا بعد ما يخلص.",
      );
      body.appendChild(empty);
      return;
    }
    if (hls.length) {
      var strip = arxEl("div");
      strip.id = "arx-hl-strip";
      strip.style.cssText =
        "display:flex;gap:10px;overflow-x:auto;padding:4px 2px 12px;";
      hls.forEach(function (hl) {
        var b = arxEl("button");
        b.type = "button";
        b.style.cssText =
          "flex:0 0 auto;border:0;background:transparent;padding:0;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;color:var(--bn-ink,#111);";
        var ring = arxEl("span");
        ring.style.cssText =
          "width:56px;height:56px;border-radius:50%;border:2px solid var(--bn-line,#e6e6e6);background-size:cover;background-position:center;background-color:var(--bn-sunken,#f4f4f4);display:block;";
        if (hl.cover_url)
          ring.style.backgroundImage = "url(" + hl.cover_url + ")";
        var cap = arxEl("span", null, hl.title || "هايلايت");
        cap.style.cssText = "font-size:11px;";
        b.appendChild(ring);
        b.appendChild(cap);
        b.dataset.hl = hl.id;
        b.onclick = function () {
          arxViewStory(hl.cover_url);
        };
        strip.appendChild(b);
      });
      body.appendChild(strip);
    }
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
        var already = hlByStory[st.id];
        var add = arxEl("button", null, already ? "✓" : "+");
        add.type = "button";
        add.setAttribute("aria-label", "أضف للهايلايت");
        add.style.cssText =
          "position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:15px;line-height:1;cursor:pointer;";
        add.onclick = async function (ev) {
          ev.stopPropagation();
          if (add.dataset.busy === "1") return;
          add.dataset.busy = "1";
          if (add.textContent === "✓") {
            var hit = hlByStory[st.id];
            var gone = hit ? await arxDeleteHighlight(hit.id) : false;
            if (gone) {
              delete hlByStory[st.id];
              add.textContent = "+";
              add.setAttribute("aria-label", "أضف للهايلايت");
              var strip0 = document.getElementById("arx-hl-strip");
              var cell0 = strip0 && strip0.querySelector('[data-hl="' + hit.id + '"]');
              if (cell0) cell0.remove();
            } else add.textContent = "!";
          } else {
            var ok = await arxAddHighlight(st);
            if (ok) {
              add.textContent = "✓";
              var fresh = await arxMyHighlights();
              fresh.forEach(function (h2) {
                (h2.story_ids || []).forEach(function (sid2) {
                  hlByStory[sid2] = h2;
                });
              });
            } else add.textContent = "!";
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
    window.arxMyHighlights = arxMyHighlights;
  } catch (e) {}
