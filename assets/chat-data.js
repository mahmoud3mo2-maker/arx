/* Shared demo conversations: the desktop two-pane chat and the phone thread read the
   same threads, the same copy and the same property card, in both languages. */
window.ARX_CHAT = {
  threads: [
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
      role: { en: "Owner · 6th of October", ar: "مالك · ٦ أكتوبر" },
      time: { en: "Yesterday", ar: "أمبارح" },
      unread: 0,
      messages: [
        { me: false, time: "17:20", text: { en: "The 120 m² flat is free from Sunday if you want to see it.", ar: "الشقة الـ١٢٠ متر فاضية من الأحد لو تحب تشوفها." } },
        { me: true, time: "17:31", text: { en: "What is the last price?", ar: "آخر سعر كام؟" } },
        { me: false, time: "17:34", text: { en: "3.95 million, and the kitchen stays.", ar: "٣٫٩٥ مليون، والمطبخ هيفضل." } }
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
      role: { en: "Developer · New Capital", ar: "مطوّر · العاصمة الإدارية" },
      time: { en: "Yesterday", ar: "أمبارح" },
      unread: 0,
      messages: [
        { me: false, time: "19:10", text: { en: "The villa handover is next month, the finishes are done.", ar: "تسليم الفيلا الشهر الجاي، والتشطيبات خلصت." } },
        { me: true, time: "19:22", text: { en: "Can I see it on site this week?", ar: "أقدر أشوفها على الأرض الأسبوع ده؟" } },
        { me: false, time: "19:44", text: { en: "Thursday at four works, I will be there.", ar: "الخميس الساعة أربعة مناسب، هكون موجود." } }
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
  ],
  card: {
    title: { en: "Flat in Sheikh Zayed", ar: "شقة في الشيخ زايد" },
    meta: { en: "3 beds · 2 baths · 140 m²", ar: "٣ غرف · ٢ حمام · ١٤٠ متر" },
    note: { en: "Third floor · lift · finished", ar: "الدور التالت · باسنسير · تشطيب كامل" },
    price: { en: "EGP 6,200,000", ar: "٦٬٢٠٠٬٠٠٠ ج.م" },
    cta: { en: "View listing", ar: "شوف الإعلان" }
  }
};

/* ---- the inbox belongs to a country -------------------------------------
   Egypt keeps the five threads above exactly as they were. A Saudi or Emirati
   visitor reads that country's brokers, that country's places and that
   country's currency, with the same five rows and the same unread behaviour:
   one thread carrying two unread messages, so the tab badge still reads ٢. */
(function () {
  var EG_T = window.ARX_CHAT.threads;
  var EG_C = window.ARX_CHAT.card;

  var SA_C = {
    title: { en: "Flat in Al Olaya", ar: "شقة في العليا" },
    meta: { en: "3 beds · 2 baths · 180 m²", ar: "٣ غرف · ٢ حمام · ١٨٠ متر" },
    note: { en: "Fifth floor · lift · finished", ar: "الدور الخامس · مصعد · تشطيب كامل" },
    price: { en: "SAR 1,850,000", ar: "١٬٨٥٠٬٠٠٠ ر.س" },
    cta: { en: "View listing", ar: "شوف الإعلان" }
  };
  var SA_T = [
    {
      id: "sa-najd",
      name: { en: "Najd Realty", ar: "نجد العقارية" },
      initials: { en: "NR", ar: "ن ع" },
      tint: "#4a4a4a",
      verified: true,
      role: { en: "Broker · Al Olaya", ar: "وسيط عقاري · العليا" },
      time: { en: "Just now", ar: "الآن" },
      unread: 0,
      messages: [
        { me: false, time: "10:02", text: { en: "Good morning. The flat in Al Olaya you asked about is still available.", ar: "صباح الخير، الشقة في العليا اللي سألت عنها لا تزال متاحة." } },
        { me: true, time: "10:05", text: { en: "Morning. Is it the one in the video?", ar: "صباح النور. هي نفس الشقة اللي في الفيديو؟" } },
        { me: false, time: "10:06", text: { en: "Yes, 180 m², fifth floor, lift, handed over fully finished.", ar: "نعم، ١٨٠ متر، الدور الخامس، مصعد، وتسليم كامل التشطيب." } },
        { me: true, time: "10:09", text: { en: "What is the price now, and is there room to negotiate?", ar: "كم السعر الآن، وهل هناك مجال للتفاوض؟" } },
        { me: false, time: "10:11", text: { en: "1.85 million riyals, and the owner will look at a serious offer.", ar: "١٫٨٥ مليون ريال، والمالك يسمع في العرض الجدي." } },
        { me: false, time: "10:11", card: true },
        { me: false, time: "10:12", text: { en: "I can show you the flat tomorrow at five, or Saturday morning.", ar: "أقدر أوريك الشقة بكرة الساعة خمسة، أو السبت الصبح." } },
        { me: true, time: "10:14", text: { en: "Saturday morning works. Ten o'clock?", ar: "السبت الصبح مناسب. عشرة؟" } }
      ]
    },
    {
      id: "sa-harbi",
      name: { en: "Abdullah Al-Harbi", ar: "عبدالله الحربي" },
      initials: { en: "AH", ar: "ع ح" },
      tint: "#6a6a6a",
      verified: true,
      role: { en: "Owner · Al Malqa", ar: "مالك · الملقا" },
      time: { en: "Yesterday", ar: "أمس" },
      unread: 0,
      messages: [
        { me: false, time: "17:20", text: { en: "The villa in Al Malqa is free from Sunday if you want to see it.", ar: "الفيلا في الملقا فاضية من الأحد إذا تحب تشوفها." } },
        { me: true, time: "17:31", text: { en: "What is the last price?", ar: "كم آخر سعر؟" } },
        { me: false, time: "17:34", text: { en: "4.2 million, and the kitchen stays.", ar: "٤٫٢ مليون، والمطبخ يبقى." } }
      ]
    },
    {
      id: "sa-narjis",
      name: { en: "Reem Al-Qahtani", ar: "ريم القحطاني" },
      initials: { en: "RQ", ar: "ر ق" },
      tint: "#3f3f3f",
      verified: false,
      role: { en: "Owner · Al Narjis", ar: "مالكة · النرجس" },
      time: { en: "10:12", ar: "١٠:١٢" },
      unread: 2,
      messages: [
        { me: false, time: "09:58", text: { en: "One more photo of the flat, the entrance this time.", ar: "أرسلت لك صورة ثانية للشقة، المدخل هذه المرة." } },
        { me: true, time: "10:10", text: { en: "Got it. The entrance looks better than the listing photos.", ar: "وصلت. المدخل أحلى من صور الإعلان." } },
        { me: false, time: "10:12", text: { en: "I am there until six if you want to see it today.", ar: "أنا موجودة إلى السادسة إذا تحب تشوفها اليوم." } }
      ]
    },
    {
      id: "sa-faisaliah",
      name: { en: "Al Faisaliah Development", ar: "الفيصلية للتطوير" },
      initials: { en: "FD", ar: "ف ت" },
      tint: "#4f4f4f",
      verified: true,
      role: { en: "Developer · Hittin", ar: "مطوّر · حطين" },
      time: { en: "Yesterday", ar: "أمس" },
      unread: 0,
      messages: [
        { me: false, time: "19:10", text: { en: "The villa handover is next month, the finishes are done.", ar: "تسليم الفيلا الشهر القادم، والتشطيبات انتهت." } },
        { me: true, time: "19:22", text: { en: "Can I see it on site this week?", ar: "أقدر أشوفها على الطبيعة هذا الأسبوع؟" } },
        { me: false, time: "19:44", text: { en: "Thursday at four works, I will be there.", ar: "الخميس الساعة أربعة مناسب، سأكون هناك." } }
      ]
    },
    {
      id: "sa-khobar",
      name: { en: "Mohammed Al-Otaibi", ar: "محمد العتيبي" },
      initials: { en: "MO", ar: "م ع" },
      tint: "#333333",
      verified: true,
      role: { en: "Broker · Al Khobar", ar: "وسيط عقاري · الخبر" },
      time: { en: "Yesterday", ar: "أمس" },
      unread: 0,
      messages: [
        { me: false, time: "12:02", text: { en: "The deposit is two months, do you want me to hold the Khobar flat?", ar: "التأمين شهران، تبي أحجز لك شقة الخبر؟" } },
        { me: true, time: "12:30", text: { en: "Hold it until Thursday and I will confirm.", ar: "احجزها إلى الخميس وأنا أأكد." } }
      ]
    }
  ];

  var AE_C = {
    title: { en: "Flat in Dubai Marina", ar: "شقة في دبي مارينا" },
    meta: { en: "2 beds · 2 baths · 150 m²", ar: "٢ غرف · ٢ حمام · ١٥٠ متر" },
    note: { en: "Third floor · lift · finished", ar: "الدور الثالث · مصعد · تشطيب كامل" },
    price: { en: "AED 2,450,000", ar: "٢٬٤٥٠٬٠٠٠ د.إ" },
    cta: { en: "View listing", ar: "شوف الإعلان" }
  };
  var AE_T = [
    {
      id: "ae-marina",
      name: { en: "Marina Realty", ar: "مارينا العقارية" },
      initials: { en: "MR", ar: "م ع" },
      tint: "#4a4a4a",
      verified: true,
      role: { en: "Broker · Dubai Marina", ar: "وسيط عقاري · دبي مارينا" },
      time: { en: "Just now", ar: "الآن" },
      unread: 0,
      messages: [
        { me: false, time: "10:02", text: { en: "Good morning. The flat in Dubai Marina you asked about is still available.", ar: "صباح الخير، الشقة في دبي مارينا اللي سألت عنها لا تزال متاحة." } },
        { me: true, time: "10:05", text: { en: "Morning. Is it the one in the video?", ar: "صباح النور. هي نفس الشقة اللي في الفيديو؟" } },
        { me: false, time: "10:06", text: { en: "Yes, 150 m², third floor, lift, handed over fully finished.", ar: "نعم، ١٥٠ متر، الدور الثالث، مصعد، وتسليم كامل التشطيب." } },
        { me: true, time: "10:09", text: { en: "What is the price now, and is there room to negotiate?", ar: "كم السعر الآن، وهل هناك مجال للتفاوض؟" } },
        { me: false, time: "10:11", text: { en: "2.45 million dirhams, and the owner will look at a serious offer.", ar: "٢٫٤٥ مليون درهم، والمالك يسمع في العرض الجدي." } },
        { me: false, time: "10:11", card: true },
        { me: false, time: "10:12", text: { en: "I can show you the flat tomorrow at five, or Saturday morning.", ar: "أقدر أوريك الشقة بكرة الساعة خمسة، أو السبت الصبح." } },
        { me: true, time: "10:14", text: { en: "Saturday morning works. Ten o'clock?", ar: "السبت الصبح مناسب. عشرة؟" } }
      ]
    },
    {
      id: "ae-mansouri",
      name: { en: "Khalid Al-Mansouri", ar: "خالد المنصوري" },
      initials: { en: "KM", ar: "خ م" },
      tint: "#6a6a6a",
      verified: true,
      role: { en: "Owner · Al Reem Island", ar: "مالك · جزيرة الريم" },
      time: { en: "Yesterday", ar: "أمس" },
      unread: 0,
      messages: [
        { me: false, time: "17:20", text: { en: "The flat on Al Reem Island is free from Sunday if you want to see it.", ar: "الشقة في جزيرة الريم فاضية من الأحد إذا تحب تشوفها." } },
        { me: true, time: "17:31", text: { en: "What is the last price?", ar: "كم آخر سعر؟" } },
        { me: false, time: "17:34", text: { en: "1.65 million, and the kitchen stays.", ar: "١٫٦٥ مليون، والمطبخ يبقى." } }
      ]
    },
    {
      id: "ae-neyadi",
      name: { en: "Sheikha Al-Neyadi", ar: "شيخة النيادي" },
      initials: { en: "SN", ar: "ش ن" },
      tint: "#3f3f3f",
      verified: false,
      role: { en: "Owner · Business Bay", ar: "مالكة · الخليج التجاري" },
      time: { en: "10:12", ar: "١٠:١٢" },
      unread: 2,
      messages: [
        { me: false, time: "09:58", text: { en: "One more photo of the flat, the entrance this time.", ar: "أرسلت لك صورة ثانية للشقة، المدخل هذه المرة." } },
        { me: true, time: "10:10", text: { en: "Got it. The entrance looks better than the listing photos.", ar: "وصلت. المدخل أحلى من صور الإعلان." } },
        { me: false, time: "10:12", text: { en: "I am there until six if you want to see it today.", ar: "أنا موجودة إلى السادسة إذا تحب تشوفها اليوم." } }
      ]
    },
    {
      id: "ae-dhafra",
      name: { en: "Al Dhafra Development", ar: "الظفرة للتطوير" },
      initials: { en: "AD", ar: "ظ ت" },
      tint: "#4f4f4f",
      verified: true,
      role: { en: "Developer · Dubai Hills", ar: "مطوّر · دبي هيلز" },
      time: { en: "Yesterday", ar: "أمس" },
      unread: 0,
      messages: [
        { me: false, time: "19:10", text: { en: "The villa handover is next month, the finishes are done.", ar: "تسليم الفيلا الشهر القادم، والتشطيبات انتهت." } },
        { me: true, time: "19:22", text: { en: "Can I see it on site this week?", ar: "أقدر أشوفها على الطبيعة هذا الأسبوع؟" } },
        { me: false, time: "19:44", text: { en: "Thursday at four works, I will be there.", ar: "الخميس الساعة أربعة مناسب، سأكون هناك." } }
      ]
    },
    {
      id: "ae-marjan",
      name: { en: "Omar Al-Balushi", ar: "عمر البلوشي" },
      initials: { en: "OB", ar: "ع ب" },
      tint: "#333333",
      verified: true,
      role: { en: "Broker · Marjan Island", ar: "وسيط عقاري · جزيرة المرجان" },
      time: { en: "Yesterday", ar: "أمس" },
      unread: 0,
      messages: [
        { me: false, time: "12:02", text: { en: "The deposit is two months, do you want me to hold the chalet on Marjan Island?", ar: "التأمين شهران، تبي أحجز لك الشاليه في جزيرة المرجان؟" } },
        { me: true, time: "12:30", text: { en: "Hold it until Thursday and I will confirm.", ar: "احجزه إلى الخميس وأنا أأكد." } }
      ]
    }
  ];

  function cur() {
    try { return localStorage.getItem("arx.country") || "EG"; } catch (e) { return "EG"; }
  }
  window.ARX_CHAT.byCountry = { EG: { threads: EG_T, card: EG_C }, SA: { threads: SA_T, card: SA_C }, AE: { threads: AE_T, card: AE_C } };
  Object.defineProperty(window.ARX_CHAT, "threads", {
    configurable: true,
    get: function () { var c = cur(); return c === "SA" ? SA_T : c === "AE" ? AE_T : EG_T; }
  });
  Object.defineProperty(window.ARX_CHAT, "card", {
    configurable: true,
    get: function () { var c = cur(); return c === "SA" ? SA_C : c === "AE" ? AE_C : EG_C; }
  });
})();
