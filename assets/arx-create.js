/* Create flow: the place step reads the same taxonomy as Explore, and on desktop
   the create screen is laid out as a form beside a live preview of the tile. */
(function () {
  var G = window.ARX_GEO;
  if (!G) return;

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
      var note = block.querySelector(".arx-place-note");
      if (!note) { note = el("p", "arx-place-note"); block.appendChild(note); }
      note.textContent = L("Published as: " + text, "هيتنشر باسم: " + text);
      priceLabel(s.c.code);
      paint();
    }
    cSel.addEventListener("change", function () { fillRegions(null); });
    rSel.addEventListener("change", function () { fillDistricts(null); });
    dSel.addEventListener("change", sync);
    fillRegions(null);
  }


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
  }
  document.addEventListener("input", function (e) {
    if (e.target && e.target.closest && e.target.closest(".bn-create")) paint();
  }, true);
  try { new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  schedule();
})();
