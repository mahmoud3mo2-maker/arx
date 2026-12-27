/* Phone build: the conversation behind a thread is a real thread.
   The app opens a stub with one canned line, so on the phone build this renders the
   thread from the same shared demo data the desktop chat uses: the same messages,
   the same property card, the same copy in English and Arabic. */
(function () {
  var MAX = 900;

  function lang() {
    return document.documentElement.getAttribute("data-lang") === "ar" ? "ar" : "en";
  }
  function t(v) {
    if (v && typeof v === "object") return v[lang()] || v.en;
    return v || "";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var root = null;
  var host = null;
  var backBtn = null;
  var openName = "";
  var lastLang = "";

  /* This shim was written when the chat was demo-only: it took over the phone
     screen and drew the seeded threads. Real conversations now come from the
     database, and taking the screen over for them left an empty black overlay
     on top of the live chat. So it only runs while the app is in demo mode. */
  function liveMode() {
    try {
      var v = JSON.parse(localStorage.getItem("arx.session") || "null");
      return !!(v && v.access_token);
    } catch (e) { return false; }
  }

  function data() {
    return window.ARX_CHAT || { threads: [], card: {} };
  }

  function pickThread() {
    var threads = data().threads || [];
    if (!threads.length) return null;
    var name = String(openName || "").toLowerCase();
    for (var i = 0; i < threads.length; i++) {
      var n = threads[i].name;
      if (n && (String(n.en).toLowerCase() === name || String(n.ar) === openName)) return threads[i];
    }
    /* a conversation opened from a listing has no seeded thread of its own:
       build one from that listing instead of borrowing another listing's words */
    var st = null;
    try { st = JSON.parse(localStorage.getItem("arx.store") || "{}"); } catch (e) { st = null; }
    var chats = (st && st.chats) || [];
    var ch = null;
    for (var j = 0; j < chats.length; j++) if (chats[j] && chats[j].id === (st && st.activeChat)) { ch = chats[j]; break; }
    if (!ch || !ch.postId) return null;
    var L = null;
    (window.ARX_LISTINGS || []).forEach(function (x) { if (x && x.id === ch.postId) L = x; });
    if (!L) return null;
    var ar = lang() === "ar";
    var place = [(L.area || ""), (L.city || "")].filter(Boolean).join("، ");
    var money = window.ARX_MONEY ? window.ARX_MONEY(Number(L.price) || 0, L.country || "EG", lang(), L.deal) : String(L.price);
    var t = {
      id: ch.id,
      name: ch.name || { en: "Seller", ar: "البائع" },
      initials: ch.initials || { en: "", ar: "" },
      tint: ch.tint || "#4a4a4a",
      verified: !!ch.verified,
      messages: [
        { me: false, time: "", text: { en: "Hello, " + (L.title || "") + " is still available. Would you like to see it?", ar: "أهلاً، " + (L.title || "") + " لسه متاحة. تحب نحدد معاينة؟" } },
        { me: false, card: true }
      ]
    };
    t.__card = { title: { en: L.title || "", ar: L.title || "" }, meta: { en: place, ar: place }, price: { en: money, ar: money }, photo: (L.photos && L.photos[0]) || "" };
    return t;
  }

  function threadHTML(th, card) {
    var ar = lang() === "ar";
    var msgs = (th.messages || []).map(function (m) {
      if (m.card) {
        return (
          '<div class="arx-mmsg is-them"><div class="arx-mcard">' +
          '<img src="' + esc(card.photo || "./assets/apt-furnished-TZHE3KW3.jpg") + '" alt="" loading="lazy" decoding="async" />' +
          '<b>' + esc(t(card.title)) + "</b><span>" + esc(t(card.meta)) + "</span>" +
          "<strong>" + esc(t(card.price)) + "</strong></div></div>"
        );
      }
      return (
        '<div class="arx-mmsg ' + (m.me ? "is-me" : "is-them") + '"><div class="arx-mbubble">' +
        esc(t(m.text)) + "<time>" + esc(m.time) + "</time></div></div>"
      );
    }).join("");

    return (
      '<header class="arx-mhead">' +
      '<button type="button" class="arx-mback" aria-label="' + (ar ? "رجوع" : "Back") + '">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<span class="arx-mav" style="background:' + th.tint + '">' + esc(t(th.initials)) + "</span>" +
      '<span class="arx-mwho"><b>' + esc(t(th.name)) + "</b><i>" + (ar ? "متاح الآن" : "Online now") + "</i></span>" +
      "</header>" +
      '<div class="arx-mmsgs"><div class="arx-mday">' + (ar ? (curCountry() === "EG" ? "النهاردة" : "اليوم") : "Today") + "</div>" + msgs + "</div>" +
      '<form class="arx-mcomposer"><input type="text" placeholder="' + (ar ? "اكتب رسالة" : "Write a message") + '" aria-label="' + (ar ? "رسالة" : "Message") + '" />' +
      '<button type="submit" aria-label="' + (ar ? "إرسال" : "Send") + '">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-2.5-6.5L4 12z"/></svg></button></form>'
    );
  }

  function wire(box, th) {
    var back = box.querySelector(".arx-mback");
    if (back) back.addEventListener("click", function () {
      if (backBtn) backBtn.click(); else window.history.back();
    });

    var scroller = box.querySelector(".arx-mmsgs");
    if (scroller) scroller.scrollTop = scroller.scrollHeight;

    var form = box.querySelector(".arx-mcomposer");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input");
      var v = String(input.value || "").trim();
      if (!v) return;
      th.messages.push({ me: true, time: "now", text: { en: v, ar: v } });
      if (th.__fromList) renderThread(th); else render();
      var f = box.querySelector(".arx-mcomposer input");
      if (f) f.focus();
    });
  }


  function render() {
    if (!root) return;
    var th = pickThread();
    if (!th) return;
    var card = th.__card || data().card || {};
    root.setAttribute("dir", lang() === "ar" ? "rtl" : "ltr");
    root.innerHTML = threadHTML(th, card);
    wire(root, th);
  }

  /* --- the inbox itself: the phone lists the same conversations the laptop does,
     so the Messages tab is not empty on a phone while the desktop has five --- */
  var listRoot = null, listHost = null, threadRoot = null, openThreadId = null;
  var lastCountry = "";

  function curCountry() {
    try { return localStorage.getItem("arx.country") || "EG"; } catch (e) { return "EG"; }
  }
  function countryName(code) {
    var c = window.ARX_COUNTRY ? window.ARX_COUNTRY(code) : null;
    if (!c) return code;
    return lang() === "ar" ? c.name.ar : c.name.en;
  }

  function findListScreen() {
    var titles = document.querySelectorAll(".bn-screen-title");
    for (var i = 0; i < titles.length; i++) {
      var txt = String(titles[i].textContent || "").trim();
      if (txt === "Messages" || txt === "الرسائل" || txt === "الرسايل") {
        var scr = titles[i].closest(".bn-screen");
        if (scr && !scr.closest(".bn-chat")) return scr;
      }
    }
    return null;
  }

  function lastLine(x) {
    var ms = x.messages || [];
    for (var i = ms.length - 1; i >= 0; i--) {
      if (ms[i].card) return t((x.__card && x.__card.title) || (data().card || {}).title);
      if (ms[i].text) return t(ms[i].text);
    }
    return "";
  }

  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(+d); });
  }

  function renderList() {
    if (!listRoot) return;
    var ar = lang() === "ar";
    var ths = (data().threads || []).slice();
    var rows = ths.map(function (x) {
      var un = window.arxIsUnread ? window.arxIsUnread(x.id) : !!x.unread;
      return '<li><button type="button" class="arx-mrow' + (x.id === openThreadId ? " is-active" : "") + '" data-thread="' + esc(x.id) + '">' +
        '<span class="arx-mav" style="background:' + esc(x.tint || "#4a4a4a") + '">' + esc(t(x.initials)) + "</span>" +
        '<span class="arx-mrowbody"><b>' + esc(t(x.name)) + "</b><i>" + esc(lastLine(x)) + "</i></span>" +
        '<span class="arx-mrowend"><em>' + esc(t(x.time)) + "</em>" +
        (un ? '<span class="arx-chat-unread">' + (ar ? arNum(x.unread || 1) : (x.unread || 1)) + "</span>" : "") + "</span></button></li>";
    }).join("");
    listRoot.setAttribute("dir", ar ? "rtl" : "ltr");
    var cc = curCountry();
    listRoot.innerHTML =
      '<div class="arx-mlisthead"><h1>' + (ar ? "الرسائل" : "Messages") + "</h1>" +
      '<p class="arx-mlist-country">' +
      esc(ar ? "المحادثات في " + countryName(cc) : "Conversations in " + countryName(cc)) + "</p>" +
      '<div class="arx-chat-search"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      "<span>" + (ar ? "ابحث في الرسائل" : "Search messages") + "</span></div></div>" +
      (rows ? '<ul class="arx-mrows">' + rows + "</ul>"
            : '<p class="arx-mlistempty">' + (ar ? "لسه مفيش محادثات. افتح إعلان واضغط «تواصل الآن»." : "No conversations yet. Open a listing and tap Contact.") + "</p>");
    var ul = listRoot.querySelector(".arx-mrows");
    if (ul) ul.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-thread]");
      if (!btn) return;
      var id = btn.getAttribute("data-thread");
      var th = null;
      (data().threads || []).forEach(function (x) { if (x.id === id) th = x; });
      if (!th) return;
      openThreadId = id;
      if (window.arxMarkRead) window.arxMarkRead(id);
      th.__fromList = true;
      renderThread(th);
      renderList();
    });
  }

  function renderThread(th) {
    if (!threadRoot) {
      threadRoot = document.createElement("div");
      threadRoot.className = "arx-mchat arx-mthread";
      document.body.appendChild(threadRoot);
    }
    var card = th.__card || data().card || {};
    threadRoot.setAttribute("dir", lang() === "ar" ? "rtl" : "ltr");
    threadRoot.innerHTML = threadHTML(th, card);
    wire(threadRoot, th);
  }

  function closeThread() {
    openThreadId = null;
    if (threadRoot && threadRoot.parentNode) threadRoot.parentNode.removeChild(threadRoot);
    threadRoot = null;
    renderList();
  }

  function unmountList() {
    if (listRoot && listRoot.parentNode) listRoot.parentNode.removeChild(listRoot);
    if (threadRoot && threadRoot.parentNode) threadRoot.parentNode.removeChild(threadRoot);
    if (listHost) listHost.classList.remove("arx-mlist-hidden");
    listRoot = null; threadRoot = null; listHost = null; openThreadId = null;
  }

  function emptyMode() {
    try { return /(?:^|[?&])arx-empty=1/.test(location.search); } catch (e) { return false; }
  }

  function syncList() {
    if (liveMode()) { unmountList(); return; }
    if (window.innerWidth >= MAX || emptyMode()) {
      if (emptyMode()) {
        var es = findListScreen();
        if (es) es.classList.add("arx-chat-empty");
      }
      unmountList(); return;
    }
    var scr = findListScreen();
    if (!scr) { unmountList(); return; }
    if (scr !== listHost) {
      unmountList();
      lastCountry = curCountry();
      listHost = scr;
      listHost.classList.add("arx-mlist-hidden");
      listRoot = document.createElement("div");
      listRoot.className = "arx-mlist";
      document.body.appendChild(listRoot);
      renderList();
      return;
    }
    if (!listRoot) { listRoot = document.createElement("div"); listRoot.className = "arx-mlist"; document.body.appendChild(listRoot); lastCountry = curCountry(); renderList(); return; }
    /* the inbox is scoped to the country in the switcher: switching country
       swaps the threads instead of leaving another country's brokers listed */
    if (lastCountry !== curCountry()) {
      lastCountry = curCountry();
      openThreadId = null;
      if (threadRoot && threadRoot.parentNode) { threadRoot.parentNode.removeChild(threadRoot); threadRoot = null; }
      renderList();
      return;
    }
    if (lastLang !== lang()) { lastLang = lang(); renderList(); if (threadRoot) { var th = null; (data().threads || []).forEach(function (x) { if (x.id === openThreadId) th = x; }); if (th) renderThread(th); } }
  }

  function unmount() {
    if (root && root.parentNode) root.parentNode.removeChild(root);
    root = null;
    if (host) host.classList.remove("arx-mchat-hidden");
    host = null;
    backBtn = null;
    openName = "";
  }

  function sync() {
    if (liveMode()) { unmount(); return; }
    try { syncList(); } catch (e) {}
    if (window.innerWidth >= MAX) { unmount(); return; }
    var chat = document.querySelector(".bn-chat");
    if (!chat) { unmount(); return; }
    if (chat !== host) {
      unmount();
      host = chat;
      openName = String((chat.querySelector(".bn-chat-head") || {}).innerText || "").split("\n")[0].trim();
      backBtn = chat.querySelector(".bn-chat-head button") || null;
      host.classList.add("arx-mchat-hidden");
      root = document.createElement("div");
      root.className = "arx-mchat";
      document.body.appendChild(root);
      render();
      return;
    }
    if (!root) { root = document.createElement("div"); root.className = "arx-mchat"; document.body.appendChild(root); render(); return; }
    if (lastLang !== lang()) { lastLang = lang(); render(); }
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
