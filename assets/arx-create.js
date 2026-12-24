/* Create flow: the place step reads the same taxonomy as Explore, and on desktop
   the create screen is laid out as a form beside a live preview of the tile. */
(function () {
  var G = window.ARX_GEO;
  if (!G) return;

  /* the same flat published twice is one listing: fold it in the store itself,
     so every surface agrees instead of each one hiding it separately */
  function dedupeStore() {
    var st = null;
    try { st = JSON.parse(localStorage.getItem("arx.store") || "null"); } catch (e) { return; }
    if (!st || !Array.isArray(st.posts)) return;
    var seen = {}, out = [];
    st.posts.forEach(function (p) {
      if (!p) return;
      var mine = String(p.id || "").indexOf("mine-") === 0;
      var t = (p.title && (p.title.ar || p.title.en)) || "";
      var l = (p.location && (p.location.ar || p.location.en)) || "";
      var pr = (p.price && (p.price.ar || p.price.en)) || "";
      var key = mine ? (t + "|" + l + "|" + pr) : "";
      if (key && seen[key]) return;
      if (key) seen[key] = 1;
      out.push(p);
    });
    if (out.length !== st.posts.length) {
      st.posts = out;
      try { localStorage.setItem("arx.store", JSON.stringify(st)); } catch (e) {}
    }
  }
  dedupeStore();
  setTimeout(dedupeStore, 1500);
  setTimeout(dedupeStore, 5000);

  function lang() {
    var d = document.documentElement;
    return (d.getAttribute("dir") === "rtl" || (d.getAttribute("lang") || "").indexOf("ar") === 0) ? "ar" : "en";
  }
  function L(en, ar) { return lang() === "ar" ? ar : en; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function country(code) {
    for (var i = 0; i < G.countries.length; i++) if (G.countries[i].code === code) return G.countries[i];
    return G.countries[0];
  }
  function startCountry() {
    try { return localStorage.getItem("arx.country") || "EG"; } catch (e) { return "EG"; }
  }
  function money(n, code) {
    if (window.ARX_MONEY) return window.ARX_MONEY(n, code, lang());
    return String(Math.round(Number(n) || 0));
  }
  /* the app builds the new post itself; these two let it be right the first time */
  window.ARX_PLACE = window.ARX_PLACE || { country: startCountry(), region: "", district: "", text: "" };
  window.ARX_PRICE = function (raw) {
    var code = (window.ARX_PLACE && window.ARX_PLACE.country) || startCountry();
    var n = Number(String(raw == null ? "" : raw).replace(/[^0-9.]/g, "")) || 0;
    if (window.ARX_MONEY) return { en: window.ARX_MONEY(n, code, "en"), ar: window.ARX_MONEY(n, code, "ar") };
    return { en: "EGP " + n, ar: n + " ج.م" };
  };
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function setNative(input, v) {
    var d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
    if (d && d.set) d.set.call(input, v); else input.value = v;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  /* ---------- the place step ---------- */
  function placeField() {
    var screen = document.querySelector(".bn-create");
    if (!screen) return null;
    var labels = screen.querySelectorAll(".bn-field-label");
    for (var i = 0; i < labels.length; i++) {
      var t = (labels[i].textContent || "").trim();
      if (t === "المكان" || t === "Location" || t === "Place") {
        var f = labels[i].closest(".bn-field");
        if (f && f.querySelector("input")) return f;
      }
    }
    return null;
  }

  function buildPlace(field) {
    if (field.getAttribute("data-arx-place") === "1") return;
    field.setAttribute("data-arx-place", "1");
    var input = field.querySelector("input");
    var row = field.closest(".bn-field-row") || field;

    var block = el("div", "arx-place-block");
    block.innerHTML =
      '<p class="arx-place-head">' + L("Country and district", "الدولة والحي") + "</p>" +
      '<div class="arx-place-grid">' +
      '<label class="bn-field"><span class="bn-field-label">' + L("Country", "الدولة") + '</span><select class="bn-input arx-place-country"></select></label>' +
      '<label class="bn-field"><span class="bn-field-label">' + L("Region", "المحافظة") + '</span><select class="bn-input arx-place-region"></select></label>' +
      '<label class="bn-field"><span class="bn-field-label">' + L("District", "الحي") + '</span><select class="bn-input arx-place-district"></select></label>' +
      "</div>";
    var parent = row.parentNode;
    if (!parent || !parent.contains(row) || !document.contains(row)) { field.removeAttribute("data-arx-place"); return; }
    if (row.nextSibling && row.nextSibling.parentNode !== parent) { field.removeAttribute("data-arx-place"); return; }
    parent.insertBefore(block, row.nextSibling);
    field.style.display = "none";

    var cSel = block.querySelector(".arx-place-country");
    var rSel = block.querySelector(".arx-place-region");
    var dSel = block.querySelector(".arx-place-district");

    cSel.innerHTML = G.countries.map(function (c) {
      return '<option value="' + c.code + '">' + esc(lang() === "ar" ? c.name.ar : c.name.en) + "</option>";
    }).join("");
    cSel.value = startCountry();

    function regionLabel(c) {
      return lang() === "ar" ? (c.code === "EG" ? "المحافظة" : c.code === "AE" ? "الإمارة" : "المنطقة") : (c.code === "EG" ? "Governorate" : c.code === "AE" ? "Emirate" : "Region");
    }
    function fillRegions(keep) {
      var c = country(cSel.value);
      block.querySelectorAll(".bn-field-label")[1].textContent = regionLabel(c);
      rSel.innerHTML = c.regions.map(function (r) {
        return '<option value="' + r.id + '">' + esc(lang() === "ar" ? r.name.ar : r.name.en) + "</option>";
      }).join("");
      if (keep && keep.region) rSel.value = keep.region;
      fillDistricts(keep);
    }
    function fillDistricts(keep) {
      var c = country(cSel.value);
      var r = null;
      for (var i = 0; i < c.regions.length; i++) if (c.regions[i].id === rSel.value) r = c.regions[i];
      var list = r ? r.districts : [];
      dSel.innerHTML = list.map(function (d) {
        return '<option value="' + esc(d.en) + '">' + esc(lang() === "ar" ? d.ar : d.en) + "</option>";
      }).join("");
      if (keep && keep.district) {
        for (var j = 0; j < list.length; j++) if (list[j].en === keep.district || list[j].ar === keep.district) dSel.value = list[j].en;
      }
      sync();
    }
    function chosen() {
      var c = country(cSel.value);
      var r = null;
      for (var i = 0; i < c.regions.length; i++) if (c.regions[i].id === rSel.value) r = c.regions[i];
      var d = null;
      if (r) for (var j = 0; j < r.districts.length; j++) if (r.districts[j].en === dSel.value) d = r.districts[j];
      return { c: c, r: r, d: d };
    }
    function sync() {
      var s = chosen();
      if (!s.r) return;
      var dName = s.d ? (lang() === "ar" ? s.d.ar : s.d.en) : "";
      var rName = lang() === "ar" ? s.r.name.ar : s.r.name.en;
      var text = dName ? dName + "، " + rName : rName;
      setNative(input, text);
      window.ARX_PLACE = { country: s.c.code, region: s.r.id, district: s.d ? s.d.en : "", text: text };
      var note = block.querySelector(".arx-place-note");
      if (!note) { note = el("p", "arx-place-note"); block.appendChild(note); }
      note.textContent = L("Published as: " + text + " · it shows on your profile", "هيتنشر باسم: " + text + " · ويظهر على ملفك الشخصي");
      priceLabel(s.c.code);
      paint();
    }
    cSel.addEventListener("change", function () {
      fillRegions(null);
      followHeader(cSel.value);
    });
    rSel.addEventListener("change", function () { fillDistricts(null); });
    dSel.addEventListener("change", sync);
    fillRegions(null);
  }


  /* the header pills and the form must never disagree: changing one changes the other */
  function followHeader(code) {
    var pills = document.querySelectorAll(".arx-ccy button");
    for (var i = 0; i < pills.length; i++) {
      if (pills[i].getAttribute("data-c") === code) {
        if (!pills[i].classList.contains("is-on")) pills[i].click();
        return;
      }
    }
    if (window.ARX_SET_COUNTRY) window.ARX_SET_COUNTRY(code);
  }
  function followForm(code) {
    var cSel = document.querySelector(".arx-place-block .arx-place-country");
    if (!cSel || cSel.value === code) return;
    cSel.value = code;
    cSel.dispatchEvent(new Event("change", { bubbles: true }));
  }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".arx-ccy button") : null;
    if (b) followForm(b.getAttribute("data-c"));
  }, true);

  function priceLabel(code) {
    var screen = document.querySelector(".bn-create");
    if (!screen) return;
    var labs = screen.querySelectorAll(".bn-field-label");
    var unit = code === "AE" ? L("AED", "د.إ") : code === "SA" ? L("SAR", "ريال") : L("EGP", "جنيه");
    for (var i = 0; i < labs.length; i++) {
      var t = (labs[i].textContent || "").trim();
      if (/^السعر /.test(t)) labs[i].textContent = "السعر (" + unit + ")";
      else if (/^Price /.test(t)) labs[i].textContent = "Price (" + unit + ")";
    }
  }

  /* ---------- desktop: form beside a live tile preview ---------- */
  /* No reparenting: React owns these nodes and throws if one is moved. The split
     is a grid on the screen itself, and the preview is a sibling appended last. */
  function buildDesktop() {
    if (window.innerWidth < 900) return;
    var screen = document.querySelector(".bn-create");
    if (!screen) return;
    if (screen.querySelector(".arx-create-side")) return;
    if (!document.contains(screen)) return;
    if (screen.children.length < 4) return;
    var side = el("aside", "arx-create-side");
    side.innerHTML =
      '<p class="arx-side-head">' + L("How your listing will look", "شكل إعلانك") + "</p>" +
      '<div class="arx-preview-tile">' +
      '<div class="arx-preview-photo"></div>' +
      '<span class="arx-preview-price"></span><i class="arx-preview-place"></i>' +
      "</div>" +
      '<p class="arx-preview-title"></p>' +
      '<p class="arx-side-note">' + L("Same tile as Explore, same place names.", "نفس شكل الاستكشاف، ونفس أسماء الأماكن.") + "</p>";
    screen.appendChild(side);
    screen.classList.add("arx-create-split");
    paint();
  }

  function paint() {
    var side = document.querySelector(".arx-create-side");
    if (!side) return;
    var screen = document.querySelector(".bn-create");
    if (!screen) return;
    var inputs = screen.querySelectorAll(".bn-create input, .bn-create textarea");
    var title = "", price = "";
    for (var i = 0; i < inputs.length; i++) {
      var lab = inputs[i].closest(".bn-field");
      var t = lab && lab.querySelector(".bn-field-label") ? lab.querySelector(".bn-field-label").textContent : "";
      if (/العنوان|Title/.test(t)) title = inputs[i].value;
      if (/السعر|Price/.test(t)) price = inputs[i].value;
    }
    var place = "";
    var hid = screen.querySelector('[data-arx-place="1"] input');
    if (hid) place = hid.value;
    var code = (screen.querySelector(".arx-place-country") || {}).value || startCountry();
    side.querySelector(".arx-preview-price").textContent = price ? money(price, code) : L("Price", "السعر");
    side.querySelector(".arx-preview-place").textContent = place || L("District", "الحي");
    side.querySelector(".arx-preview-title").textContent = title || L("Your title appears here", "عنوان إعلانك يظهر هنا");
    var img = screen.querySelector("li img, ul img");
    var ph = side.querySelector(".arx-preview-photo");
    if (img && img.src && ph.style.backgroundImage.indexOf(img.src) < 0) ph.style.backgroundImage = 'url("' + img.src + '")';
  }


  /* A post the app creates carries no country and its price is formatted in EGP.
     After a publish, stamp the post with the country its place belongs to and
     rewrite the price in that currency, then let the app read the store again. */
  function placeCountry(text) {
    var t = String(text || "");
    var hit = null;
    G.countries.forEach(function (c) {
      c.regions.forEach(function (r) {
        var rn = lang() === "ar" ? r.name.ar : r.name.en;
        if (!hit && t.indexOf(rn) >= 0) hit = c.code;
        r.districts.forEach(function (d) {
          var dn = lang() === "ar" ? d.ar : d.en;
          if (t.indexOf(dn) >= 0) hit = c.code;
        });
      });
    });
    return hit;
  }
  function stampPost(want) {
    var store;
    try { store = JSON.parse(localStorage.getItem("arx.store") || "{}"); } catch (e) { return false; }
    var posts = store.posts || [];
    var changed = false;
    for (var i = 0; i < posts.length; i++) {
      var p = posts[i];
      if (!p || p.country) continue;
      var t = (p.title && (p.title.ar || p.title.en)) || "";
      var l = (p.location && (p.location.ar || p.location.en)) || "";
      if (t !== want.title || l !== want.place) continue;
      var code = placeCountry(l);
      if (!code) continue;
      var n = Number(String((p.price && (p.price.ar || p.price.en)) || "").replace(/[^0-9.]/g, "")) || 0;
      p.country = code;
      p.numPrice = n;
      if (n && window.ARX_MONEY) p.price = { en: window.ARX_MONEY(n, code, "en"), ar: window.ARX_MONEY(n, code, "ar") };
      changed = true;
    }
    if (!changed) return false;
    try { localStorage.setItem("arx.store", JSON.stringify(store)); } catch (e) { return false; }
    return true;
  }
  function formValues() {
    var screen = document.querySelector(".bn-create");
    if (!screen) return null;
    var title = "", place = "";
    var inputs = screen.querySelectorAll("input, textarea");
    for (var i = 0; i < inputs.length; i++) {
      var f = inputs[i].closest(".bn-field");
      var lab = f && f.querySelector(".bn-field-label");
      var t = lab ? (lab.textContent || "").trim() : "";
      if (/^العنوان/.test(t) || /^Title/.test(t)) title = inputs[i].value.trim();
      if (/^المكان$/.test(t) || /^Location$/.test(t)) place = inputs[i].value.trim();
    }
    return title && place ? { title: title, place: place } : null;
  }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!b || (b.textContent || "").trim() !== "نشر") return;
    var want = formValues();
    if (!want) return;
    setTimeout(dedupeStore, 1200);
    var tries = 0;
    var iv = setInterval(function () { tries++; if (stampPost(want) || tries > 15) clearInterval(iv); }, 400);
  }, true);

  /* one formatter for a price, fed the listing's own country: the card on the
     post page is redrawn from the stored number so no other currency can show */
  function fixCardPrice() {
    var card = document.querySelector(".bn-card");
    if (!card || !window.ARX_MONEY) return;
    var st = null;
    try { st = JSON.parse(localStorage.getItem("arx.store") || "{}"); } catch (e) { return; }
    var posts = (st.posts || []).filter(function (p) { return p && String(p.id).indexOf("mine-") === 0; });
    if (!posts.length) return;
    var text = (document.body.innerText || "");
    var post = null;
    for (var i = 0; i < posts.length; i++) {
      var t = (posts[i].title && (posts[i].title.ar || posts[i].title.en)) || "";
      if (t && text.indexOf(t) >= 0) { post = posts[i]; break; }
    }
    if (!post || !post.numPrice) return;
    var want = window.ARX_MONEY(post.numPrice, post.country || startCountry(), lang(), post.deal === "rent" ? "rent" : undefined);
    var leaves = card.querySelectorAll("*");
    for (var j = 0; j < leaves.length; j++) {
      var n = leaves[j];
      if (n.children.length) continue;
      var v = (n.textContent || "").trim();
      if (!v || v === want) continue;
      if (!/(مليون|ألف|K\b|M\b|ج\.م|د\.إ|ر\.س|EGP|AED|SAR)/.test(v)) continue;
      if (v.length > 40) continue;
      n.textContent = want;
    }
  }

  /* the post is the user's own: say where it lives, in the post's own column.
     On desktop the side column is built by desktop-layout, which adds this line
     itself; here we only handle the phone, and only after the card. */
  function profileLine() {
    var stray = document.querySelectorAll(".arx-mine-note");
    var card = document.querySelector(".bn-card");
    var side = document.querySelector(".arx-detail-side");
    /* the line belongs to a post's own page, never to a card in a feed or a grid */
    if (!side && (document.querySelector(".bn-feed .bn-card") || !document.querySelector(".bn-detail-photo"))) {
      for (var z = 0; z < stray.length; z++) stray[z].remove();
      return;
    }
    if (side) { for (var i = 0; i < stray.length; i++) if (stray[i].parentNode !== side) stray[i].remove(); return; }
    if (!card) { for (var j = 0; j < stray.length; j++) stray[j].remove(); return; }
    var st = null;
    try { st = JSON.parse(localStorage.getItem("arx.store") || "{}"); } catch (e) { return; }
    var posts = (st.posts || []).filter(function (p) { return p && String(p.id).indexOf("mine-") === 0; });
    var text = document.body.innerText || "";
    var mine = null;
    for (var k = 0; k < posts.length; k++) {
      var t = (posts[k].title && (posts[k].title.ar || posts[k].title.en)) || "";
      if (t && text.indexOf(t) >= 0) { mine = posts[k]; break; }
    }
    var line = document.querySelector(".arx-mine-note");
    if (!mine) { for (var m = 0; m < stray.length; m++) stray[m].remove(); return; }
    if (!line) {
      line = el("p", "arx-mine-note");
      if (card.parentNode) card.parentNode.insertBefore(line, card.nextSibling);
    }
    line.textContent = L("This is your listing. It shows on your profile and in Explore on this device.", "ده إعلانك. بيظهر على ملفك الشخصي وفي استكشاف على الجهاز ده.");
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; try { run(); } catch (e) {} });
  }
  function run() {
    var field = placeField();
    if (field) buildPlace(field);
    buildDesktop();
    fixCardPrice();
    profileLine();
  }
  document.addEventListener("input", function (e) {
    if (e.target && e.target.closest && e.target.closest(".bn-create")) paint();
  }, true);
  try { new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  schedule();
})();
