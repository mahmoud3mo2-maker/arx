/* Desktop chat: on a laptop the Messages tab becomes a real two-pane conversation
   (thread list + open thread + composer) instead of the phone list screen.
   Phone layouts are untouched: everything here only mounts at 900px and up. */
(function () {
  var MIN = 900;
  var PHOTO = "./assets/apt-furnished-TZHE3KW3.jpg";

  function lang() {
    return document.documentElement.getAttribute("data-lang") === "ar" ? "ar" : "en";
  }
  function t(v) {
    if (v && typeof v === "object") return v[lang()] || v.en;
    return v || "";
  }

  var THREADS = [];
  /* the inbox follows the country switcher: re-read the set for the current
     country on every render instead of freezing the one loaded at boot */
  var lastCountry = "";
  var switched = false;
  var suppressLive = false;
  function refreshData() {
    var d = window.ARX_CHAT || {};
    var c = "";
    try { c = localStorage.getItem("arx.country") || "EG"; } catch (e) { c = "EG"; }
    THREADS = d.threads || [];
    CARD = d.card || {};
    if (c !== lastCountry) {
      lastCountry = c;
      /* a country switch opens that country's first conversation; the chat a
         listing left open belongs to the country it came from */
      openId = (THREADS[0] || {}).id || openId;
      switched = true;
    }
  }

  /* audit sessions ask for a fresh account: no seeded conversations, the app's
     own empty state instead. Normal visits are untouched. */
  function emptyMode() {
    try { return /(?:^|[?&])arx-empty=1/.test(location.search); } catch (e) { return false; }
  }

  /* the tab badge counts what the app itself counts; a row may only show an
     unread pill when that same count is above zero, or the two disagree */
  function appUnread() {
    var b = document.querySelector('.bn-tab-badge-wrap .bn-badge');
    if (!b) return 0;
    var n = parseInt(String(b.textContent || '').replace(/[^0-9]/g, ''), 10);
    return isNaN(n) ? 0 : n;
  }

  var CARD = (window.ARX_CHAT || {}).card || {};

  var openId = "nour";
  var root = null;
  var host = null;
  var bound = {};

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function findScreen() {
    var titles = document.querySelectorAll(".bn-screen-title");
    for (var i = 0; i < titles.length; i++) {
      var txt = String(titles[i].textContent || "").trim();
      if (txt === "Messages" || txt === "الرسائل" || txt === "الرسايل") {
        return titles[i].closest(".bn-screen");
      }
    }
    /* a conversation opened from a listing is its own screen, titled with the
       seller's name: it gets the same two-pane treatment */
    var chatBody = document.querySelector(".bn-chat .bn-messages, .bn-chat-body, .bn-chat-screen, .bn-thread");
    if (chatBody) {
      var scr = chatBody.closest(".bn-screen");
      if (scr) return scr;
    }
    return null;
  }

  /* a conversation opened from a listing has no seeded thread: build it from that
     listing, so the desktop pane shows the same flat the phone does */
  function curCountry() {
    try { return localStorage.getItem("arx.country") || "EG"; } catch (e) { return "EG"; }
  }

  function storeChat() {
    var st = null;
    try { st = JSON.parse(localStorage.getItem("arx.store") || "{}"); } catch (e) { return null; }
    var chats = st.chats || [];
    var act = st.activeChat;
    for (var i = 0; i < chats.length; i++) if (chats[i] && chats[i].id === act) return chats[i];
    return null;
  }
  /* the app rounds a price to «٢٫٥ مليون»; the card must print the listing's
     own figure, the same one the phone build prints */
  function exactMoney(n, code) {
    var ar = lang() === "ar";
    var unit = code === "AE" ? (ar ? "د.إ" : "AED") : code === "SA" ? (ar ? "ر.س" : "SAR") : (ar ? "ج.م" : "EGP");
    var grouped = String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    if (ar) {
      var digits = "٠١٢٣٤٥٦٧٨٩";
      grouped = grouped.replace(/[0-9]/g, function (d) { return digits.charAt(+d); }).replace(/,/g, "٬");
      return grouped + " " + unit;
    }
    return unit + " " + grouped;
  }

  function synthThread(ch) {
    if (!ch || !ch.postId) return null;
    var L = null;
    (window.ARX_LISTINGS || []).forEach(function (x) { if (x && x.id === ch.postId) L = x; });
    if (!L) return null;
    var place = [(L.area || ""), (L.city || "")].filter(Boolean).join("، ");
    var money = exactMoney(Number(L.price) || 0, L.country || "EG");
    var th = {
      id: ch.id,
      name: ch.name || { en: "Seller", ar: "البائع" },
      initials: ch.initials || { en: "", ar: "" },
      tint: ch.tint || "#4a4a4a",
      role: { en: "Seller", ar: "البائع" },
      time: { en: "Just now", ar: "الآن" },
      unread: 0,
      messages: [
        { me: false, time: "", text: { en: "Hello, " + (L.title || "") + " is still available. Would you like to see it?", ar: "أهلاً، " + (L.title || "") + " لسه متاحة. تحب نحدد معاينة؟" } },
        { me: false, card: true }
      ]
    };
    th.__card = {
      title: { en: L.title || "", ar: L.title || "" },
      meta: { en: place, ar: place },
      note: { en: "", ar: "" },
      price: { en: money, ar: money },
      photo: (L.photos && L.photos[0]) || ""
    };
    return th;
  }

  function threadById(id) {
    for (var i = 0; i < THREADS.length; i++) if (THREADS[i].id === id) return THREADS[i];
    var ch = storeChat();
    var made = synthThread(ch && ch.id === id ? ch : null);
    if (made) return made;
    return THREADS[0];
  }

  function lastLine(th) {
    var m = th.messages[th.messages.length - 1];
    if (m.card) return t((th.__card && th.__card.title) || CARD.title);
    return t(m.text);
  }

  function render() {
    if (!root) return;
    refreshData();
    var live = storeChat();
    if (switched) { switched = false; suppressLive = true; }
    /* after a country switch the pane stays on that country's first thread until
       a listing chat is actually opened (its own screen appears) */
    if (suppressLive && document.querySelector(".bn-chat")) suppressLive = false;
    if (suppressLive) live = null;
    /* a chat about another country's listing is not this country's inbox: the
       app leaves one open from whatever listing was tapped last */
    if (live && live.postId) {
      var lc = "EG";
      (window.ARX_LISTINGS || []).forEach(function (x) { if (x && x.id === live.postId) lc = x.country || "EG"; });
      if (lc !== curCountry()) live = null;
    }
    if (live && live.postId && live.id !== openId) {
      var seeded = false;
      for (var si = 0; si < THREADS.length; si++) if (THREADS[si].id === live.id) seeded = true;
      if (!seeded) openId = live.id;
    }
    var th = threadById(openId);
    var ar = lang() === "ar";
    var unreadOn = appUnread() > 0;
    /* the rail is the country's thread list, five rows, the same five the phone
       shows; a conversation opened from a listing lives in the pane only */
    var listThreads = THREADS.slice();
    var rows = listThreads.map(function (x) {
      return (
        '<li><button type="button" class="arx-chat-row' + (x.id === openId ? " is-active" : "") + '" data-thread="' + x.id + '">' +
        '<span class="arx-chat-av" style="background:' + x.tint + '">' + esc(t(x.initials)) + "</span>" +
        '<span class="arx-chat-rowbody"><b>' + esc(t(x.name)) + "</b><i>" + esc(lastLine(x)) + "</i></span>" +
        '<span class="arx-chat-rowend"><em>' + esc(t(x.time)) + "</em>" +
        (x.unread && unreadOn ? '<span class="arx-chat-unread">' + (ar ? String(x.unread).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(+d); }) : x.unread) + "</span>" : "") +
        "</span></button></li>"
      );
    }).join("");

    var msgs = th.messages.map(function (m) {
      if (m.card) {
        return (
          '<div class="arx-msg is-them"><div class="arx-card">' +
          '<img src="' + esc((th.__card && th.__card.photo) || PHOTO) + '" alt="" loading="lazy" decoding="async" />' +
          '<div class="arx-card-body"><b>' + esc(t((th.__card && th.__card.title) || CARD.title)) + "</b><span>" + esc(t((th.__card && th.__card.meta) || CARD.meta)) + "</span>" +
          "<span>" + esc(t((th.__card && th.__card.note) || CARD.note)) + "</span><strong>" + esc(t((th.__card && th.__card.price) || CARD.price)) + "</strong></div>" +
          '<span class="arx-card-cta">' + esc(t(CARD.cta)) + "</span></div></div>"
        );
      }
      return (
        '<div class="arx-msg ' + (m.me ? "is-me" : "is-them") + '">' +
        '<div class="arx-bubble">' + esc(t(m.text)) + '<time>' + esc(m.time) + "</time></div></div>"
      );
    }).join("");

    root.setAttribute("dir", ar ? "rtl" : "ltr");
    root.innerHTML =
      '<aside class="arx-chat-list">' +
      '<div class="arx-chat-listhead"><h1 class="arx-chat-title">' + (ar ? "الرسائل" : "Messages") + "</h1>" +
      '<div class="arx-chat-search"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      "<span>" + (ar ? "ابحث في الرسائل" : "Search messages") + "</span></div></div>" +
      '<ul class="arx-chat-rows">' + rows + "</ul></aside>" +
      '<section class="arx-chat-thread">' +
      '<header class="arx-chat-head">' +
      '<span class="arx-chat-av" style="background:' + th.tint + '">' + esc(t(th.initials)) + "</span>" +
      '<span class="arx-chat-headbody"><b>' + esc(t(th.name)) + "</b><i>" + esc(t(th.role)) + "</i></span>" +
      '<button type="button" class="arx-chat-ghost">' + (ar ? "عرض الإعلان" : "View listing") + "</button>" +
      "</header>" +
      '<div class="arx-chat-msgs">' + msgs + "</div>" +
      '<form class="arx-chat-composer"><input type="text" placeholder="' + (ar ? "اكتب رسالة…" : "Write a message…") + '" aria-label="' + (ar ? "رسالة" : "Message") + '" />' +
      "<button type=\"submit\">" + (ar ? "إرسال" : "Send") + "</button></form>" +
      "</section>";

    var box = root.querySelector(".arx-chat-msgs");
    if (box) box.scrollTop = box.scrollHeight;

    var list = root.querySelector(".arx-chat-rows");
    if (list) {
      list.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-thread]");
        if (!btn) return;
        openId = btn.getAttribute("data-thread");
        if (window.arxMarkRead) window.arxMarkRead(openId);
        render();
      });
    }
    var form = root.querySelector(".arx-chat-composer");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = form.querySelector("input");
        var v = String(input.value || "").trim();
        if (!v) return;
        th.messages.push({ me: true, time: "now", text: { en: v, ar: v } });
        render();
        var f = root.querySelector(".arx-chat-composer input");
        if (f) f.focus();
      });
    }
  }

  function unmount() {
    if (root && root.parentNode) root.parentNode.removeChild(root);
    root = null;
    if (host) host.classList.remove("arx-chat-screen");
    host = null;
  }

  var paintedCountry = "";
  function sync() {
    /* switching country in the header must repaint the pane, not leave the
       previous country's list and card on screen */
    if (paintedCountry !== curCountry()) {
      paintedCountry = curCountry();
      if (root) { try { render(); } catch (e) {} }
    }
    if (window.innerWidth < MIN || emptyMode()) {
      if (emptyMode()) {
        var es = findScreen();
        if (es) es.classList.add('arx-chat-empty');
      }
      unmount(); return;
    }
    var screen = findScreen();
    if (!screen) { unmount(); return; }
    if (screen !== host) {
      unmount();
      host = screen;
      host.classList.add("arx-chat-screen");
      root = document.createElement("div");
      root.className = "arx-chat";
      (host.parentNode || document.querySelector(".bn-view") || document.body).appendChild(root);
      render();
      return;
    }
    if (!root) { sync(); return; }
    if (!bound.lang || bound.lang !== lang()) { bound.lang = lang(); render(); }
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; try { sync(); } catch (e) {} });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schedule, { once: true });
  } else { schedule(); }
  try {
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["data-lang", "class"]
    });
  } catch (e) {}
  window.addEventListener("resize", schedule);
})();
