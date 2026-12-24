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
    "title": "شقة ٣ غرف ١٢٠ متر في المعادي",
    "price": 3300000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/apt-furnished-TZHE3KW3.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-24T03:24:00.000+00:00"
  },
  {
    "id": "demo-l-02",
    "title": "استوديو ٤٥ متر في التجمع الخامس",
    "price": 2800000,
    "area": "التجمع الخامس",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/apt-newcairo-M74ZUYGB.jpg"
    ],
    "size_sqm": 45,
    "created_at": "2026-12-24T03:07:00.000+00:00"
  },
  {
    "id": "demo-l-03",
    "title": "شقة ٣ غرف ١٣٠ متر في الشيخ زايد",
    "price": 6000000,
    "area": "الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/chalet-BG5IS7A7.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-24T02:50:00.000+00:00"
  },
  {
    "id": "demo-l-04",
    "title": "فيلا مستقلة ٣٦٠ متر في مدينة نصر",
    "price": 19200000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h1-FXPYFY4J.jpg"
    ],
    "size_sqm": 360,
    "created_at": "2026-12-24T02:33:00.000+00:00"
  },
  {
    "id": "demo-l-05",
    "title": "شقة ٣ غرف ١٢٠ متر في مصر الجديدة",
    "price": 7350000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h10-5NOYA2SC.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-24T02:16:00.000+00:00"
  },
  {
    "id": "demo-l-06",
    "title": "شقة ٣ غرف ١٨٥ متر في الزمالك",
    "price": 8550000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h11-AEAYEFUF.jpg"
    ],
    "size_sqm": 185,
    "created_at": "2026-12-24T01:59:00.000+00:00"
  },
  {
    "id": "demo-l-07",
    "title": "استوديو ٤٥ متر في المهندسين",
    "price": 2750000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h12-TJPYLEMU.jpg"
    ],
    "size_sqm": 45,
    "created_at": "2026-12-24T01:42:00.000+00:00"
  },
  {
    "id": "demo-l-08",
    "title": "فيلا مستقلة ٣٦٠ متر في الدقي",
    "price": 16500000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h2-BQSC6APA.jpg"
    ],
    "size_sqm": 360,
    "created_at": "2026-12-24T01:25:00.000+00:00"
  },
  {
    "id": "demo-l-09",
    "title": "شقة ٣ غرف ١٦٠ متر في الهرم",
    "price": 4900000,
    "area": "الهرم",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h3-WTAUVZAG.jpg"
    ],
    "size_sqm": 160,
    "created_at": "2026-12-24T01:08:00.000+00:00"
  },
  {
    "id": "demo-l-10",
    "title": "شقة ٣ غرف ١٨٥ متر في الرحاب",
    "price": 3050000,
    "area": "الرحاب",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h4-7PDOCQRC.jpg"
    ],
    "size_sqm": 185,
    "created_at": "2026-12-24T00:51:00.000+00:00"
  },
  {
    "id": "demo-l-11",
    "title": "دوبلكس ٣ غرف ١٨٠ متر في العبور",
    "price": 5850000,
    "area": "العبور",
    "city": "القليوبية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h5-AKXH55VI.jpg"
    ],
    "size_sqm": 180,
    "created_at": "2026-12-24T00:34:00.000+00:00"
  },
  {
    "id": "demo-l-12",
    "title": "شقة ٣ غرف ١٨٥ متر في الشروق",
    "price": 4550000,
    "area": "الشروق",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h6-NRNPG3GY.jpg"
    ],
    "size_sqm": 185,
    "created_at": "2026-12-24T00:17:00.000+00:00"
  },
  {
    "id": "demo-l-13",
    "title": "شاليه ٨٥ متر بفيو مفتوح في العين السخنة",
    "price": 8500000,
    "area": "العين السخنة",
    "city": "السويس",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h7-M2L7NNCD.jpg"
    ],
    "size_sqm": 85,
    "created_at": "2026-12-24T00:00:00.000+00:00"
  },
  {
    "id": "demo-l-14",
    "title": "شقة ٣ غرف ١٨٥ متر في السادس من أكتوبر",
    "price": 3000000,
    "area": "السادس من أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h8-EELQP5NX.jpg"
    ],
    "size_sqm": 185,
    "created_at": "2026-12-23T23:43:00.000+00:00"
  },
  {
    "id": "demo-l-15",
    "title": "دوبلكس ٣ غرف ٢٥٠ متر في وسط البلد",
    "price": 7850000,
    "area": "وسط البلد",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h9-S2BEKRJD.jpg"
    ],
    "size_sqm": 250,
    "created_at": "2026-12-23T23:26:00.000+00:00"
  },
  {
    "id": "demo-l-16",
    "title": "فيلا مستقلة ٣٦٠ متر في حدائق أكتوبر",
    "price": 18600000,
    "area": "حدائق أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-apt2-RDDVVETI.jpg"
    ],
    "size_sqm": 360,
    "created_at": "2026-12-23T23:09:00.000+00:00"
  },
  {
    "id": "demo-l-17",
    "title": "فيلا مستقلة ٣٢٠ متر في المعادي",
    "price": 21200000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-bed-ITDQ7U7B.jpg"
    ],
    "size_sqm": 320,
    "created_at": "2026-12-23T22:52:00.000+00:00"
  },
  {
    "id": "demo-l-18",
    "title": "استوديو ٥٠ متر في التجمع الخامس",
    "price": 2125000,
    "area": "التجمع الخامس",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-site2-SACFZEE7.jpg"
    ],
    "size_sqm": 50,
    "created_at": "2026-12-23T22:35:00.000+00:00"
  },
  {
    "id": "demo-l-19",
    "title": "شاليه ٩٥ متر بفيو مفتوح في الشيخ زايد",
    "price": 3450000,
    "area": "الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-studio-CXFY4FQN.jpg"
    ],
    "size_sqm": 95,
    "created_at": "2026-12-23T22:18:00.000+00:00"
  },
  {
    "id": "demo-l-20",
    "title": "شاليه ٨٥ متر بفيو مفتوح في مدينة نصر",
    "price": 4200000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa2-FWUCRQX5.jpg"
    ],
    "size_sqm": 85,
    "created_at": "2026-12-23T22:01:00.000+00:00"
  },
  {
    "id": "demo-l-21",
    "title": "فيلا مستقلة ٣٢٠ متر في مصر الجديدة",
    "price": 25200000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa3-ZHXRX64P.jpg"
    ],
    "size_sqm": 320,
    "created_at": "2026-12-23T21:44:00.000+00:00"
  },
  {
    "id": "demo-l-22",
    "title": "استوديو ٤٥ متر في الزمالك",
    "price": 2650000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa4-MFNQ7TCR.jpg"
    ],
    "size_sqm": 45,
    "created_at": "2026-12-23T21:27:00.000+00:00"
  },
  {
    "id": "demo-l-23",
    "title": "شقة ٣ غرف ١٧٥ متر في المهندسين",
    "price": 5300000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa5-2FDKRQIB.jpg"
    ],
    "size_sqm": 175,
    "created_at": "2026-12-23T21:10:00.000+00:00"
  },
  {
    "id": "demo-l-24",
    "title": "شاليه ٨٥ متر بفيو مفتوح في الدقي",
    "price": 4450000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa6-FWKRU4UF.jpg"
    ],
    "size_sqm": 85,
    "created_at": "2026-12-23T20:53:00.000+00:00"
  },
  {
    "id": "demo-l-25",
    "title": "دوبلكس ٣ غرف ٢٢٠ متر في الهرم",
    "price": 9100000,
    "area": "الهرم",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg"
    ],
    "size_sqm": 220,
    "created_at": "2026-12-23T20:36:00.000+00:00"
  },
  {
    "id": "demo-l-26",
    "title": "شقة ٢ غرف ١١٠ متر في الرحاب",
    "price": 9050000,
    "area": "الرحاب",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T20:19:00.000+00:00"
  },
  {
    "id": "demo-l-27",
    "title": "شقة ٣ غرف ١٧٥ متر في العبور",
    "price": 3600000,
    "area": "العبور",
    "city": "القليوبية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg"
    ],
    "size_sqm": 175,
    "created_at": "2026-12-23T20:02:00.000+00:00"
  },
  {
    "id": "demo-l-28",
    "title": "شقة ٣ غرف ١٦٠ متر في الشروق",
    "price": 5800000,
    "area": "الشروق",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg"
    ],
    "size_sqm": 160,
    "created_at": "2026-12-23T19:45:00.000+00:00"
  },
  {
    "id": "demo-l-29",
    "title": "استوديو ٦٢ متر في العين السخنة",
    "price": 2700000,
    "area": "العين السخنة",
    "city": "السويس",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg"
    ],
    "size_sqm": 62,
    "created_at": "2026-12-23T19:28:00.000+00:00"
  },
  {
    "id": "demo-l-30",
    "title": "فيلا مستقلة ٣٢٠ متر في السادس من أكتوبر",
    "price": 21700000,
    "area": "السادس من أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg"
    ],
    "size_sqm": 320,
    "created_at": "2026-12-23T19:11:00.000+00:00"
  },
  {
    "id": "demo-l-31",
    "title": "شاليه ١٤٠ متر بفيو مفتوح في وسط البلد",
    "price": 3500000,
    "area": "وسط البلد",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg"
    ],
    "size_sqm": 140,
    "created_at": "2026-12-23T18:54:00.000+00:00"
  },
  {
    "id": "demo-l-32",
    "title": "دوبلكس ٣ غرف ١٨٠ متر في حدائق أكتوبر",
    "price": 10050000,
    "area": "حدائق أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg"
    ],
    "size_sqm": 180,
    "created_at": "2026-12-23T18:37:00.000+00:00"
  },
  {
    "id": "demo-l-33",
    "title": "فيلا مستقلة ٣٢٠ متر في المعادي",
    "price": 18100000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg"
    ],
    "size_sqm": 320,
    "created_at": "2026-12-23T18:20:00.000+00:00"
  },
  {
    "id": "demo-l-34",
    "title": "شقة ٣ غرف ١٦٠ متر في التجمع الخامس",
    "price": 6950000,
    "area": "التجمع الخامس",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg"
    ],
    "size_sqm": 160,
    "created_at": "2026-12-23T18:03:00.000+00:00"
  },
  {
    "id": "demo-l-35",
    "title": "استوديو ٥٠ متر في الشيخ زايد",
    "price": 3250000,
    "area": "الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg"
    ],
    "size_sqm": 50,
    "created_at": "2026-12-23T17:46:00.000+00:00"
  },
  {
    "id": "demo-l-36",
    "title": "شقة ٣ غرف ١٣٠ متر في مدينة نصر",
    "price": 6100000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-23T17:29:00.000+00:00"
  },
  {
    "id": "demo-l-37",
    "title": "شقة ٣ غرف ١٤٥ متر في مصر الجديدة",
    "price": 5800000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg"
    ],
    "size_sqm": 145,
    "created_at": "2026-12-23T17:12:00.000+00:00"
  },
  {
    "id": "demo-l-38",
    "title": "شاليه ١٢٥ متر بفيو مفتوح في الزمالك",
    "price": 7750000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg"
    ],
    "size_sqm": 125,
    "created_at": "2026-12-23T16:55:00.000+00:00"
  },
  {
    "id": "demo-l-39",
    "title": "شقة ٢ غرف ١١٠ متر في المهندسين",
    "price": 4100000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T16:38:00.000+00:00"
  },
  {
    "id": "demo-l-40",
    "title": "فيلا مستقلة ٢٨٠ متر في الدقي",
    "price": 17500000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg"
    ],
    "size_sqm": 280,
    "created_at": "2026-12-23T16:21:00.000+00:00"
  }
];

  var POSTS = [
  {
    "id": "demo-l-01",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/apt-furnished-TZHE3KW3.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/apt-furnished-TZHE3KW3.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "3-bedroom flat, 120 m², Maadi",
      "ar": "شقة ٣ غرف ١٢٠ متر في المعادي"
    },
    "price": {
      "en": "EGP 3.3M",
      "ar": "٣.٣ مليون ج.م"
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
      "en": "12 m",
      "ar": "قبل ١٢ دقيقة"
    },
    "likes": 150,
    "rating": 4.7,
    "reviews": 11,
    "comments": []
  },
  {
    "id": "demo-l-02",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/apt-newcairo-M74ZUYGB.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/apt-newcairo-M74ZUYGB.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "Studio, 45 m², Fifth Settlement",
      "ar": "استوديو ٤٥ متر في التجمع الخامس"
    },
    "price": {
      "en": "EGP 2.8M",
      "ar": "٢.٨ مليون ج.م"
    },
    "location": {
      "en": "Fifth Settlement, New Cairo",
      "ar": "التجمع الخامس، القاهرة الجديدة"
    },
    "specs": [
      {
        "en": "1 room",
        "ar": "غرفة واحدة"
      },
      {
        "en": "45 m²",
        "ar": "٤٥ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "45 m² studio with a bathroom and open kitchen, good for living or letting. Separate meters.",
      "ar": "استوديو ٤٥ متر، حمام ومطبخ أمريكي، Suitable للسكن أو التأجير. عداد كهرباء ومياه."
    },
    "time": {
      "en": "35 m",
      "ar": "قبل ٣٥ دقيقة"
    },
    "likes": 20,
    "rating": 4.7,
    "reviews": 19,
    "comments": []
  },
  {
    "id": "demo-l-03",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/chalet-BG5IS7A7.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/chalet-BG5IS7A7.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "3-bedroom flat, 130 m², Sheikh Zayed",
      "ar": "شقة ٣ غرف ١٣٠ متر في الشيخ زايد"
    },
    "price": {
      "en": "EGP 6M",
      "ar": "٦ مليون ج.م"
    },
    "location": {
      "en": "Sheikh Zayed, Giza",
      "ar": "الشيخ زايد، الجيزة"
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
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 140,
    "rating": 4.5,
    "reviews": 10,
    "comments": []
  },
  {
    "id": "demo-l-04",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h1-FXPYFY4J.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h1-FXPYFY4J.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "Detached villa, 360 m², Nasr City",
      "ar": "فيلا مستقلة ٣٦٠ متر في مدينة نصر"
    },
    "price": {
      "en": "EGP 19.2M",
      "ar": "١٩.٢ مليون ج.م"
    },
    "location": {
      "en": "Nasr City, Cairo",
      "ar": "مدينة نصر، القاهرة"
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
      "en": "2 h",
      "ar": "قبل ساعتين"
    },
    "likes": 120,
    "rating": 4.5,
    "reviews": 7,
    "comments": []
  },
  {
    "id": "demo-l-05",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h10-5NOYA2SC.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h10-5NOYA2SC.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "3-bedroom flat, 120 m², Heliopolis",
      "ar": "شقة ٣ غرف ١٢٠ متر في مصر الجديدة"
    },
    "price": {
      "en": "EGP 7.35M",
      "ar": "٧.٣٥ مليون ج.م"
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
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 66,
    "rating": 4.3,
    "reviews": 9,
    "comments": []
  },
  {
    "id": "demo-l-06",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h11-AEAYEFUF.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h11-AEAYEFUF.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "3-bedroom flat, 185 m², Zamalek",
      "ar": "شقة ٣ غرف ١٨٥ متر في الزمالك"
    },
    "price": {
      "en": "EGP 8.55M",
      "ar": "٨.٥٥ مليون ج.م"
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
        "en": "185 m²",
        "ar": "١٨٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "185 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٨٥ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 118,
    "rating": 4.4,
    "reviews": 2,
    "comments": []
  },
  {
    "id": "demo-l-07",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h12-TJPYLEMU.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h12-TJPYLEMU.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "Studio, 45 m², Mohandessin",
      "ar": "استوديو ٤٥ متر في المهندسين"
    },
    "price": {
      "en": "EGP 2.75M",
      "ar": "٢.٧٥ مليون ج.م"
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
        "en": "45 m²",
        "ar": "٤٥ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "45 m² studio with a bathroom and open kitchen, good for living or letting. Separate meters.",
      "ar": "استوديو ٤٥ متر، حمام ومطبخ أمريكي، Suitable للسكن أو التأجير. عداد كهرباء ومياه."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعات"
    },
    "likes": 46,
    "rating": 4.8,
    "reviews": 4,
    "comments": []
  },
  {
    "id": "demo-l-08",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h2-BQSC6APA.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h2-BQSC6APA.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "Detached villa, 360 m², Dokki",
      "ar": "فيلا مستقلة ٣٦٠ متر في الدقي"
    },
    "price": {
      "en": "EGP 16.5M",
      "ar": "١٦.٥ مليون ج.م"
    },
    "location": {
      "en": "Dokki, Giza",
      "ar": "الدقي، الجيزة"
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
      "en": "Yesterday",
      "ar": "أمس"
    },
    "likes": 175,
    "rating": 4.3,
    "reviews": 17,
    "comments": []
  },
  {
    "id": "demo-l-09",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h3-WTAUVZAG.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h3-WTAUVZAG.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "3-bedroom flat, 160 m², Haram",
      "ar": "شقة ٣ غرف ١٦٠ متر في الهرم"
    },
    "price": {
      "en": "EGP 4.9M",
      "ar": "٤.٩ مليون ج.م"
    },
    "location": {
      "en": "Haram, Giza",
      "ar": "الهرم، الجيزة"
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
      "en": "12 m",
      "ar": "قبل ١٢ دقيقة"
    },
    "likes": 93,
    "rating": 4.7,
    "reviews": 18,
    "comments": []
  },
  {
    "id": "demo-l-10",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h4-7PDOCQRC.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h4-7PDOCQRC.jpg"
    ],
    "authorId": "e1",
    "title": {
      "en": "3-bedroom flat, 185 m², Rehab",
      "ar": "شقة ٣ غرف ١٨٥ متر في الرحاب"
    },
    "price": {
      "en": "EGP 3.05M",
      "ar": "٣.٠٥ مليون ج.م"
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
        "en": "185 m²",
        "ar": "١٨٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "185 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٨٥ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "35 m",
      "ar": "قبل ٣٥ دقيقة"
    },
    "likes": 27,
    "rating": 5.0,
    "reviews": 15,
    "comments": []
  },
  {
    "id": "demo-l-11",
    "kind": "duplex",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h5-AKXH55VI.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h5-AKXH55VI.jpg"
    ],
    "authorId": "e2",
    "title": {
      "en": "Duplex, 3 bedrooms, 180 m², Obour",
      "ar": "دوبلكس ٣ غرف ١٨٠ متر في العبور"
    },
    "price": {
      "en": "EGP 5.85M",
      "ar": "٥.٨٥ مليون ج.م"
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
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 83,
    "rating": 4.7,
    "reviews": 21,
    "comments": []
  },
  {
    "id": "demo-l-12",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h6-NRNPG3GY.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h6-NRNPG3GY.jpg"
    ],
    "authorId": "c1",
    "title": {
      "en": "3-bedroom flat, 185 m², Shorouk",
      "ar": "شقة ٣ غرف ١٨٥ متر في الشروق"
    },
    "price": {
      "en": "EGP 4.55M",
      "ar": "٤.٥٥ مليون ج.م"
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
        "en": "185 m²",
        "ar": "١٨٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "185 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٨٥ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ساعتين"
    },
    "likes": 102,
    "rating": 4.9,
    "reviews": 11,
    "comments": []
  },
  {
    "id": "demo-l-13",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h7-M2L7NNCD.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h7-M2L7NNCD.jpg"
    ],
    "authorId": "c2",
    "title": {
      "en": "Open-view chalet, 85 m², Ain Sokhna",
      "ar": "شاليه ٨٥ متر بفيو مفتوح في العين السخنة"
    },
    "price": {
      "en": "EGP 8.5M",
      "ar": "٨.٥ مليون ج.م"
    },
    "location": {
      "en": "Ain Sokhna, Suez",
      "ar": "العين السخنة، السويس"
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
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 94,
    "rating": 4.3,
    "reviews": 3,
    "comments": []
  },
  {
    "id": "demo-l-14",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h8-EELQP5NX.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h8-EELQP5NX.jpg"
    ],
    "authorId": "w1",
    "title": {
      "en": "3-bedroom flat, 185 m², 6th of October",
      "ar": "شقة ٣ غرف ١٨٥ متر في السادس من أكتوبر"
    },
    "price": {
      "en": "EGP 3M",
      "ar": "٣ مليون ج.م"
    },
    "location": {
      "en": "6th of October, Giza",
      "ar": "السادس من أكتوبر، الجيزة"
    },
    "specs": [
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "185 m²",
        "ar": "١٨٥ متر"
      },
      {
        "en": "Super lux",
        "ar": "سوبر لوكس"
      }
    ],
    "body": {
      "en": "185 m² flat with 3 bedrooms and a large reception, super-lux finish and an open kitchen. Viewing daily 4 to 8.",
      "ar": "شقة ١٨٥ متر، ٣ غرف وريسبشن كبير، تشطيب سوبر لوكس ومطبخ أمريكي. المعاينة يوميًا من ٤ لـ ٨."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 77,
    "rating": 4.3,
    "reviews": 7,
    "comments": []
  },
  {
    "id": "demo-l-15",
    "kind": "duplex",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/h9-S2BEKRJD.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/h9-S2BEKRJD.jpg"
    ],
    "authorId": "w5",
    "title": {
      "en": "Duplex, 3 bedrooms, 250 m², Downtown",
      "ar": "دوبلكس ٣ غرف ٢٥٠ متر في وسط البلد"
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
      "en": "8 h",
      "ar": "قبل ٨ ساعات"
    },
    "likes": 131,
    "rating": 4.3,
    "reviews": 14,
    "comments": []
  },
  {
    "id": "demo-l-16",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p-apt2-RDDVVETI.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-apt2-RDDVVETI.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "Detached villa, 360 m², Hadayek October",
      "ar": "فيلا مستقلة ٣٦٠ متر في حدائق أكتوبر"
    },
    "price": {
      "en": "EGP 18.6M",
      "ar": "١٨.٦ مليون ج.م"
    },
    "location": {
      "en": "Hadayek October, Giza",
      "ar": "حدائق أكتوبر، الجيزة"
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
      "en": "Yesterday",
      "ar": "أمس"
    },
    "likes": 39,
    "rating": 4.9,
    "reviews": 17,
    "comments": []
  },
  {
    "id": "demo-l-17",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p-bed-ITDQ7U7B.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-bed-ITDQ7U7B.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "Detached villa, 320 m², Maadi",
      "ar": "فيلا مستقلة ٣٢٠ متر في المعادي"
    },
    "price": {
      "en": "EGP 21.2M",
      "ar": "٢١.٢ مليون ج.م"
    },
    "location": {
      "en": "Maadi, Cairo",
      "ar": "المعادي، القاهرة"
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
      "en": "12 m",
      "ar": "قبل ١٢ دقيقة"
    },
    "likes": 95,
    "rating": 4.7,
    "reviews": 12,
    "comments": []
  },
  {
    "id": "demo-l-18",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p-site2-SACFZEE7.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-site2-SACFZEE7.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "Studio, 50 m², Fifth Settlement",
      "ar": "استوديو ٥٠ متر في التجمع الخامس"
    },
    "price": {
      "en": "EGP 2.12M",
      "ar": "٢.١٢ مليون ج.م"
    },
    "location": {
      "en": "Fifth Settlement, New Cairo",
      "ar": "التجمع الخامس، القاهرة الجديدة"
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
      "ar": "استوديو ٥٠ متر، حمام ومطبخ أمريكي، Suitable للسكن أو التأجير. عداد كهرباء ومياه."
    },
    "time": {
      "en": "35 m",
      "ar": "قبل ٣٥ دقيقة"
    },
    "likes": 49,
    "rating": 4.3,
    "reviews": 21,
    "comments": []
  },
  {
    "id": "demo-l-19",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p-studio-CXFY4FQN.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-studio-CXFY4FQN.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "Open-view chalet, 95 m², Sheikh Zayed",
      "ar": "شاليه ٩٥ متر بفيو مفتوح في الشيخ زايد"
    },
    "price": {
      "en": "EGP 3.45M",
      "ar": "٣.٤٥ مليون ج.م"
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
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "95 m² chalet in a beach village, 2 bedrooms and an open-view terrace. Fully furnished.",
      "ar": "شاليه ٩٥ متر في قرية على البحر، ٢ غرف وتراس بفيو مفتوح. مفروش بالكامل."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 154,
    "rating": 4.3,
    "reviews": 9,
    "comments": []
  },
  {
    "id": "demo-l-20",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa2-FWUCRQX5.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa2-FWUCRQX5.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "Open-view chalet, 85 m², Nasr City",
      "ar": "شاليه ٨٥ متر بفيو مفتوح في مدينة نصر"
    },
    "price": {
      "en": "EGP 4.2M",
      "ar": "٤.٢ مليون ج.م"
    },
    "location": {
      "en": "Nasr City, Cairo",
      "ar": "مدينة نصر، القاهرة"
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
      "en": "2 h",
      "ar": "قبل ساعتين"
    },
    "likes": 140,
    "rating": 4.5,
    "reviews": 18,
    "comments": []
  },
  {
    "id": "demo-l-21",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa3-ZHXRX64P.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa3-ZHXRX64P.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "Detached villa, 320 m², Heliopolis",
      "ar": "فيلا مستقلة ٣٢٠ متر في مصر الجديدة"
    },
    "price": {
      "en": "EGP 25.2M",
      "ar": "٢٥.٢ مليون ج.م"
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
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 180,
    "rating": 4.9,
    "reviews": 19,
    "comments": []
  },
  {
    "id": "demo-l-22",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa4-MFNQ7TCR.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa4-MFNQ7TCR.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "Studio, 45 m², Zamalek",
      "ar": "استوديو ٤٥ متر في الزمالك"
    },
    "price": {
      "en": "EGP 2.65M",
      "ar": "٢.٦٥ مليون ج.م"
    },
    "location": {
      "en": "Zamalek, Cairo",
      "ar": "الزمالك، القاهرة"
    },
    "specs": [
      {
        "en": "1 room",
        "ar": "غرفة واحدة"
      },
      {
        "en": "45 m²",
        "ar": "٤٥ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "45 m² studio with a bathroom and open kitchen, good for living or letting. Separate meters.",
      "ar": "استوديو ٤٥ متر، حمام ومطبخ أمريكي، Suitable للسكن أو التأجير. عداد كهرباء ومياه."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 178,
    "rating": 4.8,
    "reviews": 12,
    "comments": []
  },
  {
    "id": "demo-l-23",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa5-2FDKRQIB.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa5-2FDKRQIB.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "3-bedroom flat, 175 m², Mohandessin",
      "ar": "شقة ٣ غرف ١٧٥ متر في المهندسين"
    },
    "price": {
      "en": "EGP 5.3M",
      "ar": "٥.٣ مليون ج.م"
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
    "likes": 30,
    "rating": 4.6,
    "reviews": 12,
    "comments": []
  },
  {
    "id": "demo-l-24",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa6-FWKRU4UF.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa6-FWKRU4UF.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "Open-view chalet, 85 m², Dokki",
      "ar": "شاليه ٨٥ متر بفيو مفتوح في الدقي"
    },
    "price": {
      "en": "EGP 4.45M",
      "ar": "٤.٤٥ مليون ج.م"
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
    "likes": 57,
    "rating": 4.6,
    "reviews": 3,
    "comments": []
  },
  {
    "id": "demo-l-25",
    "kind": "duplex",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg"
    ],
    "authorId": "e1",
    "title": {
      "en": "Duplex, 3 bedrooms, 220 m², Haram",
      "ar": "دوبلكس ٣ غرف ٢٢٠ متر في الهرم"
    },
    "price": {
      "en": "EGP 9.1M",
      "ar": "٩.١ مليون ج.م"
    },
    "location": {
      "en": "Haram, Giza",
      "ar": "الهرم، الجيزة"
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
    "likes": 30,
    "rating": 4.2,
    "reviews": 4,
    "comments": []
  },
  {
    "id": "demo-l-26",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg"
    ],
    "authorId": "e2",
    "title": {
      "en": "2-bedroom flat, 110 m², Rehab",
      "ar": "شقة ٢ غرف ١١٠ متر في الرحاب"
    },
    "price": {
      "en": "EGP 9.05M",
      "ar": "٩.٠٥ مليون ج.م"
    },
    "location": {
      "en": "Rehab, New Cairo",
      "ar": "الرحاب، القاهرة الجديدة"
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
    "likes": 161,
    "rating": 4.2,
    "reviews": 6,
    "comments": []
  },
  {
    "id": "demo-l-27",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg"
    ],
    "authorId": "c1",
    "title": {
      "en": "3-bedroom flat, 175 m², Obour",
      "ar": "شقة ٣ غرف ١٧٥ متر في العبور"
    },
    "price": {
      "en": "EGP 3.6M",
      "ar": "٣.٦ مليون ج.م"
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
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 68,
    "rating": 5.0,
    "reviews": 19,
    "comments": []
  },
  {
    "id": "demo-l-28",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg"
    ],
    "authorId": "c2",
    "title": {
      "en": "3-bedroom flat, 160 m², Shorouk",
      "ar": "شقة ٣ غرف ١٦٠ متر في الشروق"
    },
    "price": {
      "en": "EGP 5.8M",
      "ar": "٥.٨ مليون ج.م"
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
    "likes": 33,
    "rating": 4.9,
    "reviews": 14,
    "comments": []
  },
  {
    "id": "demo-l-29",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg"
    ],
    "authorId": "w1",
    "title": {
      "en": "Studio, 62 m², Ain Sokhna",
      "ar": "استوديو ٦٢ متر في العين السخنة"
    },
    "price": {
      "en": "EGP 2.7M",
      "ar": "٢.٧ مليون ج.م"
    },
    "location": {
      "en": "Ain Sokhna, Suez",
      "ar": "العين السخنة، السويس"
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
      "ar": "استوديو ٦٢ متر، حمام ومطبخ أمريكي، Suitable للسكن أو التأجير. عداد كهرباء ومياه."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 25,
    "rating": 4.3,
    "reviews": 23,
    "comments": []
  },
  {
    "id": "demo-l-30",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg"
    ],
    "authorId": "w5",
    "title": {
      "en": "Detached villa, 320 m², 6th of October",
      "ar": "فيلا مستقلة ٣٢٠ متر في السادس من أكتوبر"
    },
    "price": {
      "en": "EGP 21.7M",
      "ar": "٢١.٧ مليون ج.م"
    },
    "location": {
      "en": "6th of October, Giza",
      "ar": "السادس من أكتوبر، الجيزة"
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
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 126,
    "rating": 4.9,
    "reviews": 5,
    "comments": []
  },
  {
    "id": "demo-l-31",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "Open-view chalet, 140 m², Downtown",
      "ar": "شاليه ١٤٠ متر بفيو مفتوح في وسط البلد"
    },
    "price": {
      "en": "EGP 3.5M",
      "ar": "٣.٥ مليون ج.م"
    },
    "location": {
      "en": "Downtown, Cairo",
      "ar": "وسط البلد، القاهرة"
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
      "en": "8 h",
      "ar": "قبل ٨ ساعات"
    },
    "likes": 139,
    "rating": 4.5,
    "reviews": 22,
    "comments": []
  },
  {
    "id": "demo-l-32",
    "kind": "duplex",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "Duplex, 3 bedrooms, 180 m², Hadayek October",
      "ar": "دوبلكس ٣ غرف ١٨٠ متر في حدائق أكتوبر"
    },
    "price": {
      "en": "EGP 10.05M",
      "ar": "١٠.٠٥ مليون ج.م"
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
      "en": "Yesterday",
      "ar": "أمس"
    },
    "likes": 80,
    "rating": 5.0,
    "reviews": 2,
    "comments": []
  },
  {
    "id": "demo-l-33",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "Detached villa, 320 m², Maadi",
      "ar": "فيلا مستقلة ٣٢٠ متر في المعادي"
    },
    "price": {
      "en": "EGP 18.1M",
      "ar": "١٨.١ مليون ج.م"
    },
    "location": {
      "en": "Maadi, Cairo",
      "ar": "المعادي، القاهرة"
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
      "en": "12 m",
      "ar": "قبل ١٢ دقيقة"
    },
    "likes": 46,
    "rating": 4.5,
    "reviews": 7,
    "comments": []
  },
  {
    "id": "demo-l-34",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "3-bedroom flat, 160 m², Fifth Settlement",
      "ar": "شقة ٣ غرف ١٦٠ متر في التجمع الخامس"
    },
    "price": {
      "en": "EGP 6.95M",
      "ar": "٦.٩٥ مليون ج.م"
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
    "likes": 160,
    "rating": 4.8,
    "reviews": 24,
    "comments": []
  },
  {
    "id": "demo-l-35",
    "kind": "studio",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "Studio, 50 m², Sheikh Zayed",
      "ar": "استوديو ٥٠ متر في الشيخ زايد"
    },
    "price": {
      "en": "EGP 3.25M",
      "ar": "٣.٢٥ مليون ج.م"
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
      "ar": "استوديو ٥٠ متر، حمام ومطبخ أمريكي، Suitable للسكن أو التأجير. عداد كهرباء ومياه."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ساعة"
    },
    "likes": 106,
    "rating": 4.8,
    "reviews": 7,
    "comments": []
  },
  {
    "id": "demo-l-36",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "3-bedroom flat, 130 m², Nasr City",
      "ar": "شقة ٣ غرف ١٣٠ متر في مدينة نصر"
    },
    "price": {
      "en": "EGP 6.1M",
      "ar": "٦.١ مليون ج.م"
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
    "likes": 95,
    "rating": 4.8,
    "reviews": 0,
    "comments": []
  },
  {
    "id": "demo-l-37",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "3-bedroom flat, 145 m², Heliopolis",
      "ar": "شقة ٣ غرف ١٤٥ متر في مصر الجديدة"
    },
    "price": {
      "en": "EGP 5.8M",
      "ar": "٥.٨ مليون ج.م"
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
      "en": "3 h",
      "ar": "قبل ٣ ساعات"
    },
    "likes": 53,
    "rating": 4.8,
    "reviews": 11,
    "comments": []
  },
  {
    "id": "demo-l-38",
    "kind": "chalet",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "Open-view chalet, 125 m², Zamalek",
      "ar": "شاليه ١٢٥ متر بفيو مفتوح في الزمالك"
    },
    "price": {
      "en": "EGP 7.75M",
      "ar": "٧.٧٥ مليون ج.م"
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
      "en": "5 h",
      "ar": "قبل ٥ ساعات"
    },
    "likes": 93,
    "rating": 5.0,
    "reviews": 11,
    "comments": []
  },
  {
    "id": "demo-l-39",
    "kind": "apartment",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "2-bedroom flat, 110 m², Mohandessin",
      "ar": "شقة ٢ غرف ١١٠ متر في المهندسين"
    },
    "price": {
      "en": "EGP 4.1M",
      "ar": "٤.١ مليون ج.م"
    },
    "location": {
      "en": "Mohandessin, Giza",
      "ar": "المهندسين، الجيزة"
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
      "en": "8 h",
      "ar": "قبل ٨ ساعات"
    },
    "likes": 62,
    "rating": 4.6,
    "reviews": 10,
    "comments": []
  },
  {
    "id": "demo-l-40",
    "kind": "villa",
    "deal": "sale",
    "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg"
    ],
    "authorId": "e1",
    "title": {
      "en": "Detached villa, 280 m², Dokki",
      "ar": "فيلا مستقلة ٢٨٠ متر في الدقي"
    },
    "price": {
      "en": "EGP 17.5M",
      "ar": "١٧.٥ مليون ج.م"
    },
    "location": {
      "en": "Dokki, Giza",
      "ar": "الدقي، الجيزة"
    },
    "specs": [
      {
        "en": "4 bedrooms",
        "ar": "٤ غرف"
      },
      {
        "en": "280 m²",
        "ar": "٢٨٠ متر"
      },
      {
        "en": "Private garden",
        "ar": "حديقة خاصة"
      }
    ],
    "body": {
      "en": "280 m² built on 560 m² of land, 4 master bedrooms and a private garden. Ready to move in.",
      "ar": "فيلا ٢٨٠ متر على أرض ٥٦٠ متر، ٤ غرف ماستر وحديقة خاصة. جاهزة للتسليم."
    },
    "time": {
      "en": "Yesterday",
      "ar": "أمس"
    },
    "likes": 160,
    "rating": 4.9,
    "reviews": 15,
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
    if (q.limit > PAGES) q.limit = PAGES;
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
})();
