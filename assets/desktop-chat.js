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

  var THREADS = [
    {
      id: "nour",
      name: { en: "Nour Real Estate", ar: "نور للعقارات" },
      initials: { en: "NR", ar: "ن ع" },
      tint: "#4a4a4a",
      verified: true,
      role: { en: "Broker · Sheikh Zayed", ar: "وسيط عقاري · الشيخ زايد" },
      time: { en: "Just now", ar: "الآن" },
      unread: 0,
      messages: [
        { me: false, time: "10:02", text: { en: "Good morning! The flat in Sheikh Zayed you asked about is still available.", ar: "صباح الخير! الشقة في الشيخ زايد اللي سألت عليها لسه متاحة." } },
        { me: true, time: "10:05", text: { en: "Morning. Is it the one with the open kitchen?", ar: "صباح الخير. هي اللي فيها المطبخ الأمريكي؟" } },
        { me: false, time: "10:06", text: { en: "Yes, the one in the video. 140 m², third floor, lift, handed over fully finished.", ar: "أيوه، اللي في الفيديو. ١٤٠ متر، الدور التالت، باسنسير، وبتسليم كامل التشطيب." } },
        { me: true, time: "10:09", text: { en: "What is the price now, and is there room to negotiate?", ar: "السعر كام دلوقتي، وفي مجال للتفاوض؟" } },
        { me: false, time: "10:11", text: { en: "6.2 million, and the owner will look at a serious offer.", ar: "٦٫٢ مليون، والمالك بيسمع في العرض الجدي." } },
        { me: false, time: "10:11", card: true },
        { me: false, time: "10:12", text: { en: "I can take you there tomorrow at five, or Saturday morning.", ar: "أقدر آخدك هناك بكرة الساعة خمسة، أو السبت الصبح." } },
        { me: true, time: "10:14", text: { en: "Saturday morning works. Ten o'clock?", ar: "السبت الصبح مناسب. عشرة؟" } }
      ]
    },
    {
      id: "hassan",
      name: { en: "Hassan Abdel Rahman", ar: "حسن عبد الرحمن" },
      initials: { en: "HA", ar: "ح ع" },
      tint: "#6a6a6a",
      verified: true,
      role: { en: "Finishing works · 6th of October", ar: "تشطيبات · ٦ أكتوبر" },
      time: { en: "Yesterday", ar: "أمبارح" },
      unread: 0,
      messages: [
        { me: false, time: "18:40", text: { en: "Fine. 350 a metre including skirting. I can start next week.", ar: "تمام. ٣٥٠ في المتر شامل الوزرة. أقدر أبدأ الأسبوع الجاي." } },
        { me: true, time: "18:52", text: { en: "Send me the quote in writing and I will confirm the start date.", ar: "ابعتلي العرض مكتوب وأنا أأكد ميعاد البداية." } },
        { me: false, time: "19:05", text: { en: "On its way tonight.", ar: "هيوصلك بالليل." } }
      ]
    },
    {
      id: "ahmed",
      name: { en: "Ahmed Samir", ar: "أحمد سمير" },
      initials: { en: "AS", ar: "أ س" },
      tint: "#3f3f3f",
      verified: false,
      role: { en: "Owner · Maadi", ar: "مالك · المعادي" },
      time: { en: "10:12", ar: "١٠:١٢" },
      unread: 2,
      messages: [
        { me: false, time: "09:58", text: { en: "One more photo of the flat, the entrance this time.", ar: "صورة كمان للشقة، المدخل المرة دي." } },
        { me: true, time: "10:10", text: { en: "Got it. The entrance looks better than the listing photos.", ar: "وصلت. المدخل أحلى من صور الإعلان." } },
        { me: false, time: "10:12", text: { en: "I will be there until six if you want to see it today.", ar: "هكون موجود لحد ستة لو عايز تشوفها النهاردة." } }
      ]
    },
    {
      id: "banna",
      name: { en: "El-Banna Contracting", ar: "البنا للمقاولات" },
      initials: { en: "EB", ar: "ب م" },
      tint: "#4f4f4f",
      verified: true,
      role: { en: "Contractor · New Capital", ar: "مقاول · العاصمة الإدارية" },
      time: { en: "Yesterday", ar: "أمبارح" },
      unread: 0,
      messages: [
        { me: false, time: "16:20", text: { en: "Send the drawings and I will price it, kitchen and bathrooms separate.", ar: "ابعت الرسومات وأنا أسعّر، المطبخ والحمامات لوحدهم." } },
        { me: true, time: "16:34", text: { en: "Sending them now. The kitchen layout changed last week.", ar: "بعتهملك دلوقتي. تخطيط المطبخ اتغير الأسبوع اللي فات." } },
        { me: false, time: "16:40", text: { en: "Then send the new one, I will not price the old.", ar: "يبقى ابعت الجديد، أنا مش هسعّر القديم." } }
      ]
    },
    {
      id: "mona",
      name: { en: "Mona Helmy", ar: "منى حلمي" },
      initials: { en: "MH", ar: "م ح" },
      tint: "#333333",
      verified: true,
      role: { en: "Broker · Ain Sokhna", ar: "وسيطة عقارية · العين السخنة" },
      time: { en: "Yesterday", ar: "أمبارح" },
      unread: 0,
      messages: [
        { me: false, time: "12:02", text: { en: "The deposit is two months, do you want me to hold the chalet?", ar: "التأمين شهرين، تحب أحجزلك الشاليه؟" } },
        { me: true, time: "12:30", text: { en: "Hold it until Thursday and I will confirm.", ar: "احجزه لحد الخميس وأنا أأكد." } }
      ]
    }
  ];

  var CARD = {
    title: { en: "Flat in Sheikh Zayed", ar: "شقة في الشيخ زايد" },
    meta: { en: "3 beds · 2 baths · 140 m²", ar: "٣ غرف · ٢ حمام · ١٤٠ متر" },
    note: { en: "Third floor · lift · finished", ar: "الدور التالت · باسنسير · تشطيب كامل" },
    price: { en: "EGP 6,200,000", ar: "٦٬٢٠٠٬٠٠٠ ج.م" },
    cta: { en: "View listing", ar: "شوف الإعلان" }
  };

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
    return null;
  }

  function threadById(id) {
    for (var i = 0; i < THREADS.length; i++) if (THREADS[i].id === id) return THREADS[i];
    return THREADS[0];
  }

  function lastLine(th) {
    var m = th.messages[th.messages.length - 1];
    if (m.card) return t(CARD.title);
    return t(m.text);
  }

  function render() {
    if (!root) return;
    var th = threadById(openId);
    var ar = lang() === "ar";
    var rows = THREADS.map(function (x) {
      return (
        '<li><button type="button" class="arx-chat-row' + (x.id === openId ? " is-active" : "") + '" data-thread="' + x.id + '">' +
        '<span class="arx-chat-av" style="background:' + x.tint + '">' + esc(t(x.initials)) + "</span>" +
        '<span class="arx-chat-rowbody"><b>' + esc(t(x.name)) + "</b><i>" + esc(lastLine(x)) + "</i></span>" +
        '<span class="arx-chat-rowend"><em>' + esc(t(x.time)) + "</em>" +
        (x.unread ? '<span class="arx-chat-unread">' + x.unread + "</span>" : "") +
        "</span></button></li>"
      );
    }).join("");

    var msgs = th.messages.map(function (m) {
      if (m.card) {
        return (
          '<div class="arx-msg is-them"><div class="arx-card">' +
          '<img src="' + PHOTO + '" alt="" loading="lazy" decoding="async" />' +
          '<div class="arx-card-body"><b>' + esc(t(CARD.title)) + "</b><span>" + esc(t(CARD.meta)) + "</span>" +
          "<span>" + esc(t(CARD.note)) + "</span><strong>" + esc(t(CARD.price)) + "</strong></div>" +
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

  function sync() {
    if (window.innerWidth < MIN) { unmount(); return; }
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
