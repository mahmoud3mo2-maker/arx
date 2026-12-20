/* Map and location: free OpenStreetMap tiles through Leaflet, no API key.
   Vanilla overlay so it can be opened from any screen without touching React. */
(function () {
  var CITIES = [
    { id: "hadayek", ar: "حدائق الأهرام", en: "Hadayek Al Ahram", lat: 29.9413, lng: 31.1272 },
    { id: "faisal", ar: "فيصل", en: "Faisal", lat: 30.0077, lng: 31.1728 },
    { id: "october", ar: "أكتوبر", en: "6th of October", lat: 29.9285, lng: 30.9188 },
    { id: "sheikh-zayed", ar: "الشيخ زايد", en: "Sheikh Zayed", lat: 30.0131, lng: 30.9755 },
    { id: "tagamoa", ar: "التجمع الخامس", en: "Fifth Settlement", lat: 30.0074, lng: 31.4913 },
    { id: "riyadh", ar: "الرياض", en: "Riyadh", lat: 24.7136, lng: 46.6753 },
    { id: "dubai", ar: "دبي", en: "Dubai", lat: 25.2048, lng: 55.2708 },
    { id: "maadi", ar: "المعادي", en: "Maadi", lat: 29.9602, lng: 31.2569 },
    { id: "nasr-city", ar: "مدينة نصر", en: "Nasr City", lat: 30.0511, lng: 31.3656 },
    { id: "new-cairo", ar: "القاهرة الجديدة", en: "New Cairo", lat: 30.0300, lng: 31.4700 },
  ];
  var LEAFLET = { js: "./assets/vendor/leaflet/leaflet.js", css: "./assets/vendor/leaflet/leaflet.css" };

  function pinIcon(L) {
    var svg =
      '<svg viewBox="0 0 24 34" xmlns="http://www.w3.org/2000/svg"><path d="M12 33s10-11.2 10-19A10 10 0 0 0 2 14c0 7.8 10 19 10 19z"/><circle cx="12" cy="13.4" r="3.6" fill="var(--bn-surface,#fff)" stroke="none"/></svg>';
    return L.divIcon({ className: "arx-pin", html: svg, iconSize: [26, 38], iconAnchor: [13, 36] });
  }

  function loadLeaflet() {
    if (window.L && window.L.map) return Promise.resolve(window.L);
    if (window.__arxLeaflet) return window.__arxLeaflet;
    window.__arxLeaflet = new Promise(function (res, rej) {
      var css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = LEAFLET.css;
      document.head.appendChild(css);
      var s = document.createElement("script");
      s.src = LEAFLET.js;
      s.async = true;
      s.onload = function () { res(window.L); };
      s.onerror = function () { rej(new Error("map failed to load")); };
      document.head.appendChild(s);
    });
    return window.__arxLeaflet;
  }

  function parseCoords(text) {
    if (!text) return null;
    var s = String(text).trim();
    var m = s.match(/@(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)/);
    if (m) return { lat: +m[1], lng: +m[2] };
    m = s.match(/[?&]q=(-?\d{1,3}\.\d+),\s*(-?\d{1,3}\.\d+)/);
    if (m) return { lat: +m[1], lng: +m[2] };
    m = s.match(/!3d(-?\d{1,3}\.\d+)!4d(-?\d{1,3}\.\d+)/);
    if (m) return { lat: +m[1], lng: +m[2] };
    m = s.match(/^\s*(-?\d{1,3}\.\d{2,})\s*[, ]\s*(-?\d{1,3}\.\d{2,})\s*$/);
    if (m) return { lat: +m[1], lng: +m[2] };
    return null;
  }

  function cityOf(lat, lng) {
    var best = null, bd = 1e9;
    CITIES.forEach(function (c) {
      var d = Math.pow(c.lat - lat, 2) + Math.pow(c.lng - lng, 2);
      if (d < bd) { bd = d; best = c; }
    });
    return best && bd < 0.35 ? best : null;
  }

  function style() {
    if (document.getElementById("arx-map-css")) return;
    var css = document.createElement("style");
    css.id = "arx-map-css";
    css.textContent = [
      ".arx-map-wrap{position:absolute;inset:0;z-index:9999;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(0,0,0,.42);border-radius:22px;overflow:hidden}",
      ".arx-map-sheet{background:var(--bn-surface,#fff);color:var(--bn-ink,#111);border-radius:20px 20px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom));max-height:100%;overflow-y:auto;box-sizing:border-box;display:flex;flex-direction:column;gap:10px}",
      ".arx-map-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;font-size:15px}",
      ".arx-map-close{border:0;background:transparent;color:inherit;font-size:22px;line-height:1;padding:2px 6px;cursor:pointer}",
      ".arx-mini-map{height:150px;border-radius:14px;overflow:hidden;background:#e9e9e9;position:relative;display:flex;align-items:center;justify-content:center;font-size:12px;color:#555}",
      ".arx-map-canvas{height:260px;border-radius:14px;overflow:hidden;background:#e9e9e9;position:relative}",
      ".arx-map-canvas.is-no-tiles{background:#e4e4e4}",
      ".arx-map-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 24px;font-size:12.5px;color:#555;z-index:400;pointer-events:none}",
      ".arx-map-loading.is-err{color:#111;font-weight:600}",
      ".arx-map-canvas .leaflet-tile-pane,.arx-mini-map .leaflet-tile-pane{filter:grayscale(1) contrast(1.06) brightness(1.02)}",
      ".arx-map-canvas .leaflet-marker-icon{filter:none}",
      ".arx-pin{background:transparent;border:0}",
      ".arx-pin svg{width:26px;height:38px;display:block;fill:var(--bn-ink,#111);stroke:var(--bn-surface,#fff);stroke-width:1.1}",
      ".arx-map-canvas .leaflet-bar a{background:var(--bn-surface,#fff);color:var(--bn-ink,#111);border-color:var(--bn-line,#ddd)}",
      ".arx-map-canvas .leaflet-bar a:hover{background:var(--bn-sunken,#f2f2f2);color:var(--bn-ink,#111)}",
      ".arx-map-canvas .leaflet-control-attribution{background:var(--bn-surface,#fff);color:var(--bn-ink,#111);opacity:.75}",
      ".arx-map-chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}",
      ".arx-map-gps{align-self:flex-start;font-size:12.5px;padding:8px 12px;gap:6px}",
      ".arx-map-chip{flex:none;border:1px solid var(--bn-line,#ddd);background:transparent;color:inherit;border-radius:999px;padding:6px 12px;font-size:12.5px;cursor:pointer;white-space:nowrap}",
      ".arx-map-chip.is-on{background:var(--bn-ink,#111);color:var(--bn-surface,#fff);border-color:var(--bn-ink,#111)}",
      ".arx-map-row{display:flex;gap:8px;align-items:center}",
      ".arx-map-input{flex:1;border:1px solid var(--bn-line,#ddd);background:var(--bn-sunken,#f5f5f5);color:inherit;border-radius:12px;padding:10px 12px;font:inherit;font-size:13px}",
      ".arx-map-btn{border:0;border-radius:12px;padding:11px 16px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;background:var(--bn-ink,#111)!important;color:var(--bn-surface,#fff)!important;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}",
      ".arx-map-btn.ghost{background:transparent!important;color:inherit!important;border:1px solid var(--bn-line,#ddd)}",
      ".arx-map-note{font-size:12px;opacity:.7;margin:0}",
      ".arx-map-pin-row{display:flex;gap:8px;justify-content:flex-end}",
      ".arx-choice-list{display:flex;flex-direction:column;gap:8px}",
      ".arx-choice{border:1px solid var(--bn-line,#ddd);background:transparent;color:inherit;border-radius:12px;padding:13px 14px;font:inherit;font-size:14px;text-align:start;cursor:pointer}",
      ".arx-choice.is-on{background:var(--bn-ink,#111)!important;color:var(--bn-surface,#fff)!important;border-color:var(--bn-ink,#111)}",
    ].join("");
    document.head.appendChild(css);
  }

  function sheet(title, body) {
    style();
    var wrap = document.createElement("div");
    wrap.className = "arx-map-wrap";
    var box = document.createElement("div");
    box.className = "arx-map-sheet";
    var head = document.createElement("div");
    head.className = "arx-map-head";
    var h = document.createElement("span");
    h.textContent = title;
    var x = document.createElement("button");
    x.type = "button";
    x.className = "arx-map-close";
    x.setAttribute("aria-label", "إغلاق");
    x.textContent = "✕";
    head.appendChild(h);
    head.appendChild(x);
    box.appendChild(head);
    body.forEach(function (n) { box.appendChild(n); });
    wrap.appendChild(box);
    var host = document.querySelector(".bn-shell") || document.querySelector(".bn-root") || document.body;
    if (host !== document.body) {
      var cs = window.getComputedStyle(host);
      if (cs.position === "static") host.style.position = "relative";
    }
    host.appendChild(wrap);
    return {
      wrap: wrap,
      box: box,
      close: function () { wrap.remove(); },
      onClose: function (fn) { x.addEventListener("click", fn); wrap.addEventListener("click", function (e) { if (e.target === wrap) fn(); }); },
    };
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function openPicker(opts) {
    opts = opts || {};
    var lang = opts.lang === "en" ? "en" : "ar";
    var t = function (ar, en) { return lang === "en" ? en : ar; };
    var canvas = el("div", "arx-map-canvas");
    var chips = el("div", "arx-map-chips");
    var input = el("input", "arx-map-input");
    input.type = "text";
    input.placeholder = t("الصق لينك جوجل مابس أو إحداثيات", "Paste a Google Maps link or coordinates");
    var note = el("p", "arx-map-note", t("اضغط على الخريطة لتحديد المكان بالظبط", "Tap the map to drop the pin"));
    var row = el("div", "arx-map-row");
    var apply = el("button", "arx-map-btn ghost", t("استخدم اللينك", "Use the link"));
    apply.type = "button";
    row.appendChild(input);
    row.appendChild(apply);
    var foot = el("div", "arx-map-pin-row");
    var cancel = el("button", "arx-map-btn ghost", t("إلغاء", "Cancel"));
    cancel.type = "button";
    var ok = el("button", "arx-map-btn", t("تأكيد الموقع", "Confirm location"));
    ok.type = "button";
    foot.appendChild(cancel);
    foot.appendChild(ok);

    var gps = el("button", "arx-map-btn ghost arx-map-gps", t("تحديد موقعي الحالي", "Use my current location"));
    gps.type = "button";
    var s = sheet(t("الموقع على الخريطة", "Location on the map"), [chips, gps, canvas, row, note, foot]);
    var state = { lat: opts.lat || null, lng: opts.lng || null, url: opts.url || "", city: opts.city || null };
    var map = null, marker = null, L = null;

    function setPin(lat, lng, url) {
      state.lat = lat;
      state.lng = lng;
      if (url !== undefined) state.url = url;
      var c = cityOf(lat, lng);
      state.city = c ? (lang === "en" ? c.en : c.ar) : state.city;
      if (marker && L) marker.setLatLng([lat, lng]);
      Array.prototype.forEach.call(chips.children, function (b) {
        b.classList.toggle("is-on", !!c && b.getAttribute("data-id") === c.id);
      });
    }

    var loading = el("div", "arx-map-loading", t("بنجهز الخريطة…", "Preparing the map…"));
    canvas.appendChild(loading);

    loadLeaflet().then(function (lib) {
      L = lib;
      map = L.map(canvas, { zoomControl: true, attributionControl: true }).setView(
        [state.lat || 30.0074, state.lng || 31.4913],
        state.lat ? 14 : 11
      );
      var tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap",
      });
      tiles.on("tileerror", function () { canvas.classList.add("is-no-tiles"); });
      tiles.on("load", function () { canvas.classList.remove("is-no-tiles"); });
      tiles.addTo(map);
      if (loading.parentNode) loading.parentNode.removeChild(loading);
      marker = L.marker([state.lat || 30.0074, state.lng || 31.4913], { draggable: true, icon: pinIcon(L) }).addTo(map);
      if (!state.lat) marker.setOpacity(0.35);
      marker.on("dragend", function () {
        var p = marker.getLatLng();
        marker.setOpacity(1);
        setPin(p.lat, p.lng, "");
      });
      map.on("click", function (e) {
        marker.setOpacity(1);
        setPin(e.latlng.lat, e.latlng.lng, "");
        marker.setLatLng([e.latlng.lat, e.latlng.lng]);
      });
      if (state.lat) setPin(state.lat, state.lng, state.url);
      setTimeout(function () { map.invalidateSize(); }, 60);
    }).catch(function () {
      canvas.classList.add("is-no-tiles");
      loading.textContent = t(
        "الخريطة مش راضية تفتح هنا. الصق لينك جوجل مابس تحت، أو اختار مدينة من فوق.",
        "The map could not open here. Paste a Google Maps link below, or pick a city above."
      );
      loading.classList.add("is-err");
      note.textContent = t("الموقع لسه ينفع يتحدد باللينك أو بالمدينة.", "You can still set the place from the link or a city.");
    });

    CITIES.forEach(function (c) {
      var b = el("button", "arx-map-chip", lang === "en" ? c.en : c.ar);
      b.type = "button";
      b.setAttribute("data-id", c.id);
      b.addEventListener("click", function () {
        setPin(c.lat, c.lng, "");
        if (marker) { marker.setOpacity(1); marker.setLatLng([c.lat, c.lng]); }
        if (map) map.setView([c.lat, c.lng], 13);
      });
      chips.appendChild(b);
    });

    gps.addEventListener("click", function () {
      if (!navigator.geolocation) {
        note.textContent = t("المتصفح ده مش بيشارك الموقع. الصق لينك جوجل مابس.", "This browser cannot share a location. Paste a Google Maps link.");
        return;
      }
      note.textContent = t("بجيب موقعك…", "Getting your location…");
      var settled = false;
      var fail = function () {
        if (settled) return;
        settled = true;
        note.textContent = t("مقدرتش أجيب موقعك. الدبوس زي ما هو.", "Could not get your location. The pin stays where it was.");
      };
      var timer = setTimeout(fail, 9000);
      try {
        navigator.geolocation.getCurrentPosition(function (p) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          setPin(p.coords.latitude, p.coords.longitude, "");
          if (marker) { marker.setOpacity(1); marker.setLatLng([p.coords.latitude, p.coords.longitude]); }
          if (map) map.setView([p.coords.latitude, p.coords.longitude], 15);
          note.textContent = t("اتحدد موقعك الحالي", "Your current location is set");
        }, function () { clearTimeout(timer); fail(); }, { timeout: 8000, maximumAge: 30000, enableHighAccuracy: true });
      } catch (e) { clearTimeout(timer); fail(); }
    });

    apply.addEventListener("click", function () {
      var c = parseCoords(input.value);
      if (!c) {
        note.textContent = t("اللينك ده مش فيه إحداثيات. افتحه من جوجل مابس وانسخ اللينك الكامل.", "That link has no coordinates in it. Copy the full Google Maps link.");
        return;
      }
      state.url = input.value.trim();
      setPin(c.lat, c.lng, state.url);
      if (marker) { marker.setOpacity(1); marker.setLatLng([c.lat, c.lng]); }
      if (map) map.setView([c.lat, c.lng], 15);
      note.textContent = t("تم تحديد الموقع من اللينك", "Location taken from the link");
    });

    return new Promise(function (resolve) {
      function done(val) { s.close(); resolve(val); }
      cancel.addEventListener("click", function () { done(null); });
      s.onClose(function () { done(null); });
      ok.addEventListener("click", function () {
        if (!state.lat) {
          note.textContent = t("اختار مكان على الخريطة الأول", "Pick a place on the map first");
          return;
        }
        done({ lat: state.lat, lng: state.lng, url: state.url || "", city: state.city || "" });
      });
    });
  }

  function miniMap(container, opts) {
    if (!container || typeof opts.lat !== "number" || typeof opts.lng !== "number") return function () {};
    style();
    var dead = false;
    var map = null;
    container.textContent = "";
    loadLeaflet().then(function (L) {
      if (dead) return;
      map = L.map(container, {
        zoomControl: false,
        attributionControl: false,
        dragging: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        boxZoom: false,
        keyboard: false,
        touchZoom: false,
      }).setView([opts.lat, opts.lng], 15);
      var tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 });
      tiles.on("tileerror", function () { container.classList.add("is-no-tiles"); });
      tiles.on("load", function () { container.classList.remove("is-no-tiles"); });
      tiles.addTo(map);
      L.marker([opts.lat, opts.lng], { icon: pinIcon(L), interactive: false }).addTo(map);
      setTimeout(function () { if (map) map.invalidateSize(); }, 80);
    }).catch(function () {
      container.classList.add("is-no-tiles");
      container.textContent = opts.lang === "en" ? "The map could not load" : "الخريطة مش راضية تحمّل";
    });
    return function () {
      dead = true;
      if (map) { map.remove(); map = null; }
    };
  }

  function openViewer(opts) {
    opts = opts || {};
    var lang = opts.lang === "en" ? "en" : "ar";
    var t = function (ar, en) { return lang === "en" ? en : ar; };
    var canvas = el("div", "arx-map-canvas");
    var foot = el("div", "arx-map-pin-row");
    var dirs = el("a", "arx-map-btn", t("الاتجاهات", "Directions"));
    dirs.href = opts.lat
      ? "https://www.google.com/maps/dir/?api=1&destination=" + opts.lat + "," + opts.lng
      : opts.url || "#";
    dirs.target = "_blank";
    dirs.rel = "noopener";
    foot.appendChild(dirs);
    var s = sheet(opts.title || t("الموقع على الخريطة", "Location on the map"), [canvas, foot]);
    var loading = el("div", "arx-map-loading", t("بنجهز الخريطة…", "Preparing the map…"));
    canvas.appendChild(loading);
    loadLeaflet().then(function (L) {
      var map = L.map(canvas).setView([opts.lat, opts.lng], 15);
      var tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" });
      tiles.on("tileerror", function () { canvas.classList.add("is-no-tiles"); });
      tiles.on("load", function () { canvas.classList.remove("is-no-tiles"); });
      tiles.addTo(map);
      L.marker([opts.lat, opts.lng], { icon: pinIcon(L) }).addTo(map);
      if (loading.parentNode) loading.parentNode.removeChild(loading);
      setTimeout(function () { map.invalidateSize(); }, 60);
    }).catch(function () {
      canvas.classList.add("is-no-tiles");
      loading.textContent = t("الخريطة مش راضية تفتح هنا. الاتجاهات تحت بتشتغل.", "The map could not open here. Directions below still work.");
      loading.classList.add("is-err");
    });
    s.onClose(function () { s.close(); });
    return s;
  }


  function choiceSheet(opts) {
    var body = [];
    var list = el("div", "arx-choice-list");
    (opts.options || []).forEach(function (o) {
      var b = el("button", "arx-choice" + (o.on ? " is-on" : ""), o.label);
      b.type = "button";
      b.addEventListener("click", function () {
        s.close();
        o.onClick && o.onClick();
      });
      list.appendChild(b);
    });
    body.push(list);
    var s = sheet(opts.title || "", body);
    s.onClose(function () { s.close(); });
  }

  function passwordSheet(lang) {
    var en = lang === "en";
    var a = el("input", "arx-map-input");
    a.type = "password";
    a.placeholder = en ? "New password" : "كلمة السر الجديدة";
    a.setAttribute("autocomplete", "new-password");
    var b = el("input", "arx-map-input");
    b.type = "password";
    b.placeholder = en ? "Repeat the password" : "أعد كتابة كلمة السر";
    b.setAttribute("autocomplete", "new-password");
    var note = el("p", "arx-map-note", en ? "At least 6 characters." : "٦ حروف على الأقل.");
    var foot = el("div", "arx-map-pin-row");
    var save = el("button", "arx-map-btn", en ? "Save" : "حفظ");
    save.type = "button";
    foot.appendChild(save);
    var s = sheet(en ? "Password" : "كلمة السر", [a, b, note, foot]);
    s.onClose(function () { s.close(); });
    save.addEventListener("click", function () {
      var v = a.value || "";
      if (v.length < 6) { note.textContent = en ? "Too short." : "قصيرة أوي."; return; }
      if (v !== b.value) { note.textContent = en ? "The two do not match." : "الكلمتين مش زي بعض."; return; }
      save.disabled = true;
      (window.arxChangePassword ? window.arxChangePassword(v) : Promise.reject(new Error("no auth")))
        .then(function () {
          note.textContent = en ? "Password changed." : "اتغيرت كلمة السر.";
          setTimeout(function () { s.close(); }, 900);
        })
        .catch(function (e) {
          save.disabled = false;
          note.textContent = (e && e.message) || (en ? "Could not change it." : "مقدرتش أغيرها.");
        });
    });
  }

  loadLeaflet().catch(function () {});
  window.arxMapCities = CITIES;
  window.arxMapParse = parseCoords;
  window.arxMapPick = openPicker;
  window.arxMapView = openViewer;
  window.arxMiniMap = miniMap;
  window.arxChoice = choiceSheet;
  window.arxPassword = passwordSheet;
})();
