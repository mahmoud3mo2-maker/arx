/* Desktop search results: the phone feed stretched to 1440 is not a results page.
   The app renders its results as a column of post cards, so this re-lays that
   column into a grid, folds the two entry cards into one segmented row, drops the
   stories (they belong on the feed) and puts a real heading over the count. */
(function () {
  /* the results tidy applies on both builds; the authored layout is desktop only */
  function isDesktop() { return window.innerWidth >= 900; }

  function lang() {
    var d = document.documentElement;
    return (d.getAttribute("dir") === "rtl" || (d.getAttribute("lang") || "").indexOf("ar") === 0) ? "ar" : "en";
  }
  function L(en, ar) { return lang() === "ar" ? ar : en; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }

  function query() {
    var i = document.querySelector(".bn-search input");
    return i && i.value ? i.value.trim() : "";
  }

  var PLACES = null;
  function places() {
    if (PLACES) return PLACES;
    PLACES = [];
    var G = window.ARX_GEO;
    if (!G) return PLACES;
    G.countries.forEach(function (c) {
      c.regions.forEach(function (r) {
        PLACES.push({ n: r.name.ar, c: c.code });
        PLACES.push({ n: r.name.en, c: c.code });
        r.districts.forEach(function (d) {
          PLACES.push({ n: d.ar, c: c.code });
          PLACES.push({ n: d.en, c: c.code });
        });
      });
    });
    return PLACES;
  }
  function countryOfText(text) {
    var t = String(text || ""), best = null;
    places().forEach(function (p) {
      if (!p.n || t.indexOf(p.n) < 0) return;
      if (!best || p.n.length > best.n.length) best = p;
    });
    return best ? best.c : "";
  }
  function cur() { try { return localStorage.getItem("arx.country") || "EG"; } catch (e) { return "EG"; } }
  function base(u) { return String(u || "").split("?")[0].split("/").pop(); }
  function index() {
    var byPhoto = {};
    var photosByPhoto = {};
    (window.ARX_LISTINGS || []).forEach(function (x) {
      (x.photos || []).forEach(function (p) {
        byPhoto[base(p)] = x.country || "EG";
        photosByPhoto[base(p)] = (x.photos || []).slice();
      });
      if (x.photo) { byPhoto[base(x.photo)] = x.country || "EG"; photosByPhoto[base(x.photo)] = (x.photos || []).slice(); }
    });
    var byTitle = {};
    var photosByTitle = {};
    (window.ARX_LISTINGS || []).forEach(function (x) {
      if (x.title) photosByTitle[x.title] = (x.photos || []).slice();
    });
    try {
      var st = JSON.parse(localStorage.getItem("arx.store") || "{}");
      (st.posts || []).forEach(function (p) {
        if (!p || !p.country) return;
        var t = (p.title && (p.title.ar || p.title.en)) || "";
        if (t) {
          byTitle[t] = p.country;
          var ph = (p.photos && p.photos.length ? p.photos : [p.photo]).filter(Boolean);
          if (ph.length > 1 && !photosByTitle[t]) photosByTitle[t] = ph;
        }
      });
    } catch (e) {}
    return { byPhoto: byPhoto, byTitle: byTitle, photosByTitle: photosByTitle, photosByPhoto: photosByPhoto };
  }
  function digits(n) {
    var s = String(n);
    if (lang() !== "ar") return s;
    var ar = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
    return s.replace(/[0-9]/g, function (d) { return ar[+d]; });
  }

  /* one tile per listing: a repeat of the same photograph and title is not a result,
     and a score with no reviews behind it is not a rating */
  function tidy(feed) {
    var cards = Array.prototype.slice.call(feed.querySelectorAll(":scope > .bn-card"));
    var idx = feed.__arxIdx || (feed.__arxIdx = index());
    var seenKey = {};
    var seenPhoto = {};
    var shown = 0;

    cards.forEach(function (card) {
      var img = card.querySelector("img");
      var src = img ? (img.getAttribute("src") || "").split("?")[0] : "";
      var titleEl = card.querySelector(".bn-title") || card.querySelector(".bn-post-body b, .bn-post-body strong, .bn-post-body h3");
      var title = (titleEl ? titleEl.textContent : (card.getAttribute("aria-label") || "")).trim();
      var locEl = card.querySelector(".bn-loc");
      var country = idx.byTitle[title] || idx.byPhoto[base(src)] || countryOfText(locEl ? locEl.textContent : "");
      var noPrice = !card.querySelector(".bn-price");
      card.__arx = { src: src, title: title, country: country };
      card.setAttribute("data-arx-country", country);
      card.setAttribute("data-arx-keep", (country === cur() && !noPrice) ? "1" : "0");
    });

    cards.forEach(function (card) {
      var info = card.__arx;
      if (card.getAttribute("data-arx-keep") !== "1") { card.style.display = "none"; return; }
      var key = (info.src || "") + "|" + (info.title || "");
      if (seenKey[key]) { card.style.display = "none"; return; }
      if (info.src && seenPhoto[base(info.src)]) {
        var pool = (idx.photosByTitle[info.title] || []).concat(idx.photosByPhoto[base(info.src)] || []);
        var alt = pool.filter(function (u) { return u && !seenPhoto[base(u)]; })[0];
        if (alt) {
          var im = card.querySelector("img");
          if (im) im.setAttribute("src", alt);
          info.src = alt;
        } else { card.style.display = "none"; return; }
      }
      seenKey[key] = 1;
      if (info.src) seenPhoto[base(info.src)] = 1;
      card.style.display = "";
      shown++;

      var leaves = card.querySelectorAll("span, i, em, small, div");
      for (var i = 0; i < leaves.length; i++) {
        var n = leaves[i];
        if (n.children.length) continue;
        var t = (n.textContent || "").trim();
        if (!/(\u0645\u0641\u064a\u0634 \u062a\u0642\u064a\u064a\u0645\u0627\u062a|No ratings)/.test(t)) continue;
        if (t.length > 40) continue;
        var only = lang() === "ar" ? "\u0645\u0641\u064a\u0634 \u062a\u0642\u064a\u064a\u0645\u0627\u062a" : "No ratings";
        if (t !== only) n.textContent = only;
        var row = n.parentNode;
        if (row) {
          Array.prototype.slice.call(row.children).forEach(function (sib) {
            if (sib === n) return;
            var v = (sib.textContent || "").trim();
            if (/^[\u0660-\u0669\d]+[\u066b.]?[\u0660-\u0669\d]*$/.test(v)) sib.style.display = "none";
          });
        }
      }
    });

    var count = feed.querySelector(".bn-filter-count");
    if (count) {
      var want = digits(shown) + " " + (lang() === "ar" ? "\u0646\u062a\u064a\u062c\u0629" : "results");
      if ((count.textContent || "").trim() !== want) count.textContent = want;
    }
    return shown;
  }

  function build() {
    var feed = document.querySelector("main.bn-main .bn-view .bn-feed");
    if (!feed) return;
    var count = feed.querySelector(".bn-filter-count");
    var entry = feed.querySelector(".bn-entry");
    var isSearch = !!count || !!query();
    feed.classList.toggle("arx-search", isSearch && isDesktop());
    if (!isSearch) {
      var old = feed.querySelector(".arx-search-head");
      if (old) old.remove();
      return;
    }
    if (!isDesktop()) {
      var oldHead = feed.querySelector(".arx-search-head");
      if (oldHead) oldHead.remove();
      return;
    }
    var head = feed.querySelector(".arx-search-head");
    if (!head) {
      head = document.createElement("div");
      head.className = "arx-search-head";
      feed.insertBefore(head, feed.firstChild);
    }
    var shown = tidy(feed);
    var q = query();
    {
      var more = Array.prototype.slice.call(feed.querySelectorAll(":scope > button")).filter(function (b) {
        return /\u0623\u0643\u062b\u0631|more/i.test(b.textContent || "");
      })[0];
      var tries = Number(feed.getAttribute("data-arx-more") || "0");
      var lastN = Number(feed.getAttribute("data-arx-n") || "0");
      var nowN = feed.querySelectorAll(":scope > .bn-card").length;
      if (more && tries < 12 && nowN !== lastN) {
        feed.setAttribute("data-arx-more", String(tries + 1));
        feed.setAttribute("data-arx-n", String(nowN));
        more.click();
        return;
      }
    }
    var label = q ? L("Results for \u00ab" + q + "\u00bb", "نتائج البحث عن \u00ab" + q + "\u00bb") : L("Search results", "نتائج البحث");
    if (head.getAttribute("data-q") !== label) {
      head.innerHTML = '<b>' + esc(label) + "</b>" +
        '<span>' + esc(L("Listings and trades, filtered by country", "عقارات وصنايعية، حسب الدولة")) + "</span>";
      head.setAttribute("data-q", label);
    }
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; try { build(); } catch (e) {} });
  }
  document.addEventListener("input", function (e) {
    if (e.target && e.target.closest && e.target.closest(".bn-search")) schedule();
  }, true);
  try { new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  window.addEventListener("resize", schedule);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule, { once: true });
  else schedule();
})();
