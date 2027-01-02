/* Unread badge for the Messages tab.
   The app counted unread only from live conversations, which are always empty in
   this demo, so the badge could never appear. Count the conversations the build
   actually lists (the shared demo threads), remember what has been opened, and
   paint the same number on the phone tab and the desktop rail. Opening a thread
   clears it. */
(function () {
  var KEY = "arx.read";

  function readSet() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function save(a) {
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
  }
  function threads() {
    return (window.ARX_CHAT && window.ARX_CHAT.threads) || [];
  }
  function signedIn() {
    try {
      var v = JSON.parse(localStorage.getItem("arx.session") || "null");
      return !!(v && v.access_token);
    } catch (e) { return false; }
  }
  function unread() {
    /* signed in, the number is the one the app's own conversation list carries;
       signed out it is the demo threads this build lists */
    if (signedIn()) return Number(window.ARX_APP_UNREAD || 0) || 0;
    var r = readSet(), n = 0;
    threads().forEach(function (t) {
      if (t && t.unread && r.indexOf(t.id) < 0) n += t.unread;
    });
    return n;
  }
  window.arxUnread = unread;
  window.arxIsUnread = function (id) {
    if (!id) return false;
    var r = readSet(), hit = false;
    threads().forEach(function (t) { if (t.id === id && t.unread) hit = true; });
    return hit && r.indexOf(id) < 0;
  };
  window.arxMarkRead = function (id) {
    if (!id) return;
    var r = readSet();
    if (r.indexOf(id) < 0) { r.push(id); save(r); }
    paint();
  };

  function tabHost() {
    var tabs = document.querySelectorAll(".bn-tab");
    for (var i = 0; i < tabs.length; i++) {
      var l = tabs[i].getAttribute("aria-label") || "";
      if (/الرسائل|Messages/.test(l)) return tabs[i].querySelector(".bn-tab-badge-wrap") || tabs[i];
    }
    return null;
  }
  function railHost() {
    var els = document.querySelectorAll("a,button,[role='button'],li");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest(".bn-tab") || el.closest(".arx-chat") || el.closest(".arx-mlist")) continue;
      var txt = String(el.textContent || "").trim();
      var aria = el.getAttribute("aria-label") || "";
      /* the rail item may carry an icon or a count of its own, so match on the
         label rather than on an exact string */
      if (/^(الرسائل|Messages)(\s|$)/.test(txt) || /^(الرسائل|Messages)(\s|$)/.test(aria)) {
        var r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) return el;
      }
    }
    return null;
  }

  function paintOne(host, n) {
    if (!host) return;
    var b = host.querySelector(".arx-unread-badge");
    if (n > 0) {
      if (!b) {
        b = document.createElement("span");
        b.className = "bn-badge bn-badge-pop arx-unread-badge";
        host.appendChild(b);
      }
      /* the build counts in Arabic-Indic digits everywhere else, so the badge
         does too instead of dropping a Western numeral into an Arabic rail */
      var txt = n > 99 ? "٩٩+" : String(n).replace(/[0-9]/g, function (d) {
        return "٠١٢٣٤٥٦٧٨٩".charAt(+d);
      });
      if (b.textContent !== txt) b.textContent = txt;
    } else if (b && b.parentNode) {
      b.parentNode.removeChild(b);
    }
  }

  function paint() {
    var n = unread();
    paintOne(tabHost(), n);
    paintOne(railHost(), n);
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; try { paint(); } catch (e) {} });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule, { once: true });
  else schedule();
  try {
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["data-lang", "class"]
    });
  } catch (e) {}
  window.addEventListener("resize", schedule);
  window.addEventListener("storage", schedule);
  setInterval(schedule, 1500);
})();
