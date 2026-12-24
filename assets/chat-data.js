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
        { me: false, time: "10:02", text: { en: "Morning. The flat in Sheikh Zayed is still available.", ar: "صباح الخير، الشقة اللي في الشيخ زايد لسه موجودة." } },
        { me: true, time: "10:05", text: { en: "Morning. Is it the one in the video?", ar: "صباح النور. هي اللي في الفيديو؟" } },
        { me: false, time: "10:06", text: { en: "Yes, 140 m², third floor, lift, handed over fully finished.", ar: "أيوه، ١٤٠ متر، تالت دور، وباسنسير، وبتسليم كامل." } },
        { me: true, time: "10:09", text: { en: "What does it stand at now?", ar: "السعر كام دلوقتي؟" } },
        { me: false, time: "10:11", text: { en: "6.2 million, and the owner listens to a serious offer.", ar: "٦٫٢ مليون، والمالك بيسمع في الجدي." } },
        { me: false, time: "10:11", card: true },
        { me: false, time: "10:12", text: { en: "Do you want to meet me there tomorrow at five, or Saturday morning?", ar: "تحب نتقابل هناك بكرة خمسة، ولا السبت الصبح؟" } },
        { me: true, time: "10:14", text: { en: "Saturday at ten, then.", ar: "خليها السبت عشراية." } }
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
        { me: false, time: "17:20", text: { en: "The 120 m² flat is empty from Sunday.", ar: "الشقة الـ١٢٠ متر فاضية من الأحد." } },
        { me: true, time: "17:31", text: { en: "What is the last figure?", ar: "آخر سعر كام؟" } },
        { me: false, time: "17:34", text: { en: "3.95 million, and the kitchen stays as it is.", ar: "٣٫٩٥ مليون، والمطبخ هيفضل زي ما هو." } }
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
        { me: false, time: "09:58", text: { en: "I sent you another photo of the flat, the entrance this time.", ar: "بعتلك صورة تانية للشقة، المدخل المرة دي." } },
        { me: true, time: "10:10", text: { en: "Got it. The entrance beats the listing photos.", ar: "وصلت. المدخل أحلى من صور الإعلان." } },
        { me: false, time: "10:12", text: { en: "I am here until six if you want to see it today.", ar: "أنا موجود لحد ستة لو عايز تشوفها النهاردة." } }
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
        { me: false, time: "19:10", text: { en: "The villa is handed over next month, the finishing is done.", ar: "تسليم الفيلا الشهر الجاي، والتشطيبات خلصت." } },
        { me: true, time: "19:22", text: { en: "Can I see it on site this week?", ar: "ينفع أشوفها على الأرض الأسبوع ده؟" } },
        { me: false, time: "19:44", text: { en: "Thursday after noon is fine, I will be waiting for you there.", ar: "الخميس بعد الضهر تمام، هكون مستنيك هناك." } }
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
        { me: false, time: "12:02", text: { en: "The deposit is two months. Shall I hold the chalet for you?", ar: "التأمين شهرين، تحب أحجزلك الشاليه؟" } },
        { me: true, time: "12:30", text: { en: "Hold it until Thursday and I will come back to you.", ar: "احجزه لحد الخميس وأنا أرد عليك." } }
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
   one thread carrying two unread messages, so the tab badge still reads ٢.
   Each country's conversations are written separately, in its own dialect and
   about its own business: no line is shared between two countries. */
(function () {
  var EG_T = window.ARX_CHAT.threads;
  var EG_C = window.ARX_CHAT.card;

  var SA_C = {
    title: { en: "Flat in Al Olaya", ar: "شقة في العليا" },
    meta: { en: "3 beds · 2 baths · 180 m²", ar: "٣ غرف · ٢ حمام · ١٨٠ متر" },
    note: { en: "Fifth floor · lift · finished", ar: "الدور الخامس · مصعد · تشطيب كامل" },
    price: { en: "SAR 1,850,000", ar: "١٬٨٥٠٬٠٠٠ ر.س" },
    photo: "https://mahmoud3mo2-maker.github.io/arx/assets/ext-08-riyadh-olaya.jpg",
    cta: { en: "View listing", ar: "شوف الإعلان" }
  };
  var SA_T = [
    {
      id: "sa-najd",
      __card: SA_C,
      name: { en: "Najd Realty", ar: "نجد العقارية" },
      initials: { en: "NR", ar: "ن ع" },
      tint: "#4a4a4a",
      verified: true,
      role: { en: "Broker · Al Olaya", ar: "وسيط عقاري · العليا" },
      time: { en: "Just now", ar: "الآن" },
      unread: 0,
      messages: [
        { me: false, time: "10:02", text: { en: "Hello, the 180 m² flat in Al Olaya is still on the market.", ar: "هلا بك، شقة العليا ١٨٠ متر لا تزال متاحة." } },
        { me: true, time: "10:04", text: { en: "Hi. I want to see it. Does Saturday afternoon suit the owner?", ar: "هلا. أبي أشوفها، يناسبه السبت العصر؟" } },
        { me: false, time: "10:06", text: { en: "Saturday afternoon he cannot, he has another appointment. Would Sunday after Maghrib do?", ar: "السبت العصر المالك ما يقدر، عنده موعد ثاني. يناسبك الأحد بعد المغرب؟" } },
        { me: true, time: "10:08", text: { en: "Sunday after Maghrib is fine. And is there room on the price?", ar: "الأحد بعد المغرب تمام. والسعر فيه مجال؟" } },
        { me: false, time: "10:09", text: { en: "1.85 million, and with cash the owner comes down a little.", ar: "١٫٨٥ مليون، ولو الدفع كاش المالك ينزل شوي." } },
        { me: false, time: "10:09", card: true },
        { me: true, time: "10:11", text: { en: "Right, I will look on Sunday and come back to you.", ar: "طيب، أشوفها الأحد وأرد لك." } }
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
        { me: false, time: "16:40", text: { en: "The Al Malqa villa: if you are serious, cash only, I do not want a bank in it.", ar: "فيلا الملقا: إذا أنت جاد، بيع كاش فقط، ما أبي بنك في الموضوع." } },
        { me: true, time: "16:52", text: { en: "Understood. The bank valuation matters to me for the finance, can you hold two days?", ar: "مفهوم. التقييم البنكي يهمني عشان التمويل، تنطرني يومين؟" } },
        { me: false, time: "17:05", text: { en: "I can wait, but a man saw it yesterday and promised me an answer today.", ar: "ما عندي مانع أنطرك، بس واحد شافه أمس ووعدني يرد اليوم." } }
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
        { me: false, time: "09:58", text: { en: "The Narjis rent is 6,200 a year, and I want one cheque or two.", ar: "إيجار النرجس ٦٢٠٠ في السنة، وأبي شيك واحد أو شيكين." } },
        { me: true, time: "10:06", text: { en: "Two cheques is possible. Who pays the electricity?", ar: "شيكين ممكن. الكهرباء على مين؟" } },
        { me: false, time: "10:09", text: { en: "Electricity on you, water on me. The keys are ready from the first of the month.", ar: "الكهرباء عليك، والمويه علي. والمفتاح جاهز من أول الشهر." } },
        { me: false, time: "10:12", text: { en: "And if you want to sit with me at the office today, I am there until four.", ar: "وإذا تبي تمر المكتب اليوم، أنا موجودة إلى أربع." } }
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
        { me: false, time: "19:10", text: { en: "The Hittin finishing offer: 480 thousand including materials, ninety days.", ar: "عرض تشطيب حطين: ٤٨٠ ألف شامل المواد، وتسعين يوم." } },
        { me: true, time: "19:22", text: { en: "Are the doors and the marble inside that number?", ar: "الأبواب والرخام داخل الرقم؟" } },
        { me: false, time: "19:31", text: { en: "Doors yes. Marble is optional, we add it for 65 thousand.", ar: "الأبواب نعم. الرخام اختياري، نضيفه بـ٦٥ ألف." } },
        { me: true, time: "19:40", text: { en: "I want it complete. Send the contract and I will sign it.", ar: "أبيه كامل. أرسل العقد وأنا أوقعه." } }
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
        { me: false, time: "12:02", text: { en: "The Khobar flat is 1.25 million. Shall I get you a bank approval before the viewing?", ar: "شقة الخبر ١٫٢٥ مليون. تبي أطلع لك موافقة بنكية قبل المعاينة؟" } },
        { me: true, time: "12:30", text: { en: "Get it, and I would like to view on Thursday if that works.", ar: "طلعها، وأبي معاينة الخميس إذا ممكن." } }
      ]
    }
  ];

  var AE_C = {
    title: { en: "Flat in Dubai Marina", ar: "شقة في دبي مارينا" },
    meta: { en: "2 beds · 2 baths · 150 m²", ar: "٢ غرف · ٢ حمام · ١٥٠ متر" },
    note: { en: "Third floor · lift · finished", ar: "الدور الثالث · مصعد · تشطيب كامل" },
    price: { en: "AED 2,450,000", ar: "٢٬٤٥٠٬٠٠٠ د.إ" },
    photo: "https://mahmoud3mo2-maker.github.io/arx/assets/ext-13-dubai-marina.jpg",
    cta: { en: "View listing", ar: "شوف الإعلان" }
  };
  var AE_T = [
    {
      id: "ae-marina",
      __card: AE_C,
      name: { en: "Marina Realty", ar: "مارينا العقارية" },
      initials: { en: "MR", ar: "م ع" },
      tint: "#4a4a4a",
      verified: true,
      role: { en: "Broker · Dubai Marina", ar: "وسيط عقاري · دبي مارينا" },
      time: { en: "Just now", ar: "الآن" },
      unread: 0,
      messages: [
        { me: false, time: "10:02", text: { en: "Hi, the 150 m² in Dubai Marina is free. Do you want a video before you come down?", ar: "مرحبا، شقة دبي مارينا ١٥٠ متر فاضية. تبا فيديو قبل ما تمر؟" } },
        { me: true, time: "10:05", text: { en: "Yes, send it. And what are the service charges for the year?", ar: "إيه ابعته. وكم رسوم الخدمة في السنة؟" } },
        { me: false, time: "10:07", text: { en: "Fourteen dirhams a foot, so about twenty-two thousand a year.", ar: "أربعتعش درهم للقدم، يعني حوالي ٢٢ ألف في السنة." } },
        { me: true, time: "10:09", text: { en: "Is the 2.45 million final, or is the owner open?", ar: "السعر ٢٫٤٥ مليون نهائي ولا المالك يسمع؟" } },
        { me: false, time: "10:11", text: { en: "He wants 2.45. We can set a viewing for tomorrow at six if that suits.", ar: "يبا ٢٫٤٥. ونقدر نحدد زيارة بكرة الساعة ست إذا يناسبك." } },
        { me: false, time: "10:11", card: true },
        { me: true, time: "10:13", text: { en: "Tomorrow at six, done.", ar: "بكرة الساعة ست، تم." } }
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
        { me: false, time: "17:20", text: { en: "The Al Reem flat is 1.65 million, and that is my last number.", ar: "شقة جزيرة الريم ١٫٦٥ مليون، وهذا آخر كلامي." } },
        { me: true, time: "17:31", text: { en: "Is the parking inside that?", ar: "الموقف داخل السعر؟" } },
        { me: false, time: "17:44", text: { en: "One space, yes. And I can leave the furniture behind if you want it.", ar: "موقف واحد، إيه. وأقدر أخلي لك الأثاث إذا تباه." } }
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
        { me: false, time: "09:58", text: { en: "Business Bay is 9,500 a month, paid in four cheques.", ar: "الخليج التجاري ٩٥٠٠ في الشهر، والدفع أربع شيكات." } },
        { me: true, time: "10:06", text: { en: "Is the chiller on you or on me?", ar: "التبريد عليكم ولا علي؟" } },
        { me: false, time: "10:10", text: { en: "The chiller is on us. Electricity and water are yours.", ar: "التبريد علينا. الكهرباء والماي عليك." } },
        { me: false, time: "10:12", text: { en: "You can move in on the first of January, I leave the country on the 28th.", ar: "تقدر تدخل أول يناير، أنا مسافرة يوم ٢٨." } }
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
        { me: false, time: "19:10", text: { en: "The Dubai Hills villa is ready, we need a date to walk the snag list.", ar: "فيلا دبي هيلز جاهزة، نبا موعد نمشي فيه قائمة الملاحظات." } },
        { me: true, time: "19:22", text: { en: "Thursday morning. And I want the engineer's report before handover.", ar: "الخميس الصبح. وأبا تقرير المهندس قبل التسليم." } },
        { me: false, time: "19:44", text: { en: "Thursday half nine, and the report goes out to you the same day.", ar: "الخميس تسعة ونص، والتقرير ينرسل لك نفس اليوم." } }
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
        { me: false, time: "12:02", text: { en: "The Marjan chalet is 14,000 a night, three nights minimum.", ar: "شاليه المرجان ١٤٠٠٠ في الليلة، وأقل شي ثلاث ليالي." } },
        { me: true, time: "12:30", text: { en: "I only need two, Thursday and Friday.", ar: "أبا ليلتين بس، الخميس والجمعة." } },
        { me: false, time: "12:41", text: { en: "Under three we cannot, but I will do 12,000 a night across the three.", ar: "أقل من ثلاث ما ينفع، بس بسوي لك ١٢٠٠٠ في الليلة على الثلاث." } }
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
