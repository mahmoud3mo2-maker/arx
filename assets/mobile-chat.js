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

  function render() {
    if (!root) return;
    var th = pickThread();
    if (!th) return;
    var card = th.__card || data().card || {};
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

    root.setAttribute("dir", ar ? "rtl" : "ltr");
    root.innerHTML =
      '<header class="arx-mhead">' +
      '<button type="button" class="arx-mback" aria-label="' + (ar ? "رجوع" : "Back") + '">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<span class="arx-mav" style="background:' + th.tint + '">' + esc(t(th.initials)) + "</span>" +
      '<span class="arx-mwho"><b>' + esc(t(th.name)) + "</b><i>" + (ar ? "متاح الآن" : "Online now") + "</i></span>" +
      "</header>" +
      '<div class="arx-mmsgs"><div class="arx-mday">' + (ar ? "النهاردة" : "Today") + "</div>" + msgs + "</div>" +
      '<form class="arx-mcomposer"><input type="text" placeholder="' + (ar ? "اكتب رسالة" : "Write a message") + '" aria-label="' + (ar ? "رسالة" : "Message") + '" />' +
      '<button type="submit" aria-label="' + (ar ? "إرسال" : "Send") + '">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-2.5-6.5L4 12z"/></svg></button></form>';

    var back = root.querySelector(".arx-mback");
    if (back) back.addEventListener("click", function () {
      if (backBtn) backBtn.click(); else window.history.back();
    });

    var box = root.querySelector(".arx-mmsgs");
    if (box) box.scrollTop = box.scrollHeight;

    var form = root.querySelector(".arx-mcomposer");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input");
      var v = String(input.value || "").trim();
      if (!v) return;
      th.messages.push({ me: true, time: "now", text: { en: v, ar: v } });
      render();
      var f = root.querySelector(".arx-mcomposer input");
      if (f) f.focus();
    });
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
