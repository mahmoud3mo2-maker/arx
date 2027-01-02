/* Country switcher, place taxonomy filters and per-country currency for Arx.
   Reads window.ARX_GEO / window.ARX_MONEY from geo.js and the demo listings. */
(function () {
  var G = window.ARX_GEO;
  if (!G || !window.ARX_MONEY) return;

  function lang() {
    var d = document.documentElement;
    return (d.getAttribute("dir") === "rtl" || (d.getAttribute("lang") || "").indexOf("ar") === 0) ? "ar" : "en";
  }
  function L(en, ar) { return lang() === "ar" ? ar : en; }
  /* one word for a count of listings, agreeing with the number: Arabic takes a
     different form at 1, 2, 3-10 and 11+, English only at 1. */
  function countWord(n) {
    n = Number(n) || 0;
    if (lang() !== "ar") return n === 1 ? "result" : "results";
    /* the phone names the thing (إعلان) and the desktop names the result set
       (نتيجة): the two builds have read that way from the start */
    var desk = window.innerWidth >= 900;
    if (desk) {
      if (n === 1) return "نتيجة";
      if (n === 2) return "نتيجتان";
      if (n >= 3 && n <= 10) return "نتائج";
      return "نتيجة";
    }
    if (n === 1) return "إعلان";
    if (n === 2) return "إعلانان";
    if (n >= 3 && n <= 10) return "إعلانات";
    if (n >= 11 && n <= 99) return "إعلانًا";
    return "إعلان";
  }
  function numTxt(n) { return window.ARX_DIGITS ? window.ARX_DIGITS(String(n), lang()) : String(n); }
  function countLabel(n) { return numTxt(n) + " " + countWord(n); }
  /* the number above a country is that country's total, not the number of
     tiles this build happened to paint: مصر says ٤٠ whether four cards or
     forty are on screen. A narrowed selection counts what it painted. */
  function countryTotal() {
    var c = cur(), n = 0;
    (window.ARX_LISTINGS || []).forEach(function (l) { if ((l.country || "EG") === c) n++; });
    return n;
  }
  function totalFor(painted) {
    if (state.region || state.district || state.type || state.max) return painted;
    return countryTotal() || painted;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function cur() { try { return localStorage.getItem("arx.country") || "EG"; } catch (e) { return "EG"; } }
  function setCur(c) {
    try { localStorage.setItem("arx.country", c); } catch (e) {}
    state.region = ""; state.district = "";
    build();
  }
  var state = { region: "", district: "", type: "", max: 0, q: "" };

  /* ---- listing index: photo file -> listing record ---- */
  var posts = [];
  /* a post the user published lives in the app's store, not in the demo set:
     read it back so the grid can carry it in its own country */
  /* a stored post may predate the numeric price: read the number back out of its text */
  function priceNum(p) {
    var n = Number(p.numPrice || 0);
    if (n) return n;
    var raw = String((p.price && (p.price.ar || p.price.en)) || "");
    var ar = "٠١٢٣٤٥٦٧٨٩";
    var s = raw.replace(/[٠-٩]/g, function (d) { return String(ar.indexOf(d)); }).replace(/[،,]/g, "");
    var m = s.match(/([0-9]+(?:\.[0-9]+)?)/);
    var v = m ? Number(m[1]) : 0;
    if (/مليون|M(\s|$)/.test(s)) v *= 1e6;
    else if (/ألف|K(\s|$)/.test(s)) v *= 1e3;
    return v;
  }
  function storeMine() {
    var out = [];
    try {
      var st = JSON.parse(localStorage.getItem("arx.store") || "{}");
      (st.posts || []).forEach(function (p) {
        if (!p || String(p.id).indexOf("mine-") !== 0) return;
        var t = (p.title && (p.title.ar || p.title.en)) || "";
        var l = (p.location && (p.location.ar || p.location.en)) || "";
        out.push({
          id: p.id,
          photos: (p.photos && p.photos.length ? p.photos : [p.photo]).filter(Boolean),
          title: { ar: t, en: t },
          location: { ar: l, en: l },
          price: (p.price && (p.price.ar || p.price.en)) || 0,
          country: p.country || "EG",
          kind: p.kind || "",
          numPrice: priceNum(p),
          mine: 1
        });
      });
    } catch (e) {}
    return out;
  }
  function refreshPosts() {
    fixCountries();
    posts = window.__ARX_DEMO_POSTS || [];
    var mine = storeMine();
    mine.forEach(function (m) {
      for (var i = 0; i < posts.length; i++) if (posts[i].id === m.id) return;
      posts.unshift(m);
    });
    var byId = {};
    (window.ARX_LISTINGS || []).forEach(function (x) { byId[x.id] = x; });
    if (posts.length) {
      posts.forEach(function (p) {
        var l = byId[p.id];
        if (l) {
          p.numPrice = Number(l.price) || 0;
          if (l.photos && l.photos.length) p.photos = l.photos;
        }
      });
      return;
    }
    if (!posts.length) {
      posts = (window.ARX_LISTINGS || []).map(function (x) {
        return { id: x.id, photos: x.photos || [], title: { ar: x.title, en: x.title }, location: { ar: (x.area || "") + "، " + (x.city || ""), en: (x.area || "") + ", " + (x.city || "") }, price: x.price, country: x.country || "EG", kind: "" };
      });
    }
  }
  function base(u) { return String(u || "").split("?")[0].split("/").pop(); }
  function postFor(src) {
    var b = base(src);
    for (var i = 0; i < posts.length; i++) {
      var ps = posts[i].photos || [];
      for (var j = 0; j < ps.length; j++) if (base(ps[j]) === b) return posts[i];
    }
    return null;
  }
  /* district/region name -> country+region */
  var placeIndex = [];
  G.countries.forEach(function (c) {
    c.regions.forEach(function (r) {
      placeIndex.push({ country: c.code, region: r, name: r.name.ar, kind: "region" });
      placeIndex.push({ country: c.code, region: r, name: r.name.en, kind: "region" });
      r.districts.forEach(function (d) {
        placeIndex.push({ country: c.code, region: r, name: d.ar, kind: "district", d: d });
        placeIndex.push({ country: c.code, region: r, name: d.en, kind: "district", d: d });
      });
    });
  });
  function placeOf(post) {
    if (!post) return null;
    var loc = (post.location && (post.location.ar || post.location.en)) || "";
    var best = null;
    placeIndex.forEach(function (p) {
      if (p.kind === "district" && loc.indexOf(p.name) >= 0) {
        if (!best || p.name.length > best.name.length) best = p;
      }
    });
    if (best) return best;
    placeIndex.forEach(function (p) {
      if (p.kind === "region" && loc.indexOf(p.name) >= 0) {
        if (!best || p.name.length > best.name.length) best = p;
      }
    });
    return best;
  }
  /* a listing's country comes from its place: correct a seed that disagrees */
  function fixCountries() {
    var st = null;
    try { st = JSON.parse(localStorage.getItem("arx.store") || "null"); } catch (e) { return; }
    if (!st || !st.posts) return;
    var changed = false;
    st.posts.forEach(function (p) {
      if (!p) return;
      var loc = (p.location && (p.location.ar || p.location.en)) || "";
      if (!loc) return;
      var pl = placeOf({ location: { ar: loc, en: loc } });
      if (pl && pl.country && pl.country !== p.country) { p.country = pl.country; changed = true; }
    });
    if (changed) { try { localStorage.setItem("arx.store", JSON.stringify(st)); } catch (e) {} }
  }
  function countryOf(post) {
    if (post && post.country) return post.country;
    var p = placeOf(post);
    return p ? p.country : "EG";
  }

  /* ---- country switcher ---- */
  function switcher() {
    var host = document.querySelector(".bn-top");
    if (!host) return;
    var el = host.querySelector("[data-arx-ccy]");
    if (!el) {
      el = document.createElement("div");
      el.setAttribute("data-arx-ccy", "1");
      el.className = "arx-ccy";
      host.appendChild(el);
    }
    var active = cur();
    el.innerHTML = G.countries.map(function (c) {
      return '<button type="button" data-c="' + c.code + '" class="' + (c.code === active ? "is-on" : "") + '">' +
        esc(lang() === "ar" ? c.name.ar : c.name.en) + "</button>";
    }).join("");
    Array.prototype.forEach.call(el.children, function (b) {
      /* each pill picks its own country and nothing else. Tapping the country
         you are already on used to roll over to the next one, so a tap on
         السعودية while it was active dropped the app into الإمارات */
      b.addEventListener("click", function () {
        var c = b.getAttribute("data-c");
        if (c === cur()) return;
        setCur(c);
      });
    });
  }

  /* ---- desktop filter rail on Explore ---- */
  function exploreMain() {
    /* a phone keeps its screens stacked, so the explore screen is the one on
       screen, not simply the first main in the document */
    var mains = document.querySelectorAll("main.bn-main");
    var fallback = null;
    for (var i = 0; i < mains.length; i++) {
      var m = mains[i];
      if (!m.querySelector('div[style*="grid-template-columns"]')) continue;
      if (m.querySelector(".arx-detail-side")) continue;
      if (!fallback) fallback = m;
      var r = m.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.bottom > 60 && r.top < window.innerHeight) return m;
    }
    return fallback;
  }
  /* the price ladder is built from the country's own sale listings: ascending,
     no repeats, and every rung matches something in that market */
  function ladder(code) {
    var vals = [];
    posts.forEach(function (p) {
      if (!p || countryOf(p) !== code) return;
      if (String(p.deal || "sale").toLowerCase() === "rent") return;
      var n = Number(p.numPrice || p.price) || 0;
      if (n > 0) vals.push(n);
    });
    vals.sort(function (a, b) { return a - b; });
    if (!vals.length) return [2000000, 5000000, 10000000];
    var top = vals[vals.length - 1];
    var out = [];
    [0.25, 0.5, 0.75, 0.9].forEach(function (q) {
      var v = vals[Math.min(vals.length - 1, Math.floor(q * vals.length))];
      var step = v >= 5e6 ? 1e6 : v >= 1e6 ? 5e5 : 1e5;
      var nice = Math.ceil(v / step) * step;
      /* a rung at or above the dearest listing filters nothing */
      if (nice >= top) return;
      if (out.indexOf(nice) < 0) out.push(nice);
    });
    out.sort(function (a, b) { return a - b; });
    return out.slice(0, 4);
  }

  function rail(main) {
    var r = main.querySelector("[data-arx-filters]");
    if (!r) {
      r = document.createElement("aside");
      r.setAttribute("data-arx-filters", "1");
      r.className = "arx-filters";
      main.appendChild(r);
      main.classList.add("arx-has-filters");
    }
    var c = window.ARX_COUNTRY(cur());
    var regions = c.regions;
    var region = null;
    for (var i = 0; i < regions.length; i++) if (regions[i].id === state.region) region = regions[i];
    var districts = region ? region.districts : [];
    r.innerHTML =
      '<div class="arx-f-head"><b>' + L("Filters", "الفلاتر") + "</b>" +
      '<span class="arx-f-tools"><button type="button" class="arx-f-reset">' + L("Reset", "إعادة ضبط") + "</button>" +
      '<button type="button" class="arx-f-close" aria-label="' + L("Close", "إغلاق") + '">✕</button></span></div>' +
      '<div class="arx-f-here">' + L("Country", "الدولة") + ' <b>' + esc(lang() === "ar" ? c.name.ar : c.name.en) + "</b></div>" +
      '<label class="arx-f-l">' + (c.code === "EG" ? L("Governorate", "المحافظة") : c.code === "AE" ? L("Emirate", "الإمارة") : L("Region", "المنطقة")) + "</label>" +
      '<select class="arx-f-select"><option value="">' + L("All regions", "كل المناطق") + "</option>" +
      regions.map(function (x) { return '<option value="' + x.id + '"' + (x.id === state.region ? " selected" : "") + ">" + esc(lang() === "ar" ? x.name.ar : x.name.en) + "</option>"; }).join("") + "</select>" +
      (region ? '<label class="arx-f-l">' + L("District", "الحي") + "</label>" +
        '<input class="arx-f-q" placeholder="' + L("Search district", "ابحث عن حي") + '" value="' + esc(state.q) + '" />' +
        '<div class="arx-f-chips">' + districts.filter(function (d) {
          var n = lang() === "ar" ? d.ar : d.en;
          return !state.q || n.indexOf(state.q) >= 0;
        }).map(function (d) {
          var n = lang() === "ar" ? d.ar : d.en;
          return '<button type="button" data-d="' + esc(n) + '" class="' + (state.district === n ? "is-on" : "") + '">' + esc(n) + "</button>";
        }).join("") + "</div>" : "") +
      '<label class="arx-f-l">' + L("Type", "النوع") + "</label>" +
      '<div class="arx-f-chips">' + [["", L("All", "الكل")], ["villa", L("Villa", "فيلا")], ["apartment", L("Apartment", "شقة")], ["chalet", L("Chalet", "شاليه")]].map(function (t) {
        return '<button type="button" data-t="' + t[0] + '" class="' + (state.type === t[0] ? "is-on" : "") + '">' + esc(t[1]) + "</button>";
      }).join("") + "</div>" +
      '<label class="arx-f-l">' + L("Max price", "أقصى سعر") + "</label>" +
      '<div class="arx-f-chips">' + [[0, L("Any", "بدون حد")]].concat(ladder(c.code).map(function (v) { return [v, ""]; })).map(function (t) {
        var label = t[0] ? window.ARX_MONEY(t[0], c.code, lang()) : t[1];
        return '<button type="button" data-m="' + t[0] + '" class="' + ((state.max || 0) === t[0] ? "is-on" : "") + '">' + esc(label) + "</button>";
      }).join("") + "</div>" +
      '<div class="arx-f-count" data-arx-count></div>' +
      '<button type="button" class="arx-f-done">' + L("Show results", "اعرض النتائج") + "</button>";

    r.querySelector(".arx-f-reset").addEventListener("click", function () {
      state = { region: "", district: "", type: "", max: 0, q: "" };
      build();
    });
    r.querySelector(".arx-f-close").addEventListener("click", function () { closeFilters(); });
    var done = r.querySelector(".arx-f-done");
    if (done) done.addEventListener("click", function () { closeFilters(); });
    r.querySelector(".arx-f-select").addEventListener("change", function (e) {
      state.region = e.target.value; state.district = ""; build();
    });
    var q = r.querySelector(".arx-f-q");
    if (q) q.addEventListener("input", function (e) { state.q = e.target.value; build(); });
    Array.prototype.forEach.call(r.querySelectorAll("[data-d]"), function (b) {
      b.addEventListener("click", function () {
        var d = b.getAttribute("data-d");
        state.district = state.district === d ? "" : d; build();
      });
    });
    Array.prototype.forEach.call(r.querySelectorAll("[data-t]"), function (b) {
      b.addEventListener("click", function () { state.type = b.getAttribute("data-t"); build(); });
    });
    Array.prototype.forEach.call(r.querySelectorAll("[data-m]"), function (b) {
      b.addEventListener("click", function () { state.max = Number(b.getAttribute("data-m")) || 0; build(); });
    });
  }

  /* ---- one place name and one count, wherever they are read ---- */
  function placeLabel(post) {
    var place = placeOf(post);
    var name = "";
    if (place) {
      var ar = lang() === "ar";
      name = place.d ? (ar ? place.d.ar : place.d.en) : (ar ? place.name.ar : place.name.en);
    }
    if (!name && post && post.location) name = (lang() === "ar" ? post.location.ar : post.location.en) || "";
    return name || "";
  }
  function countText(n) {
    var num = window.ARX_DIGITS ? window.ARX_DIGITS(String(n), lang()) : String(n);
    return num + " " + L("listings", "إعلان");
  }
  /* the app re-renders its own count line after we set it, so the number is
     re-applied on the same tick that rebuilds the country feed */
  var lastPainted = 0, countWatch = null;
  function watchCount(app) {
    if (!app) return;
    if (countWatch && countWatch.node === app) return;
    if (countWatch) { try { countWatch.obs.disconnect(); } catch (e) {} }
    var obs = new MutationObserver(function () {
      var own = document.querySelector(".bn-filter-count.arx-own");
      if (!own) return;
      var want = countLabel(totalFor(lastPainted));
      if ((own.textContent || "").trim() !== want) own.textContent = want;
      if (app.style.display !== "none") app.style.display = "none";
    });
    try { obs.observe(app, { childList: true, characterData: true, subtree: true }); countWatch = { node: app, obs: obs }; } catch (e) {}
  }
  function refreshCount() {
    var feedEl = document.querySelector(".bn-feed");
    var gridShown = !!document.getElementById("arx-cf") ||
      (feedEl && feedEl.classList.contains("arx-search"));
    if (!gridShown) {
      var stale = document.querySelector(".arx-cf-count");
      if (stale && stale.parentNode) stale.parentNode.removeChild(stale);
      var own0 = document.querySelector(".bn-filter-count.arx-own");
      if (own0 && own0.parentNode) own0.parentNode.removeChild(own0);
      return;
    }
    var painted = 0;
    var grid = document.querySelector('main div[style*="grid-template-columns"]');
    if (grid) {
      painted = Array.prototype.filter.call(grid.children, function (t) { return t.style.display !== "none"; }).length;
    } else {
      var feed = document.querySelector(".bn-feed");
      if (feed) painted = Array.prototype.filter.call(feed.querySelectorAll(".bn-card"), function (c) { return c.style.display !== "none"; }).length;
    }
    lastPainted = painted;
    setCount(totalFor(painted));
    watchCount(document.querySelector(".bn-filter-count"));
  }
  function listingGridOn() {
    /* a listing grid is on screen only when listing cards are on screen */
    return document.querySelectorAll(".arx-cf-card, .arx-srch-card").length > 0;
  }
  function setCount(n) {
    if (!listingGridOn()) {
      Array.prototype.forEach.call(document.querySelectorAll(".bn-filter-count.arx-own"), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      return;
    }
    /* the app repaints its own count line, so it flashes its own number for a
       frame before we can correct it. Ours sits in the same place with the same
       class, and the app's own element is hidden behind it. */
    var app = document.querySelector(".bn-filter-count:not(.arx-own)");
    if (app && app.parentNode) {
      var own = app.parentNode.querySelector(".bn-filter-count.arx-own");
      if (!own) {
        own = document.createElement("span");
        own.className = "bn-filter-count arx-own";
        app.parentNode.insertBefore(own, app.nextSibling);
      }
      if (app.style.display !== "none") app.style.display = "none";
      var t = countLabel(n);
      if ((own.textContent || "").trim() !== t) own.textContent = t;
    }
    var rail = document.querySelector("[data-arx-count]");
    if (rail) rail.innerHTML = "<b>" + numTxt(n) + "</b> " + countWord(n);
    var line = document.querySelector("[data-arx-countline]");
    if (line) line.innerHTML = "<b>" + numTxt(n) + "</b> " + countWord(n);
  }
  /* above the grid, where the rail is not on screen to carry the number */
  function countLine(main, grid) {
    var line = main.querySelector("[data-arx-countline]");
    if (!line) {
      line = document.createElement("div");
      line.className = "arx-countline";
      line.setAttribute("data-arx-countline", "1");
      grid.parentNode.insertBefore(line, grid);
    }
    return line;
  }

  /* ---- apply the taxonomy to the app's own tile grid ---- */
  function mapTiles(grid) {
    var tiles = Array.prototype.slice.call(grid.children);
    if (grid.__arxMap && grid.__arxMap.length === tiles.length) return grid.__arxMap;
    var remaining = posts.slice();
    var out = [];
    for (var i = 0; i < tiles.length; i++) {
      var img = tiles[i].querySelector("img");
      var b = img ? base(img.getAttribute("src")) : "";
      var found = -1;
      /* the user's own posts are recognised by their place, not by their photo */
      var txt = tiles[i].innerText || tiles[i].textContent || "";
      for (var m = 0; m < remaining.length && found < 0; m++) {
        if (!remaining[m].mine) continue;
        var ml = (remaining[m].location && (remaining[m].location.ar || remaining[m].location.en)) || "";
        var head = ml.split("،")[0].split(",")[0].trim();
        if (head && txt.indexOf(head) >= 0) found = m;
      }
      for (var j = 0; j < remaining.length && found < 0; j++) {
        var ps = remaining[j].photos || [];
        for (var k = 0; k < ps.length; k++) if (base(ps[k]) === b) { found = j; break; }
      }
      if (found >= 0) { out.push(remaining[found]); remaining.splice(found, 1); }
      else out.push(null);
    }
    grid.__arxMap = out;
    return out;
  }

  function applyTiles(main) {
    var grid = main.querySelector('div[style*="grid-template-columns"]');
    if (!grid) return;
    var map = mapTiles(grid);
    var tiles = Array.prototype.slice.call(grid.children);
    var shown = 0;
    for (var i = 0; i < tiles.length; i++) {
      var tile = tiles[i], post = map[i], ok = true;
      if (post) {
        if (countryOf(post) !== cur()) ok = false;
        var pl = placeOf(post);
        if (ok && state.region && (!pl || pl.region.id !== state.region)) ok = false;
        if (ok && state.district) {
          var loc = (post.location && (post.location.ar || post.location.en)) || "";
          if (loc.indexOf(state.district) < 0) ok = false;
        }
        if (ok && state.type && (post.kind || "") !== state.type) ok = false;
        if (ok && state.max && (post.numPrice || Number(post.price) || 0) > state.max) ok = false;
      } else {
        /* a tile that maps to no sample post is a real listing out of the
           database. It is not one of the samples this filter knows about, so it
           is not filtered and not hidden: it stays, and it counts. */
        ok = true;
      }
      if (post) {
        var lab = tile.querySelector(".arx-tile-place");
        if (!lab) { lab = document.createElement("i"); lab.className = "arx-tile-place"; tile.appendChild(lab); }
        lab.textContent = state.district || placeLabel(post);
      }
      if (post && window.ARX_MONEY) {
        var span = tile.querySelector("span");
        if (span) {
          var money = window.ARX_MONEY(post.numPrice || Number(post.price) || 0, countryOf(post), lang(), post.deal);
          span.textContent = money.replace(/\s*(ج\.م|ر\.س|د\.إ|EGP|SAR|AED)\s*/, " ").replace(/\s+/g, " ").trim();
        }
      }
      tile.style.display = ok ? "" : "none";
      if (ok) shown++;
    }
    /* the number above the grid has one owner, fixExploreCount, and it counts
       the cards actually on screen. Setting it here as well is how the label
       and the cards drifted apart. */
    if (window.__arxCountNow) window.__arxCountNow();
    return shown;
  }


  /* ---- search results on either build: only the selected country ---- */
  /* a conversation opened from a listing must preview that listing, not fall back */
  function fixChatPreview() {
    /* only the app's own thread screen: the phone build renders its own thread
       (and its own card, taken from the thread's listing) inside .arx-mthread,
       which must never be overwritten with whatever chat the app last opened */
    /* only the app's own thread screen, never a thread this build renders:
       the phone thread lives in .arx-mthread and the desktop pane in .arx-chat,
       both of which already carry the card of the listing they are about */
    var cards = Array.prototype.slice.call(document.querySelectorAll(".arx-mcard, .arx-card")).filter(function (c) {
      return !!(c.closest && c.closest(".bn-chat")) && !(c.closest(".arx-mthread, .arx-mchat, .arx-chat"));
    });
    if (!cards.length) return;
    var st = null;
    try { st = JSON.parse(localStorage.getItem("arx.store") || "{}"); } catch (e) { return; }
    var act = st.activeChat;
    var chats = st.chats || [];
    var ch = null;
    for (var i = 0; i < chats.length; i++) if (chats[i] && chats[i].id === act) { ch = chats[i]; break; }
    if (!ch || !ch.postId) return;
    var L = null;
    (window.ARX_LISTINGS || []).forEach(function (x) { if (x && x.id === ch.postId) L = x; });
    var mine = null;
    if (!L) {
      (st.posts || []).forEach(function (p) { if (p && p.id === ch.postId) mine = p; });
    }
    if (!L && !mine) return;

    var title = L ? (L.title || "") : ((mine.title && (mine.title.ar || mine.title.en)) || "");
    var place = L ? [(L.area || ""), (L.city || "")].filter(Boolean).join("، ") : ((mine.location && (mine.location.ar || mine.location.en)) || "");
    var country = L ? (L.country || "EG") : (mine.country || "EG");
    /* a chat about another country's listing is not this country's conversation */
    if (country !== cur()) return;
    var price = L ? (Number(L.price) || 0) : (Number(mine.numPrice) || 0);
    var photo = L ? ((L.photos && L.photos[0]) || "") : ((mine.photos && mine.photos[0]) || mine.photo || "");
    var money = window.ARX_MONEY ? window.ARX_MONEY(price, country, lang(), L && L.deal) : String(price);

    cards.forEach(function (card) {
      var img = card.querySelector("img");
      if (img && photo && img.getAttribute("src") !== photo) img.setAttribute("src", photo);
      var leaves = Array.prototype.slice.call(card.querySelectorAll("b, strong, span, i, em, div")).filter(function (n) { return !n.children.length && (n.textContent || "").trim(); });
      var setTitle = false, setSpec = false, setPrice = false;
      leaves.forEach(function (n) {
        var t = (n.textContent || "").trim();
        if (/(ج\.م|د\.إ|ر\.س|EGP|AED|SAR)/.test(t) && !setPrice) { n.textContent = money; setPrice = true; return; }
        if (t.indexOf("·") >= 0 && !setSpec) { n.textContent = place; setSpec = true; return; }
        if (!setTitle) { n.textContent = title; setTitle = true; }
      });
      if (!setPrice && leaves.length) leaves[leaves.length - 1].textContent = money;
    });
  }

  /* the app's own feed is Egyptian only, so under السعودية and الإمارات it
     filtered down to nothing. Dress each card with one of the selected
     country's own listings instead, one card per listing so no photograph
     repeats, and keep the count honest. */
  function dressFeedCard(card, listing) {
    if (!card || !listing) return;
    var img = card.querySelector("img");
    var ph = (listing.photos && listing.photos[0]) || "";
    if (img && ph) {
      if (img.getAttribute("src") !== ph) img.setAttribute("src", ph);
      img.style.opacity = "1";
    }
    var t = card.querySelector(".bn-title");
    if (t) t.textContent = listing.title || "";
    var loc = card.querySelector(".bn-loc");
    if (loc) loc.textContent = ((listing.area || "") + "، " + (listing.city || "")).replace(/^، /, "");
    var pr = card.querySelector(".bn-price");
    if (pr && window.ARX_MONEY) pr.textContent = window.ARX_MONEY(Number(listing.price) || 0, listing.country || cur(), lang(), listing.deal);
    var head = card.querySelector(".bn-post-head");
    if (head) {
      var roleDone = false;
      Array.prototype.slice.call(head.querySelectorAll("span, i, em")).forEach(function (n) {
        if (roleDone || n.children.length) return;
        if ((n.textContent || "").indexOf("\u00b7") < 0) return;
        n.textContent = (lang() === "ar" ? "وسيط عقاري" : "Agent") + " \u00b7 " + (listing.city || "");
        roleDone = true;
      });
    }
    card.setAttribute("data-arx-cc", listing.country || cur());
  }

  function arNum(n) {
    var d = "٠١٢٣٤٥٦٧٨٩";
    return String(n).replace(/[0-9]/g, function (c) { return d.charAt(+c); });
  }

  /* Under a non-Egyptian country the app's own feed is wrong by construction:
     its posts, reels and story circles are all Egyptian. Rather than dress
     those cards (which leaves another country's chip, photograph and person on
     screen) the country feed is rendered from the listing records themselves,
     one card per listing, and the app's own cards are hidden. */
  /* the create form ships Egyptian example text in its placeholders, which
     reads as another country's data under a Saudi or Emirati flag */
  /* the create form ships one Egyptian example title ("التجمع الخامس"), which
     reads as another country's data under a Saudi or Emirati flag. Build the
     example from the form's own dropdowns instead, and take the size from the
     listing that actually sits in the selected district, so the placeholder can
     never name a place the fields below it do not. */
  function cfExample() {
    var screen = document.querySelector(".bn-create");
    if (!screen) return null;
    var cSel = screen.querySelector(".arx-place-country");
    var dSel = screen.querySelector(".arx-place-district");
    var code = (cSel && cSel.value) || cur();
    var district = "";
    if (dSel && dSel.options && dSel.options.length) {
      var opt = dSel.options[dSel.selectedIndex];
      district = String((opt && opt.textContent) || "").trim();
    }
    if (!district) return null;
    /* take the example from a flat that really sits in that district, so the
       bedrooms, the size and the price cannot contradict each other or the place */
    var pick = null, fallback = null;
    (window.ARX_LISTINGS || []).forEach(function (l) {
      if ((l.country || "EG") !== code || String(l.area || "").trim() !== district) return;
      if (!fallback) fallback = l;
      if (!pick && String(l.kind || "apartment") === "apartment") pick = l;
    });
    var rec = pick || fallback;
    var size = rec ? Number(rec.size_sqm) || 0 : 0;
    var price = rec ? Number(rec.price) || 0 : 0;
    var city = rec ? String(rec.city || "") : "";
    var kind = rec ? String(rec.kind || "apartment") : "apartment";
    var beds = 3;
    if (rec) {
      var m = String(rec.title || "").match(/([٠-٩]+)\s*غرف/);
      if (m) beds = Number(m[1].replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); })) || beds;
    }
    if (!size) size = code === "AE" ? 150 : code === "SA" ? 180 : 145;
    if (!price) price = code === "AE" ? 1650000 : code === "SA" ? 1850000 : 4700000;
    return { district: district, size: size, price: price, city: city, kind: kind, beds: beds };
  }
  function fixCreatePlaceholders() {
    var ex = cfExample();
    if (!ex) return;
    var screen = document.querySelector(".bn-create");
    if (!screen) return;
    var fields = screen.querySelectorAll(".bn-field");
    var ar = lang() === "ar";
    var money = String(ex.price).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var place = ex.city ? ex.district + "، " + ex.city : ex.district;
    for (var i = 0; i < fields.length; i++) {
      var lab = fields[i].querySelector(".bn-field-label");
      if (!lab) continue;
      var name = String(lab.textContent || "").trim();
      var input = fields[i].querySelector("input");
      if (!input) continue;
      if (/^(العنوان|Title)/.test(name)) {
        var kindAr = ex.kind === "villa" ? "فيلا" : ex.kind === "chalet" ? "شاليه" : "شقة";
        var kindEn = ex.kind === "villa" ? "villa" : ex.kind === "chalet" ? "chalet" : "flat";
        var ph = ar
          ? kindAr + " " + arNum(ex.beds) + " غرف، " + arNum(ex.size) + " متر، " + ex.district
          : ex.beds + "-bed " + kindEn + ", " + ex.size + " sqm, " + ex.district;
        if (input.getAttribute("placeholder") !== ph) input.setAttribute("placeholder", ph);
      } else if (/^(السعر|Price)/.test(name)) {
        /* the example price is the same Egyptian number in every country */
        if (input.getAttribute("placeholder") !== money) input.setAttribute("placeholder", money);
      }
    }
    /* the place field the app hides carries an Egyptian placeholder of its own */
    var hidden = screen.querySelector('[data-arx-place="1"] input');
    if (hidden && hidden.getAttribute("placeholder") !== place) hidden.setAttribute("placeholder", place);
  }

  function renderCountryFeed() {
    var feed = document.querySelector(".bn-feed");
    if (!feed) return;
    var c = cur();
    var host = document.getElementById("arx-cf");
    /* the home feed keeps the app's own social posts: it is a feed, not a
       listing grid, and it prints no listings count over them. The listing
       grid and its count belong to the search and explore screens, and to the
       other two countries whose content is listings only. */
    if (c === "EG" && !feed.classList.contains("arx-search")) {
      document.documentElement.classList.remove("arx-cf-on");
      Array.prototype.forEach.call(document.querySelectorAll(".arx-cf-count"), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      if (host) host.parentNode.removeChild(host);
      Array.prototype.forEach.call(feed.querySelectorAll(".bn-card"), function (n) {
        if (n.style) n.style.display = "";
      });
      Array.prototype.forEach.call(document.querySelectorAll(".bn-filter-count.arx-own"), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      var appCount = document.querySelector(".bn-filter-count:not(.arx-own)");
      if (appCount && appCount.style) appCount.style.display = "";
      return;
    }
    var pool = (window.ARX_LISTINGS || []).filter(function (l) { return (l.country || "EG") === c; });
    document.documentElement.classList.add("arx-cf-on");
    Array.prototype.forEach.call(feed.querySelectorAll(".bn-card"), function (n) { n.style.display = "none"; });
    if (!host) {
      host = document.createElement("div");
      host.id = "arx-cf";
      host.className = "arx-cf";
      var cntAnchor = feed.querySelector(".bn-filter-count");
      if (cntAnchor && cntAnchor.parentNode === feed) cntAnchor.insertAdjacentElement("afterend", host);
      else feed.appendChild(host);
    }
    var sig = c + ":" + pool.length;
    if (host.getAttribute("data-sig") !== sig) {
      host.setAttribute("data-sig", sig);
      host.innerHTML = "";
      pool.forEach(function (l) {
        var a = document.createElement("article");
        a.className = "arx-cf-card";
        var ph = (l.photos && l.photos[0]) || "";
        var price = window.ARX_MONEY ? window.ARX_MONEY(Number(l.price) || 0, l.country || c, lang(), l.deal) : (l.price || "");
        var KIND = { apartment: "شقة", villa: "فيلا", chalet: "شاليه", office: "مكتب", land: "أرض", shop: "محل" };
        var kindTxt = lang() === "ar" ? (KIND[l.kind] || "") : (l.kind || "");
        var specs = [kindTxt, l.beds ? (lang() === "ar" ? arNum(l.beds) + " غرف" : l.beds + " rooms") : "", l.areaMeters ? (lang() === "ar" ? arNum(l.areaMeters) : l.areaMeters) + " " + (lang() === "ar" ? "متر" : "m²") : ""].filter(Boolean).join("، ");
        a.innerHTML = '<div class="arx-cf-media"><img src="' + ph + '" alt=""></div>' +
          '<div class="arx-cf-body">' +
          '<div class="arx-cf-loc">' + ((l.area || "") + "، " + (l.city || "")) + '</div>' +
          '<div class="arx-cf-title">' + (l.title || "") + '</div>' +
          '<div class="arx-cf-price">' + price + '</div>' +
          '<div class="arx-cf-specs">' + specs + '</div>' +
          '</div>';
        a.addEventListener("click", function () { location.href = "?post=" + l.id; });
        host.appendChild(a);
      });
    }
    host.style.display = "";
    var cnt = document.querySelector(".arx-cf-count");
    if (!cnt) {
      cnt = document.createElement("div");
      cnt.className = "arx-cf-count";
      var anchor = feed.querySelector(".bn-filter-count") || document.querySelector(".bn-filter-count");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(cnt, anchor);
      else feed.insertBefore(cnt, feed.firstChild);
    }
    cnt.textContent = countLabel(pool.length);
  }

  function filterSearchFeed() {
    var feed = document.querySelector(".bn-feed");
    if (!feed) return false;
    var count = feed.querySelector(".bn-filter-count");
    if (!count) return false;
    var cards = Array.prototype.slice.call(feed.querySelectorAll(":scope > .bn-card"));
    /* the desktop grid nests its cards one level deeper, so fall back to any
       descendant card rather than bailing out and leaving the app's own
       Egyptian posts on screen */
    if (!cards.length) cards = Array.prototype.slice.call(feed.querySelectorAll(".bn-card"));
    if (!cards.length) return false;

    feed.classList.add("arx-search");
    var shown = 0;
    var useFeed = document.documentElement.classList.contains("arx-cf-on") || feed.classList.contains("arx-search");
    var feedPool = useFeed ? (window.ARX_LISTINGS || []).filter(function (l) { return (l.country || "EG") === cur(); }) : [];
    var dressed = 0;
    cards.forEach(function (card, cardIndex) {
      if (feedPool.length) {
        /* the country feed draws its own cards, so the app's own cards are put
           away untouched. Dressing them used to overwrite Egyptian titles,
           photos and prices with another country's, and there was no way back */
        card.style.display = "none";
        return;
      }
      var img = card.querySelector("img");
      var p = img ? postFor(img.getAttribute("src")) : null;
      var country = p ? countryOf(p) : "";
      if (!country) {
        var loc = card.querySelector(".bn-loc");
        var text = loc ? (loc.textContent || "") : "";
        var pl = placeOf({ location: { ar: text, en: text } });
        if (pl) country = pl.country;
      }
      if (!country) {
        var titleEl = card.querySelector(".bn-title");
        var tt = titleEl ? (titleEl.textContent || "").trim() : "";
        for (var i = 0; tt && i < posts.length; i++) {
          var t = posts[i].title && (posts[i].title.ar || posts[i].title.en);
          if (t && t === tt) { country = countryOf(posts[i]); break; }
        }
      }
      var noPrice = !card.querySelector(".bn-price");
      var ok = country === cur() && !noPrice;
      if (ok && (state.region || state.district || state.type || state.max)) {
        var pp = p || placeOf({ location: { ar: (card.querySelector(".bn-loc") || {}).textContent || "", en: "" } });
        var pl = p ? placeOf(p) : null;
        if (state.region && (!pl || pl.region.id !== state.region)) ok = false;
        if (ok && state.district) {
          var dloc = (card.querySelector(".bn-loc") || {}).textContent || "";
          if (dloc.indexOf(state.district) < 0) ok = false;
        }
        if (ok && state.type && String((p && p.kind) || "") !== state.type) ok = false;
        if (ok && state.max && (Number((p && (p.numPrice || p.price)) || 0) > state.max)) ok = false;
      }
      card.style.display = ok ? "" : "none";
      if (!ok) return;
      shown++;

      var head = card.querySelector(".bn-post-head");
      if (head && head.getAttribute("data-arx-head") !== "1") {
        Array.prototype.slice.call(head.querySelectorAll("span, i, em")).forEach(function (n) {
          if (n.children.length) return;
          var v = (n.textContent || "").trim();
          if (v.indexOf("\u00b7") >= 0 && /^(\u0648\u0633\u064a\u0637 \u0639\u0642\u0627\u0631\u064a|\u0645\u0627\u0644\u0643|Property|Broker|Agent)/.test(v)) {
            n.textContent = v.split("\u00b7")[0].trim();
          }
        });
        head.setAttribute("data-arx-head", "1");
      }

      Array.prototype.slice.call(card.querySelectorAll("span, i, em, small, div")).forEach(function (n) {
        if (n.children.length) return;
        var t = (n.textContent || "").trim();
        if (!/(\u0645\u0641\u064a\u0634 \u062a\u0642\u064a\u064a\u0645\u0627\u062a|No ratings)/.test(t) || t.length > 40) return;
        var only = lang() === "ar" ? "\u0645\u0641\u064a\u0634 \u062a\u0642\u064a\u064a\u0645\u0627\u062a" : "No ratings";
        if (t !== only) n.textContent = only;
        var row = n.parentNode;
        if (!row) return;
        Array.prototype.slice.call(row.children).forEach(function (sib) {
          if (sib === n) return;
          var v = (sib.textContent || "").trim();
          if (/^[\u0660-\u0669\d]+[\u066b.]?[\u0660-\u0669\d]*$/.test(v)) sib.style.display = "none";
        });
      });
    });
    if (feedPool.length) shown = feedPool.length;

    /* this layer used to click the app's own «أكثر» button up to twelve times,
       one second apart, to pull the whole feed into the page so it could sort
       it by country. That is what made a cold open load every post by itself:
       the feed grew under the reader's thumb, jumped position and dropped
       frames. The reader loads more when the reader taps more. */

    if (useFeed) {
      setCount(totalFor(shown));
      var line = countLabel(totalFor(shown));
      if ((count.textContent || "").trim() !== line) count.textContent = line;
    } else {
      /* the home feed is the app's own feed: it carries no listings count */
      if (count.style) count.style.display = "none";
      Array.prototype.forEach.call(document.querySelectorAll(".bn-filter-count.arx-own"), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    }
    return true;
  }

  /* ---- what sits under the results: the rest of the country ---- */
  function more(main, shown) {
    var grid = main.querySelector('div[style*="grid-template-columns"]');
    var home = (grid && grid.parentNode) || main;
    var host = main.querySelector("[data-arx-more]");
    if (!host) {
      host = document.createElement("section");
      host.setAttribute("data-arx-more", "1");
      host.className = "arx-more";
    }
    // the strip belongs to the results column, so it lines up with the tiles
    if (host.parentNode !== home) {
      if (grid && grid.parentNode === home && grid.nextSibling) home.insertBefore(host, grid.nextSibling);
      else home.appendChild(host);
    }
    var c = window.ARX_COUNTRY(cur());
    var cname = lang() === "ar" ? c.name.ar : c.name.en;
    var num = function (n) { return window.ARX_DIGITS ? window.ARX_DIGITS(String(n), lang()) : String(n); };
    host.innerHTML =
      '<div class="arx-more-head"><h3>' + L("Other regions in ", "مناطق أخرى في ") + esc(cname) + "</h3>" +
      '<span><b>' + num(shown) + "</b> " + L("listings shown", "إعلان معروض") + "، " +
      "<b>" + num(c.regions.length) + "</b> " + L("regions", "منطقة") + "</span></div>" +
      '<div class="arx-more-chips">' + c.regions.map(function (r) {
        var n = lang() === "ar" ? r.name.ar : r.name.en;
        return '<button type="button" data-r="' + r.id + '" class="' + (state.region === r.id ? "is-on" : "") + '">' + esc(n) + "</button>";
      }).join("") + "</div>";
    main.classList.add("arx-has-more");
    try {
      requestAnimationFrame(function () {
        var grid = main.querySelector('div[style*="grid-template-columns"]');
        if (!grid) return;
        setCount(Array.prototype.filter.call(grid.children, function (t) { return t.style.display !== "none"; }).length);
      });
    } catch (e) {}
    Array.prototype.forEach.call(host.querySelectorAll("[data-r]"), function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-r");
        state.region = state.region === id ? "" : id;
        state.district = "";
        build();
      });
    });
  }

  /* ---- place suggestions in the header search ---- */
  function suggest() {
    var input = document.querySelector('.bn-top input[aria-label]');
    if (!input || input.getAttribute("data-arx-sug") === "1") return;
    input.setAttribute("data-arx-sug", "1");
    var box = document.createElement("div");
    box.className = "arx-sug";
    box.style.display = "none";
    input.parentElement.appendChild(box);
    function render() {
      var q = (input.value || "").trim();
      if (q.length < 2) { box.style.display = "none"; return; }
      var hits = placeIndex.filter(function (p) { return p.country === cur() && p.name.indexOf(q) >= 0; }).slice(0, 8);
      if (!hits.length) { box.style.display = "none"; return; }
      box.innerHTML = hits.map(function (p, i) {
        return '<button type="button" data-i="' + i + '">' + esc(p.name) + '<span>' + esc(lang() === "ar" ? p.region.name.ar : p.region.name.en) + "</span></button>";
      }).join("");
      box.style.display = "block";
      Array.prototype.forEach.call(box.children, function (b) {
        b.addEventListener("click", function () {
          var p = hits[+b.getAttribute("data-i")];
          state.region = p.region.id;
          state.district = p.kind === "district" ? p.name : "";
          state.q = "";
          box.style.display = "none";
          build();
        });
      });
    }
    input.addEventListener("input", render);
    input.addEventListener("focus", render);
  }

  function wordmark() {
    if (window.innerWidth >= 900) return;
    var w = document.querySelector(".bn-wordmark") || document.querySelector(".bn-brand span");
    if (w && w.textContent.trim() !== "Arx") w.textContent = "Arx";
  }

  /* ---- one filter surface: the pill opens this panel and nothing else ---- */
  function fMain(btn) {
    var owner = btn && btn.closest ? btn.closest("main.bn-main") : null;
    return owner || exploreMain() || document.querySelector("main.bn-main");
  }
  function openFilters(btn) {
    var m = fMain(btn);
    if (!m) return;
    m.classList.add("arx-f-open");
    build();
  }
  function closeFilters() {
    var open = document.querySelectorAll("main.bn-main.arx-f-open");
    for (var i = 0; i < open.length; i++) open[i].classList.remove("arx-f-open");
  }
  function toggleFilters(btn) {
    var m = fMain(btn);
    if (!m) return;
    if (m.classList.contains("arx-f-open")) closeFilters();
    else openFilters(btn);
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var btn = t.closest(".bn-filter-btn, button[aria-label='فلاتر'], button[aria-label='فلتر'], button[aria-label='Filters']");
    if (!btn) return;
    /* only where this panel is on screen: elsewhere the app's own filter is
       left exactly as it was */
    var own = fMain(btn);
    if (!own || !own.querySelector(".arx-filters")) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    toggleFilters(btn);
  }, true);

  /* ---- search: a query runs over the same seeded listings the grid draws ---- */
  var KIND_WORDS = { "فيلا": "villa", "فلل": "villa", "villa": "villa", "شقة": "apartment", "شقق": "apartment", "apartment": "apartment", "شاليه": "chalet", "شاليهات": "chalet", "chalet": "chalet" };
  function visibleMain() {
    var ms = document.querySelectorAll("main.bn-main");
    for (var i = 0; i < ms.length; i++) {
      var r = ms[i].getBoundingClientRect();
      if (r.width > 4 && r.height > 4 && r.bottom > 80 && r.top < window.innerHeight) return ms[i];
    }
    return null;
  }
  function searchInput() {
    return document.querySelector(".bn-search-input") || document.querySelector(".bn-top input[aria-label]");
  }
  function query() {
    var i = searchInput();
    return i ? String(i.value || "").trim() : "";
  }
  function placeText(p) {
    var pl = placeOf(p);
    if (pl && pl.d) return lang() === "ar" ? pl.d.ar : pl.d.en;
    if (pl) return lang() === "ar" ? pl.region.name.ar : pl.region.name.en;
    var loc = (p.location && (p.location.ar || p.location.en)) || "";
    return String(loc).split(/[،,]/)[0].trim();
  }
  function money(p) {
    var n = Number(p.numPrice || p.price) || 0;
    return window.ARX_MONEY ? window.ARX_MONEY(n, countryOf(p), lang(), p.deal) : String(n);
  }
  function renderSearch() {
    var q = query();
    var host = document.querySelector("[data-arx-srch]");
    if (!q) { if (host) host.parentNode.removeChild(host); return; }
    var main = visibleMain();
    if (!main) return;
    /* only on the search screen: the explore screen keeps its own grid */
    if (main.querySelector('div[style*="grid-template-columns"]')) { if (host) host.parentNode.removeChild(host); return; }
    if (!host || host.parentNode !== main) {
      if (host && host.parentNode) host.parentNode.removeChild(host);
      host = document.createElement("section");
      host.className = "arx-srch";
      host.setAttribute("data-arx-srch", "1");
      main.insertBefore(host, main.firstChild);
    }
    var cc = cur();
    var kind = KIND_WORDS[q];
    /* the listings are the source of truth: one card per listing, carrying that
       listing's own title, photo, area and price */
    /* live rows first: a real listing must never be invisible to search.
       window.ARX_LIVE is the app's own list of rows from the database. */
    var match = function (x) {
      if (!x) return false;
      if ((x.country || "EG") !== cc) return false;
      if (kind && String(x.kind || x.category || "") === kind) return true;
      return String(x.title || "").indexOf(q) >= 0;
    };
    var liveHits = (window.ARX_LIVE || []).filter(match);
    var hits = liveHits.concat((window.ARX_LISTINGS || []).filter(match));
    var num = function (n) { return window.ARX_DIGITS ? window.ARX_DIGITS(String(n), lang()) : String(n); };
    var cname = (function () { var c = window.ARX_COUNTRY(cc); return lang() === "ar" ? c.name.ar : c.name.en; })();
    if (!hits.length) {
      host.innerHTML = '<div class="arx-srch-empty"><b>' + esc(L("Nothing for ", "لا نتائج لـ ") + "«" + q + "» " + L("in ", "في ") + cname) + "</b>" +
        '<p>' + esc(L("Try another country, or clear the search.", "جرّب دولة أخرى، أو امسح البحث.")) + "</p>" +
        '<div class="arx-srch-acts"><button type="button" data-arx-srch-country>' + esc(L("Change country", "غيّر الدولة")) + '</button>' +
        '<button type="button" data-arx-srch-clear>' + esc(L("Clear search", "امسح البحث")) + "</button></div></div>";
      wireSearch(host);
      return;
    }
    host.innerHTML = '<div class="arx-srch-head"><b>' + countLabel(hits.length) + "</b><span>" + esc("«" + q + "»، " + cname) + "</span></div>" +
      '<div class="arx-srch-grid">' + hits.map(function (x) {
        var t = String(x.title || "");
        var ph = (x.photos && x.photos[0]) || "";
        var place = String(x.area || "").trim() || String(x.city || "").trim();
        var amount = window.ARX_MONEY ? window.ARX_MONEY(Number(x.price) || 0, x.country || cc, lang(), x.deal) : String(x.price || "");
        return '<article class="arx-srch-card"><div class="arx-srch-ph">' + (ph ? '<img src="' + esc(ph) + '" alt="" />' : "") +
          '<i class="arx-srch-place">' + esc(place) + "</i></div>" +
          '<b class="arx-srch-t">' + esc(t) + '</b><span class="arx-srch-p">' + esc(amount) + "</span></article>";
      }).join("") + "</div>";
    wireSearch(host);
  }
  function wireSearch(host) {
    var c = host.querySelector("[data-arx-srch-country]");
    if (c) c.addEventListener("click", function () {
      var list = window.ARX_GEO.countries, i = 0;
      for (var k = 0; k < list.length; k++) if (list[k].code === cur()) i = k;
      setCur(list[(i + 1) % list.length].code);
      renderSearch();
    });
    var x = host.querySelector("[data-arx-srch-clear]");
    if (x) x.addEventListener("click", function () {
      var inp = searchInput();
      if (inp) {
        var d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
        if (d && d.set) d.set.call(inp, ""); else inp.value = "";
        inp.dispatchEvent(new Event("input", { bubbles: true }));
      }
      renderSearch();
    });
  }
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches(".bn-search-input, .bn-top input[aria-label]")) return;
    setTimeout(renderSearch, 120);
  }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    /* the place suggestions hang under the field: they go the moment a query
       is submitted, so they cannot sit over the header */
    var sug = document.querySelector(".arx-sug");
    if (sug) sug.style.display = "none";
    state.q = "";
    setTimeout(renderSearch, 260);
  }, true);

  var queued = false;
  function build() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      try {
        refreshPosts();
        wordmark();
        switcher();
        suggest();
        fixChatPreview();
        fixFilterCta();
        fixMiddots();
        fixExploreCount();
        fixCarouselCount();
        renderCountryFeed();
        filterSearchFeed();
        renderSearch();
        var main = exploreMain();
        if (main) {
          rail(main);
          var grid = main.querySelector('div[style*="grid-template-columns"]');
          if (grid) {
            countLine(main, grid);
            more(main, applyTiles(main));
          }
        }
      } catch (e) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build, { once: true });
  else build();
  /* the layer used to rebuild itself on every single DOM change, including the
     changes it made itself, which kept the main thread busy the whole time the
     feed was on screen. Rebuild at most twice a second and drop the mutations
     our own rebuild caused. */
  var buildTimer = null, observer = null;
  function runBuild() {
    try { build(); } catch (e) {}
    if (observer) { try { observer.takeRecords(); } catch (e) {} }
  }
  function scheduleBuild() {
    if (buildTimer) return;
    buildTimer = setTimeout(function () { buildTimer = null; runBuild(); }, 500);
  }
  try {
    observer = new MutationObserver(scheduleBuild);
    observer.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener("arx:country", build);
  window.__arxGeoDebug = function () {
    var grid = document.querySelector('main div[style*="grid-template-columns"]');
    var tiles = grid ? Array.prototype.slice.call(grid.children) : [];
    return {
      posts: posts.length,
      cur: cur(),
      sample: tiles.slice(0, 4).map(function (t) {
        var i = t.querySelector("img");
        var p = i ? postFor(i.getAttribute("src")) : null;
        return (p ? (p.id + ":" + (p.country || "?") + ":" + countryOf(p)) : "null");
      })
    };
  };
  /* a chat header reads as a presence line, not as an action: the app prints
     «متابعة نشاط» under the name, which is not something a conversation says */
  /* the filter sheet's button used to print the app's own tally next to a Latin
     middot («اعرض النتائج · 89»), a number that matches neither the country nor
     the selection. The button says what it does and nothing else. */
  /* «·» is Latin punctuation and reads as a glitch inside Arabic copy: every
     separator the app prints becomes an Arabic comma. Typed values are left
     alone. */
  function fixMiddots() {
    if (lang() !== "ar") return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var n, guard = 0;
    while ((n = walker.nextNode()) && guard++ < 4000) {
      var v = n.nodeValue;
      if (!v || v.indexOf("\u00b7") < 0) continue;
      var el = n.parentElement;
      if (el && /^(INPUT|TEXTAREA|SCRIPT|STYLE)$/.test(el.tagName)) continue;
      n.nodeValue = v.split("\u00b7").join("\u060c").replace(/\s*\u060c\s*/g, "\u060c ");
    }
  }
  /* the explore screen is a listing grid with no count of its own: it gets the
     same number as the cards under it, from the cards themselves */
  /* the carousel's own counter stayed on ١/٤ while the photos moved: the dots
     follow the scroll, the number did not. It follows now, in Arabic digits,
     and it is read from the track itself so it cannot drift. */
  function fixCarouselCount() {
    var cars = document.querySelectorAll(".bn-carousel");
    for (var i = 0; i < cars.length; i++) {
      var car = cars[i];
      var track = car.querySelector(".bn-carousel-track");
      var count = car.querySelector(".bn-carousel-count");
      if (!track || !count) continue;
      var n = track.children.length;
      if (!n) continue;
      var update = function (tr, el, total) {
        return function () {
          var w = tr.clientWidth || 1;
          var idx = Math.round(Math.abs(tr.scrollLeft) / w);
          if (idx < 0) idx = 0;
          if (idx > total - 1) idx = total - 1;
          var want = numTxt(idx + 1) + "/" + numTxt(total);
          if ((el.textContent || "").trim() !== want) el.textContent = want;
        };
      }(track, count, n);
      if (!track.__arxCountWired) {
        track.__arxCountWired = true;
        track.addEventListener("scroll", update, { passive: true });
      }
      update();
    }
  }
  function fixExploreCount() {
    var screens = document.querySelectorAll(".bn-screen");
    for (var i = 0; i < screens.length; i++) {
      var sc = screens[i];
      if (sc.querySelector(".bn-feed")) continue;
      /* a detail screen carries a carousel and a handful of buttons: it is not
         the explore grid, and touching it hid every slide */
      if (sc.querySelector(".bn-carousel")) {
        var stray = sc.querySelector(".arx-explore-count");
        if (stray && stray.parentNode) stray.parentNode.removeChild(stray);
        continue;
      }
      var grid = null, n = 0;
      var divs = sc.querySelectorAll("div");
      for (var j = 0; j < divs.length; j++) {
        var imgs = divs[j].querySelectorAll(":scope > button > img, :scope > button img");
        if (imgs.length >= 12) {
          grid = divs[j];
          n = Array.prototype.filter.call(divs[j].querySelectorAll(":scope > button"), function (b) { return !!b.querySelector("img"); }).length;
          break;
        }
      }
      if (!grid || !n) continue;
      /* the number is the cards the grid is actually holding. It used to be
         filtered by a list of sample place names and then counted separately,
         which is two sources of truth: when a real listing arrived the grid had
         it and the number did not. Nothing is hidden here now, and the count is
         taken from the same tiles the visitor can see. */
      var shown = 0;
      Array.prototype.forEach.call(grid.querySelectorAll(":scope > button"), function (b) {
        if (b.querySelector("img") && b.style.display !== "none") shown++;
      });
      if (shown) n = shown;
      var lab = sc.querySelector(".arx-explore-count");
      if (!lab) {
        lab = document.createElement("div");
        lab.className = "arx-explore-count";
        grid.parentNode.insertBefore(lab, grid);
      }
      /* the filters button used to sit alone on its own row above the count,
         which cost a whole row of height. One row, the button at one end and
         the number at the other. */
      var bar = sc.querySelector(".bn-search-filters");
      if (bar && lab.parentNode !== bar) bar.appendChild(lab);
      var want = countLabel(n);
      if ((lab.textContent || "").trim() !== want) lab.textContent = want;
      /* one function owns this number, and it counts what is on screen */
      window.__arxCountNow = function () {
        var sc2 = document.querySelector(".bn-screen");
        if (!sc2) return;
        var vis = 0;
        Array.prototype.forEach.call(sc2.querySelectorAll("button"), function (b) {
          if (!b.querySelector("img") || b.style.display === "none") return;
          var r = b.getBoundingClientRect();
          if (r.height > 40) vis++;
        });
        var el = document.querySelector(".arx-explore-count");
        if (el && vis) {
          var w2 = countLabel(vis);
          if ((el.textContent || "").trim() !== w2) el.textContent = w2;
        }
      };
    }
  }
  /* the number above the explore grid: one owner, counted from the cards on
     screen on a slow clock, so no render order and no second writer can make it
     disagree with what the visitor is looking at */
  function keepExploreCount() {
    var sc = document.querySelector("main");
    if (!sc || sc.querySelector(".bn-feed") || sc.querySelector(".bn-carousel")) return;
    var lab = sc.querySelector(".arx-explore-count");
    if (!lab) return;
    var vis = 0;
    Array.prototype.forEach.call(sc.querySelectorAll("button"), function (b) {
      if (!b.querySelector("img") || b.style.display === "none") return;
      if (b.getBoundingClientRect().height > 40) vis++;
    });
    if (!vis) return;
    var want = countLabel(vis);
    if ((lab.textContent || "").trim() !== want) lab.textContent = want;
  }
  setInterval(keepExploreCount, 1200);

  function fixFilterCta() {
    var btns = document.querySelectorAll("button, [role=button]");
    for (var i = 0; i < btns.length; i++) {
      var t = (btns[i].textContent || "").trim();
      if (t.indexOf("اعرض النتائج") !== 0) continue;
      var want = lang() === "ar" ? "اعرض النتائج" : "Show results";
      if (t !== want) btns[i].textContent = want;
    }
  }
  function fixChatHead() {
    var heads = document.querySelectorAll(".bn-chat-head");
    for (var i = 0; i < heads.length; i++) {
      var nodes = heads[i].querySelectorAll("small, i, em, span, p");
      for (var j = 0; j < nodes.length; j++) {
        var n = nodes[j];
        if (n.children.length) continue;
        var t = String(n.textContent || "").trim();
        if (t.indexOf("متابعة") >= 0 || /^Following\b/.test(t)) n.textContent = lang() === "ar" ? "متاح الآن" : "Online now";
      }
    }
  }
  setInterval(function () { try { renderCountryFeed(); } catch (e) {} try { fixCreatePlaceholders(); } catch (e) {} try { fixChatHead(); } catch (e) {} try { fixFilterCta(); } catch (e) {} try { fixMiddots(); } catch (e) {} try { refreshCount(); } catch (e) {} try { fixExploreCount(); } catch (e) {} try { fixCarouselCount(); } catch (e) {} }, 800);
})();

/* the photo counter read 1/2 in Latin digits inside an Arabic build */
(function () {
  function fixCounters() {
    var list = document.querySelectorAll(".bn-carousel-count");
    for (var i = 0; i < list.length; i++) {
      var t = list[i].textContent || "";
      var d = t.replace(/[0-9]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩".charAt(+c); });
      if (d !== t) list[i].textContent = d;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fixCounters, { once: true });
  else fixCounters();
  setInterval(fixCounters, 700);
})();

/* ---- a cold open starts at the top ----
   The app could come back with a saved scroll offset deep in the feed, which
   opened it past the header and left the country control off screen. Reset the
   feed column and the window on the first load, and stop the browser restoring
   a scroll offset for us, but never fight a thumb that has already moved. */
(function () {
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  var moved = false;
  function touched() { moved = true; }
  ["touchstart", "wheel", "pointerdown", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, touched, { passive: true, once: true });
  });
  function top() {
    if (moved) return;
    var sc = document.querySelector(".bn-scroll");
    if (sc) sc.scrollTop = 0;
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  top();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", top);
  window.addEventListener("load", function () {
    top();
    setTimeout(top, 120);
    setTimeout(top, 600);
  });
})();

/* ---- read fallback: primary, then mirror, then the repo snapshot ----
   The app talks to one primary database. If it cannot be reached, the same
   read is tried against the mirror; if that also fails, the answer comes from
   the last-known-good snapshot committed in the repo. A table the mirror does
   not carry answers as empty, never as an error. Nothing here throws. */
(function () {
  if (!window.fetch || window.__arxReadFallbackOn) return;
  window.__arxReadFallbackOn = true;
  var PRIMARY = "https://bkrudfodyrflraadfyce.supabase.co";
  var MIRROR = "https://pcikltjnasvoudlaikau.supabase.co";
  var MIRROR_KEY = "sb_publishable_raAohWzIFUa02CciEuN42Q_WtfieTWU";
  var real = window.fetch.bind(window);
  var snapPromise = null;
  function snapshot() {
    if (!snapPromise) {
      var pn = location.pathname;
      var dir = pn.indexOf("/m/") >= 0 ? pn.replace(/\/m\/.*$/, "/") : pn.replace(/\/[^\/]*$/, "");
      var path = dir.replace(/\/$/, "") + "/data/snapshot.json";
      snapPromise = real(path, { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    }
    return snapPromise;
  }
  function fromSnapshot(url) {
    var m = /\/rest\/v1\/([a-z_]+)/.exec(url);
    if (!m) return null;
    return snapshot().then(function (snap) {
      var rows = snap && snap.tables && snap.tables[m[1]];
      return new Response(JSON.stringify(rows || []), { status: 200, headers: { "Content-Type": "application/json" } });
    });
  }
  function toMirror(url, init) {
    var u = url.replace(PRIMARY, MIRROR);
    var h = {};
    var src = (init && init.headers) || {};
    try {
      Object.keys(src).forEach(function (k) { h[k] = src[k]; });
    } catch (e) {}
    h.apikey = MIRROR_KEY;
    if (h.Authorization) delete h.Authorization;
    return real(u, { method: (init && init.method) || "GET", headers: h, cache: "no-store" });
  }
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    var method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
    var p = real(input, init);
    if (method !== "GET" || url.indexOf(PRIMARY) < 0) return p;
    /* the snapshot is regenerated on a schedule; the mirror is only as fresh
       as its last seed, so the snapshot is tried before the mirror */
    function second() {
      return fromSnapshot(url).then(function (s) {
        if (s && s.ok) return s;
        return toMirror(url, init).then(function (m) {
          if (m.ok) return m;
          return new Response("[]", { status: 200, headers: { "Content-Type": "application/json" } });
        }).catch(function () {
          return new Response("[]", { status: 200, headers: { "Content-Type": "application/json" } });
        });
      }).catch(function () {
        return toMirror(url, init).catch(function () {
          return new Response("[]", { status: 200, headers: { "Content-Type": "application/json" } });
        });
      });
    }
    return p.then(function (r) {
      if (r.ok || r.status < 500) return r;
      return second();
    }).catch(second);
  };
})();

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
  /* a queued write can sit long enough for the session token to expire, so the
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
            { method: "GET", headers: sendHeaders(item) })
            .then(function (r) {
              if (!r.ok) return r;
              return r.json().then(function (rows) {
                  if (Array.isArray(rows) && rows.length) return { ok: true, status: 200 };
                return real(item.url, { method: item.method, headers: sendHeaders(item), body: item.body });
              });
            });
        }
      }
      var hd = sendHeaders(item);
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
      if (r.ok) return r;
      /* the row is already in: same id, so this is a duplicate, not a failure */
      if (r.status === 409) return synth(sendInit, stamped) || r;
      if (r.status < 500) return r;
      /* the database is up but failing: keep it too, a 5xx is not a refusal */
      return kept() || r;
    }).catch(function (err) {
      var s = kept();
      if (s) return s;
      throw err;
    });
  };
})();

/* ---- keep both databases awake ----
   A free Supabase project pauses after a week without a request, and a paused
   mirror is useless exactly when it is needed. One tiny read per session, to
   each project, with the public keys that already ship in this app. */
(function () {
  try { if (sessionStorage.getItem("arx.ping") === "1") return; sessionStorage.setItem("arx.ping", "1"); } catch (e) {}
  var ends = [
    ["https://bkrudfodyrflraadfyce.supabase.co", "sb_publishable_RAj8ehqcmg3ElJoKAzYHeQ_0lil2J3A"],
    ["https://pcikltjnasvoudlaikau.supabase.co", "sb_publishable_raAohWzIFUa02CciEuN42Q_WtfieTWU"]
  ];
  /* after load, never before: a ping must not compete with the first paint,
     and a project that is asleep or slow must fail silently */
  function ping() {
    ends.forEach(function (e) {
      try {
        fetch(e[0] + "/rest/v1/listings?select=id&limit=1", { headers: { apikey: e[1] }, cache: "no-store" }).catch(function () {});
      } catch (err) {}
    });
  }
  if (document.readyState === "complete") setTimeout(ping, 2500);
  else window.addEventListener("load", function () { setTimeout(ping, 2500); });
})();

/* ---- the feed does not move on its own ----
   On a cold open the app ran a scroll-into-view on a post about 3.5s after
   paint with no thumb involved: the feed jumped, the header toggled itself and
   the page started loading more. Resetting the scroll position afterwards only
   fought it and fired a scroll event each round. Ignore the app's own
   scrollIntoView until the user actually touches the page, and never scroll
   anything ourselves. */
(function () {
  var moved = false;
  ["touchstart", "wheel", "pointerdown", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { moved = true; }, { passive: true });
  });
  var real = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function () {
    if (!moved) return;
    return real.apply(this, arguments);
  };
})();
