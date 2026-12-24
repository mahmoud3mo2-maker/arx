/* Sharing a listing hands over the listing, not the home page.
   The app only builds an item link when the id looks like a UUID, and the demo
   listings have plain ids, so the sheet fell back to the page URL. This module
   remembers which listing the share button belongs to, writes that listing's own
   link into the sheet as a copyable field, and makes ?post=<id> open the listing
   when someone follows the link. */
(function () {
  function lang() {
    return document.documentElement.getAttribute("data-lang") === "ar" ? "ar" : "en";
  }
  function listings() { return window.ARX_LISTINGS || []; }
  function idFor(title) {
    var want = String(title || "").trim();
    if (!want) return null;
    var hit = null;
    listings().forEach(function (L) {
      if (!L) return;
      var t = L.title && typeof L.title === "object" ? (L.title.ar || L.title.en) : L.title;
      if (String(t || "").trim() === want) hit = L.id;
    });
    return hit;
  }
  function baseName(u) { return String(u || "").split("?")[0].split("/").pop(); }
  /* the photo a listing is shown with identifies it as surely as its title */
  function idForPhoto(src) {
    var b = baseName(src);
    if (!b) return null;
    var hit = null;
    listings().forEach(function (L) {
      if (!L || hit) return;
      (L.photos || []).forEach(function (p) { if (!hit && baseName(p) === b) hit = L.id; });
    });
    return hit;
  }
  function linkFor(id) {
    /* the phone build shares the site root: it sends a phone to /m/ on its own,
       so one link works on both screens */
    var path = location.pathname.replace(/\/m\/(index\.html)?$/, "/").replace(/\/index\.html$/, "/");
    var base = location.origin + path;
    return id ? base + "?post=" + encodeURIComponent(id) : base;
  }
  function currentId() {
    if (window.__arxShareItem && window.__arxShareItem.id) return window.__arxShareItem.id;
    return null;
  }

  /* remember the listing behind the share button that was pressed */
  /* window capture: on the phone the app stops the click before it reaches
     document, so the press has to be seen earlier than that */
  window.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".bn-act, .bn-reel-act");
    if (!btn) return;
    /* textContent, not innerText: the phone clips the label, so innerText is empty */
    var label = (btn.textContent || "") + " " + (btn.getAttribute("aria-label") || "");
    if (!/مشاركة|Share/.test(label)) return;
    var card = btn.closest(".bn-card");
    var title = card ? card.getAttribute("aria-label") : "";
    var id = idFor(title);
    if (!id) {
      /* a phone opens a listing as its own screen, so the title comes from the
         listing page itself rather than from a card in the feed */
      var cands = document.querySelectorAll(".bn-carousel-slide[aria-label], .bn-carousel [aria-label]");
      for (var i = 0; i < cands.length && !id; i++) {
        var lab = cands[i].getAttribute("aria-label") || "";
        if (!lab) continue;
        id = idFor(lab);
        if (id) title = lab;
      }
      if (!id) {
        var imgs = document.querySelectorAll(".bn-carousel-slide img, .bn-carousel img");
        for (var k = 0; k < imgs.length && !id; k++) id = idForPhoto(imgs[k].getAttribute("src"));
      }
    }
    if (id) window.__arxShareItem = { id: id, title: title };
  }, true);

  function dress(sheet) {
    var id = currentId();
    var note = sheet.querySelector(".bn-share-url");
    if (note && !sheet.querySelector(".arx-share-field")) {
      var field = document.createElement("input");
      field.className = "arx-share-field";
      field.readOnly = true;
      field.value = linkFor(id);
      field.setAttribute("aria-label", lang() === "ar" ? "رابط الإعلان" : "Listing link");
      field.addEventListener("focus", function () { field.select(); });
      note.parentNode.insertBefore(field, note);
      note.parentNode.removeChild(note);
    } else if (note) {
      note.textContent = linkFor(id);
    }
    /* a sheet that is reused for another listing carries that listing's link */
    var shown = sheet.querySelector(".arx-share-field");
    if (shown && shown.value !== linkFor(id)) shown.value = linkFor(id);
    var copy = sheet.querySelector(".bn-primary-btn");
    if (copy && !copy.__arxBound) {
      copy.__arxBound = true;
      copy.addEventListener("click", function () {
        var f = sheet.querySelector(".arx-share-field");
        if (!f) return;
        try { f.select(); } catch (e) {}
        if (window.arxCopyText) window.arxCopyText(f.value);
        else if (navigator.clipboard) navigator.clipboard.writeText(f.value);
      }, true);
    }
    sheet.classList.add("arx-share-dressed");
  }

  function scan() {
    var sheet = document.querySelector(".bn-share-sheet");
    if (sheet) dress(sheet);
  }
  try {
    new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener("click", function () { setTimeout(scan, 30); }, true);

  /* ?post=<id> opens that listing */
  var opened = false;
  function openFromLink() {
    if (opened) return;
    var m = /[?&]post=([^&]+)/.exec(location.search);
    if (!m) { opened = true; return; }
    var id = decodeURIComponent(m[1]);
    var L = null;
    listings().forEach(function (x) { if (x && x.id === id) L = x; });
    if (!L) return;
    if (L.country) { try { localStorage.setItem("arx.country", L.country); } catch (e) {} }
    var want = (L.title && typeof L.title === "object" ? (L.title[lang()] || L.title.ar || L.title.en) : L.title) || "";
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      var cards = document.querySelectorAll(".bn-feed .bn-card, .bn-grid .bn-card");
      for (var i = 0; i < cards.length; i++) {
        var t = cards[i].getAttribute("aria-label") || "";
        if (t && t.trim() === String(want).trim()) {
          cards[i].click();
          opened = true;
          clearInterval(timer);
          return;
        }
      }
      if (tries > 40) { opened = true; clearInterval(timer); }
    }, 250);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(openFromLink, 800); }, { once: true });
  else setTimeout(openFromLink, 800);
})();
