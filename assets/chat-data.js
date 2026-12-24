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
