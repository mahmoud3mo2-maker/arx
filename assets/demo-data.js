/* ---------------------------------------------------------------------------
   Arx demo marketplace.
   The Explore screen reads its tiles from the listings API, and the demo feed
   is a handful of text posts, so a fresh visitor sees a nearly empty grid.
   This file carries a seeded set of listings and the matching feed posts and
   merges them in the browser. Nothing is written to the database.
   --------------------------------------------------------------------------- */
(function () {
  var LISTINGS = [
  {
    "id": "demo-l-01",
    "title": "فيلا مستقلة ٤٢٠ متر في المعادي",
    "price": 13400000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-bed-ITDQ7U7B.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-site2-SACFZEE7.jpg"
    ],
    "size_sqm": 420,
    "created_at": "2026-12-24T03:24:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 1,
    "lift": false,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "كمبوند",
    "broker": {
      "name": "نور للعقارات",
      "agency": "نور للعقارات",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-02",
    "title": "شقة ٢ غرف ١١٠ متر في التجمع الخامس",
    "price": 5700000,
    "area": "التجمع الخامس",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa2-FWUCRQX5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa3-ZHXRX64P.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-24T03:07:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 2,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "مصطفى السيد",
      "agency": "Arx Direct",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-03",
    "title": "فيلا مستقلة ٢٤٠ متر في الشيخ زايد",
    "price": 21200000,
    "area": "الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa5-2FDKRQIB.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa6-FWKRU4UF.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-24T02:50:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 3,
    "lift": true,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "حسن عبد الرحمن",
      "agency": "عقارات المعادي",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-04",
    "title": "فيلا مستقلة ٣٢٠ متر في مدينة نصر",
    "price": 10000000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg"
    ],
    "size_sqm": 320,
    "created_at": "2026-12-24T02:33:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 4,
    "lift": false,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "كمبوند",
    "broker": {
      "name": "منى حلمي",
      "agency": "سكنة",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-05",
    "title": "فيلا مستقلة ٢٤٠ متر في مصر الجديدة",
    "price": 23500000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-24T02:16:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 5,
    "lift": true,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "البنا للمقاولات",
      "agency": "البنا للتطوير",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-06",
    "title": "فيلا مستقلة ٢٤٠ متر في الزمالك",
    "price": 13000000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-24T01:59:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 6,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "نور للعقارات",
      "agency": "نور للعقارات",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-07",
    "title": "شقة ٣ غرف ١٧٥ متر في المهندسين",
    "price": 5450000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg"
    ],
    "size_sqm": 175,
    "created_at": "2026-12-24T01:42:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 7,
    "lift": false,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "كمبوند",
    "broker": {
      "name": "مصطفى السيد",
      "agency": "Arx Direct",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-08",
    "title": "شقة ٣ غرف ١٤٥ متر في الدقي",
    "price": 4900000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg"
    ],
    "size_sqm": 145,
    "created_at": "2026-12-24T01:25:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 8,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "حسن عبد الرحمن",
      "agency": "عقارات المعادي",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-09",
    "title": "شاليه ٨٥ متر بفيو مفتوح في الهرم",
    "price": 4150000,
    "area": "الهرم",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/chalet-BG5IS7A7.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p17-HY3JQMXD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p18-CRUXACJA.jpg"
    ],
    "size_sqm": 85,
    "created_at": "2026-12-24T01:08:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 9,
    "lift": true,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "منى حلمي",
      "agency": "سكنة",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-10",
    "title": "شاليه ١٢٥ متر بفيو مفتوح في الرحاب",
    "price": 4350000,
    "area": "الرحاب",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p22-IZJKHQ5A.jpg"
    ],
    "size_sqm": 125,
    "created_at": "2026-12-24T00:51:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 1,
    "lift": false,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "كمبوند",
    "broker": {
      "name": "البنا للمقاولات",
      "agency": "البنا للتطوير",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-11",
    "title": "استوديو ٥٠ متر في العبور",
    "price": 3575000,
    "area": "العبور",
    "city": "القليوبية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p25-FDUSICRW.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p26-KRFIJPNI.jpg"
    ],
    "size_sqm": 50,
    "created_at": "2026-12-24T00:34:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 2,
    "lift": true,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "نور للعقارات",
      "agency": "نور للعقارات",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-12",
    "title": "فيلا مستقلة ٢٤٠ متر في الشروق",
    "price": 16000000,
    "area": "الشروق",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p29-TFB7CEFD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p32-G7DOAAMX.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-24T00:17:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 3,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "مصطفى السيد",
      "agency": "Arx Direct",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-13",
    "title": "دوبلكس ٣ غرف ٢٢٠ متر في العين السخنة",
    "price": 11500000,
    "area": "العين السخنة",
    "city": "السويس",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p34-SINDYTXH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p35-G5QSGD2A.jpg"
    ],
    "size_sqm": 220,
    "created_at": "2026-12-24T00:00:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 4,
    "lift": false,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "كمبوند",
    "broker": {
      "name": "حسن عبد الرحمن",
      "agency": "عقارات المعادي",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-14",
    "title": "شقة ٢ غرف ١١٠ متر في السادس من أكتوبر",
    "price": 2900000,
    "area": "السادس من أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p37-EOOT4G45.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p38-4N3PGDAR.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T23:43:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 5,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "منى حلمي",
      "agency": "سكنة",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-15",
    "title": "شقة ٢ غرف ٩٥ متر في وسط البلد",
    "price": 7850000,
    "area": "وسط البلد",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p41-O7FFNNHL.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p42-52EXXQJU.jpg"
    ],
    "size_sqm": 95,
    "created_at": "2026-12-23T23:26:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 6,
    "lift": true,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "البنا للمقاولات",
      "agency": "البنا للتطوير",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-16",
    "title": "شقة ٢ غرف ١١٠ متر في حدائق أكتوبر",
    "price": 3100000,
    "area": "حدائق أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p44-YW44WIHH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p45-2LGGAN2Q.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T23:09:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 7,
    "lift": false,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "كمبوند",
    "broker": {
      "name": "نور للعقارات",
      "agency": "نور للعقارات",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-17",
    "title": "شاليه ٨٥ متر بفيو مفتوح في المعادي",
    "price": 6650000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p47-C7DYOLHK.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p48-DH2TLUEZ.jpg"
    ],
    "size_sqm": 85,
    "created_at": "2026-12-23T22:52:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 8,
    "lift": true,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "مصطفى السيد",
      "agency": "Arx Direct",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-18",
    "title": "دوبلكس ٣ غرف ٢٥٠ متر في التجمع الخامس",
    "price": 10500000,
    "area": "التجمع الخامس",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p22-IZJKHQ5A.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/posted-2-MJVU7EM5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/posted-3-AVY744RS.jpg"
    ],
    "size_sqm": 250,
    "created_at": "2026-12-23T22:35:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 9,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "حسن عبد الرحمن",
      "agency": "عقارات المعادي",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-19",
    "title": "استوديو ٥٠ متر في الشيخ زايد",
    "price": 2400000,
    "area": "الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-bed-ITDQ7U7B.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-site2-SACFZEE7.jpg"
    ],
    "size_sqm": 50,
    "created_at": "2026-12-23T22:18:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 1,
    "lift": false,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "كمبوند",
    "broker": {
      "name": "منى حلمي",
      "agency": "سكنة",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-20",
    "title": "شقة ٣ غرف ١٣٠ متر في مدينة نصر",
    "price": 3700000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa2-FWUCRQX5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa3-ZHXRX64P.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-23T22:01:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 2,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "البنا للمقاولات",
      "agency": "البنا للتطوير",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-21",
    "title": "استوديو ٦٢ متر في مصر الجديدة",
    "price": 3400000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p18-CRUXACJA.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa5-2FDKRQIB.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa6-FWKRU4UF.jpg"
    ],
    "size_sqm": 62,
    "created_at": "2026-12-23T21:44:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 3,
    "lift": true,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "نور للعقارات",
      "agency": "نور للعقارات",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-22",
    "title": "فيلا مستقلة ٢٤٠ متر في الزمالك",
    "price": 11300000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-23T21:27:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 4,
    "lift": false,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "كمبوند",
    "broker": {
      "name": "مصطفى السيد",
      "agency": "Arx Direct",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-23",
    "title": "شقة ٣ غرف ١٧٥ متر في المهندسين",
    "price": 4350000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p24-6HAY2Q4U.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg"
    ],
    "size_sqm": 175,
    "created_at": "2026-12-23T21:10:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 5,
    "lift": true,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "حسن عبد الرحمن",
      "agency": "عقارات المعادي",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-24",
    "title": "شقة ٣ غرف ١٢٠ متر في الدقي",
    "price": 8900000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p26-KRFIJPNI.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-23T20:53:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 6,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "منى حلمي",
      "agency": "سكنة",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-25",
    "title": "شقة ٢ غرف ١١٠ متر في الهرم",
    "price": 4500000,
    "area": "الهرم",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p32-G7DOAAMX.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T20:36:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 7,
    "lift": false,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "كمبوند",
    "broker": {
      "name": "البنا للمقاولات",
      "agency": "البنا للتطوير",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-26",
    "title": "شقة ٣ غرف ١٤٥ متر في الرحاب",
    "price": 5400000,
    "area": "الرحاب",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p33-STSGEP2S.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg"
    ],
    "size_sqm": 145,
    "created_at": "2026-12-23T20:19:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 8,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "نور للعقارات",
      "agency": "نور للعقارات",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-27",
    "title": "شقة ٣ غرف ١٤٥ متر في العبور",
    "price": 5100000,
    "area": "العبور",
    "city": "القليوبية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p35-G5QSGD2A.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p17-HY3JQMXD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p18-CRUXACJA.jpg"
    ],
    "size_sqm": 145,
    "created_at": "2026-12-23T20:02:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 9,
    "lift": true,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "مصطفى السيد",
      "agency": "Arx Direct",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-28",
    "title": "شقة ٣ غرف ١٦٠ متر في الشروق",
    "price": 3550000,
    "area": "الشروق",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p36-JAUWD2WL.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p22-IZJKHQ5A.jpg"
    ],
    "size_sqm": 160,
    "created_at": "2026-12-23T19:45:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 1,
    "lift": false,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "كمبوند",
    "broker": {
      "name": "حسن عبد الرحمن",
      "agency": "عقارات المعادي",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-29",
    "title": "شاليه ١٤٠ متر بفيو مفتوح في العين السخنة",
    "price": 6550000,
    "area": "العين السخنة",
    "city": "السويس",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p25-FDUSICRW.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p26-KRFIJPNI.jpg"
    ],
    "size_sqm": 140,
    "created_at": "2026-12-23T19:28:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 2,
    "lift": true,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "منى حلمي",
      "agency": "سكنة",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-30",
    "title": "فيلا مستقلة ٣٦٠ متر في السادس من أكتوبر",
    "price": 24500000,
    "area": "السادس من أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p29-TFB7CEFD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p29-TFB7CEFD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p32-G7DOAAMX.jpg"
    ],
    "size_sqm": 360,
    "created_at": "2026-12-23T19:11:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 3,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "البنا للمقاولات",
      "agency": "البنا للتطوير",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-31",
    "title": "فيلا مستقلة ٤٢٠ متر في وسط البلد",
    "price": 20000000,
    "area": "وسط البلد",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p34-SINDYTXH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p34-SINDYTXH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p35-G5QSGD2A.jpg"
    ],
    "size_sqm": 420,
    "created_at": "2026-12-23T18:54:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 4,
    "lift": false,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "كمبوند",
    "broker": {
      "name": "نور للعقارات",
      "agency": "نور للعقارات",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-32",
    "title": "شاليه ١١٠ متر بفيو مفتوح في حدائق أكتوبر",
    "price": 4150000,
    "area": "حدائق أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p17-HY3JQMXD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p37-EOOT4G45.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p38-4N3PGDAR.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T18:37:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 5,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "مصطفى السيد",
      "agency": "Arx Direct",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-33",
    "title": "دوبلكس ٣ غرف ٢٢٠ متر في المعادي",
    "price": 9900000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/tower-cairo-BFCTTZDT.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p41-O7FFNNHL.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p42-52EXXQJU.jpg"
    ],
    "size_sqm": 220,
    "created_at": "2026-12-23T18:20:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 6,
    "lift": true,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "حسن عبد الرحمن",
      "agency": "عقارات المعادي",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-34",
    "title": "شقة ٣ غرف ١٦٠ متر في التجمع الخامس",
    "price": 3200000,
    "area": "التجمع الخامس",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p37-EOOT4G45.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p44-YW44WIHH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p45-2LGGAN2Q.jpg"
    ],
    "size_sqm": 160,
    "created_at": "2026-12-23T18:03:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 7,
    "lift": false,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "كمبوند",
    "broker": {
      "name": "منى حلمي",
      "agency": "سكنة",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-35",
    "title": "شقة ٢ غرف ٩٥ متر في الشيخ زايد",
    "price": 8450000,
    "area": "الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p38-4N3PGDAR.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p47-C7DYOLHK.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p48-DH2TLUEZ.jpg"
    ],
    "size_sqm": 95,
    "created_at": "2026-12-23T17:46:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 8,
    "lift": true,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "البنا للمقاولات",
      "agency": "البنا للتطوير",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-36",
    "title": "استوديو ٦٢ متر في مدينة نصر",
    "price": 2525000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p40-VRN7PXVF.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/posted-2-MJVU7EM5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/posted-3-AVY744RS.jpg"
    ],
    "size_sqm": 62,
    "created_at": "2026-12-23T17:29:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 9,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "نور للعقارات",
      "agency": "نور للعقارات",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-37",
    "title": "دوبلكس ٣ غرف ١٨٠ متر في مصر الجديدة",
    "price": 9350000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/villa-XBZRACNE.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-bed-ITDQ7U7B.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-site2-SACFZEE7.jpg"
    ],
    "size_sqm": 180,
    "created_at": "2026-12-23T17:12:00.000+00:00",
    "finishing": "تشطيب سوبر لوكس",
    "floor": 1,
    "lift": false,
    "parking": true,
    "furnished": true,
    "delivery": "جاهز للتسليم",
    "kind": "كمبوند",
    "broker": {
      "name": "مصطفى السيد",
      "agency": "Arx Direct",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  },
  {
    "id": "demo-l-38",
    "title": "شاليه ١١٠ متر بفيو مفتوح في الزمالك",
    "price": 5500000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p19-K5NKU6VF.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa2-FWUCRQX5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa3-ZHXRX64P.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T16:55:00.000+00:00",
    "finishing": "تشطيب كامل",
    "floor": 2,
    "lift": true,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "حسن عبد الرحمن",
      "agency": "عقارات المعادي",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "كارفور المعادي",
      "مول العرب",
      "بنك مصر"
    ]
  },
  {
    "id": "demo-l-39",
    "title": "استوديو ٧٠ متر في المهندسين",
    "price": 2000000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p41-O7FFNNHL.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa5-2FDKRQIB.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa6-FWKRU4UF.jpg"
    ],
    "size_sqm": 70,
    "created_at": "2026-12-23T16:38:00.000+00:00",
    "finishing": "نصف تشطيب",
    "floor": 3,
    "lift": true,
    "parking": true,
    "furnished": false,
    "delivery": "جاهز للتسليم",
    "kind": "شارع رئيسي",
    "broker": {
      "name": "منى حلمي",
      "agency": "سكنة",
      "response": "< ١٠ دقائق"
    },
    "landmarks": [
      "النادي الأهلي",
      "حديقة الأسرة",
      "مسجد الرحمة"
    ]
  },
  {
    "id": "demo-l-40",
    "title": "شاليه ٨٥ متر بفيو مفتوح في الدقي",
    "price": 6000000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p25-FDUSICRW.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg"
    ],
    "size_sqm": 85,
    "created_at": "2026-12-23T16:21:00.000+00:00",
    "finishing": "تشطيب لوكس",
    "floor": 4,
    "lift": false,
    "parking": false,
    "furnished": false,
    "delivery": "التسليم بعد ٦ شهور",
    "kind": "كمبوند",
    "broker": {
      "name": "البنا للمقاولات",
      "agency": "البنا للتطوير",
      "response": "خلال ساعة"
    },
    "landmarks": [
      "مترو المعادي",
      "مدرسة النيل",
      "مستشفى السلام"
    ]
  }
];
  try { window.ARX_LISTINGS = LISTINGS; } catch (e) {}

  var POSTS = [
  {
    "id": "demo-l-01",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "Detached villa, 420 m², Maadi",
      "ar": "فيلا مستقلة ٤٢٠ متر في المعادي"
    },
    "price": {
      "en": "EGP 13.4M",
      "ar": "١٣.٤ مليون ج.م"
    },
    "location": {
      "en": "Maadi, Cairo",
      "ar": "المعادي، القاهرة"
    },
    "specs": [
      {
        "en": "5 bedrooms",
        "ar": "٥ غرف"
      },
      {
        "en": "420 m²",
        "ar": "٤٢٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "420 m² built on 840 m² of land, 5 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٤٢٠ متر على أرض ٨٤٠ متر، ٥ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "12 m",
      "ar": "قبل ١٢ دقيقة"
    },
    "likes": 79,
    "rating": 4.6,
    "reviews": 21,
    "comments": []
  },
  {
    "id": "demo-l-02",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "2-bedroom flat, 110 m², Fifth Settlement",
      "ar": "شقة ٢ غرف ١١٠ متر في التجمع الخامس"
    },
    "price": {
      "en": "EGP 5.7M",
      "ar": "٥.٧ مليون ج.م"
    },
    "location": {
      "en": "Fifth Settlement, New Cairo",
      "ar": "التجمع الخامس، القاهرة الجديدة"
    },
    "specs": [
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "110 m² flat with 2 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١١٠ متر، ٢ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "35 m",
      "ar": "قبل ٣٥ دقيقة"
    },
    "likes": 75,
    "rating": 4.5,
    "reviews": 17,
    "comments": []
  },
  {
    "id": "demo-l-03",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "Detached villa, 240 m², Sheikh Zayed",
      "ar": "فيلا مستقلة ٢٤٠ متر في الشيخ زايد"
    },
    "price": {
      "en": "EGP 21.2M",
      "ar": "٢١.٢ مليون ج.م"
    },
    "location": {
      "en": "Sheikh Zayed, Giza",
      "ar": "الشيخ زايد، الجيزة"
    },
    "specs": [
      {
        "en": "4 bedrooms",
        "ar": "٤ غرف"
      },
      {
        "en": "240 m²",
        "ar": "٢٤٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "240 m² built on 480 m² of land, 4 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٢٤٠ متر على أرض ٤٨٠ متر، ٤ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 84,
    "rating": 4.8,
    "reviews": 16,
    "comments": []
  },
  {
    "id": "demo-l-04",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "Detached villa, 320 m², Nasr City",
      "ar": "فيلا مستقلة ٣٢٠ متر في مدينة نصر"
    },
    "price": {
      "en": "EGP 10M",
      "ar": "١٠ مليون ج.م"
    },
    "location": {
      "en": "Nasr City, Cairo",
      "ar": "مدينة نصر، القاهرة"
    },
    "specs": [
      {
        "en": "4 bedrooms",
        "ar": "٤ غرف"
      },
      {
        "en": "320 m²",
        "ar": "٣٢٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "320 m² built on 640 m² of land, 4 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٣٢٠ متر على أرض ٦٤٠ متر، ٤ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ساعتين"
    },
    "likes": 148,
    "rating": 4.8,
    "reviews": 12,
    "comments": []
  },
  {
    "id": "demo-l-05",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "Detached villa, 240 m², Heliopolis",
      "ar": "فيلا مستقلة ٢٤٠ متر في مصر الجديدة"
    },
    "price": {
      "en": "EGP 23.5M",
      "ar": "٢٣.٥ مليون ج.م"
    },
    "location": {
      "en": "Heliopolis, Cairo",
      "ar": "مصر الجديدة، القاهرة"
    },
    "specs": [
      {
        "en": "4 bedrooms",
        "ar": "٤ غرف"
      },
      {
        "en": "240 m²",
        "ar": "٢٤٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "240 m² built on 480 m² of land, 4 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٢٤٠ متر على أرض ٤٨٠ متر، ٤ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 102,
    "rating": 4.3,
    "reviews": 0,
    "comments": []
  },
  {
    "id": "demo-l-06",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "Detached villa, 240 m², Zamalek",
      "ar": "فيلا مستقلة ٢٤٠ متر في الزمالك"
    },
    "price": {
      "en": "EGP 13M",
      "ar": "١٣ مليون ج.م"
    },
    "location": {
      "en": "Zamalek, Cairo",
      "ar": "الزمالك، القاهرة"
    },
    "specs": [
      {
        "en": "4 bedrooms",
        "ar": "٤ غرف"
      },
      {
        "en": "240 m²",
        "ar": "٢٤٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "240 m² built on 480 m² of land, 4 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٢٤٠ متر على أرض ٤٨٠ متر، ٤ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 17,
    "rating": 4.6,
    "reviews": 22,
    "comments": []
  },
  {
    "id": "demo-l-07",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "3-bedroom flat, 175 m², Mohandessin",
      "ar": "شقة ٣ غرف ١٧٥ متر في المهندسين"
    },
    "price": {
      "en": "EGP 5.45M",
      "ar": "٥.٤٥ مليون ج.م"
    },
    "location": {
      "en": "Mohandessin, Giza",
      "ar": "المهندسين، الجيزة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "175 m²",
        "ar": "١٧٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "175 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٧٥ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعات"
    },
    "likes": 148,
    "rating": 4.7,
    "reviews": 24,
    "comments": []
  },
  {
    "id": "demo-l-08",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "3-bedroom flat, 145 m², Dokki",
      "ar": "شقة ٣ غرف ١٤٥ متر في الدقي"
    },
    "price": {
      "en": "EGP 4.9M",
      "ar": "٤.٩ مليون ج.م"
    },
    "location": {
      "en": "Dokki, Giza",
      "ar": "الدقي، الجيزة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "145 m²",
        "ar": "١٤٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "145 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٤٥ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "Yesterday",
      "ar": "أمس"
    },
    "likes": 83,
    "rating": 4.5,
    "reviews": 13,
    "comments": []
  },
  {
    "id": "demo-l-09",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/chalet-BG5IS7A7.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/chalet-BG5IS7A7.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "Open-view chalet, 85 m², Haram",
      "ar": "شاليه ٨٥ متر بفيو مفتوح في الهرم"
    },
    "price": {
      "en": "EGP 4.15M",
      "ar": "٤.١٥ مليون ج.م"
    },
    "location": {
      "en": "Haram, Giza",
      "ar": "الهرم، الجيزة"
    },
    "specs": [
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "85 m²",
        "ar": "٨٥ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "85 m² chalet in a beach village, 2 bedrooms and an open-view terrace. Fully furnished.",
      "ar": "شاليه ٨٥ متر في قرية على البحر، ٢ غرف وتراس بفيو مفتوح. مفروش بالكامل."
    },
    "time": {
      "en": "12 m",
      "ar": "قبل ١٢ دقيقة"
    },
    "likes": 29,
    "rating": 4.2,
    "reviews": 14,
    "comments": []
  },
  {
    "id": "demo-l-10",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg"
    ],
    "authorId": "e1",
    "title": {
      "en": "Open-view chalet, 125 m², Rehab",
      "ar": "شاليه ١٢٥ متر بفيو مفتوح في الرحاب"
    },
    "price": {
      "en": "EGP 4.35M",
      "ar": "٤.٣٥ مليون ج.م"
    },
    "location": {
      "en": "Rehab, New Cairo",
      "ar": "الرحاب، القاهرة الجديدة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "125 m²",
        "ar": "١٢٥ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "125 m² chalet in a beach village, 3 bedrooms and an open-view terrace. Fully furnished.",
      "ar": "شاليه ١٢٥ متر في قرية على البحر، ٣ غرف وتراس بفيو مفتوح. مفروش بالكامل."
    },
    "time": {
      "en": "35 m",
      "ar": "قبل ٣٥ دقيقة"
    },
    "likes": 147,
    "rating": 4.4,
    "reviews": 16,
    "comments": []
  },
  {
    "id": "demo-l-11",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg"
    ],
    "authorId": "e2",
    "title": {
      "en": "Studio, 50 m², Obour",
      "ar": "استوديو ٥٠ متر في العبور"
    },
    "price": {
      "en": "EGP 3.58M",
      "ar": "٣.٥٨ مليون ج.م"
    },
    "location": {
      "en": "Obour, Qalyubia",
      "ar": "العبور، القليوبية"
    },
    "specs": [
      {
        "en": "1 room",
        "ar": "غرفة واحدة"
      },
      {
        "en": "50 m²",
        "ar": "٥٠ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "50 m² studio with a bathroom and open kitchen, good for living or letting. Separate meters.",
      "ar": "استوديو ٥٠ متر، حمام ومطبخ أمريكي، يصلح للسكن أو التأجير. عدادات مستقلة."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 37,
    "rating": 4.5,
    "reviews": 12,
    "comments": []
  },
  {
    "id": "demo-l-12",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg"
    ],
    "authorId": "c1",
    "title": {
      "en": "Detached villa, 240 m², Shorouk",
      "ar": "فيلا مستقلة ٢٤٠ متر في الشروق"
    },
    "price": {
      "en": "EGP 16M",
      "ar": "١٦ مليون ج.م"
    },
    "location": {
      "en": "Shorouk, New Cairo",
      "ar": "الشروق، القاهرة الجديدة"
    },
    "specs": [
      {
        "en": "4 bedrooms",
        "ar": "٤ غرف"
      },
      {
        "en": "240 m²",
        "ar": "٢٤٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "240 m² built on 480 m² of land, 4 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٢٤٠ متر على أرض ٤٨٠ متر، ٤ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ساعتين"
    },
    "likes": 58,
    "rating": 4.2,
    "reviews": 18,
    "comments": []
  },
  {
    "id": "demo-l-13",
    "kind": "duplex",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg"
    ],
    "authorId": "c2",
    "title": {
      "en": "Duplex, 3 bedrooms, 220 m², Ain Sokhna",
      "ar": "دوبلكس ٣ غرف ٢٢٠ متر في العين السخنة"
    },
    "price": {
      "en": "EGP 11.5M",
      "ar": "١١.٥ مليون ج.م"
    },
    "location": {
      "en": "Ain Sokhna, Suez",
      "ar": "العين السخنة، السويس"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "220 m²",
        "ar": "٢٢٠ متر"
      },
      {
        "en": "Private roof",
        "ar": "روف خاص"
      }
    ],
    "body": {
      "en": "220 m² duplex with 3 bedrooms and a private roof, two entrances. Viewing by appointment.",
      "ar": "دوبلكس ٢٢٠ متر بـ ٣ غرف وروف خاص، مدخلين. المعاينة بموعد."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 9,
    "rating": 4.4,
    "reviews": 12,
    "comments": []
  },
  {
    "id": "demo-l-14",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg"
    ],
    "authorId": "w1",
    "title": {
      "en": "2-bedroom flat, 110 m², 6th of October",
      "ar": "شقة ٢ غرف ١١٠ متر في السادس من أكتوبر"
    },
    "price": {
      "en": "EGP 2.9M",
      "ar": "٢.٩ مليون ج.م"
    },
    "location": {
      "en": "6th of October, Giza",
      "ar": "السادس من أكتوبر، الجيزة"
    },
    "specs": [
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "110 m² flat with 2 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١١٠ متر، ٢ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 41,
    "rating": 4.4,
    "reviews": 8,
    "comments": []
  },
  {
    "id": "demo-l-15",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg"
    ],
    "authorId": "w5",
    "title": {
      "en": "2-bedroom flat, 95 m², Downtown",
      "ar": "شقة ٢ غرف ٩٥ متر في وسط البلد"
    },
    "price": {
      "en": "EGP 7.85M",
      "ar": "٧.٨٥ مليون ج.م"
    },
    "location": {
      "en": "Downtown, Cairo",
      "ar": "وسط البلد، القاهرة"
    },
    "specs": [
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "95 m²",
        "ar": "٩٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "95 m² flat with 2 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ٩٥ متر، ٢ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعات"
    },
    "likes": 88,
    "rating": 4.9,
    "reviews": 12,
    "comments": []
  },
  {
    "id": "demo-l-16",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "2-bedroom flat, 110 m², Hadayek October",
      "ar": "شقة ٢ غرف ١١٠ متر في حدائق أكتوبر"
    },
    "price": {
      "en": "EGP 3.1M",
      "ar": "٣.١ مليون ج.م"
    },
    "location": {
      "en": "Hadayek October, Giza",
      "ar": "حدائق أكتوبر، الجيزة"
    },
    "specs": [
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "110 m² flat with 2 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١١٠ متر، ٢ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "Yesterday",
      "ar": "أمس"
    },
    "likes": 57,
    "rating": 4.7,
    "reviews": 7,
    "comments": []
  },
  {
    "id": "demo-l-17",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "Open-view chalet, 85 m², Maadi",
      "ar": "شاليه ٨٥ متر بفيو مفتوح في المعادي"
    },
    "price": {
      "en": "EGP 6.65M",
      "ar": "٦.٦٥ مليون ج.م"
    },
    "location": {
      "en": "Maadi, Cairo",
      "ar": "المعادي، القاهرة"
    },
    "specs": [
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "85 m²",
        "ar": "٨٥ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "85 m² chalet in a beach village, 2 bedrooms and an open-view terrace. Fully furnished.",
      "ar": "شاليه ٨٥ متر في قرية على البحر، ٢ غرف وتراس بفيو مفتوح. مفروش بالكامل."
    },
    "time": {
      "en": "12 m",
      "ar": "قبل ١٢ دقيقة"
    },
    "likes": 99,
    "rating": 4.7,
    "reviews": 4,
    "comments": []
  },
  {
    "id": "demo-l-18",
    "kind": "duplex",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p22-IZJKHQ5A.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p22-IZJKHQ5A.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "Duplex, 3 bedrooms, 250 m², Fifth Settlement",
      "ar": "دوبلكس ٣ غرف ٢٥٠ متر في التجمع الخامس"
    },
    "price": {
      "en": "EGP 10.5M",
      "ar": "١٠.٥ مليون ج.م"
    },
    "location": {
      "en": "Fifth Settlement, New Cairo",
      "ar": "التجمع الخامس، القاهرة الجديدة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "250 m²",
        "ar": "٢٥٠ متر"
      },
      {
        "en": "Private roof",
        "ar": "روف خاص"
      }
    ],
    "body": {
      "en": "250 m² duplex with 3 bedrooms and a private roof, two entrances. Viewing by appointment.",
      "ar": "دوبلكس ٢٥٠ متر بـ ٣ غرف وروف خاص، مدخلين. المعاينة بموعد."
    },
    "time": {
      "en": "35 m",
      "ar": "قبل ٣٥ دقيقة"
    },
    "likes": 38,
    "rating": 4.9,
    "reviews": 5,
    "comments": []
  },
  {
    "id": "demo-l-19",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "Studio, 50 m², Sheikh Zayed",
      "ar": "استوديو ٥٠ متر في الشيخ زايد"
    },
    "price": {
      "en": "EGP 2.4M",
      "ar": "٢.٤ مليون ج.م"
    },
    "location": {
      "en": "Sheikh Zayed, Giza",
      "ar": "الشيخ زايد، الجيزة"
    },
    "specs": [
      {
        "en": "1 room",
        "ar": "غرفة واحدة"
      },
      {
        "en": "50 m²",
        "ar": "٥٠ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "50 m² studio with a bathroom and open kitchen, good for living or letting. Separate meters.",
      "ar": "استوديو ٥٠ متر، حمام ومطبخ أمريكي، يصلح للسكن أو التأجير. عدادات مستقلة."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 62,
    "rating": 4.9,
    "reviews": 7,
    "comments": []
  },
  {
    "id": "demo-l-20",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "3-bedroom flat, 130 m², Nasr City",
      "ar": "شقة ٣ غرف ١٣٠ متر في مدينة نصر"
    },
    "price": {
      "en": "EGP 3.7M",
      "ar": "٣.٧ مليون ج.م"
    },
    "location": {
      "en": "Nasr City, Cairo",
      "ar": "مدينة نصر، القاهرة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "130 m²",
        "ar": "١٣٠ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "130 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٣٠ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ساعتين"
    },
    "likes": 165,
    "rating": 5.0,
    "reviews": 6,
    "comments": []
  },
  {
    "id": "demo-l-21",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p18-CRUXACJA.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p18-CRUXACJA.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "Studio, 62 m², Heliopolis",
      "ar": "استوديو ٦٢ متر في مصر الجديدة"
    },
    "price": {
      "en": "EGP 3.4M",
      "ar": "٣.٤ مليون ج.م"
    },
    "location": {
      "en": "Heliopolis, Cairo",
      "ar": "مصر الجديدة، القاهرة"
    },
    "specs": [
      {
        "en": "1 room",
        "ar": "غرفة واحدة"
      },
      {
        "en": "62 m²",
        "ar": "٦٢ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "62 m² studio with a bathroom and open kitchen, good for living or letting. Separate meters.",
      "ar": "استوديو ٦٢ متر، حمام ومطبخ أمريكي، يصلح للسكن أو التأجير. عدادات مستقلة."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 158,
    "rating": 4.3,
    "reviews": 1,
    "comments": []
  },
  {
    "id": "demo-l-22",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "Detached villa, 240 m², Zamalek",
      "ar": "فيلا مستقلة ٢٤٠ متر في الزمالك"
    },
    "price": {
      "en": "EGP 11.3M",
      "ar": "١١.٣ مليون ج.م"
    },
    "location": {
      "en": "Zamalek, Cairo",
      "ar": "الزمالك، القاهرة"
    },
    "specs": [
      {
        "en": "4 bedrooms",
        "ar": "٤ غرف"
      },
      {
        "en": "240 m²",
        "ar": "٢٤٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "240 m² built on 480 m² of land, 4 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٢٤٠ متر على أرض ٤٨٠ متر، ٤ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 135,
    "rating": 5.0,
    "reviews": 7,
    "comments": []
  },
  {
    "id": "demo-l-23",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p24-6HAY2Q4U.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p24-6HAY2Q4U.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "3-bedroom flat, 175 m², Mohandessin",
      "ar": "شقة ٣ غرف ١٧٥ متر في المهندسين"
    },
    "price": {
      "en": "EGP 4.35M",
      "ar": "٤.٣٥ مليون ج.م"
    },
    "location": {
      "en": "Mohandessin, Giza",
      "ar": "المهندسين، الجيزة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "175 m²",
        "ar": "١٧٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "175 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٧٥ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعات"
    },
    "likes": 156,
    "rating": 4.6,
    "reviews": 16,
    "comments": []
  },
  {
    "id": "demo-l-24",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p26-KRFIJPNI.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p26-KRFIJPNI.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "3-bedroom flat, 120 m², Dokki",
      "ar": "شقة ٣ غرف ١٢٠ متر في الدقي"
    },
    "price": {
      "en": "EGP 8.9M",
      "ar": "٨.٩ مليون ج.م"
    },
    "location": {
      "en": "Dokki, Giza",
      "ar": "الدقي، الجيزة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "120 m²",
        "ar": "١٢٠ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "120 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٢٠ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "Yesterday",
      "ar": "أمس"
    },
    "likes": 21,
    "rating": 4.3,
    "reviews": 15,
    "comments": []
  },
  {
    "id": "demo-l-25",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p32-G7DOAAMX.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p32-G7DOAAMX.jpg"
    ],
    "authorId": "e1",
    "title": {
      "en": "2-bedroom flat, 110 m², Haram",
      "ar": "شقة ٢ غرف ١١٠ متر في الهرم"
    },
    "price": {
      "en": "EGP 4.5M",
      "ar": "٤.٥ مليون ج.م"
    },
    "location": {
      "en": "Haram, Giza",
      "ar": "الهرم، الجيزة"
    },
    "specs": [
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "110 m² flat with 2 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١١٠ متر، ٢ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "12 m",
      "ar": "قبل ١٢ دقيقة"
    },
    "likes": 56,
    "rating": 4.8,
    "reviews": 2,
    "comments": []
  },
  {
    "id": "demo-l-26",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p33-STSGEP2S.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p33-STSGEP2S.jpg"
    ],
    "authorId": "e2",
    "title": {
      "en": "3-bedroom flat, 145 m², Rehab",
      "ar": "شقة ٣ غرف ١٤٥ متر في الرحاب"
    },
    "price": {
      "en": "EGP 5.4M",
      "ar": "٥.٤ مليون ج.م"
    },
    "location": {
      "en": "Rehab, New Cairo",
      "ar": "الرحاب، القاهرة الجديدة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "145 m²",
        "ar": "١٤٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "145 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٤٥ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "35 m",
      "ar": "قبل ٣٥ دقيقة"
    },
    "likes": 67,
    "rating": 4.2,
    "reviews": 5,
    "comments": []
  },
  {
    "id": "demo-l-27",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p35-G5QSGD2A.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p35-G5QSGD2A.jpg"
    ],
    "authorId": "c1",
    "title": {
      "en": "3-bedroom flat, 145 m², Obour",
      "ar": "شقة ٣ غرف ١٤٥ متر في العبور"
    },
    "price": {
      "en": "EGP 5.1M",
      "ar": "٥.١ مليون ج.م"
    },
    "location": {
      "en": "Obour, Qalyubia",
      "ar": "العبور، القليوبية"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "145 m²",
        "ar": "١٤٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "145 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٤٥ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 150,
    "rating": 5.0,
    "reviews": 2,
    "comments": []
  },
  {
    "id": "demo-l-28",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p36-JAUWD2WL.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p36-JAUWD2WL.jpg"
    ],
    "authorId": "c2",
    "title": {
      "en": "3-bedroom flat, 160 m², Shorouk",
      "ar": "شقة ٣ غرف ١٦٠ متر في الشروق"
    },
    "price": {
      "en": "EGP 3.55M",
      "ar": "٣.٥٥ مليون ج.م"
    },
    "location": {
      "en": "Shorouk, New Cairo",
      "ar": "الشروق، القاهرة الجديدة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "160 m²",
        "ar": "١٦٠ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "160 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٦٠ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ساعتين"
    },
    "likes": 119,
    "rating": 5.0,
    "reviews": 21,
    "comments": []
  },
  {
    "id": "demo-l-29",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg"
    ],
    "authorId": "w1",
    "title": {
      "en": "Open-view chalet, 140 m², Ain Sokhna",
      "ar": "شاليه ١٤٠ متر بفيو مفتوح في العين السخنة"
    },
    "price": {
      "en": "EGP 6.55M",
      "ar": "٦.٥٥ مليون ج.م"
    },
    "location": {
      "en": "Ain Sokhna, Suez",
      "ar": "العين السخنة، السويس"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "140 m²",
        "ar": "١٤٠ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "140 m² chalet in a beach village, 3 bedrooms and an open-view terrace. Fully furnished.",
      "ar": "شاليه ١٤٠ متر في قرية على البحر، ٣ غرف وتراس بفيو مفتوح. مفروش بالكامل."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 39,
    "rating": 4.7,
    "reviews": 0,
    "comments": []
  },
  {
    "id": "demo-l-30",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p29-TFB7CEFD.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p29-TFB7CEFD.jpg"
    ],
    "authorId": "w5",
    "title": {
      "en": "Detached villa, 360 m², 6th of October",
      "ar": "فيلا مستقلة ٣٦٠ متر في السادس من أكتوبر"
    },
    "price": {
      "en": "EGP 24.5M",
      "ar": "٢٤.٥ مليون ج.م"
    },
    "location": {
      "en": "6th of October, Giza",
      "ar": "السادس من أكتوبر، الجيزة"
    },
    "specs": [
      {
        "en": "5 bedrooms",
        "ar": "٥ غرف"
      },
      {
        "en": "360 m²",
        "ar": "٣٦٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "360 m² built on 720 m² of land, 5 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٣٦٠ متر على أرض ٧٢٠ متر، ٥ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 83,
    "rating": 5.0,
    "reviews": 0,
    "comments": []
  },
  {
    "id": "demo-l-31",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p34-SINDYTXH.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p34-SINDYTXH.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "Detached villa, 420 m², Downtown",
      "ar": "فيلا مستقلة ٤٢٠ متر في وسط البلد"
    },
    "price": {
      "en": "EGP 20M",
      "ar": "٢٠ مليون ج.م"
    },
    "location": {
      "en": "Downtown, Cairo",
      "ar": "وسط البلد، القاهرة"
    },
    "specs": [
      {
        "en": "5 bedrooms",
        "ar": "٥ غرف"
      },
      {
        "en": "420 m²",
        "ar": "٤٢٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "420 m² built on 840 m² of land, 5 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٤٢٠ متر على أرض ٨٤٠ متر، ٥ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعات"
    },
    "likes": 127,
    "rating": 4.3,
    "reviews": 9,
    "comments": []
  },
  {
    "id": "demo-l-32",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p17-HY3JQMXD.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p17-HY3JQMXD.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "Open-view chalet, 110 m², Hadayek October",
      "ar": "شاليه ١١٠ متر بفيو مفتوح في حدائق أكتوبر"
    },
    "price": {
      "en": "EGP 4.15M",
      "ar": "٤.١٥ مليون ج.م"
    },
    "location": {
      "en": "Hadayek October, Giza",
      "ar": "حدائق أكتوبر، الجيزة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "110 m² chalet in a beach village, 3 bedrooms and an open-view terrace. Fully furnished.",
      "ar": "شاليه ١١٠ متر في قرية على البحر، ٣ غرف وتراس بفيو مفتوح. مفروش بالكامل."
    },
    "time": {
      "en": "Yesterday",
      "ar": "أمس"
    },
    "likes": 22,
    "rating": 4.3,
    "reviews": 17,
    "comments": []
  },
  {
    "id": "demo-l-33",
    "kind": "duplex",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/tower-cairo-BFCTTZDT.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/tower-cairo-BFCTTZDT.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "Duplex, 3 bedrooms, 220 m², Maadi",
      "ar": "دوبلكس ٣ غرف ٢٢٠ متر في المعادي"
    },
    "price": {
      "en": "EGP 9.9M",
      "ar": "٩.٩ مليون ج.م"
    },
    "location": {
      "en": "Maadi, Cairo",
      "ar": "المعادي، القاهرة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "220 m²",
        "ar": "٢٢٠ متر"
      },
      {
        "en": "Private roof",
        "ar": "روف خاص"
      }
    ],
    "body": {
      "en": "220 m² duplex with 3 bedrooms and a private roof, two entrances. Viewing by appointment.",
      "ar": "دوبلكس ٢٢٠ متر بـ ٣ غرف وروف خاص، مدخلين. المعاينة بموعد."
    },
    "time": {
      "en": "12 m",
      "ar": "قبل ١٢ دقيقة"
    },
    "likes": 37,
    "rating": 4.8,
    "reviews": 10,
    "comments": []
  },
  {
    "id": "demo-l-34",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p37-EOOT4G45.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p37-EOOT4G45.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "3-bedroom flat, 160 m², Fifth Settlement",
      "ar": "شقة ٣ غرف ١٦٠ متر في التجمع الخامس"
    },
    "price": {
      "en": "EGP 3.2M",
      "ar": "٣.٢ مليون ج.م"
    },
    "location": {
      "en": "Fifth Settlement, New Cairo",
      "ar": "التجمع الخامس، القاهرة الجديدة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "160 m²",
        "ar": "١٦٠ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "160 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٦٠ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "35 m",
      "ar": "قبل ٣٥ دقيقة"
    },
    "likes": 125,
    "rating": 4.9,
    "reviews": 13,
    "comments": []
  },
  {
    "id": "demo-l-35",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p38-4N3PGDAR.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p38-4N3PGDAR.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "2-bedroom flat, 95 m², Sheikh Zayed",
      "ar": "شقة ٢ غرف ٩٥ متر في الشيخ زايد"
    },
    "price": {
      "en": "EGP 8.45M",
      "ar": "٨.٤٥ مليون ج.م"
    },
    "location": {
      "en": "Sheikh Zayed, Giza",
      "ar": "الشيخ زايد، الجيزة"
    },
    "specs": [
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "95 m²",
        "ar": "٩٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "95 m² flat with 2 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ٩٥ متر، ٢ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 150,
    "rating": 4.2,
    "reviews": 21,
    "comments": []
  },
  {
    "id": "demo-l-36",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p40-VRN7PXVF.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p40-VRN7PXVF.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "Studio, 62 m², Nasr City",
      "ar": "استوديو ٦٢ متر في مدينة نصر"
    },
    "price": {
      "en": "EGP 2.52M",
      "ar": "٢.٥٢ مليون ج.م"
    },
    "location": {
      "en": "Nasr City, Cairo",
      "ar": "مدينة نصر، القاهرة"
    },
    "specs": [
      {
        "en": "1 room",
        "ar": "غرفة واحدة"
      },
      {
        "en": "62 m²",
        "ar": "٦٢ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "62 m² studio with a bathroom and open kitchen, good for living or letting. Separate meters.",
      "ar": "استوديو ٦٢ متر، حمام ومطبخ أمريكي، يصلح للسكن أو التأجير. عدادات مستقلة."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ساعتين"
    },
    "likes": 7,
    "rating": 4.7,
    "reviews": 2,
    "comments": []
  },
  {
    "id": "demo-l-37",
    "kind": "duplex",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/villa-XBZRACNE.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/villa-XBZRACNE.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "Duplex, 3 bedrooms, 180 m², Heliopolis",
      "ar": "دوبلكس ٣ غرف ١٨٠ متر في مصر الجديدة"
    },
    "price": {
      "en": "EGP 9.35M",
      "ar": "٩.٣٥ مليون ج.م"
    },
    "location": {
      "en": "Heliopolis, Cairo",
      "ar": "مصر الجديدة، القاهرة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "180 m²",
        "ar": "١٨٠ متر"
      },
      {
        "en": "Private roof",
        "ar": "روف خاص"
      }
    ],
    "body": {
      "en": "180 m² duplex with 3 bedrooms and a private roof, two entrances. Viewing by appointment.",
      "ar": "دوبلكس ١٨٠ متر بـ ٣ غرف وروف خاص، مدخلين. المعاينة بموعد."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 69,
    "rating": 4.9,
    "reviews": 23,
    "comments": []
  },
  {
    "id": "demo-l-38",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p19-K5NKU6VF.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p19-K5NKU6VF.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "Open-view chalet, 110 m², Zamalek",
      "ar": "شاليه ١١٠ متر بفيو مفتوح في الزمالك"
    },
    "price": {
      "en": "EGP 5.5M",
      "ar": "٥.٥ مليون ج.م"
    },
    "location": {
      "en": "Zamalek, Cairo",
      "ar": "الزمالك، القاهرة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "110 m² chalet in a beach village, 3 bedrooms and an open-view terrace. Fully furnished.",
      "ar": "شاليه ١١٠ متر في قرية على البحر، ٣ غرف وتراس بفيو مفتوح. مفروش بالكامل."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 152,
    "rating": 4.6,
    "reviews": 14,
    "comments": []
  },
  {
    "id": "demo-l-39",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p41-O7FFNNHL.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p41-O7FFNNHL.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "Studio, 70 m², Mohandessin",
      "ar": "استوديو ٧٠ متر في المهندسين"
    },
    "price": {
      "en": "EGP 2M",
      "ar": "٢ مليون ج.م"
    },
    "location": {
      "en": "Mohandessin, Giza",
      "ar": "المهندسين، الجيزة"
    },
    "specs": [
      {
        "en": "1 room",
        "ar": "غرفة واحدة"
      },
      {
        "en": "70 m²",
        "ar": "٧٠ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "70 m² studio with a bathroom and open kitchen, good for living or letting. Separate meters.",
      "ar": "استوديو ٧٠ متر، حمام ومطبخ أمريكي، يصلح للسكن أو التأجير. عدادات مستقلة."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعات"
    },
    "likes": 135,
    "rating": 4.2,
    "reviews": 19,
    "comments": []
  },
  {
    "id": "demo-l-40",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p25-FDUSICRW.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p25-FDUSICRW.jpg"
    ],
    "authorId": "e1",
    "title": {
      "en": "Open-view chalet, 85 m², Dokki",
      "ar": "شاليه ٨٥ متر بفيو مفتوح في الدقي"
    },
    "price": {
      "en": "EGP 6M",
      "ar": "٦ مليون ج.م"
    },
    "location": {
      "en": "Dokki, Giza",
      "ar": "الدقي، الجيزة"
    },
    "specs": [
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "85 m²",
        "ar": "٨٥ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "85 m² chalet in a beach village, 2 bedrooms and an open-view terrace. Fully furnished.",
      "ar": "شاليه ٨٥ متر في قرية على البحر، ٢ غرف وتراس بفيو مفتوح. مفروش بالكامل."
    },
    "time": {
      "en": "Yesterday",
      "ar": "أمس"
    },
    "likes": 62,
    "rating": 5.0,
    "reviews": 3,
    "comments": []
  }
];

    window.__ARX_DEMO_LISTINGS = LISTINGS;
  window.__ARX_DEMO_POSTS = POSTS;

  /* --- the feed: merge the seeded posts into the saved store before the app
         boots, so the feed and a tile's detail page agree with the grid --- */
  try {
    var KEY = "arx.store";
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var st = JSON.parse(raw);
      if (st && st.schema === 5 && Array.isArray(st.posts)) {
        var have = {};
        for (var i = 0; i < st.posts.length; i++) have[st.posts[i].id] = 1;
        var added = 0;
        for (var j = POSTS.length - 1; j >= 0; j--) {
          if (!have[POSTS[j].id]) { st.posts.push(POSTS[j]); added++; }
        }
        if (added) { st.savedAt = Date.now(); localStorage.setItem(KEY, JSON.stringify(st)); }
      }
    }
  } catch (e) {}

  /* --- the grid: the listings table holds two rows, and the screen asks for
         eight. Answer with the seeded set merged into whatever the API has,
         honouring the query the screen sent. --- */
  var PAGES = 60;

  function num(v) { if (v === null || v === undefined || v === "") return null; var n = Number(v); return isFinite(n) ? n : null; }

  function matches(row, q) {
    var min = num(q.priceMin), max = num(q.priceMax);
    if (min !== null && Number(row.price) < min) return false;
    if (max !== null && Number(row.price) > max) return false;
    if (q.city && String(row.city || "").toLowerCase().indexOf(q.city) === -1 &&
        String(row.area || "").toLowerCase().indexOf(q.city) === -1) return false;
    if (q.text) {
      var hay = (String(row.title || "") + " " + String(row.area || "") + " " + String(row.city || "")).toLowerCase();
      if (hay.indexOf(q.text) === -1) return false;
    }
    return true;
  }

  function parse(path) {
    var qs = path.slice(path.indexOf("?") + 1);
    var q = { order: "created_at.desc", limit: PAGES, text: "", city: "", priceMin: null, priceMax: null };
    qs.split("&").forEach(function (part) {
      var k = part.split("=")[0], v = decodeURIComponent(part.slice(k.length + 1) || "");
      if (k === "order") q.order = v;
      else if (k === "limit") q.limit = num(v) || PAGES;
      else if (k === "city") q.city = v.replace(/\*/g, "").toLowerCase();
      else if (k === "price") {
        if (/^gte\./.test(v)) q.priceMin = num(v.slice(4));
        if (/^lte\./.test(v)) q.priceMax = num(v.slice(4));
      } else if (k === "or") {
        var m = v.match(/\.ilike\.\*([^*]*)\*/);
        if (m) q.text = m[1].toLowerCase();
      }
    });
    q.limit = PAGES;
    return q;
  }

  function shape(rows) {
    return rows.map(function (r) {
      return {
        id: r.id, title: r.title, price: r.price, area: r.area, city: r.city,
        photos: Array.isArray(r.photos) ? r.photos : (r.photo ? [r.photo] : []),
        size_sqm: r.size_sqm, created_at: r.created_at
      };
    });
  }

  function answer(realRows, path) {
    var q = parse(path);
    var seen = {};
    var all = [];
    var push = function (r) {
      if (!r || !r.id || seen[r.id]) return;
      seen[r.id] = 1; all.push(r);
    };
    shape(realRows || []).forEach(push);
    LISTINGS.forEach(push);
    all = all.filter(function (r) { return matches(r, q); });
    if (q.order === "price.asc") all.sort(function (a, b) { return Number(a.price) - Number(b.price); });
    else if (q.order === "price.desc") all.sort(function (a, b) { return Number(b.price) - Number(a.price); });
    else if (/^size_sqm/.test(q.order)) all.sort(function (a, b) {
      var x = a.size_sqm, y = b.size_sqm;
      if (x === null || x === undefined) return 1;
      if (y === null || y === undefined) return -1;
      return y - x;
    });
    else all.sort(function (a, b) { return String(b.created_at || "").localeCompare(String(a.created_at || "")); });
    return all.slice(0, q.limit);
  }

  function install(api) {
    if (!api || typeof api.se !== "function" || api.__demoWrapped) return api;
    var se = api.se;
    api.se = function (path, opts) {
      var isListings = typeof path === "string" && path.indexOf("/rest/v1/listings?") === 0;
      var isRead = !opts || opts.body === undefined;
      if (!isListings || !isRead) return se.apply(api, arguments);
      var args = arguments;
      return se.apply(api, args).then(function (rows) {
        try { return answer(Array.isArray(rows) ? rows : [], path); }
        catch (e) { return rows; }
      }, function () {
        return answer([], path);
      });
    };
    api.__demoWrapped = true;
    return api;
  }

  var real;
  try {
    Object.defineProperty(window, "arxApi", {
      configurable: true,
      get: function () { return real; },
      set: function (v) { real = install(v); }
    });
    if (window.arxApi) real = install(window.arxApi);
  } catch (e) {
    window.__arxInstallDemo = function () { window.arxApi = install(window.arxApi); };
  }

  /* --- reels: a video that has to be tapped, or that waits to fetch its first
         frame, stalls on the way in; give every player inline playback and a
         preload hint as soon as it appears --- */

  /* --- the reel captions describe the footage the app shipped with. The reels
         now carry property shots, so the words follow the picture: matched by
         the original caption text, rewritten in whichever language is showing. --- */
  var REEL_COPY = {
    "Drilling into a brick wall next to an exposed pipe: how a renovation starts on a 1970s flat.":
      { en: "The reception of a furnished flat in Maadi: cove lighting, full-height joinery, and a balcony over the trees.",
        ar: "ريسبشن شقة مفروشة في المعادي: إضاءة مخفية ودواليب بارتفاع الحيطة وبلكونة على الشجر.",
        place: { en: "Maadi", ar: "المعادي" }, price: { en: "EGP 6,500 / m²", ar: "٦٬٥٠٠ ج.م / متر" } },
    "Roofer on a tiled roof, shot from above. Tile work in progress on a villa in Sheikh Zayed.":
      { en: "Open kitchen with a stone island in a villa in Sheikh Zayed. Handed over fully finished.",
        ar: "مطبخ أمريكي بجزيرة من الحجر في فيلا بالشيخ زايد، والتسليم كامل التشطيب.",
        place: { en: "Sheikh Zayed", ar: "الشيخ زايد" }, price: { en: "from EGP 8,500,000", ar: "يبدأ من ٨٬٥٠٠٬٠٠٠ ج.م" } },
    "Furnished flat opening onto a balcony with a sea view. This is the listing shot, not a render.":
      { en: "Master bedroom of a furnished chalet in Ain Sokhna, two minutes from the beach.",
        ar: "غرفة ماستر في شاليه مفروش في العين السخنة، على دقيقتين من البحر.",
        place: { en: "Ain Sokhna", ar: "العين السخنة" }, price: { en: "EGP 3,200,000", ar: "٣٬٢٠٠٬٠٠٠ ج.م" } },
    "Two carpenters at the saw bench cutting door frames for a flat in 6th of October.":
      { en: "A living room with a full-width window in a flat in 6th of October. Third floor, with a lift.",
        ar: "ريسبشن بشباك بعرض الحيطة في شقة في ٦ أكتوبر، الدور التالت وبهاسنسير.",
        place: { en: "6th of October", ar: "٦ أكتوبر" }, price: { en: "EGP 4,900,000", ar: "٤٬٩٠٠٬٠٠٠ ج.م" } },
    "Cutting timber frames to size. Every frame on this job is measured on site first.":
      { en: "A corner villa in Nasr City: white render, deep balconies and its own roof terrace.",
        ar: "فيلا على الناصية في مدينة نصر: واجهة بيضاء وبلكونات واسعة وروف خاص.",
        place: { en: "Nasr City", ar: "مدينة نصر" }, price: { en: "EGP 12,000,000", ar: "١٢٬٠٠٠٬٠٠٠ ج.م" } },
    "A worker on ropes drilling the facade of a building, floor by floor.":
      { en: "Villa with a pool in the New Capital, shot at dusk. Handover in six months.",
        ar: "فيلا بحمام سباحة في العاصمة الإدارية، تصوير وقت المغرب. التسليم بعد ٦ شهور.",
        place: { en: "New Capital", ar: "العاصمة الإدارية" }, price: { en: "EGP 18,500,000", ar: "١٨٬٥٠٠٬٠٠٠ ج.م" } },
    "Cement bags coming off a truck with a forklift, straight onto the site.":
      { en: "Terrace of a chalet in Ain Sokhna with an open sea view. Furnished, ready to rent out.",
        ar: "تراس شاليه في العين السخنة بفيو بحر مفتوح، مفروش وجاهز للتأجير.",
        place: { en: "Ain Sokhna", ar: "العين السخنة" }, price: { en: "EGP 5,200,000", ar: "٥٬٢٠٠٬٠٠٠ ج.م" } },
    "Repairing a tap close up: the cartridge, not the whole mixer, is what usually needs changing.":
      { en: "Sun loungers on the terrace of a beach chalet in Ain Sokhna, first row to the water.",
        ar: "شيزلونج على تراس شاليه على البحر في العين السخنة، الصف الأول على الماية.",
        place: { en: "Ain Sokhna", ar: "العين السخنة" }, price: { en: "EGP 4,300,000", ar: "٤٬٣٠٠٬٠٠٠ ج.م" } }
  };
  var AR_TO_KEY = {};
  for (var k in REEL_COPY) { if (Object.prototype.hasOwnProperty.call(REEL_COPY, k)) AR_TO_KEY[REEL_COPY[k].ar] = k; }

  function setChip(chip, text) {
    var nodes = chip.childNodes;
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].nodeType === 3 && String(nodes[i].textContent).trim()) {
        nodes[i].textContent = text;
        return true;
      }
    }
    return false;
  }

  function patchReels() {
    var caps = document.querySelectorAll(".bn-reel-caption");
    for (var i = 0; i < caps.length; i++) {
      var el = caps[i];
      var text = String(el.textContent || "").trim();
      var key = REEL_COPY[text] ? text : AR_TO_KEY[text];
      if (!key) continue;
      var copy = REEL_COPY[key];
      var isAr = !REEL_COPY[text];
      var info = el.parentNode;
      var chips = info ? info.querySelectorAll(".bn-reel-chip") : [];
      el.textContent = isAr ? copy.ar : copy.en;
      if (chips.length) setChip(chips[0], isAr ? copy.place.ar : copy.place.en);
      if (chips.length > 1) setChip(chips[1], isAr ? copy.price.ar : copy.price.en);
    }
  }

  function patchMedia() {
    var vids = document.querySelectorAll("video");
    for (var i = 0; i < vids.length; i++) {
      var v = vids[i];
      if (v.__arxMedia) continue;
      v.__arxMedia = 1;
      try {
        v.playsInline = true;
        v.setAttribute("playsinline", "");
        v.setAttribute("webkit-playsinline", "");
        v.preload = "auto";
        v.disablePictureInPicture = true;
      } catch (e) {}
    }
  }
  var queued = false;
  function scheduleMedia() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; patchMedia(); patchReels(); });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleMedia, { once: true });
  } else { scheduleMedia(); }
  try {
    new MutationObserver(scheduleMedia).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
