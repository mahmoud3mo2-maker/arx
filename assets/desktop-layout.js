/* Desktop build: the listing page is a real page, not a photo over a phone column.
   The app renders it as a single column of siblings, so this groups the side column
   and adds the blocks a listing page needs: a gallery strip, the facts, the broker,
   the place, and similar listings. Re-applied if the screen re-renders. */
(function () {
  if (window.innerWidth < 900) return;

  var FIN = { "تشطيب سوبر لوكس": "Super lux finishing", "تشطيب كامل": "Fully finished", "نصف تشطيب": "Semi finished", "تشطيب لوكس": "Lux finishing" };
  var DEL = { "جاهز للتسليم": "Ready to move in", "التسليم بعد ٦ شهور": "Delivery in 6 months" };
  var KIND = { "كمبوند": "Compound", "شارع رئيسي": "Main street" };
  var AG = { "نور للعقارات": "Nour Real Estate", "Arx Direct": "Arx Direct", "عقارات المعادي": "Maadi Properties", "سكنة": "Sakna", "البنا للتطوير": "El-Banna Development" };
  var LM = { "مترو المعادي": "Maadi metro", "كارفور المعادي": "Carrefour Maadi", "النادي الأهلي": "Ahly club", "مدرسة النيل": "Nile school", "مول العرب": "Mall of Arabia", "حديقة الأسرة": "Family park", "مستشفى السلام": "Salam hospital", "بنك مصر": "Banque Misr", "مسجد الرحمة": "Rahma mosque" };

  function lang() { return document.documentElement.getAttribute("data-lang") === "ar" ? "ar" : "en"; }
  function L(en, ar) { return lang() === "ar" ? ar : en; }
  function tr(map, v) { return lang() === "ar" ? v : (map[v] || v); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var CCY = "EG";
  function money(n) {
    if (window.ARX_MONEY) return window.ARX_MONEY(n, CCY, lang());
    var s = Math.round(Number(n) || 0).toLocaleString(lang() === "ar" ? "ar-EG" : "en-US");
    return L("EGP " + s, s + " ج.م");
  }

  /* a post the user published has no demo record behind it: build the same
     kind of record from the store so its page is laid out like a listing */
  function mineRecord(text) {
    var st = null;
    try { st = JSON.parse(localStorage.getItem("arx.store") || "{}"); } catch (e) { return null; }
    var posts = st.posts || [];
    for (var i = 0; i < posts.length; i++) {
      var p = posts[i];
      if (!p || String(p.id).indexOf("mine-") !== 0) continue;
      var t = (p.title && (p.title.ar || p.title.en)) || "";
      if (!t || text.indexOf(t) < 0) continue;
      var loc = (p.location && (p.location.ar || p.location.en)) || "";
      var parts = loc.split(/،|,/);
      return {
        id: p.id,
        photos: (p.photos && p.photos.length ? p.photos : [p.photo]).filter(Boolean),
        area: (parts[0] || "").trim(),
        city: (parts[1] || "").trim(),
        price: Number(p.numPrice || 0) || 0,
        country: p.country || "EG",
        mine: 1
      };
    }
    return null;
  }

  function listingFor(text) {
    var all = window.ARX_LISTINGS || [];
    var best = null;
    for (var i = 0; i < all.length; i++) {
      if (all[i].title && text.indexOf(all[i].title) !== -1) { best = all[i]; break; }
    }
    return best;
  }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function build() {
    var photo = document.querySelector(".bn-screen > .bn-detail-photo");
    if (!photo) return;
    var screen = photo.parentNode;
    var card = screen.querySelector(":scope > .bn-card");
    var body = screen.querySelector(":scope > .bn-detail-body");
    if (!card || !body) return;
    if (card.parentNode !== screen || body.parentNode !== screen) return;

    if (!screen.querySelector(":scope > .arx-detail-side")) {
      var side = el("div", "arx-detail-side");
      screen.insertBefore(side, card);
      side.appendChild(card);
      side.appendChild(body);
    }
    var sideEl = screen.querySelector(":scope > .arx-detail-side");
    var L1 = listingFor(body.innerText || "") || mineRecord(body.innerText || "");
    if (!L1 || sideEl.getAttribute("data-built") === L1.id) return;

    // gallery: strip of the listing's photos + count
    var img = photo.querySelector("img");
    if (img && L1.photos && L1.photos.length > 1 && !photo.querySelector(".arx-gallery")) {
      var strip = el("div", "arx-gallery");
      var count = el("span", "arx-gallery-count", L1.photos.length + " " + L("photos", "صور"));
      strip.appendChild(count);
      L1.photos.forEach(function (src, i) {
        var b = el("button", "arx-thumb" + (i === 0 ? " is-on" : ""));
        b.type = "button";
        b.innerHTML = '<img src="' + esc(src) + '" alt="" loading="lazy" />';
        b.addEventListener("click", function () {
          img.src = src;
          strip.querySelectorAll(".arx-thumb").forEach(function (x) { x.classList.remove("is-on"); });
          b.classList.add("is-on");
        });
        strip.appendChild(b);
      });
      photo.appendChild(strip);
    }

    // facts + broker + place, built from what the record actually says
    var facts = el("section", "arx-facts");
    var chips = Array.prototype.slice.call(body.querySelectorAll("span, li")).map(function (x) { return (x.textContent || "").trim(); }).filter(function (t) { return t && t.length < 40 && !/^\d+$/.test(t); });
    chips = chips.filter(function (t, i) { return chips.indexOf(t) === i; }).slice(0, 6);
    var rows = [];
    /* country and area from the listing itself, so the per-metre figure is in
       the listing's own currency and computed from its own numbers */
    var POSTS0 = window.__ARX_DEMO_POSTS || [];
    var post0 = null;
    for (var pj = 0; pj < POSTS0.length; pj++) { if (POSTS0[pj] && POSTS0[pj].id === L1.id) { post0 = POSTS0[pj]; break; } }
    CCY = (post0 && post0.country) || L1.country || "EG";
    var areaSqm = L1.size_sqm;
    var rawTitle = L1.title && typeof L1.title === "object" ? (L1.title.ar || L1.title.en) : L1.title;
    var am = /([\u0660-\u0669\u06f0-\u06f9\d]+)\s*(?:متر|m²|m2|sqm)/.exec(String(rawTitle || ""));
    if (am) {
      var digits = String(am[1]).replace(/[\u0660-\u0669]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); }).replace(/[\u06f0-\u06f9]/g, function (d) { return String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)); });
      var nArea = parseInt(digits, 10);
      if (nArea >= 20 && nArea <= 5000) areaSqm = nArea;
    }
    /* per metre is a sale figure: on a rent listing the same division is a
       monthly rate dressed up as a price, so it is left out */
    var dealSale = String((post0 && post0.deal) || L1.deal || "sale").toLowerCase() !== "rent";
    if (areaSqm && L1.price && dealSale) {
      rows.push([L("Price per m²", "سعر المتر"), money(Math.round(L1.price / areaSqm))]);
    }
    /* the place reads at the level its country actually uses: العلمين is a city
       inside مطروح governorate, so it is not a neighbourhood of it */
    var CITY_REGIONS = { cairo: 1, giza: 1, alexandria: 1, riyadh: 1, makkah: 1, dubai: 1, "abu-dhabi": 1, sharjah: 1, ajman: 1, "umm-al-quwain": 1, "ras-al-khaimah": 1, fujairah: 1 };
    var CITY_DISTRICTS = { "برج العرب": 1, "الدرعية": 1, "جدة": 1, "الطائف": 1, "العين": 1, "الراحة": 1, "خورفكان": 1, "دبا": 1, "العقة": 1, "مدينة أم القيوين": 1 };
    var REG = null, DIST = null;
    (function () {
      var list = (window.ARX_GEO && window.ARX_GEO.countries) || [];
      var geoC = null;
      for (var i = 0; i < list.length; i++) if (list[i].code === CCY) geoC = list[i];
      if (!geoC) return;
      var cn = String(L1.city || ""), an = String(L1.area || "");
      for (var j = 0; j < geoC.regions.length; j++) {
        var rr = geoC.regions[j];
        if (rr.name.ar === cn || rr.name.en === cn || rr.id === cn) { REG = rr; break; }
      }
      if (REG) for (var k = 0; k < REG.districts.length; k++) {
        var dd = REG.districts[k];
        if (dd.ar === an || dd.en === an) { DIST = dd; break; }
      }
    })();
    var regionWord = CCY === "EG" ? L("Governorate", "المحافظة") : CCY === "AE" ? L("Emirate", "الإمارة") : L("Region", "المنطقة");
    var neighbourhood = !!(REG && CITY_REGIONS[REG.id] && !CITY_DISTRICTS[String(L1.area || "")]);
    if (L1.area && L1.city && neighbourhood) {
      rows.push([L("District", "الحي"), L1.area]);
      rows.push([L("City", "المدينة"), L1.city]);
    } else if (L1.area && L1.city) {
      rows.push([L("City", "المدينة"), L1.area]);
      if (String(L1.city) !== String(L1.area)) rows.push([regionWord, L1.city]);
    } else if (L1.area) {
      rows.push([L("District", "الحي"), L1.area]);
    }
    facts.innerHTML = "<h2>" + L("The facts", "التفاصيل") + "</h2>" +
      '<div class="arx-chiprow">' + chips.map(function (t) { return '<span class="arx-chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
      rows.map(function (r) { return '<div class="arx-fact"><span>' + esc(r[0]) + "</span><b>" + esc(r[1]) + "</b></div>"; }).join("");

    var broker = el("section", "arx-broker");
    var POSTS = window.__ARX_DEMO_POSTS || [];
    var post = null;
    for (var pi = 0; pi < POSTS.length; pi++) { if (POSTS[pi] && POSTS[pi].id === L1.id) { post = POSTS[pi]; break; } }
    CCY = (post && post.country) || L1.country || "EG";
    /* the seller belongs to the listing's country, and the same listing always
       gets the same one: a pool per country, picked off the listing id */
    var POOL = {
      EG: [
        { name: { en: "Karim El Shazly", ar: "كريم الشاذلي" }, agency: { en: "Misr Assets Real Estate", ar: "أصول مصر العقارية" }, reply: { en: "Replies in ~12 min", ar: "يرد خلال ١٢ دقيقة" } },
        { name: { en: "Mona Abdel Rahman", ar: "منى عبد الرحمن" }, agency: { en: "Delta House Real Estate", ar: "دار الدلتا للعقارات" }, reply: { en: "Replies in ~8 min", ar: "يرد خلال ٨ دقائق" } },
        { name: { en: "Ahmed Fathy", ar: "أحمد فتحي" }, agency: { en: "Nile Property", ar: "النيل للتسويق العقاري" }, reply: { en: "Replies in ~25 min", ar: "يرد خلال ٢٥ دقيقة" } }
      ],
      SA: [
        { name: { en: "Faisal Al Otaibi", ar: "فيصل العتيبي" }, agency: { en: "Najd Assets Real Estate", ar: "أصول نجد العقارية" }, reply: { en: "Replies in ~14 min", ar: "يرد خلال ١٤ دقيقة" } },
        { name: { en: "Noura Al Qahtani", ar: "نورة القحطاني" }, agency: { en: "Hijaz House Real Estate", ar: "دار الحجاز العقارية" }, reply: { en: "Replies in ~21 min", ar: "يرد خلال ٢١ دقيقة" } },
        { name: { en: "Saud Al Harbi", ar: "سعود الحربي" }, agency: { en: "Asas Real Estate", ar: "أساس العقارات" }, reply: { en: "Replies in ~17 min", ar: "يرد خلال ١٧ دقيقة" } }
      ],
      AE: [
        { name: { en: "Mariam Al Suwaidi", ar: "مريم السويدي" }, agency: { en: "Oasis House Real Estate", ar: "دار الواحة العقارية" }, reply: { en: "Replies in ~9 min", ar: "يرد خلال ٩ دقائق" } },
        { name: { en: "Khalid Al Marzooqi", ar: "خالد المرزوقي" }, agency: { en: "Emirates Property House", ar: "دار الإمارات العقارية" }, reply: { en: "Replies in ~18 min", ar: "يرد خلال ١٨ دقيقة" } },
        { name: { en: "Hind Al Mansoori", ar: "هند المنصوري" }, agency: { en: "Gulf Assets Real Estate", ar: "أصول الخليج للعقارات" }, reply: { en: "Replies in ~11 min", ar: "يرد خلال ١١ دقيقة" } }
      ]
    };
    var pool = POOL[CCY] || POOL.EG;
    var h = 0;
    var key = String(L1.id || "");
    for (var hi = 0; hi < key.length; hi++) h = (h * 31 + key.charCodeAt(hi)) % 100000;
    var AUTH = L1.mine ? null : pool[h % pool.length];
    var AUTHALL = window.ARX_AUTHORS || {};
    var posterName = L1.mine ? L("You", "أنت") : AUTH ? L(AUTH.name.en, AUTH.name.ar) : L("Property owner", "مالك العقار");
    var agency = L1.mine ? L("Your listing on Arx", "إعلانك على أركس") : AUTH ? L(AUTH.agency.en, AUTH.agency.ar) : L("Listed on Arx", "معروض على أركس");
    var reply = AUTH ? L(AUTH.reply.en, AUTH.reply.ar) : "";
    broker.innerHTML =
      '<span class="arx-broker-av">' + esc(posterName.slice(0, 2)) + "</span>" +
      '<div class="arx-broker-body"><b>' + esc(posterName) + "</b>" +
      "<i>" + esc(agency) + "</i>" +
      (reply ? "<em>" + esc(reply) + "</em>" : "") + "</div>" +
      '<div class="arx-broker-actions">' +
      '<button type="button" class="arx-broker-msg">' + L("Message", "رسالة") + "</button>" +
      '<button type="button" class="arx-broker-call">' + L("Call", "اتصال") + "</button></div>";

    var place = el("section", "arx-place");
    place.innerHTML = "<h2>" + L("The place", "المكان") + "</h2>" +
      '<div class="arx-place-head"><b>' + esc(L1.area || "") + "</b><span>" + esc(L1.city || "") + "</span></div>" +
      '<div class="arx-landmarks"><span class="arx-landmark">' + esc(L1.city || "") + "</span>" +
      '<span class="arx-landmark">' + esc(L1.area || "") + "</span></div>";

    if (L1.mine) {
      var note = sideEl.querySelector(".arx-mine-note");
      if (!note) {
        note = el("p", "arx-mine-note");
        sideEl.insertBefore(note, sideEl.firstChild);
      }
      note.textContent = L("This is your listing. It shows on your profile and in Explore on this device.", "ده إعلانك. بيظهر على ملفك الشخصي وفي استكشاف على الجهاز ده.");
    }
    sideEl.appendChild(facts);
    sideEl.appendChild(broker);
    sideEl.appendChild(place);

    // similar listings across the bottom
    var all = (window.ARX_LISTINGS || []).filter(function (x) { return x.id !== L1.id && (x.city === L1.city || x.area === L1.area); }).slice(0, 4);
    if (all.length && !screen.querySelector(":scope > .arx-similar")) {
      var sim = el("section", "arx-similar");
      sim.innerHTML = "<h2>" + L("Similar listings", "عقارات مشابهة") + "</h2><div class='arx-similar-row'>" +
        all.map(function (x) {
          return '<article class="arx-sim"><img src="' + esc(x.photos && x.photos[0] || "") + '" alt="" loading="lazy" />' +
            "<b>" + esc(x.title) + "</b><span>" + esc(x.area) + "</span><strong>" + money(x.price) + "</strong></article>";
        }).join("") + "</div>";
      screen.appendChild(sim);
    }

    var msg = sideEl.querySelector(".arx-broker-msg");
    if (msg) msg.addEventListener("click", function () {
      var t = Array.prototype.slice.call(document.querySelectorAll(".bn-tab")).filter(function (x) { return /Messages|رسائل/.test(x.getAttribute("aria-label") || ""); })[0];
      if (t) t.click();
    });

    sideEl.setAttribute("data-built", L1.id);
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; try { build(); } catch (e) {} });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule, { once: true });
  else schedule();
  try { new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
