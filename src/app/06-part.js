function arxIsEn() {
  try {
    return (window.arxLang || "ar") === "en";
  } catch (e) {
    return false;
  }
}
function arxLocale() {
  return arxIsEn() ? "en-US" : "ar-EG";
}

  var kn = {
    role_broker: { en: "Broker", ar: "\u0648\u0633\u064a\u0637 \u0639\u0642\u0627\u0631\u064a" },
    role_contractor: { en: "Contractor", ar: "\u0645\u0642\u0627\u0648\u0644" },
    role_engineer: { en: "Engineer", ar: "\u0645\u0647\u0646\u062f\u0633" },
    role_worker: { en: "Worker", ar: "\u0635\u0646\u0627\u064a\u0639\u064a" },
    appName: { en: "Arx", ar: "\u0623\u0631\u0643\u0633" },
    tagline: {
      en: "Property and construction",
      ar: "\u0639\u0642\u0627\u0631\u0627\u062A \u0648\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
    },
    search: {
      en: "Search flats, engineers, contractors",
      ar: "\u062F\u0648\u0651\u0631 \u0639\u0644\u0649 \u0634\u0642\u0629 \u0623\u0648 \u0645\u0647\u0646\u062F\u0633 \u0623\u0648 \u0645\u0642\u0627\u0648\u0644",
    },
    all: { en: "All", ar: "\u0627\u0644\u0643\u0644" },
    apartment: { en: "Apartments", ar: "\u0634\u0642\u0642" },
    engineer: {
      en: "Engineers",
      ar: "\u0645\u0647\u0646\u062F\u0633\u064A\u0646",
    },
    contractor: {
      en: "Contractors",
      ar: "\u0645\u0642\u0627\u0648\u0644\u064A\u0646",
    },
    worker: { en: "Workers", ar: "\u0639\u0645\u0627\u0644" },
    verified: { en: "Verified", ar: "\u0645\u0648\u062B\u0651\u0642" },
    like: { en: "Like", ar: "\u0625\u0639\u062C\u0627\u0628" },
    liked: { en: "Liked", ar: "\u0623\u0639\u062C\u0628\u0643" },
    comment: { en: "Comment", ar: "\u062A\u0639\u0644\u064A\u0642" },
    share: { en: "Share", ar: "\u0645\u0634\u0627\u0631\u0643\u0629" },
    chatNow: {
      en: "Chat now",
      ar: "\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0622\u0646",
    },
    comments: {
      en: "Comments",
      ar: "\u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A",
    },
    writeComment: {
      en: "Write a comment",
      ar: "\u0627\u0643\u062A\u0628 \u062A\u0639\u0644\u064A\u0642\u064B\u0627",
    },
    noComments: {
      en: "No comments yet.",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062A\u0639\u0644\u064A\u0642\u0627\u062A.",
    },
    arxMember: {
      en: "Arx member",
      ar: "\u0639\u0636\u0648 \u0623\u0631\u0643\u0633",
    },
    send: { en: "Send", ar: "\u0625\u0631\u0633\u0627\u0644" },
    you: { en: "You", ar: "\u0623\u0646\u062A" },
    justNow: { en: "Just now", ar: "\u0627\u0644\u0622\u0646" },
    home: {
      en: "Home",
      ar: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
    },
    explore: { en: "Explore", ar: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641" },
    chats: {
      en: "Messages",
      ar: "\u0627\u0644\u0631\u0633\u0627\u0626\u0644",
    },
    profile: { en: "Profile", ar: "\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A" },
    create: { en: "Create", ar: "\u0625\u0646\u0634\u0627\u0621" },
    splashTagline: {
      en: "All real estate and construction in one place",
      ar: "\u0639\u0627\u0644\u0645 \u0627\u0644\u0639\u0642\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0645\u0639\u0645\u0627\u0631 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F",
    },
    postPhotos: {
      en: "Post photos",
      ar: "\u0646\u0634\u0631 \u0635\u0648\u0631",
    },
    postPhotosHint: {
      en: "Photos, title, price, place, description",
      ar: "\u0635\u0648\u0631\u060C \u0639\u0646\u0648\u0627\u0646\u060C \u0633\u0639\u0631\u060C \u0645\u0643\u0627\u0646\u060C \u0648\u0635\u0641",
    },
    postVideo: {
      en: "Post video / reel",
      ar: "\u0646\u0634\u0631 \u0641\u064A\u062F\u064A\u0648 / \u0631\u064A\u0644\u0632",
    },
    postVideoHint: {
      en: "A walkthrough or a tip, with a caption",
      ar: "\u062C\u0648\u0644\u0629 \u0641\u064A \u0648\u062D\u062F\u0629 \u0623\u0648 \u0646\u0635\u064A\u062D\u0629\u060C \u0645\u0639 \u0648\u0635\u0641",
    },
    addStory: {
      en: "Add story",
      ar: "\u0625\u0636\u0627\u0641\u0629 \u062D\u0627\u0644\u0629",
    },
    addStoryHint: {
      en: "Photos or video, 24 hours, with music",
      ar: "\u0635\u0648\u0631 \u0623\u0648 \u0641\u064a\u062f\u064a\u0648\u060c \u0662\u0664 \u0633\u0627\u0639\u0629\u060c \u0645\u0639 \u0645\u0648\u0633\u064a\u0642\u0649",
    },
    pickVideo: {
      en: "Pick a video",
      ar: "\u0627\u062E\u062A\u0627\u0631 \u0641\u064A\u062F\u064A\u0648",
    },
    newPost: {
      en: "New post",
      ar: "\u0645\u0646\u0634\u0648\u0631 \u062C\u062F\u064A\u062F",
    },
    postKind: {
      en: "What do you want to post?",
      ar: "\u0647\u062A\u0646\u0634\u0631 \u0625\u064A\u0647\u061F",
    },
    kindProperty: { en: "Property", ar: "\u0639\u0642\u0627\u0631" },
    kindService: { en: "Service", ar: "\u062E\u062F\u0645\u0629" },
    kindJob: { en: "Job", ar: "\u0648\u0638\u064A\u0641\u0629" },
    title: { en: "Title", ar: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646" },
    titleHint: {
      en: "3-bedroom flat, 145 m\u00b2, Fifth Settlement",
      ar: "\u0634\u0642\u0629 \u0663 \u063a\u0631\u0641\u060c \u0661\u0664\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u062a\u062c\u0645\u0639 \u0627\u0644\u062e\u0627\u0645\u0633",
    },
    price: {
      en: "Price (EGP)",
      ar: "\u0627\u0644\u0633\u0639\u0631 (\u062C\u0646\u064A\u0647)",
    },
    priceHint: { en: "4,850,000", ar: "4,850,000" },
    bedroomsLabel: {
      en: "Bedrooms",
      ar: "\u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645",
    },
    bedroomsHint: { en: "3", ar: "3" },
    sizeLabel: {
      en: "Size (m\u00b2)",
      ar: "\u0627\u0644\u0645\u0633\u0627\u062d\u0629 (\u0645\u00b2)",
    },
    sizeHint: { en: "145", ar: "145" },
    location: { en: "Location", ar: "\u0627\u0644\u0645\u0643\u0627\u0646" },
    locationHint: {
      en: "New Cairo",
      ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
    },
    description: { en: "Description", ar: "\u0627\u0644\u0648\u0635\u0641" },
    descriptionHint: {
      en: "Finishing, delivery date, payment terms.",
      ar: "\u0627\u0644\u062A\u0634\u0637\u064A\u0628\u060C \u0645\u064A\u0639\u0627\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645\u060C \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062F\u0641\u0639.",
    },
    photo: { en: "Photo", ar: "\u0627\u0644\u0635\u0648\u0631\u0629" },
    publish: { en: "Publish", ar: "\u0646\u0634\u0631" },
    createLiveBanner: {
      en: "Live post. It is saved and shows on your profile.",
      ar: "\u0645\u0646\u0634\u0648\u0631 \u062D\u0642\u064A\u0642\u064A. \u0647\u064A\u062A\u062D\u0641\u0638 \u0648\u064A\u0646\u0632\u0644 \u0639\u0644\u0649 \u0628\u0631\u0648\u0641\u0627\u064A\u0644\u0643.",
    },
    createDemoBanner: {
      en: "Demo mode. This post stays on this device and is not saved.",
      ar: "\u0648\u0636\u0639 \u062A\u062C\u0631\u064A\u0628\u064A. \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0647\u064A\u0641\u0636\u0644 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647 \u0648\u0645\u0634 \u0647\u064A\u062A\u062D\u0641\u0638.",
    },
    publishHint: {
      en: "Posts to the demo feed on this device only.",
      ar: "\u064A\u0646\u0634\u0631 \u0641\u064A \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647 \u0628\u0633.",
    },
    needFields: {
      en: "Add a title and a price to publish.",
      ar: "\u0623\u0636\u0641 \u0639\u0646\u0648\u0627\u0646\u064B\u0627 \u0648\u0633\u0639\u0631\u064B\u0627 \u0644\u0644\u0646\u0634\u0631.",
    },
    posted: {
      en: "Posted to your feed.",
      ar: "\u062A\u0645 \u0627\u0644\u0646\u0634\u0631 \u0641\u064A \u0635\u0641\u062D\u062A\u0643.",
    },
    shareTitle: {
      en: "Share post",
      ar: "\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0646\u0634\u0648\u0631",
    },
    copyLink: {
      en: "Copy link",
      ar: "\u0627\u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637",
    },
    sendInChat: {
      en: "Send in a chat",
      ar: "\u0627\u0628\u0639\u062A\u0647\u0627 \u0641\u064A \u0645\u062D\u0627\u062F\u062B\u0629",
    },
    shareNote: {
      en: "Copy link copies the post title and the Arx link, ready to paste in WhatsApp.",
      ar: "\u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637 \u064A\u0646\u0633\u062E \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0648\u0631\u0627\u0628\u0637 Arx\u060C \u062C\u0627\u0647\u0632\u064B\u0627 \u0644\u0644\u0635\u0642 \u0641\u064A \u0648\u0627\u062A\u0633\u0627\u0628.",
    },
    shared: {
      en: "Link copied. Share it anywhere.",
      ar: "\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637. \u0634\u0627\u0631\u0643\u0647 \u0641\u064A \u0623\u064A \u0645\u0643\u0627\u0646.",
    },
    demoChat: {
      en: "Demo conversation",
      ar: "\u0645\u062D\u0627\u062F\u062B\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629",
    },
    liveChat: {
      en: "Live conversation. Messages are saved.",
      ar: "\u0645\u062D\u0627\u062F\u062B\u0629 \u062D\u0642\u064A\u0642\u064A\u0629. \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0628\u062A\u062A\u062D\u0641\u0638.",
    },
    typeMessage: {
      en: "Write a message",
      ar: "\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u0629",
    },
    noChats: {
      en: "No conversations yet. Open a post and tap Chat now.",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u0645\u062D\u0627\u062F\u062B\u0627\u062A. \u0627\u0641\u062A\u062D \u0625\u0639\u0644\u0627\u0646 \u0648\u0627\u0636\u063A\u0637 \u00AB\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0622\u0646\u00BB.",
    },
    results: { en: "results", ar: "\u0646\u062A\u064A\u062C\u0629" },
    resultsPl: { en: "results", ar: "\u0646\u062A\u0627\u0626\u062C" },
    filters: { en: "Filters", ar: "\u0641\u0644\u0627\u062A\u0631" },
    videoSettings: {
      en: "Video settings",
      ar: "\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648",
    },
    videoCover: { en: "Cover", ar: "\u0627\u0644\u063A\u0644\u0627\u0641" },
    videoCoverHint: {
      en: "Scrub to the frame you want, then use it.",
      ar: "\u0627\u0633\u062D\u0628 \u0639\u0644\u0649 \u0627\u0644\u0641\u0631\u064A\u0645 \u0627\u0644\u0644\u064A \u064A\u0639\u062C\u0628\u0643 \u0648\u0627\u0636\u063A\u0637 \u0627\u0633\u062A\u062E\u062F\u0645.",
    },
    videoUseFrame: {
      en: "Use this frame",
      ar: "\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0641\u0631\u064A\u0645 \u062F\u0647",
    },
    videoQuality: { en: "Quality", ar: "\u0627\u0644\u062C\u0648\u062F\u0629" },
    videoQualityHint: {
      en: "The clip is re-encoded at this height before it uploads, so the stored file matches what you pick.",
      ar: "\u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0628\u064A\u062A\u0639\u0627\u062F \u062A\u0631\u0645\u064A\u0632\u0647 \u0628\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 \u062F\u0647 \u0642\u0628\u0644 \u0627\u0644\u0631\u0641\u0639\u060C \u0641\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0645\u062D\u0641\u0648\u0638 \u0628\u064A\u0633\u0627\u0648\u064A \u0627\u0644\u0644\u064A \u0627\u062E\u062A\u0631\u062A\u0647.",
    },
    videoWorking: {
      en: "Preparing",
      ar: "\u0628\u064A\u062A\u062C\u0647\u0632",
    },
    videoPublish: {
      en: "Publish video",
      ar: "\u0627\u0646\u0634\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648",
    },
    videoFailed: {
      en: "The video did not upload. Try a shorter clip.",
      ar: "\u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0645\u0627\u0637\u0644\u0639\u0634. \u062C\u0631\u0651\u0628 \u0645\u0642\u0637\u0639 \u0623\u0642\u0635\u0631.",
    },
    videoEdit: { en: "Edit clip", ar: "تعديل الفيديو" },
    edTrim: { en: "Trim", ar: "القص" },
    edStart: { en: "Starts at", ar: "يبدأ من" },
    edEnd: { en: "Ends at", ar: "ينتهي عند" },
    edZoom: { en: "Zoom", ar: "التكبير" },
    edPanX: { en: "Move across", ar: "تحريك أفقي" },
    edPanY: { en: "Move up and down", ar: "تحريك رأسي" },
    edColour: { en: "Colour", ar: "الألوان" },
    edBright: { en: "Brightness", ar: "السطوع" },
    edContrast: { en: "Contrast", ar: "التباين" },
    edSat: { en: "Saturation", ar: "التشبع" },
    edWarm: { en: "Warmth", ar: "الدفء" },
    edReset: { en: "Reset", ar: "إعادة ضبط" },
    edSize: { en: "Resolution", ar: "الدقة" },
    edUpscaled: { en: "Upscaled", ar: "مكبرة" },
    edApply: { en: "Apply", ar: "تطبيق" },
    edEditing: { en: "Editing", ar: "بيتعدل" },
    edCover: { en: "Cover frame", ar: "فريم الغلاف" },
    edCoverTake: { en: "Use this frame", ar: "استخدم الفريم ده" },
    edCancelEdit: { en: "Cancel", ar: "إلغاء" },
    storyPick60: {
      en: "Pick a clip up to 60 seconds. You will trim it to 20 next.",
      ar: "\u0627\u062e\u062a\u0627\u0631 \u0645\u0642\u0637\u0639 \u0644\u062d\u062f \u0666\u0660 \u062b\u0627\u0646\u064a\u0629\u060c \u0648\u0647\u062a\u0642\u0635\u0647 \u0644\u0640 \u0662\u0660 \u0628\u0639\u062f\u064a\u0646.",
    },
    storyTrimNote: {
      en: "Stories run up to 20 seconds, so this clip opens trimmed to 20. Trim it further if you like.",
      ar: "\u0627\u0644\u0633\u062a\u0648\u0631\u064a \u0644\u062d\u062f \u0662\u0660 \u062b\u0627\u0646\u064a\u0629\u060c \u0641\u0627\u0644\u0645\u0642\u0637\u0639 \u0641\u0627\u062a\u062d \u0645\u0642\u0635\u0648\u0635 \u0639\u0644\u0649 \u0662\u0660. \u0627\u0642\u0635\u0647 \u0623\u0643\u062a\u0631 \u0644\u0648 \u0639\u0627\u064a\u0632.",
    },
    storyExportBig: {
      en: "The edited story is too big. Pick a lower resolution or a shorter trim.",
      ar: "\u0627\u0644\u0633\u062a\u0648\u0631\u064a \u0628\u0639\u062f \u0627\u0644\u062a\u0639\u062f\u064a\u0644 \u0643\u0628\u064a\u0631 \u0623\u0648\u064a. \u0627\u062e\u062a\u0627\u0631 \u062f\u0642\u0629 \u0623\u0642\u0644 \u0623\u0648 \u0642\u0635\u0651 \u0623\u0642\u0635\u0631.",
    },
    videoTooBig: {
      en: "Videos can be up to 45 MB. Trim the clip and try again.",
      ar: "\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0664\u0665 \u0645\u064a\u062c\u0627. \u0642\u0635\u0651\u0647 \u0648\u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a.",
    },
    entryProperty: {
      en: "Property",
      ar: "\u0639\u0642\u0627\u0631\u0627\u062A",
    },
    entryPropertyLine: {
      en: "Flats, villas and chalets, sale and rent",
      ar: "\u0634\u0642\u0642 \u0648\u0641\u0644\u0644 \u0648\u0634\u0627\u0644\u064A\u0647\u0627\u062A\u060C \u0628\u064A\u0639 \u0648\u0625\u064A\u062C\u0627\u0631",
    },
    entryTrades: {
      en: "Trades",
      ar: "\u0635\u0646\u0627\u064A\u0639\u064A\u0629",
    },
    entryTradesLine: {
      en: "Electricians, plumbers, carpenters, finishing",
      ar: "\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u060C \u0633\u0628\u0627\u0643\u060C \u0646\u062C\u0627\u0631\u060C \u0648\u0645\u0642\u0627\u0648\u0644 \u062A\u0634\u0637\u064A\u0628\u0627\u062A",
    },
    dirChooseTitle: {
      en: "What are you looking for?",
      ar: "\u0628\u062A\u062F\u0648\u0631 \u0639\u0644\u0649 \u0625\u064A\u0647\u061F",
    },
    dirPropertyLine: {
      en: "Listings for sale and for rent, with filters for type, furnishing and building.",
      ar: "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0644\u0644\u0628\u064A\u0639 \u0648\u0644\u0644\u0625\u064A\u062C\u0627\u0631\u060C \u0628\u0641\u0644\u0627\u062A\u0631 \u0644\u0644\u0646\u0648\u0639 \u0648\u0627\u0644\u0641\u0631\u0634 \u0648\u0627\u0644\u0645\u0628\u0646\u0649.",
    },
    dirTradesLine: {
      en: "The people who build and finish: 13 trades, their work, and a chat button.",
      ar: "\u0627\u0644\u0644\u064a \u0628\u064a\u0628\u0646\u0648\u0627 \u0648\u064a\u0634\u0637\u0628\u0648\u0627: \u0661\u0663 \u0635\u0646\u0627\u064a\u0639\u064a\u060c \u0634\u063a\u0644\u0647\u0645\u060c \u0648\u0632\u0631\u0627\u0631 \u062a\u0648\u0627\u0635\u0644.",
    },
    purpose: { en: "Purpose", ar: "\u0627\u0644\u063A\u0631\u0636" },
    propertyType: {
      en: "Property type",
      ar: "\u0646\u0648\u0639 \u0627\u0644\u0639\u0642\u0627\u0631",
    },
    furnishing: { en: "Furnishing", ar: "\u0627\u0644\u0641\u0631\u0634" },
    buildingType: {
      en: "Building status",
      ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u0628\u0646\u0649",
    },
    buildingUnder: {
      en: "Under construction",
      ar: "\u062A\u062D\u062A \u0627\u0644\u0625\u0646\u0634\u0627\u0621",
    },
    buildingReady: {
      en: "Ready to move",
      ar: "\u062C\u0627\u0647\u0632 \u0644\u0644\u0633\u0643\u0646",
    },
    chalet: { en: "Chalets", ar: "\u0634\u0627\u0644\u064A\u0647\u0627\u062A" },
    studio: { en: "Studios", ar: "\u0627\u0633\u062A\u0648\u062F\u064A\u0648" },
    duplex: { en: "Duplexes", ar: "\u062F\u0648\u0628\u0644\u0643\u0633" },
    townhouse: {
      en: "Townhouses",
      ar: "\u062A\u0627\u0648\u0646 \u0647\u0627\u0648\u0633",
    },
    office: { en: "Offices", ar: "\u0645\u0643\u0627\u062A\u0628" },
    shop: { en: "Shops", ar: "\u0645\u062D\u0644\u0627\u062A" },
    furnished: { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
    semiFurnished: {
      en: "Furnished",
      ar: "\u0645\u0641\u0631\u0648\u0634",
    },
    unfurnished: {
      en: "Without furniture",
      ar: "\u0628\u062F\u0648\u0646 \u0641\u0631\u0634",
    },
    redbrick: {
      en: "Red brick",
      ar: "\u0637\u0648\u0628 \u0623\u062D\u0645\u0631",
    },
    concrete: { en: "Concrete", ar: "\u062E\u0631\u0633\u0627\u0646\u0629" },
    priceMin: { en: "Min price", ar: "أقل سعر" },
    priceMax: { en: "Max price", ar: "أعلى سعر" },
    cityField: { en: "City", ar: "المدينة" },
    taggedSection: { en: "Tagged", ar: "الإشارات" },
    noTaggedYet: {
      en: "Nothing tagged you yet. When someone mentions you in a post, it shows up here.",
      ar: "مفيش حد علّم عليك لسه. لما حد يذكرك في منشور، هيظهر هنا.",
    },
    noPhoto: { en: "No photo", ar: "بدون صورة" },
    sortListings: { en: "Sort listings", ar: "ترتيب الإعلانات" },
    clearFilters: {
      en: "Clear all",
      ar: "\u0645\u0633\u062D \u0627\u0644\u0643\u0644",
    },
    showResults: {
      en: "Show results",
      ar: "\u0627\u0639\u0631\u0636 \u0627\u0644\u0646\u062A\u0627\u0626\u062C",
    },
    filtersEmpty: {
      en: "Nothing matches all of these. Loosen one filter.",
      ar: "\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u0641\u0644\u0627\u062A\u0631 \u062F\u064A. \u0634\u064A\u0644 \u0641\u0644\u062A\u0631 \u0645\u0646\u0647\u0645.",
    },
    noResults: {
      en: "Nothing matches that search yet.",
      ar: "\u0645\u0641\u064A\u0634 \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629.",
    },
    noFilter: {
      en: "No posts here.",
      ar: "\u0645\u0641\u064A\u0634 \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0647\u0646\u0627.",
    },
    showMore: {
      en: "Show more posts",
      ar: "\u0627\u0639\u0631\u0636 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0623\u0643\u062B\u0631",
    },
    postOne: { en: "Post", ar: "\u0645\u0646\u0634\u0648\u0631" },
    postTwo: { en: "Posts", ar: "\u0645\u0646\u0634\u0648\u0631\u0627\u0646" },
    postFew: { en: "Posts", ar: "\u0645\u0646\u0634\u0648\u0631\u0627\u062A" },
    postMany: { en: "Posts", ar: "\u0645\u0646\u0634\u0648\u0631\u064B\u0627" },
    postsOne: { en: "post", ar: "\u0645\u0646\u0634\u0648\u0631" },
    postsPl: { en: "Posts", ar: "\u0645\u0646\u0634\u0648\u0631\u0627\u062A" },
    archive: { en: "Archive", ar: "\u0627\u0644\u0623\u0631\u0634\u064a\u0641" },
    followerPl: { en: "followers", ar: "\u0645\u062A\u0627\u0628\u0639" },
    followerOne: { en: "follower", ar: "\u0645\u062A\u0627\u0628\u0639" },
    followerTwo: { en: "followers", ar: "\u0645\u062A\u0627\u0628\u0639\u0627\u0646" },
    followerFew: { en: "followers", ar: "\u0645\u062A\u0627\u0628\u0639\u0648\u0646" },
    followerMany: { en: "followers", ar: "\u0645\u062A\u0627\u0628\u0639\u064B\u0627" },
    followingPl: { en: "following", ar: "\u064A\u062A\u0627\u0628\u0639" },
    followingOne: { en: "following", ar: "\u064A\u062A\u0627\u0628\u0639" },
    followingTwo: { en: "following", ar: "\u064A\u062A\u0627\u0628\u0639\u0627\u0646" },
    followingFew: { en: "following", ar: "\u064A\u062A\u0627\u0628\u0639\u0648\u0646" },
    followingMany: { en: "following", ar: "\u064A\u062A\u0627\u0628\u0639" },
    reviewZero: { en: "No reviews", ar: "\u0645\u0641\u064A\u0634 \u062A\u0642\u064A\u064A\u0645\u0627\u062A" },
    reviewOne: { en: "1 review", ar: "\u062A\u0642\u064A\u064A\u0645 \u0648\u0627\u062D\u062F" },
    reviewTwo: { en: "2 reviews", ar: "\u062A\u0642\u064A\u064A\u0645\u0627\u0646" },
    reviewFew: { en: "{n} reviews", ar: "{n} \u062A\u0642\u064A\u064A\u0645\u0627\u062A" },
    reviewMany: { en: "{n} reviews", ar: "{n} \u062A\u0642\u064A\u064A\u0645\u064B\u0627" },
    commentZero: { en: "No comments", ar: "\u0645\u0641\u064a\u0634 \u062a\u0639\u0644\u064a\u0642\u0627\u062a" },
    commentOne: { en: "1 comment", ar: "\u062A\u0639\u0644\u064A\u0642 \u0648\u0627\u062D\u062F" },
    commentTwo: { en: "2 comments", ar: "\u062A\u0639\u0644\u064A\u0642\u0627\u0646" },
    commentFew: { en: "{n} comments", ar: "{n} \u062A\u0639\u0644\u064A\u0642\u0627\u062A" },
    commentMany: { en: "{n} comments", ar: "{n} \u062A\u0639\u0644\u064A\u0642\u064B\u0627" },
    resultZero: { en: "No results", ar: "\u0645\u0641\u064A\u0634 \u0646\u062A\u0627\u0626\u062C" },
    resultOne: { en: "1 result", ar: "\u0646\u062A\u064A\u062C\u0629 \u0648\u0627\u062D\u062F\u0629" },
    resultTwo: { en: "2 results", ar: "\u0646\u062A\u064A\u062C\u062A\u0627\u0646" },
    resultFew: { en: "{n} results", ar: "{n} \u0646\u062A\u0627\u0626\u062C" },
    resultMany: { en: "{n} results", ar: "{n} \u0646\u062A\u064A\u062C\u0629" },
    myPosts: {
      en: "Your posts",
      ar: "\u0645\u0646\u0634\u0648\u0631\u0627\u062A\u0643",
    },
    noPosts: {
      en: "When you post, your posts will appear here.",
      ar: "\u0644\u0645\u0627 \u062A\u0646\u0634\u0631\u060C \u0645\u0646\u0634\u0648\u0631\u0627\u062A\u0643 \u0647\u062A\u0638\u0647\u0631 \u0647\u0646\u0627.",
    },
    listings: {
      en: "Listings",
      ar: "\u0627\u0644\u0639\u0642\u0627\u0631\u0627\u062A",
    },
    listingsPl: {
      en: "listings",
      ar: "\u0639\u0642\u0627\u0631\u0627\u062A",
    },
    listingsOne: { en: "listing", ar: "\u0639\u0642\u0627\u0631" },
    likedPosts: { en: "Liked", ar: "\u0625\u0639\u062C\u0627\u0628" },
    about: {
      en: "About this prototype",
      ar: "\u0639\u0646 \u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u062E\u0629",
    },
    aboutBody: {
      en: "Arx is a working prototype of a social marketplace for property and construction in Egypt. Every listing, person, price and message here is demo content, but sign-in and the database are real, and the photos come from stock libraries. Signed out, what you do here is saved in this browser on this device, so it survives a reload. Sign in and it is saved to your account on the server.",
      ar: "\u0623\u0631\u0643\u0633 \u0646\u0633\u062e\u0629 \u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0634\u063a\u0627\u0644\u0629 \u0644\u0633\u0648\u0642 \u0627\u062c\u062a\u0645\u0627\u0639\u064a \u0644\u0644\u0639\u0642\u0627\u0631\u0627\u062a \u0648\u0627\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062a \u0641\u064a \u0645\u0635\u0631. \u0643\u0644 \u0625\u0639\u0644\u0627\u0646 \u0648\u0627\u0633\u0645 \u0648\u0633\u0639\u0631 \u0648\u0631\u0633\u0627\u0644\u0629 \u0647\u0646\u0627 \u0628\u064a\u0627\u0646\u0627\u062a \u062a\u062c\u0631\u064a\u0628\u064a\u0629\u060c \u0628\u0633 \u0641\u064a \u062a\u0633\u062c\u064a\u0644 \u062f\u062e\u0648\u0644 \u0648\u0642\u0627\u0639\u062f\u0629 \u0628\u064a\u0627\u0646\u0627\u062a \u0634\u063a\u0627\u0644\u0629\u060c \u0648\u0627\u0644\u0635\u0648\u0631 \u0645\u0646 \u0645\u0643\u062a\u0628\u0627\u062a \u0635\u0648\u0631. \u0648\u0625\u0646\u062a \u0645\u0634 \u0645\u0633\u062c\u0644 \u062f\u062e\u0648\u0644\u060c \u0623\u064a \u062d\u0627\u062c\u0629 \u0628\u062a\u0639\u0645\u0644\u0647\u0627 \u0628\u062a\u062a\u062d\u0641\u0638 \u0641\u064a \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0639\u0644\u0649 \u0627\u0644\u062c\u0647\u0627\u0632 \u062f\u0647 \u0648\u0639\u0634\u0627\u0646 \u0643\u062f\u0647 \u0628\u062a\u0641\u0636\u0644 \u0628\u0639\u062f \u0627\u0644\u062a\u062d\u062f\u064a\u062b. \u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0648\u0643\u0644 \u062d\u0627\u062c\u0629 \u0628\u062a\u062a\u062d\u0641\u0638 \u0641\u064a \u062d\u0633\u0627\u0628\u0643 \u0639\u0644\u0649 \u0627\u0644\u0633\u064a\u0631\u0641\u0631.",
    },
    aboutStorage: {
      en: "Stored on this device only, inside your browser, until you sign in. Signed in, what you post, send and save goes to your account on the server. Reset demo data in Settings clears the device copy and brings back the original demo listings.",
      ar: "\u0645\u062d\u0641\u0648\u0638\u0629 \u0639\u0644\u0649 \u0627\u0644\u062c\u0647\u0627\u0632 \u062f\u0647 \u0628\u0633\u060c \u062c\u0648\u0647 \u0627\u0644\u0645\u062a\u0635\u0641\u062d\u060c \u0644\u062d\u062f \u0645\u0627 \u062a\u0633\u062c\u0644 \u062f\u062e\u0648\u0644. \u0648\u0625\u0646\u062a \u0645\u0633\u062c\u0644 \u062f\u062e\u0648\u0644\u060c \u0627\u0644\u0644\u064a \u0628\u062a\u0646\u0634\u0631\u0647 \u0623\u0648 \u0628\u062a\u0628\u0639\u062a\u0647 \u0623\u0648 \u0628\u062a\u062d\u0641\u0638\u0647 \u0628\u064a\u062a\u062d\u0641\u0638 \u0641\u064a \u062d\u0633\u0627\u0628\u0643 \u0639\u0644\u0649 \u0627\u0644\u0633\u064a\u0631\u0641\u0631. \u0632\u0631\u0627\u0631 \u0645\u0633\u062d \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0641\u064a \u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0628\u064a\u0645\u0633\u062d \u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u0644\u064a \u0639\u0644\u0649 \u0627\u0644\u062c\u0647\u0627\u0632 \u0648\u064a\u0631\u062c\u0651\u0639 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062a \u0627\u0644\u0623\u0635\u0644\u064a\u0629.",
    },
    aboutPhotos: {
      en: "Photos come from stock libraries: illustrative, not photographs of the units themselves.",
      ar: "\u0627\u0644\u0635\u0648\u0631 \u0645\u0646 \u0645\u0643\u062A\u0628\u0627\u062A \u0635\u0648\u0631 \u062A\u0648\u0636\u064A\u062D\u064A\u0629\u060C \u0645\u0634 \u0635\u0648\u0631 \u0644\u0644\u0648\u062D\u062F\u0627\u062A \u0646\u0641\u0633\u0647\u0627.",
    },
    demoBanner: {
      en: "Prototype: demo listings, no real users or payments. You are signed out, so what you do here stays on this device. Sign in and your stories, messages and saves go to your account.",
      ar: "\u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629: \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0648\u0647\u0645\u064A\u0629\u060C \u0628\u062F\u0648\u0646 \u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646 \u062D\u0642\u064A\u0642\u064A\u064A\u0646 \u0623\u0648 \u0645\u062F\u0641\u0648\u0639\u0627\u062A. \u0627\u0646\u062A \u0645\u0634 \u0645\u0633\u062C\u0644 \u062F\u062E\u0648\u0644\u060C \u0641\u0643\u0644 \u0627\u0644\u0644\u064A \u0628\u062A\u0639\u0645\u0644\u0647 \u0647\u0646\u0627 \u0628\u064A\u0641\u0636\u0644 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647. \u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0648\u0633\u062A\u0648\u0631\u064A\u0647\u0627\u062A\u0643 \u0648\u0631\u0633\u0627\u064A\u0644\u0643 \u0648\u0645\u062D\u0641\u0648\u0638\u0627\u062A\u0643 \u0628\u062A\u062A\u062D\u0641\u0638 \u0641\u064A \u062D\u0633\u0627\u0628\u0643.",
    },
    back: { en: "Back", ar: "\u0631\u062C\u0648\u0639" },
    toDark: {
      en: "Switch to dark mode",
      ar: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064A\u0644\u064A",
    },
    toLight: {
      en: "Switch to light mode",
      ar: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0646\u0647\u0627\u0631\u064A",
    },
    language: {
      en: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
      ar: "English",
    },
    languageLabel: {
      en: "Switch language to Arabic",
      ar: "Switch language to English",
    },
    demoAccount: {
      en: "Demo account \u00b7 Cairo",
      ar: "\u062d\u0633\u0627\u0628 \u062a\u062c\u0631\u064a\u0628\u064a \u00b7 \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
    },
    specs: {
      en: "Details",
      ar: "\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",
    },
    openPost: {
      en: "Open post",
      ar: "\u0641\u062A\u062D \u0627\u0644\u0645\u0646\u0634\u0648\u0631",
    },
    listingDetails: {
      en: "Property details",
      ar: "\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0639\u0642\u0627\u0631",
    },
    viewAll: {
      en: "View all",
      ar: "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644",
    },
    today: {
      en: "Today",
      ar: "\u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647",
    },
    online: {
      en: "Usually replies in an hour",
      ar: "\u0628\u064A\u0631\u062F \u0641\u064A \u0627\u0644\u0639\u0627\u062F\u0629 \u062E\u0644\u0627\u0644 \u0633\u0627\u0639\u0629",
    },
    exploreHint: {
      en: "Search by area, price or trade.",
      ar: "\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0623\u0648 \u0627\u0644\u0633\u0639\u0631 \u0623\u0648 \u0627\u0644\u0635\u0646\u0639\u0629.",
    },
    clear: { en: "Clear", ar: "\u0645\u0633\u062D" },
    villa: { en: "Villas", ar: "\u0641\u0644\u0644" },
    villas: { en: "Villas", ar: "\u0641\u0644\u0644" },
    directory: { en: "Directory", ar: "\u0627\u0644\u062F\u0644\u064A\u0644" },
    settings: {
      en: "Settings",
      ar: "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",
    },
    stories: { en: "Stories", ar: "\u0627\u0644\u0642\u0635\u0635" },
    yourStory: { en: "Your story", ar: "\u0642\u0635\u062A\u0643" },
    storyPosted: {
      en: "Story posted, live for 24 hours",
      ar: "\u0627\u0644\u0642\u0635\u0629 \u0627\u062a\u0646\u0634\u0631\u062a\u060c \u0647\u062a\u0641\u0636\u0644 \u0662\u0664 \u0633\u0627\u0639\u0629",
    },
    next: { en: "Next", ar: "\u0627\u0644\u062A\u0627\u0644\u064A" },
    delete: { en: "Delete", ar: "\u062D\u0630\u0641" },
    hire: { en: "Hire", ar: "\u0648\u0638\u0651\u0641" },
    message: { en: "Message", ar: "\u0631\u0633\u0627\u0644\u0629" },
    jobs: { en: "jobs", ar: "\u0645\u0634\u0631\u0648\u0639" },
    forSale: { en: "For sale", ar: "\u0644\u0644\u0628\u064A\u0639" },
    deposit: {
      en: "Deposit",
      ar: "\u0627\u0644\u062A\u0623\u0645\u064A\u0646",
    },
    perMonth: { en: "month", ar: "\u0634\u0647\u0631" },
    perYear: { en: "year", ar: "\u0633\u0646\u0629" },
    trades: { en: "Trades", ar: "\u0635\u0646\u0627\u064A\u0639\u064A\u0629" },
    dealEmpty: {
      en: "No matching results.",
      ar: "\u0645\u0641\u064A\u0634 \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629.",
    },
    forRent: {
      en: "For rent",
      ar: "\u0644\u0644\u0625\u064A\u062C\u0627\u0631",
    },
    addMusic: {
      en: "Add music",
      ar: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0648\u0633\u064A\u0642\u0649",
    },
    noMusic: {
      en: "No music",
      ar: "\u0628\u062F\u0648\u0646 \u0645\u0648\u0633\u064A\u0642\u0649",
    },
    storyPost: {
      en: "Post story",
      ar: "\u0627\u0646\u0634\u0631 \u0627\u0644\u0633\u062A\u0648\u0631\u064A",
    },
    storyPhotoReady: {
      en: "Photo ready. Pick a track or post it silent.",
      ar: "\u0627\u0644\u0635\u0648\u0631\u0629 \u062C\u0627\u0647\u0632\u0629. \u0627\u062E\u062A\u0627\u0631 \u0645\u0648\u0633\u064A\u0642\u0649 \u0623\u0648 \u0627\u0646\u0634\u0631\u0647\u0627 \u0628\u062F\u0648\u0646 \u0635\u0648\u062A.",
    },
    storyVideoReady: {
      en: "Video ready. Pick a track or post it with its own sound.",
      ar: "\u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u062C\u0627\u0647\u0632. \u0627\u062E\u062A\u0627\u0631 \u0645\u0648\u0633\u064A\u0642\u0649 \u0623\u0648 \u0627\u0646\u0634\u0631\u0647 \u0628\u0635\u0648\u062A\u0647.",
    },
    storyTooBig: {
      en: "That file is over 25 MB. Pick a smaller one.",
      ar: "\u0627\u0644\u0645\u0644\u0641 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0662\u0665 \u0645\u064a\u062c\u0627. \u0627\u062e\u062a\u0627\u0631 \u0645\u0644\u0641 \u0623\u0635\u063a\u0631.",
    },
    storyTooLong: {
      en: "Videos can be up to 20 seconds. Trim it and try again.",
      ar: "\u0623\u0642\u0635\u0649 \u0645\u062f\u0629 \u0644\u0644\u0641\u064a\u062f\u064a\u0648 \u0662\u0660 \u062b\u0627\u0646\u064a\u0629. \u0642\u0635\u0651\u0631\u0647 \u0648\u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a.",
    },
    storyBadFile: {
      en: "That video could not be read. Try another file.",
      ar: "\u0645\u0634 \u0639\u0627\u0631\u0641 \u0623\u0642\u0631\u0627 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u062F\u0647. \u062C\u0631\u0651\u0628 \u0645\u0644\u0641 \u062A\u0627\u0646\u064A.",
    },
    storyReplyHint: {
      en: "Reply to this story",
      ar: "\u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0633\u062A\u0648\u0631\u064A",
    },
    storyReplySent: {
      en: "Sent to chat",
      ar: "\u0627\u062A\u0628\u0639\u062A \u0641\u064A \u0627\u0644\u0634\u0627\u062A",
    },
    viewZero: { en: "No views", ar: "\u0645\u0641\u064a\u0634 \u0645\u0634\u0627\u0647\u062f\u0627\u062a" },
    viewOne: { en: "1 view", ar: "\u0645\u0634\u0627\u0647\u062f\u0629 \u0648\u0627\u062d\u062f\u0629" },
    viewTwo: { en: "2 views", ar: "\u0645\u0634\u0627\u0647\u062f\u062a\u0627\u0646" },
    viewFew: { en: "{n} views", ar: "{n} \u0645\u0634\u0627\u0647\u062f\u0627\u062a" },
    viewMany: { en: "{n} views", ar: "{n} \u0645\u0634\u0627\u0647\u062f\u0629" },
    likeZero: { en: "No likes", ar: "\u0645\u0641\u064a\u0634 \u0625\u0639\u062c\u0627\u0628\u0627\u062a" },
    likeOne: { en: "1 like", ar: "\u0625\u0639\u062c\u0627\u0628 \u0648\u0627\u062d\u062f" },
    likeTwo: { en: "2 likes", ar: "\u0625\u0639\u062c\u0627\u0628\u0627\u0646" },
    likeFew: { en: "{n} likes", ar: "{n} \u0625\u0639\u062c\u0627\u0628\u0627\u062a" },
    likeMany: { en: "{n} likes", ar: "{n} \u0625\u0639\u062c\u0627\u0628\u064b\u0627" },
    reply: { en: "Reply", ar: "\u0631\u062f" },
    replyingTo: { en: "Replying to ", ar: "\u0628\u062a\u0631\u062f \u0639\u0644\u0649 " },
    signInToReply: {
      en: "Sign in to reply",
      ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0631\u062F.",
    },
    signInToLike: {
      en: "Sign in to like this.",
      ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0625\u0639\u062C\u0627\u0628 \u0628\u0647\u0630\u0627 \u0627\u0644\u0625\u0639\u0644\u0627\u0646.",
    },
    signInToSave: {
      en: "Sign in to save this.",
      ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u062D\u0641\u0638 \u0647\u0630\u0627 \u0627\u0644\u0625\u0639\u0644\u0627\u0646.",
    },
    signInToComment: {
      en: "Sign in to comment",
      ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u062A\u0639\u0644\u064A\u0642.",
    },
    commentFailed: {
      en: "Comment did not save. Try again.",
      ar: "\u0627\u0644\u062A\u0639\u0644\u064A\u0642 \u0645\u0627\u062A\u062D\u0641\u0638\u0634. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A.",
    },
    replyFailed: {
      en: "Reply did not send. Try again.",
      ar: "\u0627\u0644\u0631\u062F \u0645\u0627\u0628\u0639\u062A\u0634. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A.",
    },
    likeFailed: {
      en: "Like did not send. Try again.",
      ar: "\u0627\u0644\u0644\u0627\u064A\u0643 \u0645\u0627\u0628\u0639\u062A\u0634. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A.",
    },
    emoji: { en: "Emoji", ar: "\u0625\u064A\u0645\u0648\u062C\u064A" },
    photoFailed: {
      en: "Photo could not load",
      ar: "\u0645\u0634 \u0639\u0627\u0631\u0641 \u0623\u062D\u0645\u0651\u0644 \u0627\u0644\u0635\u0648\u0631\u0629.",
    },
    recordVoice: {
      en: "Record a voice note",
      ar: "\u0633\u062C\u0651\u0644 \u0631\u0633\u0627\u0644\u0629 \u0635\u0648\u062A\u064A\u0629",
    },
    recording: { en: "Recording", ar: "\u0628\u064A\u0633\u062C\u0644" },
    voiceDenied: {
      en: "Microphone access was refused. Allow it in your browser settings and try again.",
      ar: "\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0645\u0631\u0641\u0648\u0636. \u0627\u0633\u0645\u062D \u0644\u0647 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A.",
    },
    voiceUnsupported: {
      en: "This browser cannot record audio.",
      ar: "\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0647 \u0645\u0634 \u0628\u064A\u062F\u0639\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0635\u0648\u062A.",
    },
    voiceFailed: {
      en: "Could not start recording. Try again.",
      ar: "\u0645\u0634 \u0639\u0627\u0631\u0641 \u0623\u0628\u062F\u0623 \u0627\u0644\u062A\u0633\u062C\u064A\u0644. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A.",
    },
    voiceEmpty: {
      en: "That recording was empty, so nothing was sent.",
      ar: "\u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0643\u0627\u0646 \u0641\u0627\u0636\u064A\u060C \u0641\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0627\u062A\u0628\u0639\u062A\u062A.",
    },
    voiceUploading: {
      en: "Sending voice note\u2026",
      ar: "\u0628\u064A\u0628\u0639\u062A \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0635\u0648\u062A\u064A\u0629\u2026",
    },
    voicePlaybackFailed: {
      en: "Could not play this voice note.",
      ar: "\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u062F\u064A \u0645\u0634 \u0628\u062A\u0634\u062A\u063A\u0644.",
    },
    play: { en: "Play", ar: "\u062A\u0634\u063A\u064A\u0644" },
    pause: {
      en: "Pause",
      ar: "\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A",
    },
    reviews: { en: "reviews", ar: "\u062A\u0642\u064A\u064A\u0645" },
    reviewsPl: {
      en: "reviews",
      ar: "\u062A\u0642\u064A\u064A\u0645\u0627\u062A",
    },
    reviewsOne: { en: "review", ar: "\u062A\u0642\u064A\u064A\u0645" },
    verifyTitle: {
      en: "Verify your identity",
      ar: "\u0623\u0643\u0651\u062F \u0647\u0648\u064A\u062A\u0643",
    },
    verifyIntro: {
      en: "Upload your national ID or passport, take a live selfie and add a profile picture. You get the blue checkmark when it is done.",
      ar: "\u0627\u0631\u0641\u0639 \u0628\u0637\u0627\u0642\u062A\u0643 \u0623\u0648 \u062C\u0648\u0627\u0632 \u0633\u0641\u0631\u0643\u060C \u0648\u062E\u062F \u0633\u064A\u0644\u0641\u064A \u0645\u0628\u0627\u0634\u0631\u060C \u0648\u0636\u064A\u0641 \u0635\u0648\u0631\u0629 \u062D\u0633\u0627\u0628\u0643. \u0648\u062A\u0627\u062E\u062F \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0632\u0631\u0642\u0627\u0621 \u0644\u0645\u0627 \u062A\u062E\u0644\u0635.",
    },
    demoNoUpload: {
      en: "Demo only. The ID and selfie stay in memory on this page: no upload, no request, no storage. The profile picture is saved on this device only, so it survives a reload.",
      ar: "\u062A\u062C\u0631\u064A\u0628\u064A \u0628\u0633. \u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0648\u0627\u0644\u0633\u064A\u0644\u0641\u064A \u0628\u062A\u0641\u0636\u0644 \u0641\u064A \u0627\u0644\u0630\u0627\u0643\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u062F\u064A: \u0644\u0627 \u0631\u0641\u0639 \u0648\u0644\u0627 \u0625\u0631\u0633\u0627\u0644 \u0648\u0644\u0627 \u062A\u062E\u0632\u064A\u0646. \u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644 \u0628\u062A\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647 \u0628\u0633 \u0639\u0634\u0627\u0646 \u062A\u0641\u0636\u0644 \u0628\u0639\u062F \u0627\u0644\u062A\u062D\u062F\u064A\u062B.",
    },
    resetData: {
      en: "Reset demo data",
      ar: "\u0645\u0633\u062D \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629",
    },
    resetHint: {
      en: "Clears your posts, likes, comments, chats and verification on this device.",
      ar: "\u064A\u0645\u0633\u062D \u0645\u0646\u0634\u0648\u0631\u0627\u062A\u0643 \u0648\u0625\u0639\u062C\u0627\u0628\u0627\u062A\u0643 \u0648\u062A\u0639\u0644\u064A\u0642\u0627\u062A\u0643 \u0648\u0645\u062D\u0627\u062F\u062B\u0627\u062A\u0643 \u0648\u0627\u0644\u062A\u062D\u0642\u0642 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632.",
    },
    resetConfirm: {
      en: "Tap again to reset",
      ar: "\u0627\u0636\u063A\u0637 \u062A\u0627\u0646\u064A \u0644\u0644\u0645\u0633\u062D",
    },
    resetDone: {
      en: "Demo data reset",
      ar: "\u062A\u0645 \u0645\u0633\u062D \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629",
    },
    continue: { en: "Continue", ar: "\u0643\u0645\u0651\u0644" },
    signUp: {
      en: "Create an account",
      ar: "\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628",
    },
    withGoogle: {
      en: "Continue with Google",
      ar: "\u0643\u0645\u0651\u0644 \u0628\u062D\u0633\u0627\u0628 \u062C\u0648\u062C\u0644",
    },
    withEmail: {
      en: "Continue with email",
      ar: "\u0643\u0645\u0651\u0644 \u0628\u0627\u0644\u0625\u064A\u0645\u064A\u0644",
    },
    withPhone: {
      en: "Continue with phone",
      ar: "\u0643\u0645\u0651\u0644 \u0628\u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644",
    },
    emailLabel: {
      en: "Email",
      ar: "\u0627\u0644\u0625\u064A\u0645\u064A\u0644",
    },
    phoneLabel: {
      en: "Phone number",
      ar: "\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644",
    },
    nameLabel: {
      en: "Full name",
      ar: "\u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0643\u0627\u0645\u0644",
    },
    idStep: {
      en: "National ID or passport",
      ar: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0642\u0648\u0645\u064A \u0623\u0648 \u062C\u0648\u0627\u0632 \u0627\u0644\u0633\u0641\u0631",
    },
    selfieStep: {
      en: "Live selfie",
      ar: "\u0633\u064A\u0644\u0641\u064A \u0645\u0628\u0627\u0634\u0631",
    },
    photoStep: {
      en: "Profile picture",
      ar: "\u0635\u0648\u0631\u0629 \u0627\u0644\u062D\u0633\u0627\u0628",
    },
    uploadPhoto: {
      en: "Choose a file",
      ar: "\u0627\u062E\u062A\u0627\u0631 \u0635\u0648\u0631\u0629",
    },
    takePhoto: {
      en: "Take a photo",
      ar: "\u062E\u062F \u0635\u0648\u0631\u0629",
    },
    chosenFile: {
      en: "Chosen",
      ar: "\u062A\u0645 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631",
    },
    verifiedDone: {
      en: "You are verified",
      ar: "\u062A\u0645 \u062A\u0648\u062B\u064A\u0642 \u062D\u0633\u0627\u0628\u0643",
    },
    verifiedBody: {
      en: "The blue checkmark now shows on your profile and on every post you publish.",
      ar: "\u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0632\u0631\u0642\u0627\u0621 \u0638\u0627\u0647\u0631\u0629 \u0639\u0644\u0649 \u062D\u0633\u0627\u0628\u0643 \u0648\u0639\u0644\u0649 \u0643\u0644 \u0625\u0639\u0644\u0627\u0646 \u0628\u062A\u0646\u0634\u0631\u0647.",
    },
    balance: { en: "Balance", ar: "\u0627\u0644\u0631\u0635\u064A\u062F" },
    security: {
      en: "Account security",
      ar: "\u0623\u0645\u0646 \u0627\u0644\u062D\u0633\u0627\u0628",
    },
    twoFA: {
      en: "Two-step verification",
      ar: "\u0627\u0644\u062A\u062D\u0642\u0642 \u0628\u062E\u0637\u0648\u062A\u064A\u0646",
    },
    twoFAUnavailable: {
      en: "Not available yet. It needs a verified phone number and an SMS code.",
      ar: "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u062D\u0627\u0644\u064A\u064B\u0627. \u064A\u062A\u0637\u0644\u0628 \u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0645\u0648\u062B\u0651\u0642\u064B\u0627 \u0648\u0631\u0645\u0632 \u062A\u062D\u0642\u0642 \u0639\u0628\u0631 \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u0642\u0635\u064A\u0631\u0629.",
    },
    notInPrototype: { en: "Not yet", ar: "\u0642\u0631\u064A\u0628\u064B\u0627" },
    sessions: {
      en: "Active sessions",
      ar: "\u0627\u0644\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0646\u0634\u0637\u0629",
    },
    verifiedStatus: {
      en: "Verification",
      ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642",
    },
    noSavedYet: {
      en: "Nothing saved yet.",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0645\u062D\u0641\u0648\u0638\u0629.",
    },
    noPostsYet: {
      en: "No posts yet.",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u0645\u0646\u0634\u0648\u0631\u0627\u062A.",
    },
    settingsHint: {
      en: "Account, privacy, notifications, theme and language",
      ar: "\u0627\u0644\u062d\u0633\u0627\u0628 \u0648\u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629 \u0648\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062a \u0648\u0627\u0644\u0645\u0638\u0647\u0631 \u0648\u0627\u0644\u0644\u063a\u0629",
    },
    darkMode: {
      en: "Dark mode",
      ar: "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064A\u0644\u064A",
    },
    languageRow: { en: "Language", ar: "\u0627\u0644\u0644\u063A\u0629" },
    appearance: {
      en: "Appearance and language",
      ar: "\u0627\u0644\u0645\u0638\u0647\u0631 \u0648\u0627\u0644\u0644\u063A\u0629",
    },
    langName: {
      en: "English",
      ar: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
    },
    boost: {
      en: "Boost a post",
      ar: "\u0631\u0648\u0651\u062C \u0645\u0646\u0634\u0648\u0631",
    },
    addProperty: {
      en: "Add a property",
      ar: "\u0623\u0636\u0641 \u0639\u0642\u0627\u0631",
    },
    addService: {
      en: "Add a service",
      ar: "\u0623\u0636\u0641 \u062E\u062F\u0645\u0629",
    },
    close: { en: "Close", ar: "\u0625\u063A\u0644\u0627\u0642" },
    step: { en: "Step", ar: "\u062E\u0637\u0648\u0629" },
    finish: { en: "Finish", ar: "\u0625\u0646\u0647\u0627\u0621" },
    verifiedPro: { en: "Verified", ar: "\u0645\u0648\u062B\u0651\u0642" },
    notVerified: {
      en: "Not verified",
      ar: "\u063A\u064A\u0631 \u0645\u0648\u062B\u0651\u0642",
    },
    tapToView: {
      en: "Tap a ring to watch",
      ar: "\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0633\u062A\u0648\u0631\u064A \u0644\u0644\u0645\u0634\u0627\u0647\u062F\u0629",
    },
    obWelcomeTitle: {
      en: "Buy, build and hire, in one place.",
      ar: "\u0627\u0634\u062A\u0631\u064A \u0648\u0627\u0628\u0646\u064A \u0648\u0648\u0638\u0651\u0641\u060C \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F.",
    },
    obWelcomeBody: {
      en: "Arx puts property listings next to the engineers, contractors and workers who build them. A working prototype, on demo data.",
      ar: "\u0623\u0631\u0643\u0633 \u0628\u064A\u062D\u0637 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u0639\u0642\u0627\u0631\u064A\u0629 \u062C\u0646\u0628 \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646 \u0648\u0627\u0644\u0645\u0642\u0627\u0648\u0644\u064A\u0646 \u0648\u0627\u0644\u0639\u0645\u0627\u0644 \u0627\u0644\u0644\u064A \u0628\u064A\u0628\u0646\u0648\u0647\u0627. \u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0634\u063A\u0627\u0644\u0629 \u0639\u0644\u0649 \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0647\u0645\u064A\u0629.",
    },
    obStart: {
      en: "Get started",
      ar: "\u064A\u0644\u0627 \u0646\u0628\u062F\u0623",
    },
    signUpHint: {
      en: "Walk through the sign-up and verification flow.",
      ar: "\u0634\u0648\u0641 \u062E\u0637\u0648\u0627\u062A \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628 \u0648\u0627\u0644\u062A\u0648\u062B\u064A\u0642.",
    },
    obMethodTitle: {
      en: "How do you want to sign in?",
      ar: "\u062A\u062D\u0628 \u062A\u062F\u062E\u0644 \u0625\u0632\u0627\u064A\u061F",
    },
    obMethodNote: {
      en: "Any of them works. This is a demo, so no account is created anywhere.",
      ar: "\u0623\u064A \u0637\u0631\u064A\u0642\u0629 \u0628\u062A\u0646\u0641\u0639. \u062F\u064A \u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629\u060C \u0641\u0645\u0641\u064A\u0634 \u062D\u0633\u0627\u0628 \u0628\u064A\u062A\u0639\u0645\u0644 \u0641\u064A \u0623\u064A \u0645\u0643\u0627\u0646.",
    },
    obNameTitle: {
      en: "What should people call you?",
      ar: "\u0627\u0644\u0646\u0627\u0633 \u062A\u0646\u0627\u062F\u064A\u0643 \u0625\u064A\u0647\u061F",
    },
    obNameNote: {
      en: "This is the name on your posts and in your messages.",
      ar: "\u0647\u0630\u0627 \u0647\u0648 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0630\u064A \u064A\u0638\u0647\u0631 \u0639\u0644\u0649 \u0645\u0646\u0634\u0648\u0631\u0627\u062A\u0643 \u0648\u0641\u064A \u0631\u0633\u0627\u0626\u0644\u0643.",
    },
    obContactTitle: {
      en: "Where do people reach you?",
      ar: "\u0646\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0627\u0643 \u0641\u064A\u0646\u061F",
    },
    obContactNote: {
      en: "It is not sent anywhere. It only fills your demo profile.",
      ar: "\u0645\u0634 \u0628\u064A\u062A\u0628\u0639\u062A \u0644\u0623\u064A \u062D\u062A\u0629. \u0628\u064A\u0645\u0644\u0627 \u062D\u0633\u0627\u0628\u0643 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A \u0628\u0633.",
    },
    obVerifyTitle: {
      en: "Get your blue badge",
      ar: "\u062E\u062F \u0639\u0644\u0627\u0645\u062A\u0643 \u0627\u0644\u0632\u0631\u0642\u0627\u0621",
    },
    obVerifyBody: {
      en: "Three quick steps: your ID, a selfie, and a profile picture. All of it is simulated, nothing leaves this device.",
      ar: "\u062A\u0644\u0627\u062A \u062E\u0637\u0648\u0627\u062A \u0633\u0631\u064A\u0639\u0629: \u0627\u0644\u0628\u0637\u0627\u0642\u0629\u060C \u0633\u064A\u0644\u0641\u064A\u060C \u0648\u0635\u0648\u0631\u0629 \u062D\u0633\u0627\u0628. \u0643\u0644\u0647 \u062A\u062C\u0631\u064A\u0628\u064A\u060C \u0648\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0628\u062A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647.",
    },
    obVerifyStart: {
      en: "Start verification",
      ar: "\u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u0648\u062B\u064A\u0642",
    },
    obSkip: {
      en: "Skip for now",
      ar: "\u0639\u062F\u0651\u064A \u062F\u0644\u0648\u0642\u062A\u064A",
    },
    obDoneTitle: {
      en: "You are in",
      ar: "\u0623\u0647\u0644\u0627\u064B \u0628\u064A\u0643",
    },
    obDoneBody: {
      en: "Your account is ready and the blue badge is on your profile.",
      ar: "\u062D\u0633\u0627\u0628\u0643 \u062C\u0627\u0647\u0632 \u0648\u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0632\u0631\u0642\u0627\u0621 \u0638\u0627\u0647\u0631\u0629 \u0639\u0644\u0649 \u0628\u0631\u0648\u0641\u0627\u064A\u0644\u0643.",
    },
    obEnter: {
      en: "Open Arx",
      ar: "\u0627\u0641\u062A\u062D \u0623\u0631\u0643\u0633",
    },
    obSimulated: {
      en: "Simulated. No upload, no request, nothing stored.",
      ar: "\u0648\u0636\u0639 \u062A\u062C\u0631\u064A\u0628\u064A. \u0645\u0641\u064A\u0634 \u0631\u0641\u0639 \u0648\u0644\u0627 \u0625\u0631\u0633\u0627\u0644 \u0648\u0644\u0627 \u062A\u062E\u0632\u064A\u0646.",
    },
    admin: {
      en: "Admin panel",
      ar: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629",
    },
    adminHint: {
      en: "Owner only. Passcode protected.",
      ar: "\u0644\u0644\u0645\u0627\u0644\u0643 \u0628\u0633. \u0645\u062D\u0645\u064A\u0629 \u0628\u0643\u0648\u062F.",
    },
    adminPassTitle: {
      en: "Admin passcode",
      ar: "\u0643\u0648\u062F \u0627\u0644\u0625\u062F\u0627\u0631\u0629",
    },
    adminPassHint: {
      en: "Demo passcode is 1234. In a real deployment the admin role is checked on the server, not on the device.",
      ar: "\u0627\u0644\u0643\u0648\u062f \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a \u0661\u0662\u0663\u0664. \u0641\u064a \u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u062d\u0642\u064a\u0642\u064a\u0629 \u0635\u0644\u0627\u062d\u064a\u0629 \u0627\u0644\u0623\u062f\u0645\u0646 \u0628\u062a\u062a\u0623\u0643\u062f \u0639\u0644\u0649 \u0627\u0644\u0633\u064a\u0631\u0641\u0631\u060c \u0645\u0634 \u0639\u0644\u0649 \u0627\u0644\u062c\u0647\u0627\u0632.",
    },
    adminWrong: {
      en: "Wrong passcode. Try again.",
      ar: "\u0627\u0644\u0643\u0648\u062F \u063A\u0644\u0637. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A.",
    },
    adminEnter: { en: "Enter", ar: "\u062F\u062E\u0648\u0644" },
    adminLock: { en: "Lock", ar: "\u0642\u0641\u0644" },
    adminOverview: {
      en: "Overview",
      ar: "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629",
    },
    adminUsers: {
      en: "Users",
      ar: "\u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646",
    },
    adminListings: {
      en: "Listings",
      ar: "\u0627\u0644\u0639\u0642\u0627\u0631\u0627\u062A",
    },
    adminReports: {
      en: "Reports",
      ar: "\u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A",
    },
    adminApprove: { en: "Approve", ar: "\u0648\u0627\u0641\u0642" },
    adminReject: { en: "Reject", ar: "\u0627\u0631\u0641\u0636" },
    adminRemove: { en: "Remove", ar: "\u0627\u062D\u0630\u0641" },
    adminRestore: { en: "Restore", ar: "\u0631\u062C\u0651\u0639" },
    adminDismiss: { en: "Dismiss", ar: "\u062A\u062C\u0627\u0647\u0644" },
    adminNoReports: {
      en: "No reports. Nothing flagged.",
      ar: "\u0645\u0641\u064A\u0634 \u0628\u0644\u0627\u063A\u0627\u062A.",
    },
    adminAbout: {
      en: "Prototype admin: the passcode lives on this device and no server checks it. A real deployment needs a server-side role check before anyone reaches this screen.",
      ar: "\u0625\u062F\u0627\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629: \u0627\u0644\u0643\u0648\u062F \u0645\u062D\u0641\u0648\u0638 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647 \u0648\u0645\u0641\u064A\u0634 \u0633\u064A\u0631\u0641\u0631 \u0628\u064A\u062A\u0623\u0643\u062F \u0645\u0646\u0647. \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u062D\u062A\u0627\u062C\u0629 \u0635\u0644\u0627\u062D\u064A\u0629 \u0623\u062F\u0645\u0646 \u0639\u0644\u0649 \u0627\u0644\u0633\u064A\u0631\u0641\u0631 \u0642\u0628\u0644 \u0623\u064A \u062D\u062F \u064A\u0648\u0635\u0644 \u0644\u0644\u0634\u0627\u0634\u0629 \u062F\u064A.",
    },
    stPending: {
      en: "Pending review",
      ar: "\u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629",
    },
    stRejected: { en: "Rejected", ar: "\u0645\u0631\u0641\u0648\u0636" },
    stRemoved: { en: "Removed", ar: "\u0645\u062D\u0630\u0648\u0641" },
    statUsers: {
      en: "Users",
      ar: "\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646",
    },
    statVerified: {
      en: "Verified",
      ar: "\u0645\u0648\u062B\u0651\u0642\u064A\u0646",
    },
    statListings: {
      en: "Listings",
      ar: "\u0627\u0644\u0639\u0642\u0627\u0631\u0627\u062A",
    },
    statReports: { en: "Reports", ar: "\u0628\u0644\u0627\u063A\u0627\u062A" },
    liveMode: {
      en: "Live database",
      ar: "\u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629",
    },
    demoMode: {
      en: "Demo mode",
      ar: "\u0648\u0636\u0639 \u062A\u062C\u0631\u064A\u0628\u064A",
    },
    liveSignIn: {
      en: "Sign in",
      ar: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644",
    },
    liveSignUp: {
      en: "Create account",
      ar: "\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628",
    },
    liveSignOut: {
      en: "Sign out",
      ar: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C",
    },
    liveAccount: {
      en: "Live account",
      ar: "\u062D\u0633\u0627\u0628 \u062D\u0642\u064A\u0642\u064A",
    },
    liveAccountHint: {
      en: "Sign in to use your real account.",
      ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0639\u0634\u0627\u0646 \u062A\u0633\u062A\u062E\u062F\u0645 \u062D\u0633\u0627\u0628\u0643 \u0627\u0644\u062D\u0642\u064A\u0642\u064A.",
    },
    livePassword: {
      en: "Password",
      ar: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631",
    },
    liveAuthNote: {
      en: "Real accounts. Email and password only.",
      ar: "\u062D\u0633\u0627\u0628\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629. \u0628\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0628\u0633.",
    },
    liveGoogle: {
      en: "Continue with Google",
      ar: "\u0643\u0645\u0651\u0644 \u0628\u062D\u0633\u0627\u0628 \u062C\u0648\u062C\u0644",
    },
    liveGoogleOff: {
      en: "Google sign-in is not switched on yet. Email works now.",
      ar: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u062C\u0648\u062C\u0644 \u063A\u064A\u0631 \u0645\u0641\u0639\u0651\u0644 \u062D\u0627\u0644\u064A\u064B\u0627. \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A.",
    },
    editProfile: {
      en: "Edit profile",
      ar: "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644",
    },
    changePhoto: {
      en: "Change photo",
      ar: "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0635\u0648\u0631\u0629",
    },
    changeCover: {
      en: "Change cover",
      ar: "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u063A\u0644\u0627\u0641",
    },
    specialtyLabel: {
      en: "Specialty",
      ar: "\u0627\u0644\u062A\u062E\u0635\u0635",
    },
    specialtyHint: {
      en: "Broker, structural engineer, tiler",
      ar: "\u0648\u0633\u064A\u0637 \u0639\u0642\u0627\u0631\u064A\u060C \u0645\u0647\u0646\u062F\u0633 \u0625\u0646\u0634\u0627\u0626\u064A\u060C \u0645\u0628\u0644\u0637",
    },
    cityLabel: { en: "City", ar: "\u0627\u0644\u0645\u062F\u064A\u0646\u0629" },
    bioLabel: {
      en: "About you",
      ar: "\u0646\u0628\u0630\u0629 \u0639\u0646\u0643",
    },
    profileSaved: {
      en: "Profile saved",
      ar: "\u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644 \u0627\u062A\u062D\u062F\u0651\u062B",
    },
    save: { en: "Save", ar: "\u062D\u0641\u0638" },
    cancel: { en: "Cancel", ar: "\u0625\u0644\u063A\u0627\u0621" },
    liveNeedFields: {
      en: "Enter your email and a password of at least 6 characters.",
      ar: "\u0627\u0643\u062a\u0628 \u0627\u0644\u0625\u064a\u0645\u064a\u0644 \u0648\u0643\u0644\u0645\u0629 \u0633\u0631 \u0666 \u062d\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.",
    },
    liveWorking: { en: "Working...", ar: "\u0644\u062D\u0638\u0629..." },
    liveNeedAccount: {
      en: "No account yet? Create one",
      ar: "\u0645\u0639\u0646\u062F\u0643\u0634 \u062D\u0633\u0627\u0628\u061F \u0627\u0639\u0645\u0644 \u0648\u0627\u062D\u062F",
    },
    liveHaveAccount: {
      en: "Already have an account? Sign in",
      ar: "\u0639\u0646\u062F\u0643 \u062D\u0633\u0627\u0628\u061F \u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644",
    },
    liveCheckEmail: {
      en: "Confirm your email",
      ar: "\u0623\u0643\u0651\u062F \u0625\u064A\u0645\u064A\u0644\u0643",
    },
    liveCheckEmailBody: {
      en: "The account is created. Open the confirmation link we just emailed you, then sign in here. The mailer allows a couple of emails an hour, so if nothing arrives, wait and resend.",
      ar: "\u0627\u0644\u062D\u0633\u0627\u0628 \u0627\u062A\u0639\u0645\u0644. \u0627\u0641\u062A\u062D \u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0644\u064A \u0628\u0639\u062A\u0646\u0627\u0647 \u0639\u0644\u0649 \u0627\u0644\u0625\u064A\u0645\u064A\u0644\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0647\u0646\u0627. \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0645\u062D\u062F\u0648\u062F \u0628\u0643\u0627\u0645 \u0625\u064A\u0645\u064A\u0644 \u0641\u064A \u0627\u0644\u0633\u0627\u0639\u0629\u060C \u0641\u0644\u0648 \u0645\u062C\u0627\u0634 \u062D\u0627\u062C\u0629 \u0627\u0633\u062A\u0646\u0649 \u0648\u0627\u0628\u0639\u062A \u062A\u0627\u0646\u064A.",
    },
    liveResend: {
      en: "Resend the email",
      ar: "\u0627\u0628\u0639\u062A \u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062A\u0627\u0646\u064A",
    },
    liveResent: {
      en: "Sent again. Check your inbox.",
      ar: "\u0627\u062A\u0628\u0639\u062A \u062A\u0627\u0646\u064A. \u0628\u0635 \u0639\u0644\u0649 \u0627\u0644\u0625\u064A\u0645\u064A\u0644.",
    },
    liveDemoNote: {
      en: "Without an account the app stays in demo mode, on demo data stored on this device.",
      ar: "\u0645\u0646 \u063A\u064A\u0631 \u062D\u0633\u0627\u0628 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0628\u064A\u0641\u0636\u0644 \u0641\u064A \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u060C \u0639\u0644\u0649 \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0647\u0645\u064A\u0629 \u0645\u062D\u0641\u0648\u0638\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647.",
    },
    liveNotAdmin: {
      en: "This account is not an admin.",
      ar: "\u0627\u0644\u062D\u0633\u0627\u0628 \u062F\u0647 \u0645\u0634 \u0623\u062F\u0645\u0646.",
    },
    liveNotAdminBody: {
      en: "Admin access is granted in the database, not in the app. Sign in with the owner account, or ask for the admin role.",
      ar: "\u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u0623\u062F\u0645\u0646 \u0628\u062A\u062A\u062D\u062F\u062F \u0641\u064A \u0627\u0644\u0633\u064A\u0631\u0641\u0631\u060C \u0645\u0634 \u0641\u064A \u0627\u0644\u062A\u0637\u0628\u064A\u0642. \u0633\u062C\u0651\u0644 \u0628\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0627\u0644\u0643 \u0623\u0648 \u0627\u0637\u0644\u0628 \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u0623\u062F\u0645\u0646.",
    },
    liveAdminNote: {
      en: "Signed in with a real account. Hiding, deleting and KYC decisions are written to the tables.",
      ar: "\u0645\u0633\u062C\u0651\u0644 \u0628\u062D\u0633\u0627\u0628 \u062D\u0642\u064A\u0642\u064A. \u0627\u0644\u0625\u062E\u0641\u0627\u0621 \u0648\u0627\u0644\u062D\u0630\u0641 \u0648\u0642\u0631\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0628\u062A\u062A\u0643\u062A\u0628 \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0648\u0644.",
    },
    liveEmpty: {
      en: "Nothing here yet.",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u0625\u0639\u0644\u0627\u0646\u0627\u062A.",
    },
    follow: { en: "Follow", ar: "\u0645\u062A\u0627\u0628\u0639\u0629" },
    photoHint: {
      en: "A post with a photo gets far more replies. You can still post without one.",
      ar: "\u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0627\u0644\u0630\u064A \u064A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u064A\u062D\u0635\u0644 \u0639\u0644\u0649 \u0631\u062F\u0648\u062F \u0623\u0643\u062B\u0631. \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0646\u0634\u0631 \u0628\u062F\u0648\u0646 \u0635\u0648\u0631\u0629.",
    },
    reviews: {
      en: "Reviews",
      ar: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A",
    },
    addReview: {
      en: "Add a review",
      ar: "\u0623\u0636\u0641 \u062A\u0642\u064A\u064A\u0645",
    },
    editReview: {
      en: "Edit your review",
      ar: "\u0639\u062F\u0651\u0644 \u062A\u0642\u064A\u064A\u0645\u0643",
    },
    reviewCount: {
      en: "{n} reviews",
      ar: "{n} \u062A\u0642\u064A\u064A\u0645",
    },
    reviewCountOne: {
      en: "1 review",
      ar: "\u062A\u0642\u064A\u064A\u0645 \u0648\u0627\u062D\u062F",
    },
    reviewEmpty: {
      en: "No reviews yet.",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062A\u0642\u064A\u064A\u0645\u0627\u062A.",
    },
    reviewTapStars: {
      en: "Tap the stars",
      ar: "\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0646\u062C\u0648\u0645",
    },
    reviewPickStars: {
      en: "Pick a star rating first.",
      ar: "\u0627\u062E\u062A\u0627\u0631 \u0639\u062F\u062F \u0627\u0644\u0646\u062C\u0648\u0645 \u0627\u0644\u0623\u0648\u0644.",
    },
    reviewCommentHint: {
      en: "How was the work? Quality, timing, communication.",
      ar: "\u0627\u0644\u0634\u063A\u0644 \u0643\u0627\u0646 \u0625\u0632\u0627\u064A\u061F \u0627\u0644\u062C\u0648\u062F\u0629\u060C \u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F\u060C \u0627\u0644\u062A\u0639\u0627\u0645\u0644.",
    },
    reviewSubmit: {
      en: "Send review",
      ar: "\u0627\u0628\u0639\u062A \u0627\u0644\u062A\u0642\u064A\u064A\u0645",
    },
    reviewThanks: {
      en: "Review saved",
      ar: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0627\u062A\u0633\u062C\u0644",
    },
    reviewThanksBody: {
      en: "Thanks, your review is on the profile now.",
      ar: "\u0634\u0643\u0631\u064B\u0627\u060C \u062A\u0642\u064A\u064A\u0645\u0643 \u0638\u0647\u0631 \u0639\u0644\u0649 \u062D\u0633\u0627\u0628\u0643.",
    },
    reviewDemoNote: {
      en: "Demo mode: the review stays on this device.",
      ar: "\u0648\u0636\u0639 \u062A\u062C\u0631\u064A\u0628\u064A: \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0628\u064A\u0641\u0636\u0644 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632.",
    },
    more: { en: "More", ar: "\u0627\u0644\u0645\u0632\u064A\u062F" },
    report: { en: "Report", ar: "\u0625\u0628\u0644\u0627\u063A" },
    hideStories: { en: "Hide", ar: "\u0625\u062e\u0641\u0627\u0621" },
    muteUser: { en: "Mute", ar: "\u0643\u062a\u0645" },
    storyHidden: {
      en: "Hidden. Their stories will not show again.",
      ar: "\u0627\u062A\u062E\u0641\u062A. \u0633\u062A\u0648\u0631\u064A\u0647\u0627\u062A\u0647\u0645 \u0645\u0634 \u0647\u062A\u0638\u0647\u0631 \u062A\u0627\u0646\u064A.",
    },
    storyMuted: {
      en: "Muted. Their stories stay out of your bar.",
      ar: "\u0627\u062A\u0643\u062A\u0645. \u0633\u062A\u0648\u0631\u064A\u0647\u0627\u062A\u0647\u0645 \u0645\u0634 \u0647\u062A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0634\u0631\u064A\u0637.",
    },
    storyGone: {
      en: "This story is no longer available.",
      ar: "\u0627\u0644\u0633\u062A\u0648\u0631\u064A \u062F\u064A \u0645\u0627\u0628\u0642\u062A\u0634 \u0645\u0648\u062C\u0648\u062F\u0629.",
    },
    reportTitle: {
      en: "Report this",
      ar: "\u0625\u0628\u0644\u0627\u063A \u0639\u0646 \u0627\u0644\u0645\u062D\u062A\u0648\u0649",
    },
    reportPickReason: {
      en: "Pick a reason first.",
      ar: "\u0627\u062E\u062A\u0627\u0631 \u0633\u0628\u0628 \u0627\u0644\u0623\u0648\u0644.",
    },
    reportNote: {
      en: "Anything else we should know? (optional)",
      ar: "\u0623\u064A \u062A\u0641\u0627\u0635\u064A\u0644 \u062A\u0627\u0646\u064A\u0629\u061F (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",
    },
    reportSend: {
      en: "Send report",
      ar: "\u0627\u0628\u0639\u062A \u0627\u0644\u0628\u0644\u0627\u063A",
    },
    reportThanks: {
      en: "We got it",
      ar: "\u0648\u0635\u0644\u0646\u0627 \u0627\u0644\u0628\u0644\u0627\u063A",
    },
    reportThanksBody: {
      en: "Your report is with the team. It is saved and will be reviewed.",
      ar: "\u0628\u0644\u0627\u063A\u0643 \u0648\u0635\u0644 \u0644\u0644\u0641\u0631\u064A\u0642. \u0627\u062A\u0633\u062C\u0644 \u0648\u0647\u064A\u062A\u0634\u0627\u0641.",
    },
    reportAlready: {
      en: "Already reported",
      ar: "\u0645\u0628\u0644\u0651\u063A \u0639\u0646\u0647 \u0628\u0627\u0644\u0641\u0639\u0644",
    },
    reportAlreadyBody: {
      en: "You already reported this. It is waiting for review.",
      ar: "\u0627\u0646\u062A \u0628\u0644\u063A\u062A \u0639\u0646 \u062F\u0647 \u0642\u0628\u0644 \u0643\u062F\u0647. \u0645\u0633\u062A\u0646\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",
    },
    reportDemoThanks: {
      en: "Demo mode: nothing was sent",
      ar: "\u0648\u0636\u0639 \u062A\u062C\u0631\u064A\u0628\u064A: \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0627\u062A\u0628\u0639\u062A\u062A",
    },
    reportDemoThanksBody: {
      en: "In the live app this goes to the team. Nothing was recorded here.",
      ar: "\u0641\u064A \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0627\u0644\u0628\u0644\u0627\u063A \u0628\u064A\u0631\u0648\u062D \u0644\u0644\u0641\u0631\u064A\u0642. \u0647\u0646\u0627 \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0627\u062A\u0633\u062C\u0644\u062A.",
    },
    reportDemoNote: {
      en: "Demo mode: nothing is sent anywhere.",
      ar: "\u0648\u0636\u0639 \u062A\u062C\u0631\u064A\u0628\u064A: \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0628\u062A\u062A\u0628\u0639\u062A \u0644\u0623\u064A \u0645\u0643\u0627\u0646.",
    },
    reportSupport: {
      en: "Report a problem",
      ar: "\u0628\u0644\u0651\u063A \u0639\u0646 \u0645\u0634\u0643\u0644\u0629",
    },
    reportSupportHint: {
      en: "Send a bug or feedback to the team",
      ar: "\u0627\u0628\u0639\u062A \u0645\u0634\u0643\u0644\u0629 \u0623\u0648 \u0645\u0644\u0627\u062D\u0638\u0629 \u0644\u0644\u0641\u0631\u064A\u0642",
    },
    reportSupportLabel: {
      en: "Support message",
      ar: "\u0631\u0633\u0627\u0644\u0629 \u0644\u0644\u062F\u0639\u0645",
    },
    adminHandle: { en: "Handle", ar: "\u0627\u062A\u0635\u0631\u0641" },
    appLock: {
      en: "App lock",
      ar: "\u0642\u0641\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642",
    },
    appLockOn: {
      en: "On \u00b7 asks for your PIN when the app opens",
      ar: "\u0645\u0641\u0639\u0651\u0644 \u00b7 \u0628\u064a\u0637\u0644\u0628 \u0627\u0644\u0631\u0642\u0645 \u0644\u0645\u0627 \u062a\u0641\u062a\u062d \u0627\u0644\u062a\u0637\u0628\u064a\u0642",
    },
    appLockOff: { en: "Off", ar: "\u0645\u0637\u0641\u064A" },
    setPin: {
      en: "Choose a 4-digit PIN",
      ar: "\u0627\u062e\u062a\u0627\u0631 \u0631\u0642\u0645 \u0633\u0631\u064a \u0664 \u0623\u0631\u0642\u0627\u0645",
    },
    setPinHint: {
      en: "You will need it every time Arx opens.",
      ar: "\u0647\u062A\u062D\u062A\u0627\u062C\u0647 \u0643\u0644 \u0645\u0631\u0629 \u062A\u0641\u062A\u062D \u0623\u0631\u0643\u0633.",
    },
    confirmPin: {
      en: "Enter it again",
      ar: "\u0627\u0643\u062A\u0628\u0647 \u062A\u0627\u0646\u064A",
    },
    pinMismatch: {
      en: "The two PINs do not match. Start again.",
      ar: "\u0627\u0644\u0631\u0642\u0645\u064A\u0646 \u0645\u0634 \u0632\u064A \u0628\u0639\u0636. \u0627\u0628\u062F\u0623 \u0645\u0646 \u062C\u062F\u064A\u062F.",
    },
    enterCurrentPin: {
      en: "Enter your current PIN",
      ar: "\u0627\u0643\u062A\u0628 \u0631\u0642\u0645\u0643 \u0627\u0644\u062D\u0627\u0644\u064A",
    },
    pinWrong: {
      en: "That PIN is not right.",
      ar: "\u0627\u0644\u0631\u0642\u0645 \u062F\u0647 \u0645\u0634 \u0635\u062D.",
    },
    pinSet: {
      en: "App lock is on.",
      ar: "\u0642\u0641\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u062A\u0641\u0639\u0651\u0644.",
    },
    pinCleared: {
      en: "App lock is off.",
      ar: "\u0642\u0641\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u062A\u0637\u0641\u064A.",
    },
    addCover: {
      en: "Add a cover photo",
      ar: "\u0636\u064A\u0641 \u0635\u0648\u0631\u0629 \u063A\u0644\u0627\u0641",
    },
    noPhotosYet: {
      en: "No photos yet",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u0635\u0648\u0631",
    },
    thisIsYou: {
      en: "This is your profile. Follow and message are on your own page.",
      ar: "\u062F\u0647 \u062D\u0633\u0627\u0628\u0643 \u0627\u0646\u062A\u060C \u0641\u0632\u0631\u0627\u0631 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0648\u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0645\u0634 \u0647\u062A\u0634\u062A\u063A\u0644 \u0639\u0644\u0649 \u0635\u0641\u062D\u062A\u0643.",
    },
    followSoon: {
      en: "Follow is not switched on yet.",
      ar: "\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0644\u0633\u0647 \u0645\u062A\u0634\u063A\u0644\u062A\u0634.",
    },
    call: { en: "Call", ar: "\u0627\u062A\u0635\u0627\u0644" },
    followers: { en: "Followers", ar: "\u0645\u062A\u0627\u0628\u0639" },
    following: { en: "Following", ar: "\u064A\u062A\u0627\u0628\u0639" },
    rating: { en: "Rating", ar: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645" },
    noRating: {
      en: "No ratings yet",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062A\u0642\u064A\u064A\u0645",
    },
    myPhotos: { en: "Photos", ar: "\u0627\u0644\u0635\u0648\u0631" },
    arxNumbers: {
      en: "Arx at a glance",
      ar: "\u0623\u0631\u0643\u0633 \u0641\u064A \u0623\u0631\u0642\u0627\u0645",
    },
    listingsWord: { en: "listing", ar: "\u0639\u0642\u0627\u0631" },
    membersWord: { en: "members", ar: "\u0639\u0636\u0648" },
    reelsWord: { en: "reels", ar: "\u0631\u064A\u0644" },
    quickLinks: {
      en: "Jump to",
      ar: "\u0631\u0648\u0627\u0628\u0637 \u0633\u0631\u064A\u0639\u0629",
    },
    follow: { en: "Follow", ar: "\u0645\u062A\u0627\u0628\u0639\u0629" },
    following: { en: "Following", ar: "\u064A\u062A\u0627\u0628\u0639" },
    signInToFollow: {
      en: "Sign in to follow",
      ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0639\u0634\u0627\u0646 \u062A\u062A\u0627\u0628\u0639",
    },
    reelsNotInterested: {
      en: "Not interested",
      ar: "\u0645\u0634 \u0645\u0647\u062A\u0645",
    },
    reelsNotInterestedDone: {
      en: "Hidden from your reels",
      ar: "\u0627\u062A\u0634\u0627\u0644 \u0645\u0646 \u0627\u0644\u0631\u064A\u0644\u0632",
    },
    copied: { en: "Copied", ar: "\u0627\u062A\u0646\u0633\u062E" },
    copyFailed: {
      en: "Could not copy",
      ar: "\u0627\u0644\u0646\u0633\u062E \u0645\u0627\u062D\u0635\u0644\u0634",
    },
    activity: { en: "Activity", ar: "\u0627\u0644\u0646\u0634\u0627\u0637" },
    notifications: {
      en: "Notifications",
      ar: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A",
    },
    noNotifications: {
      en: "Nothing new right now",
      ar: "\u0645\u0641\u064A\u0634 \u062C\u062F\u064A\u062F \u062F\u0644\u0648\u0642\u062A\u064A",
    },
    unreadMessages: {
      en: "unread messages",
      ar: "\u0631\u0633\u0627\u0644\u0629 \u063A\u064A\u0631 \u0645\u0642\u0631\u0648\u0621\u0629",
    },
    removeCover: {
      en: "Remove cover",
      ar: "\u0634\u064A\u0644 \u0627\u0644\u063A\u0644\u0627\u0641",
    },
    coverRemoved: {
      en: "Cover removed",
      ar: "\u0627\u0644\u063A\u0644\u0627\u0641 \u0627\u062A\u0634\u0627\u0644",
    },
    react: { en: "React", ar: "\u062A\u0641\u0627\u0639\u0644" },
    incomingCall: {
      en: "Incoming call",
      ar: "\u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0627\u0631\u062F\u0629",
    },
    accept: { en: "Accept", ar: "\u0631\u062F" },
    decline: { en: "Decline", ar: "\u0631\u0641\u0636" },
    mute: { en: "Mute", ar: "\u0643\u062A\u0645" },
    callSilent: {
      en: "The browser blocked the ringtone. Tap the screen to hear it.",
      ar: "\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0646\u0639 \u0627\u0644\u0631\u0646\u0629. \u062F\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0639\u0634\u0627\u0646 \u062A\u0633\u0645\u0639\u0647\u0627.",
    },
    incomingDemo: {
      en: "Incoming call from",
      ar: "\u0645\u0643\u0627\u0644\u0645\u0629 \u0648\u0627\u0631\u062F\u0629 \u0645\u0646",
    },
    addPhoto: {
      en: "Send a photo",
      ar: "\u0627\u0628\u0639\u062A \u0635\u0648\u0631\u0629",
    },
    photoSent: { en: "Photo", ar: "\u0635\u0648\u0631\u0629" },
    onlineNow: {
      en: "Online now",
      ar: "\u0645\u062A\u0635\u0644 \u0627\u0644\u0622\u0646",
    },
    voiceCall: {
      en: "Voice call",
      ar: "\u0645\u0643\u0627\u0644\u0645\u0629 \u0635\u0648\u062A\u064A\u0629",
    },
    calling: { en: "Calling", ar: "\u0628\u064A\u062A\u0635\u0644" },
    endCall: { en: "End call", ar: "\u0625\u0646\u0647\u0627\u0621" },
    muted: { en: "Muted", ar: "\u0645\u0643\u062A\u0648\u0645" },
    speaker: { en: "Speaker", ar: "\u0633\u0645\u0627\u0639\u0629" },
    callSample: {
      en: "This is a prototype call screen. No real call is placed.",
      ar: "\u062F\u064A \u0634\u0627\u0634\u0629 \u0645\u0643\u0627\u0644\u0645\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629. \u0645\u0641\u064A\u0634 \u0645\u0643\u0627\u0644\u0645\u0629 \u062D\u0642\u064A\u0642\u064A\u0629.",
    },
    sampleTag: { en: "Sample", ar: "\u0646\u0645\u0648\u0630\u062C" },
    sampleNote: {
      en: "Sample posts are here so the app never looks empty. Real posts appear above them.",
      ar: "\u0645\u0646\u0634\u0648\u0631\u0627\u062A \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u062D\u062A\u0649 \u0644\u0627 \u064A\u0638\u0647\u0631 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0641\u0627\u0631\u063A\u064B\u0627. \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u062A\u0638\u0647\u0631 \u0641\u0648\u0642\u0647\u0627.",
    },
    liveUpload: {
      en: "Upload a photo",
      ar: "\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629",
    },
    liveUploading: {
      en: "Uploading...",
      ar: "\u0628\u064A\u0631\u0641\u0639...",
    },
    liveKycNote: {
      en: "Signed in: the ID and selfie upload to the private KYC bucket, and the review queue is in the admin area.",
      ar: "\u0645\u0633\u062C\u0651\u0644: \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0648\u0627\u0644\u0633\u064A\u0644\u0641\u064A \u0628\u064A\u0631\u0641\u0639\u0648\u0627 \u0639\u0644\u0649 \u0645\u062E\u0632\u0646 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u062E\u0627\u0635\u060C \u0648\u0645\u0631\u0627\u062C\u0639\u062A\u0647\u0645 \u0641\u064A \u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629.",
    },
    kycProtoWarn: {
      en: "Prototype build: do not upload a real ID or a real selfie. Use a test image.",
      ar: "\u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629: \u0645\u0627 \u062A\u0631\u0641\u0639\u0634 \u0628\u0637\u0627\u0642\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0648\u0644\u0627 \u0633\u064A\u0644\u0641\u064A \u062D\u0642\u064A\u0642\u064A. \u0627\u0633\u062A\u062E\u062F\u0645 \u0635\u0648\u0631\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629.",
    },
    signupProtoWarn: {
      en: "Test environment: use a test email, not your real one.",
      ar: "\u0628\u064A\u0626\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629: \u0627\u0633\u062A\u062E\u062F\u0645 \u0625\u064A\u0645\u064A\u0644 \u062A\u062C\u0631\u064A\u0628\u064A\u060C \u0645\u0634 \u0625\u064A\u0645\u064A\u0644\u0643 \u0627\u0644\u062D\u0642\u064A\u0642\u064A.",
    },
    liveKycSent: {
      en: "Sent for review",
      ar: "\u0627\u062A\u0628\u0639\u062A\u062A \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629",
    },
    liveSignInFirst: {
      en: "Sign in to use the live database.",
      ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0639\u0634\u0627\u0646 \u062A\u0633\u062A\u062E\u062F\u0645 \u062D\u0633\u0627\u0628\u0643 \u0627\u0644\u062D\u0642\u064A\u0642\u064A.",
    },
    stApproved: { en: "Approved", ar: "\u0645\u0642\u0628\u0648\u0644" },
    adminKyc: { en: "KYC", ar: "\u0627\u0644\u062A\u0648\u062B\u064A\u0642" },
    adminNote: {
      en: "Reviewer note",
      ar: "\u0645\u0644\u0627\u062D\u0638\u0629 \u0627\u0644\u0645\u0631\u0627\u062C\u0639",
    },
    adminSave: { en: "Save", ar: "\u062D\u0641\u0638" },
    adminDelete: {
      en: "Delete",
      ar: "\u062D\u0630\u0641 \u0646\u0647\u0627\u0626\u064A",
    },
    reels: { en: "Reels", ar: "\u0631\u064A\u0644\u0632" },
    clipLabel: { en: "Video", ar: "\u0641\u064A\u062F\u064A\u0648" },
    reelsEmpty: {
      en: "No reels to show.",
      ar: "\u0645\u0641\u064A\u0634 \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u062A\u062A\u0639\u0631\u0636.",
    },
    exploreNewest: { en: "Newest listings", ar: "\u0623\u062D\u062F\u062B \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A" },
    exploreCheapest: { en: "Cheapest first", ar: "الأرخص أولًا" },
    explorePriciest: { en: "Priciest first", ar: "الأغلى أولًا" },
    exploreBiggest: { en: "Largest first", ar: "المساحة الأكبر أولًا" },
    exploreEmpty: {
      en: "Nothing to show yet.",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0627\u062A \u062A\u062A\u0639\u0631\u0636.",
    },
    reelsContact: { en: "Contact", ar: "\u062A\u0648\u0627\u0635\u0644" },
    viewProfile: {
      en: "View profile",
      ar: "\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A",
    },
    reelsSave: { en: "Save", ar: "\u062D\u0641\u0638" },
    reelsSaved: {
      en: "Saved to this device.",
      ar: "\u0627\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632.",
    },
    reelsUnsaved: {
      en: "Removed from saved.",
      ar: "\u0627\u062A\u0634\u0627\u0644 \u0645\u0646 \u0627\u0644\u0645\u062D\u0641\u0648\u0638.",
    },
    reelsHidden: {
      en: "Reel hidden.",
      ar: "\u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0627\u062A\u062E\u0641\u0649.",
    },
    reelsHiddenNote: {
      en: "Hidden reels stay hidden on this device.",
      ar: "\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u0628\u062A\u0641\u0636\u0644 \u0645\u062E\u0641\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647.",
    },
    reelsOnly: {
      en: "Reels here are only property and construction. Use Report to block anything else.",
      ar: "\u0627\u0644\u0631\u064A\u0644\u0632 \u0647\u0646\u0627 \u0644\u0644\u0639\u0642\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A \u0628\u0633. \u0627\u0633\u062A\u062E\u062F\u0645 \u0625\u0628\u0644\u0627\u063A \u0644\u0648 \u062D\u0627\u062C\u0629 \u062A\u0627\u0646\u064A\u0629 \u0638\u0647\u0631\u062A.",
    },
    reelsOffTopic: {
      en: "Not about property or construction",
      ar: "\u0645\u0634 \u0639\u0646 \u0627\u0644\u0639\u0642\u0627\u0631\u0627\u062A \u0623\u0648 \u0627\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
    },
    reelsOriginalAudio: {
      en: "Original audio",
      ar: "\u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0623\u0635\u0644\u064A",
    },
    reelsNoComments: {
      en: "No comments yet.",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062A\u0639\u0644\u064A\u0642\u0627\u062A.",
    },
    reelsSampleNote: {
      en: "These are sample reels, so comments stay on this device.",
      ar: "\u062F\u064A \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0646\u0645\u0627\u0630\u062C\u060C \u0641\u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0628\u062A\u0641\u0636\u0644 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647.",
    },
    reelsSendInChat: {
      en: "Send in a chat",
      ar: "\u0627\u0628\u0639\u062A \u0641\u064A \u0645\u062D\u0627\u062F\u062B\u0629",
    },
    storyPlay: { en: "Play", ar: "\u062A\u0634\u063A\u064A\u0644" },
    storyPause: {
      en: "Pause",
      ar: "\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A",
    },
    storyMute: {
      en: "Mute",
      ar: "\u0643\u062A\u0645 \u0627\u0644\u0635\u0648\u062A",
    },
    storyUnmute: {
      en: "Unmute",
      ar: "\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A",
    },
    storyMore: {
      en: "More options",
      ar: "\u062E\u064A\u0627\u0631\u0627\u062A \u0623\u0643\u062A\u0631",
    },
    storyLike: {
      en: "Like this story",
      ar: "\u0625\u0639\u062C\u0627\u0628 \u0628\u0627\u0644\u0633\u062A\u0648\u0631\u064A",
    },
    storyLiked: {
      en: "Sent to their chat.",
      ar: "\u0627\u062A\u0628\u0639\u062A \u0641\u064A \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629.",
    },
    storyShare: {
      en: "Send this story",
      ar: "\u0627\u0628\u0639\u062A \u0627\u0644\u0633\u062A\u0648\u0631\u064A",
    },
    storyPickPerson: {
      en: "Send to",
      ar: "\u0627\u0628\u0639\u062A \u0644\u0640",
    },
    storyNoPeople: {
      en: "Open a chat first, then send the story to that person.",
      ar: "\u0627\u0641\u062A\u062D \u0645\u062D\u0627\u062F\u062B\u0629 \u0627\u0644\u0623\u0648\u0644 \u0648\u0628\u0639\u062F\u064A\u0646 \u0627\u0628\u0639\u062A \u0627\u0644\u0633\u062A\u0648\u0631\u064A \u0644\u0644\u0634\u062E\u0635 \u062F\u0647.",
    },
    storyShared: {
      en: "Story sent.",
      ar: "\u0627\u0644\u0633\u062A\u0648\u0631\u064A \u0627\u062A\u0628\u0639\u062A\u062A.",
    },
    storyCopied: { en: "Copied.", ar: "\u0627\u062A\u0646\u0633\u062E." },
    storyMulti: {
      en: "Pick photos or videos",
      ar: "\u0627\u062E\u062A\u0627\u0631 \u0635\u0648\u0631 \u0623\u0648 \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A",
    },
    storyComposer: {
      en: "New story",
      ar: "\u0633\u062A\u0648\u0631\u064A \u062C\u062F\u064A\u062F",
    },
    storySelected: { en: "selected", ar: "\u0645\u062E\u062A\u0627\u0631" },
    storyPostCount: { en: "Post", ar: "\u0627\u0646\u0634\u0631" },
    storyPosting: { en: "Posting", ar: "\u0628\u0646\u0646\u0634\u0631" },
    storyMusic: { en: "Music", ar: "\u0645\u0648\u0633\u064A\u0642\u0649" },
    storySuggested: {
      en: "Suggested track",
      ar: "\u0645\u0642\u0637\u0639 \u0645\u0642\u062A\u0631\u062D",
    },
    storyMusicNone: {
      en: "No music",
      ar: "\u0628\u062F\u0648\u0646 \u0645\u0648\u0633\u064A\u0642\u0649",
    },
    storySkipOne: {
      en: "Skipped: too big, too long or not an image or video.",
      ar: "\u0627\u062A\u062E\u0637\u0649: \u0643\u0628\u064A\u0631 \u0623\u0648\u064A \u0623\u0648 \u0637\u0648\u064A\u0644 \u0623\u0648\u064A \u0623\u0648 \u0645\u0634 \u0635\u0648\u0631\u0629 \u0623\u0648 \u0641\u064A\u062F\u064A\u0648.",
    },
    storyDone: {
      en: "Stories posted.",
      ar: "\u0627\u0644\u0633\u062A\u0648\u0631\u064A \u0627\u062A\u0646\u0634\u0631\u062A.",
    },
    storyFailed: {
      en: "Could not post this one.",
      ar: "\u062F\u0647 \u0645\u0639\u0631\u0641\u0646\u0627\u0634 \u0646\u0646\u0634\u0631\u0647.",
    },
    demoStoryOff: {
      en: "Sign in to reply, like and send stories.",
      ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0639\u0634\u0627\u0646 \u062A\u0631\u062F \u0648\u062A\u0639\u0645\u0644 \u0644\u0627\u064A\u0643 \u0648\u062A\u0628\u0639\u062A \u0627\u0644\u0633\u062A\u0648\u0631\u064A.",
    },
    demoStoryPost: {
      en: "Posting a story needs an account. Everything up to this button works; sign in to publish.",
      ar: "\u0646\u0634\u0631 \u0627\u0644\u0633\u062A\u0648\u0631\u064A \u0645\u062D\u062A\u0627\u062C \u062D\u0633\u0627\u0628. \u0643\u0644 \u062D\u0627\u062C\u0629 \u0644\u062D\u062F \u0627\u0644\u0632\u0631\u0627\u0631 \u062F\u0647 \u0634\u063A\u0627\u0644\u0629\u061B \u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0639\u0634\u0627\u0646 \u062A\u0646\u0634\u0631.",
    },
    addPhotos: {
      en: "Add photos",
      ar: "\u0636\u064A\u0641 \u0635\u0648\u0631",
    },
    removePhoto: {
      en: "Remove photo",
      ar: "\u0634\u064A\u0644 \u0627\u0644\u0635\u0648\u0631\u0629",
    },
    photosMax: {
      en: "Up to 10 photos.",
      ar: "\u0644\u062d\u062f \u0661\u0660 \u0635\u0648\u0631.",
    },
    storyRemove: { en: "Remove", ar: "\u0634\u064A\u0644" },
    storyEdit: { en: "Edit", ar: "\u062A\u0639\u062F\u064A\u0644" },
    finishingLabel: {
      en: "Finishing",
      ar: "\u0627\u0644\u062A\u0634\u0637\u064A\u0628",
    },
    finishingSuper: {
      en: "Super lux",
      ar: "\u0633\u0648\u0628\u0631 \u0644\u0648\u0643\u0633",
    },
    finishingSemi: {
      en: "Semi-finished",
      ar: "\u0646\u0635\u0641 \u062A\u0634\u0637\u064A\u0628",
    },
    finishingCore: {
      en: "Red brick",
      ar: "\u0637\u0648\u0628 \u0623\u062D\u0645\u0631",
    },
    finishingFurnished: {
      en: "Furnished",
      ar: "\u0645\u0641\u0631\u0648\u0634",
    },
    paymentLabel: {
      en: "Payment",
      ar: "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062F\u0641\u0639",
    },
    cash: { en: "Cash", ar: "\u0643\u0627\u0634" },
    installment: { en: "Installments", ar: "\u062A\u0642\u0633\u064A\u0637" },
    downLabel: {
      en: "Down payment",
      ar: "\u0627\u0644\u0645\u0642\u062F\u0645",
    },
    downHint: {
      en: "e.g. 500000",
      ar: "\u0645\u062b\u0644\u0627\u064b \u0665\u0660\u0660\u066c\u0660\u0660\u0660",
    },
    negotiableLabel: {
      en: "Price is negotiable",
      ar: "\u0627\u0644\u0633\u0639\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0641\u0627\u0648\u0636",
    },
    floorLabel: { en: "Floor", ar: "\u0627\u0644\u062F\u0648\u0631" },
    floorHint: {
      en: "0 for ground",
      ar: "\u0660 \u0644\u0644\u0623\u0631\u0636\u064a",
    },
    groundFloor: { en: "Ground", ar: "\u0623\u0631\u0636\u064A" },
    yes: { en: "Yes", ar: "\u0623\u064A\u0648\u0647" },
    featuresLabel: {
      en: "Features",
      ar: "\u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A",
    },
    featBalcony: { en: "Balcony", ar: "\u0628\u0644\u0643\u0648\u0646\u0629" },
    featGarage: { en: "Garage", ar: "\u062C\u0631\u0627\u062C" },
    featLift: { en: "Lift", ar: "\u0623\u0633\u0627\u0646\u0633\u064A\u0631" },
    featSecurity: { en: "Security", ar: "\u0623\u0645\u0646" },
    featPool: {
      en: "Pool",
      ar: "\u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629",
    },
    featGarden: { en: "Garden", ar: "\u062C\u0627\u0631\u062F\u0646" },
    featAC: { en: "AC", ar: "\u062A\u0643\u064A\u064A\u0641" },
    featKitchen: {
      en: "Fitted kitchen",
      ar: "\u0645\u0637\u0628\u062E \u0645\u062C\u0647\u0632",
    },
    nearbyLabel: { en: "Nearby", ar: "\u0642\u0631\u064A\u0628 \u0645\u0646" },
    nearMetro: { en: "Metro", ar: "\u0645\u062A\u0631\u0648" },
    nearSchools: { en: "Schools", ar: "\u0645\u062F\u0627\u0631\u0633" },
    nearUni: { en: "Universities", ar: "\u062C\u0627\u0645\u0639\u0627\u062A" },
    nearMall: { en: "Mall", ar: "\u0645\u0648\u0644" },
    nearHospital: {
      en: "Hospital",
      ar: "\u0645\u0633\u062A\u0634\u0641\u0649",
    },
    nearClub: { en: "Club", ar: "\u0646\u0627\u062F\u064A" },
    detailsTitle: {
      en: "Property details",
      ar: "\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0639\u0642\u0627\u0631",
    },
    priceSane: {
      en: "That price does not make sense for this property. Check the number.",
      ar: "\u0627\u0644\u0633\u0639\u0631 \u0645\u0634 \u0645\u0646\u0637\u0642\u064A \u0644\u0644\u0639\u0642\u0627\u0631 \u062F\u0647. \u0631\u0627\u062C\u0639 \u0627\u0644\u0631\u0642\u0645.",
    },
    sizeSane: {
      en: "Size has to be between 20 and 5000 m2.",
      ar: "\u0627\u0644\u0645\u0633\u0627\u062d\u0629 \u0644\u0627\u0632\u0645 \u062a\u0643\u0648\u0646 \u0628\u064a\u0646 \u0662\u0660 \u0648\u0665\u0660\u0660\u0660 \u0645\u062a\u0631.",
    },
    ppmSane: {
      en: "Price per square metre is out of range. Check the price and the size.",
      ar: "\u0633\u0639\u0631 \u0627\u0644\u0645\u062A\u0631 \u0637\u0627\u0644\u0639 \u0628\u0631\u0647 \u0627\u0644\u0645\u0639\u0642\u0648\u0644. \u0631\u0627\u062C\u0639 \u0627\u0644\u0633\u0639\u0631 \u0648\u0627\u0644\u0645\u0633\u0627\u062D\u0629.",
    },
    downSane: {
      en: "Down payment has to be above zero and below the price.",
      ar: "\u0627\u0644\u0645\u0642\u062F\u0645 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631 \u0648\u0623\u0642\u0644 \u0645\u0646 \u0627\u0644\u0633\u0639\u0631.",
    },
    floorSane: {
      en: "Floor has to be between 0 and 60.",
      ar: "\u0627\u0644\u062f\u0648\u0631 \u0644\u0627\u0632\u0645 \u064a\u0643\u0648\u0646 \u0628\u064a\u0646 \u0660 \u0648\u0666\u0660.",
    },
    storyCaptionHint: {
      en: "Story caption",
      ar: "\u0643\u0627\u0628\u0634\u0646 \u0627\u0644\u0633\u062A\u0648\u0631\u064A",
    },
    storySaved: {
      en: "Story updated",
      ar: "\u0627\u0644\u0633\u062A\u0648\u0631\u064A \u0627\u062A\u0639\u062F\u0651\u0644",
    },
    saveFailed: {
      en: "Could not save. Try again.",
      ar: "\u0645\u0642\u062F\u0631\u0646\u0627\u0634 \u0646\u062D\u0641\u0638. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A.",
    },
    storyEditor: {
      en: "Edit story",
      ar: "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0633\u062A\u0648\u0631\u064A",
    },
    storyText: { en: "Text", ar: "\u0646\u0635" },
    storyEmoji: { en: "Emoji", ar: "\u0625\u064A\u0645\u0648\u062C\u064A" },
    storyFont: { en: "Font", ar: "\u0627\u0644\u062E\u0637" },
    storyColor: { en: "Colour", ar: "\u0627\u0644\u0644\u0648\u0646" },
    storySize: { en: "Size", ar: "\u0627\u0644\u062D\u062C\u0645" },
    storyTextHint: {
      en: "Type something",
      ar: "\u0627\u0643\u062A\u0628 \u062D\u0627\u062C\u0629",
    },
    storyDone: { en: "Done", ar: "\u062A\u0645" },
    storyVideoNoEdit: {
      en: "Stickers work on photos. A video posts as it is.",
      ar: "\u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062A \u0644\u0644\u0635\u0648\u0631. \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0628\u064A\u0646\u0634\u0631 \u0632\u064A \u0645\u0627 \u0647\u0648.",
    },
    storyDeleteSticker: { en: "Delete", ar: "\u0645\u0633\u062D" },
    storyEditSticker: { en: "Edit", ar: "\u062A\u0639\u062F\u064A\u0644" },
    musicTitle: {
      en: "Music",
      ar: "\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649",
    },
    musicSearch: {
      en: "Search tracks",
      ar: "\u0627\u0628\u062D\u062B \u0639\u0646 \u062A\u0631\u0627\u0643",
    },
    musicUpload: {
      en: "Upload a track from your phone",
      ar: "\u0627\u0631\u0641\u0639 \u062A\u0631\u0627\u0643 \u0645\u0646 \u062C\u0647\u0627\u0632\u0643",
    },
    musicUploadSignIn: {
      en: "Sign in to upload your own track. It is stored with the story and can be reused.",
      ar: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0639\u0634\u0627\u0646 \u062A\u0631\u0641\u0639 \u062A\u0631\u0627\u0643 \u0645\u0646 \u062C\u0647\u0627\u0632\u0643. \u0628\u064A\u062A\u062E\u0632\u0646 \u0645\u0639 \u0627\u0644\u0633\u062A\u0648\u0631\u064A \u0648\u062A\u0642\u062F\u0631 \u062A\u0633\u062A\u062E\u062F\u0645\u0647 \u062A\u0627\u0646\u064A.",
    },
    musicUploaded: {
      en: "Track uploaded and selected.",
      ar: "\u0627\u0644\u062A\u0631\u0627\u0643 \u0627\u062A\u0631\u0641\u0639 \u0648\u0627\u062A\u062E\u062A\u0627\u0631.",
    },
    musicNotAudio: {
      en: "That file is not audio. Pick an mp3, m4a or wav.",
      ar: "\u0627\u0644\u0645\u0644\u0641 \u062f\u0647 \u0645\u0634 \u0635\u0648\u062a. \u0627\u062e\u062a\u0627\u0631 mp\u0663 \u0623\u0648 m\u0664a \u0623\u0648 wav.",
    },
    musicPreviewBlocked: {
      en: "The browser blocked the preview. Tap again.",
      ar: "\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0646\u0639 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629. \u062F\u0648\u0633 \u062A\u0627\u0646\u064A.",
    },
    musicEmpty: {
      en: "No tracks in this category yet. Upload your own and it will show here.",
      ar: "\u0645\u0641\u064A\u0634 \u062A\u0631\u0627\u0643\u0627\u062A \u0641\u064A \u0627\u0644\u0642\u0633\u0645 \u062F\u0647. \u0627\u0631\u0641\u0639 \u062A\u0631\u0627\u0643 \u0645\u0646 \u062C\u0647\u0627\u0632\u0643 \u0648\u0647\u064A\u062A\u0638\u0647\u0631 \u0647\u0646\u0627.",
    },
    musicMine: { en: "Your upload", ar: "\u062A\u0631\u0627\u0643\u0643" },
    musicTabForYou: { en: "For you", ar: "\u0644\u064A\u0643" },
    musicTabTrending: {
      en: "Trending",
      ar: "\u0627\u0644\u062A\u0631\u0646\u062F",
    },
    musicTabSaved: { en: "Saved", ar: "\u0645\u062D\u0641\u0648\u0638" },
    musicFromDevice: {
      en: "from your phone",
      ar: "\u0645\u0646 \u062C\u0647\u0627\u0632\u0643",
    },
    musicYou: { en: "You", ar: "\u0623\u0646\u062A" },
    musicArxStudio: {
      en: "Arx studio",
      ar: "\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0623\u0631\u0643\u0633",
    },
    save: { en: "Save", ar: "\u062D\u0641\u0638" },
    savedLabel: { en: "Saved", ar: "\u0645\u062D\u0641\u0648\u0638" },
    unsave: {
      en: "Remove from saved",
      ar: "\u0634\u064A\u0644 \u0645\u0646 \u0627\u0644\u0645\u062D\u0641\u0648\u0638",
    },
    savedToProfile: {
      en: "Saved. It is under your profile.",
      ar: "\u0627\u062A\u062D\u0641\u0638. \u0647\u062A\u0644\u0627\u0642\u064A\u0647 \u0641\u064A \u062D\u0633\u0627\u0628\u0643.",
    },
    unsavedMsg: {
      en: "Removed from saved.",
      ar: "\u0627\u062A\u0634\u0627\u0644 \u0645\u0646 \u0627\u0644\u0645\u062D\u0641\u0648\u0638.",
    },
    savedDeviceOnly: {
      en: "Saved on this device. Sign in to keep it on your account.",
      ar: "\u0627\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632. \u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0639\u0634\u0627\u0646 \u064A\u0641\u0636\u0644 \u0641\u064A \u062D\u0633\u0627\u0628\u0643.",
    },
    hidePost: {
      en: "Hide post",
      ar: "\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0645\u0646\u0634\u0648\u0631",
    },
    hiddenOnDevice: {
      en: "Hidden on this device.",
      ar: "\u0627\u062A\u062E\u0641\u0649 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062F\u0647.",
    },
    unfollow: {
      en: "Unfollow",
      ar: "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629",
    },
    unfollowed: {
      en: "Unfollowed.",
      ar: "\u0627\u062A\u0644\u063A\u062A \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629.",
    },
    savedSection: {
      en: "Saved",
      ar: "\u0627\u0644\u0645\u062D\u0641\u0648\u0638",
    },
    noSaved: {
      en: "Nothing saved yet.",
      ar: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u062D\u0641\u0648\u0638 \u0628\u0639\u062F.",
    },
    musicNoTrack: {
      en: "Post the story silent",
      ar: "\u0627\u0646\u0634\u0631 \u0627\u0644\u0633\u062A\u0648\u0631\u064A \u0628\u062F\u0648\u0646 \u0635\u0648\u062A",
    },
    musicSelected: {
      en: "Selected",
      ar: "\u0627\u0644\u0645\u062E\u062A\u0627\u0631",
    },
    musicDone: { en: "Done", ar: "\u062A\u0645" },
    musicSavedEmpty: {
      en: "Nothing saved yet. Upload a track from your phone and it will live here.",
      ar: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0645\u062D\u0641\u0648\u0638\u0629. \u0627\u0631\u0641\u0639 \u062A\u0631\u0627\u0643 \u0645\u0646 \u062C\u0647\u0627\u0632\u0643 \u0648\u0647\u064A\u062A\u062E\u0632\u0646 \u0647\u0646\u0627.",
    },
  };