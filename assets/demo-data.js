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
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg"
    ],
    "size_sqm": 420,
    "created_at": "2026-12-24T03:24:00.000+00:00"
  },
  {
    "id": "demo-l-02",
    "title": "شقة ٢ غرف ١١٠ متر في التجمع الخامس",
    "price": 5700000,
    "area": "التجمع الخامس",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-24T03:07:00.000+00:00"
  },
  {
    "id": "demo-l-03",
    "title": "فيلا مستقلة ٢٤٠ متر في الشيخ زايد",
    "price": 21200000,
    "area": "الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-24T02:50:00.000+00:00"
  },
  {
    "id": "demo-l-04",
    "title": "فيلا مستقلة ٣٢٠ متر في مدينة نصر",
    "price": 10000000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg"
    ],
    "size_sqm": 320,
    "created_at": "2026-12-24T02:33:00.000+00:00"
  },
  {
    "id": "demo-l-05",
    "title": "فيلا مستقلة ٢٤٠ متر في مصر الجديدة",
    "price": 23500000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-24T02:16:00.000+00:00"
  },
  {
    "id": "demo-l-06",
    "title": "فيلا مستقلة ٢٤٠ متر في الزمالك",
    "price": 13000000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-24T01:59:00.000+00:00"
  },
  {
    "id": "demo-l-07",
    "title": "شقة ٣ غرف ١٧٥ متر في المهندسين",
    "price": 5450000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg"
    ],
    "size_sqm": 175,
    "created_at": "2026-12-24T01:42:00.000+00:00"
  },
  {
    "id": "demo-l-08",
    "title": "شقة ٣ غرف ١٤٥ متر في الدقي",
    "price": 4900000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg"
    ],
    "size_sqm": 145,
    "created_at": "2026-12-24T01:25:00.000+00:00"
  },
  {
    "id": "demo-l-09",
    "title": "شاليه ٨٥ متر بفيو مفتوح في الهرم",
    "price": 4150000,
    "area": "الهرم",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/chalet-BG5IS7A7.jpg"
    ],
    "size_sqm": 85,
    "created_at": "2026-12-24T01:08:00.000+00:00"
  },
  {
    "id": "demo-l-10",
    "title": "شاليه ١٢٥ متر بفيو مفتوح في الرحاب",
    "price": 4350000,
    "area": "الرحاب",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg"
    ],
    "size_sqm": 125,
    "created_at": "2026-12-24T00:51:00.000+00:00"
  },
  {
    "id": "demo-l-11",
    "title": "استوديو ٥٠ متر في العبور",
    "price": 3575000,
    "area": "العبور",
    "city": "القليوبية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg"
    ],
    "size_sqm": 50,
    "created_at": "2026-12-24T00:34:00.000+00:00"
  },
  {
    "id": "demo-l-12",
    "title": "فيلا مستقلة ٢٤٠ متر في الشروق",
    "price": 16000000,
    "area": "الشروق",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-24T00:17:00.000+00:00"
  },
  {
    "id": "demo-l-13",
    "title": "دوبلكس ٣ غرف ٢٢٠ متر في العين السخنة",
    "price": 11500000,
    "area": "العين السخنة",
    "city": "السويس",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg"
    ],
    "size_sqm": 220,
    "created_at": "2026-12-24T00:00:00.000+00:00"
  },
  {
    "id": "demo-l-14",
    "title": "شقة ٢ غرف ١١٠ متر في السادس من أكتوبر",
    "price": 2900000,
    "area": "السادس من أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T23:43:00.000+00:00"
  },
  {
    "id": "demo-l-15",
    "title": "شقة ٢ غرف ٩٥ متر في وسط البلد",
    "price": 7850000,
    "area": "وسط البلد",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg"
    ],
    "size_sqm": 95,
    "created_at": "2026-12-23T23:26:00.000+00:00"
  },
  {
    "id": "demo-l-16",
    "title": "شقة ٢ غرف ١١٠ متر في حدائق أكتوبر",
    "price": 3100000,
    "area": "حدائق أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T23:09:00.000+00:00"
  },
  {
    "id": "demo-l-17",
    "title": "شاليه ٨٥ متر بفيو مفتوح في المعادي",
    "price": 6650000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg"
    ],
    "size_sqm": 85,
    "created_at": "2026-12-23T22:52:00.000+00:00"
  },
  {
    "id": "demo-l-18",
    "title": "دوبلكس ٣ غرف ٢٥٠ متر في التجمع الخامس",
    "price": 10500000,
    "area": "التجمع الخامس",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p22-IZJKHQ5A.jpg"
    ],
    "size_sqm": 250,
    "created_at": "2026-12-23T22:35:00.000+00:00"
  },
  {
    "id": "demo-l-19",
    "title": "استوديو ٥٠ متر في الشيخ زايد",
    "price": 2400000,
    "area": "الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg"
    ],
    "size_sqm": 50,
    "created_at": "2026-12-23T22:18:00.000+00:00"
  },
  {
    "id": "demo-l-20",
    "title": "شقة ٣ غرف ١٣٠ متر في مدينة نصر",
    "price": 3700000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-23T22:01:00.000+00:00"
  },
  {
    "id": "demo-l-21",
    "title": "استوديو ٦٢ متر في مصر الجديدة",
    "price": 3400000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p18-CRUXACJA.jpg"
    ],
    "size_sqm": 62,
    "created_at": "2026-12-23T21:44:00.000+00:00"
  },
  {
    "id": "demo-l-22",
    "title": "فيلا مستقلة ٢٤٠ متر في الزمالك",
    "price": 11300000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-23T21:27:00.000+00:00"
  },
  {
    "id": "demo-l-23",
    "title": "شقة ٣ غرف ١٧٥ متر في المهندسين",
    "price": 4350000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p24-6HAY2Q4U.jpg"
    ],
    "size_sqm": 175,
    "created_at": "2026-12-23T21:10:00.000+00:00"
  },
  {
    "id": "demo-l-24",
    "title": "شقة ٣ غرف ١٢٠ متر في الدقي",
    "price": 8900000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p26-KRFIJPNI.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-23T20:53:00.000+00:00"
  },
  {
    "id": "demo-l-25",
    "title": "شقة ٢ غرف ١١٠ متر في الهرم",
    "price": 4500000,
    "area": "الهرم",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p32-G7DOAAMX.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T20:36:00.000+00:00"
  },
  {
    "id": "demo-l-26",
    "title": "شقة ٣ غرف ١٤٥ متر في الرحاب",
    "price": 5400000,
    "area": "الرحاب",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p33-STSGEP2S.jpg"
    ],
    "size_sqm": 145,
    "created_at": "2026-12-23T20:19:00.000+00:00"
  },
  {
    "id": "demo-l-27",
    "title": "شقة ٣ غرف ١٤٥ متر في العبور",
    "price": 5100000,
    "area": "العبور",
    "city": "القليوبية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p35-G5QSGD2A.jpg"
    ],
    "size_sqm": 145,
    "created_at": "2026-12-23T20:02:00.000+00:00"
  },
  {
    "id": "demo-l-28",
    "title": "شقة ٣ غرف ١٦٠ متر في الشروق",
    "price": 3550000,
    "area": "الشروق",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p36-JAUWD2WL.jpg"
    ],
    "size_sqm": 160,
    "created_at": "2026-12-23T19:45:00.000+00:00"
  },
  {
    "id": "demo-l-29",
    "title": "شاليه ١٤٠ متر بفيو مفتوح في العين السخنة",
    "price": 6550000,
    "area": "العين السخنة",
    "city": "السويس",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg"
    ],
    "size_sqm": 140,
    "created_at": "2026-12-23T19:28:00.000+00:00"
  },
  {
    "id": "demo-l-30",
    "title": "فيلا مستقلة ٣٦٠ متر في السادس من أكتوبر",
    "price": 24500000,
    "area": "السادس من أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p29-TFB7CEFD.jpg"
    ],
    "size_sqm": 360,
    "created_at": "2026-12-23T19:11:00.000+00:00"
  },
  {
    "id": "demo-l-31",
    "title": "فيلا مستقلة ٤٢٠ متر في وسط البلد",
    "price": 20000000,
    "area": "وسط البلد",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p34-SINDYTXH.jpg"
    ],
    "size_sqm": 420,
    "created_at": "2026-12-23T18:54:00.000+00:00"
  },
  {
    "id": "demo-l-32",
    "title": "شاليه ١١٠ متر بفيو مفتوح في حدائق أكتوبر",
    "price": 4150000,
    "area": "حدائق أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p17-HY3JQMXD.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T18:37:00.000+00:00"
  },
  {
    "id": "demo-l-33",
    "title": "دوبلكس ٣ غرف ٢٢٠ متر في المعادي",
    "price": 9900000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/tower-cairo-BFCTTZDT.jpg"
    ],
    "size_sqm": 220,
    "created_at": "2026-12-23T18:20:00.000+00:00"
  },
  {
    "id": "demo-l-34",
    "title": "شقة ٣ غرف ١٦٠ متر في التجمع الخامس",
    "price": 3200000,
    "area": "التجمع الخامس",
    "city": "القاهرة الجديدة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p37-EOOT4G45.jpg"
    ],
    "size_sqm": 160,
    "created_at": "2026-12-23T18:03:00.000+00:00"
  },
  {
    "id": "demo-l-35",
    "title": "شقة ٢ غرف ٩٥ متر في الشيخ زايد",
    "price": 8450000,
    "area": "الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p38-4N3PGDAR.jpg"
    ],
    "size_sqm": 95,
    "created_at": "2026-12-23T17:46:00.000+00:00"
  },
  {
    "id": "demo-l-36",
    "title": "استوديو ٦٢ متر في مدينة نصر",
    "price": 2525000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p40-VRN7PXVF.jpg"
    ],
    "size_sqm": 62,
    "created_at": "2026-12-23T17:29:00.000+00:00"
  },
  {
    "id": "demo-l-37",
    "title": "دوبلكس ٣ غرف ١٨٠ متر في مصر الجديدة",
    "price": 9350000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/villa-XBZRACNE.jpg"
    ],
    "size_sqm": 180,
    "created_at": "2026-12-23T17:12:00.000+00:00"
  },
  {
    "id": "demo-l-38",
    "title": "شاليه ١١٠ متر بفيو مفتوح في الزمالك",
    "price": 5500000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p19-K5NKU6VF.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-23T16:55:00.000+00:00"
  },
  {
    "id": "demo-l-39",
    "title": "استوديو ٧٠ متر في المهندسين",
    "price": 2000000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p41-O7FFNNHL.jpg"
    ],
    "size_sqm": 70,
    "created_at": "2026-12-23T16:38:00.000+00:00"
  },
  {
    "id": "demo-l-40",
    "title": "شاليه ٨٥ متر بفيو مفتوح في الدقي",
    "price": 6000000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p25-FDUSICRW.jpg"
    ],
    "size_sqm": 85,
    "created_at": "2026-12-23T16:21:00.000+00:00"
  },
{
  "id": "demo-sa-01",
  "title": "شقة ١٨٠ متر في العليا، الرياض",
  "price": 1850000,
  "area": "العليا",
  "city": "الرياض",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg"
  ],
  "size_sqm": 180,
  "created_at": "2026-12-24T02:00:00.000+00:00",
  "country": "SA"
},
{
  "id": "demo-sa-02",
  "title": "فيلا ٣٨٠ متر في حي الملقا",
  "price": 4200000,
  "area": "الملقا",
  "city": "الرياض",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p33-STSGEP2S.jpg"
  ],
  "size_sqm": 380,
  "created_at": "2026-12-24T02:01:00.000+00:00",
  "country": "SA"
},
{
  "id": "demo-sa-03",
  "title": "شقة مفروشة للإيجار في الحمراء، جدة",
  "price": 8500,
  "area": "الحمراء",
  "city": "جدة",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p36-JAUWD2WL.jpg"
  ],
  "size_sqm": 140,
  "created_at": "2026-12-24T02:02:00.000+00:00",
  "country": "SA"
},
{
  "id": "demo-sa-04",
  "title": "فيلا ٣٠٠ متر في الروضة، جدة",
  "price": 3100000,
  "area": "الروضة",
  "city": "جدة",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p40-VRN7PXVF.jpg"
  ],
  "size_sqm": 300,
  "created_at": "2026-12-24T02:03:00.000+00:00",
  "country": "SA"
},
{
  "id": "demo-sa-05",
  "title": "شقة ١٢٠ متر في الخبر",
  "price": 1250000,
  "area": "الخبر",
  "city": "الخبر",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/villa-XBZRACNE.jpg"
  ],
  "size_sqm": 120,
  "created_at": "2026-12-24T02:04:00.000+00:00",
  "country": "SA"
},
{
  "id": "demo-sa-06",
  "title": "فيلا ٢٦٠ متر في الدمام",
  "price": 2650000,
  "area": "الدمام",
  "city": "الدمام",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg"
  ],
  "size_sqm": 260,
  "created_at": "2026-12-24T02:05:00.000+00:00",
  "country": "SA"
},
{
  "id": "demo-sa-07",
  "title": "شقة للإيجار في النرجس، الرياض",
  "price": 6200,
  "area": "النرجس",
  "city": "الرياض",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg"
  ],
  "size_sqm": 110,
  "created_at": "2026-12-24T02:06:00.000+00:00",
  "country": "SA"
},
{
  "id": "demo-sa-08",
  "title": "شاليه ١٦٠ متر على البحر في أملج",
  "price": 1900000,
  "area": "أملج",
  "city": "تبوك",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg"
  ],
  "size_sqm": 160,
  "created_at": "2026-12-24T02:07:00.000+00:00",
  "country": "SA"
},
{
  "id": "demo-ae-01",
  "title": "شقة ١٥٠ متر في دبي مارينا",
  "price": 2450000,
  "area": "دبي مارينا",
  "city": "دبي",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg"
  ],
  "size_sqm": 150,
  "created_at": "2026-12-24T02:08:00.000+00:00",
  "country": "AE"
},
{
  "id": "demo-ae-02",
  "title": "شقة ١٢٠ متر في وسط دبي",
  "price": 3800000,
  "area": "وسط دبي",
  "city": "دبي",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg"
  ],
  "size_sqm": 120,
  "created_at": "2026-12-24T02:09:00.000+00:00",
  "country": "AE"
},
{
  "id": "demo-ae-03",
  "title": "فيلا ٤٢٠ متر على نخلة جميرا",
  "price": 7200000,
  "area": "نخلة جميرا",
  "city": "دبي",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg"
  ],
  "size_sqm": 420,
  "created_at": "2026-12-24T02:10:00.000+00:00",
  "country": "AE"
},
{
  "id": "demo-ae-04",
  "title": "شقة مفروشة للإيجار في الخليج التجاري",
  "price": 9500,
  "area": "الخليج التجاري",
  "city": "دبي",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg"
  ],
  "size_sqm": 95,
  "created_at": "2026-12-24T02:11:00.000+00:00",
  "country": "AE"
},
{
  "id": "demo-ae-05",
  "title": "شقة ١١٠ متر في جزيرة الريم",
  "price": 1650000,
  "area": "جزيرة الريم",
  "city": "أبوظبي",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg"
  ],
  "size_sqm": 110,
  "created_at": "2026-12-24T02:12:00.000+00:00",
  "country": "AE"
},
{
  "id": "demo-ae-06",
  "title": "فيلا ٣٥٠ متر في مدينة خليفة",
  "price": 4300000,
  "area": "مدينة خليفة",
  "city": "أبوظبي",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg"
  ],
  "size_sqm": 350,
  "created_at": "2026-12-24T02:13:00.000+00:00",
  "country": "AE"
},
{
  "id": "demo-ae-07",
  "title": "شقة ٨٥ متر في المجاز، الشارقة",
  "price": 980000,
  "area": "المجاز",
  "city": "الشارقة",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p19-K5NKU6VF.jpg"
  ],
  "size_sqm": 85,
  "created_at": "2026-12-24T02:14:00.000+00:00",
  "country": "AE"
},
{
  "id": "demo-ae-08",
  "title": "شاليه للإيجار في جزيرة المرجان",
  "price": 14000,
  "area": "جزيرة المرجان",
  "city": "رأس الخيمة",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p24-6HAY2Q4U.jpg"
  ],
  "size_sqm": 130,
  "created_at": "2026-12-24T02:15:00.000+00:00",
  "country": "AE"
}
];
  try { window.ARX_LISTINGS = LISTINGS; } catch (e) {}

  window.ARX_AUTHORS = {
  "a1": {
    "name": {
      "en": "Karim El Shazly",
      "ar": "كريم الشاذلي"
    },
    "agency": {
      "en": "Maadi Properties",
      "ar": "عقارات المعادي"
    },
    "reply": {
      "en": "Replies in ~12 min",
      "ar": "يرد خلال ١٢ دقيقة"
    }
  },
  "a2": {
    "name": {
      "en": "Mona Abdel Rahman",
      "ar": "منى عبد الرحمن"
    },
    "agency": {
      "en": "Cairo House Real Estate",
      "ar": "دار القاهرة للعقارات"
    },
    "reply": {
      "en": "Replies in ~8 min",
      "ar": "يرد خلال ٨ دقائق"
    }
  },
  "a3": {
    "name": {
      "en": "Ahmed Fathy",
      "ar": "أحمد فتحي"
    },
    "agency": {
      "en": "Nile Property Marketing",
      "ar": "النيل للتسويق العقاري"
    },
    "reply": {
      "en": "Replies in ~25 min",
      "ar": "يرد خلال ٢٥ دقيقة"
    }
  },
  "a4": {
    "name": {
      "en": "Sara Mansour",
      "ar": "سارة منصور"
    },
    "agency": {
      "en": "Heliopolis Homes",
      "ar": "مصر الجديدة العقارية"
    },
    "reply": {
      "en": "Replies in ~15 min",
      "ar": "يرد خلال ١٥ دقيقة"
    }
  },
  "a5": {
    "name": {
      "en": "Omar Hassan",
      "ar": "عمر حسن"
    },
    "agency": {
      "en": "Alexandria Realty",
      "ar": "الإسكندرية للعقارات"
    },
    "reply": {
      "en": "Replies in ~30 min",
      "ar": "يرد خلال ٣٠ دقيقة"
    }
  },
  "a6": {
    "name": {
      "en": "Yasmine Kamel",
      "ar": "ياسمين كامل"
    },
    "agency": {
      "en": "Zayed Residence",
      "ar": "زايد ريزيدنس"
    },
    "reply": {
      "en": "Replies in ~10 min",
      "ar": "يرد خلال ١٠ دقائق"
    }
  },
  "a7": {
    "name": {
      "en": "Tarek Selim",
      "ar": "طارق سليم"
    },
    "agency": {
      "en": "North Coast Estates",
      "ar": "الساحل الشمالي العقارية"
    },
    "reply": {
      "en": "Replies in ~45 min",
      "ar": "يرد خلال ٤٥ دقيقة"
    }
  },
  "a8": {
    "name": {
      "en": "Hala Ibrahim",
      "ar": "هالة إبراهيم"
    },
    "agency": {
      "en": "Tagamoa Properties",
      "ar": "التجمع للعقارات"
    },
    "reply": {
      "en": "Replies in ~20 min",
      "ar": "يرد خلال ٢٠ دقيقة"
    }
  },
  "a9": {
    "name": {
      "en": "Khaled Naguib",
      "ar": "خالد نجيب"
    },
    "agency": {
      "en": "October Realty",
      "ar": "أكتوبر العقارية"
    },
    "reply": {
      "en": "Replies in ~18 min",
      "ar": "يرد خلال ١٨ دقيقة"
    }
  },
  "c1": {
    "name": {
      "en": "Faisal Al Otaibi",
      "ar": "فيصل العتيبي"
    },
    "agency": {
      "en": "Riyadh Real Estate",
      "ar": "الرياض العقارية"
    },
    "reply": {
      "en": "Replies in ~9 min",
      "ar": "يرد خلال ٩ دقائق"
    }
  },
  "c2": {
    "name": {
      "en": "Lama Al Harbi",
      "ar": "لمى الحربي"
    },
    "agency": {
      "en": "Jeddah Homes",
      "ar": "جدة هومز"
    },
    "reply": {
      "en": "Replies in ~22 min",
      "ar": "يرد خلال ٢٢ دقيقة"
    }
  },
  "e1": {
    "name": {
      "en": "Rashed Al Mansouri",
      "ar": "راشد المنصوري"
    },
    "agency": {
      "en": "Dubai Property Group",
      "ar": "دبي للعقارات"
    },
    "reply": {
      "en": "Replies in ~7 min",
      "ar": "يرد خلال ٧ دقائق"
    }
  },
  "e2": {
    "name": {
      "en": "Noura Al Qasimi",
      "ar": "نورة القاسمي"
    },
    "agency": {
      "en": "Sharjah Real Estate",
      "ar": "الشارقة ريل إستيت"
    },
    "reply": {
      "en": "Replies in ~14 min",
      "ar": "يرد خلال ١٤ دقيقة"
    }
  },
  "w1": {
    "name": {
      "en": "Majed Al Dosari",
      "ar": "ماجد الدوسري"
    },
    "agency": {
      "en": "Khobar Properties",
      "ar": "الخبر العقارية"
    },
    "reply": {
      "en": "Replies in ~26 min",
      "ar": "يرد خلال ٢٦ دقيقة"
    }
  },
  "w5": {
    "name": {
      "en": "Abeer Al Shammari",
      "ar": "عبير الشمري"
    },
    "agency": {
      "en": "Dammam Homes",
      "ar": "الدمام هومز"
    },
    "reply": {
      "en": "Replies in ~33 min",
      "ar": "يرد خلال ٣٣ دقيقة"
    }
  }
};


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
  },
{
  "id": "demo-sa-01",
  "kind": "apartment",
  "deal": "sale",
  "country": "SA",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg"
  ],
  "authorId": "c1",
  "title": {
    "en": "180 m² apartment, Olaya, Riyadh",
    "ar": "شقة ١٨٠ متر في العليا، الرياض"
  },
  "price": {
    "en": "SAR 1.9M",
    "ar": "١.٩ مليون ر.س"
  },
  "location": {
    "en": "Olaya, Riyadh",
    "ar": "العليا، الرياض"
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
      "en": "Shared pool",
      "ar": "مسبح مشترك"
    }
  ],
  "body": {
    "en": "3 bedrooms in a residential tower in Olaya, premium finishing and a shared pool.",
    "ar": "شقة ٣ غرف في برج سكني بالعليا، تشطيب فاخر ومسبح مشترك."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-sa-02",
  "kind": "villa",
  "deal": "sale",
  "country": "SA",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p33-STSGEP2S.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p33-STSGEP2S.jpg"
  ],
  "authorId": "c1",
  "title": {
    "en": "380 m² villa, Malqa district",
    "ar": "فيلا ٣٨٠ متر في حي الملقا"
  },
  "price": {
    "en": "SAR 4.2M",
    "ar": "٤.٢ مليون ر.س"
  },
  "location": {
    "en": "Malqa, Riyadh",
    "ar": "الملقا، الرياض"
  },
  "specs": [
    {
      "en": "5 bedrooms",
      "ar": "٥ غرف"
    },
    {
      "en": "380 m²",
      "ar": "٣٨٠ متر"
    },
    {
      "en": "Lift",
      "ar": "مصعد"
    }
  ],
  "body": {
    "en": "Detached two-storey villa with annex, 5 bedrooms, lift and garden.",
    "ar": "فيلا مستقلة دورين وملحق، ٥ غرف ومصعد وحديقة."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-sa-03",
  "kind": "apartment",
  "deal": "rent",
  "country": "SA",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p36-JAUWD2WL.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p36-JAUWD2WL.jpg"
  ],
  "authorId": "c2",
  "title": {
    "en": "Furnished apartment for rent, Al Hamra, Jeddah",
    "ar": "شقة مفروشة للإيجار في الحمراء، جدة"
  },
  "price": {
    "en": "SAR 8,500/mo",
    "ar": "٨,٥٠٠ ر.س/شهر"
  },
  "location": {
    "en": "Al Hamra, Jeddah",
    "ar": "الحمراء، جدة"
  },
  "specs": [
    {
      "en": "Furnished",
      "ar": "مفروشة"
    },
    {
      "en": "140 m²",
      "ar": "١٤٠ متر"
    },
    {
      "en": "Monthly rent",
      "ar": "إيجار شهري"
    }
  ],
  "body": {
    "en": "Fully furnished, monthly rent, close to the Corniche.",
    "ar": "شقة مفروشة بالكامل، إيجار شهري، قريبة من الكورنيش."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-sa-04",
  "kind": "villa",
  "deal": "sale",
  "country": "SA",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p40-VRN7PXVF.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p40-VRN7PXVF.jpg"
  ],
  "authorId": "c2",
  "title": {
    "en": "300 m² villa, Al Rawdah, Jeddah",
    "ar": "فيلا ٣٠٠ متر في الروضة، جدة"
  },
  "price": {
    "en": "SAR 3.1M",
    "ar": "٣.١ مليون ر.س"
  },
  "location": {
    "en": "Al Rawdah, Jeddah",
    "ar": "الروضة، جدة"
  },
  "specs": [
    {
      "en": "4 bedrooms",
      "ar": "٤ غرف"
    },
    {
      "en": "300 m²",
      "ar": "٣٠٠ متر"
    },
    {
      "en": "Two parking spaces",
      "ar": "موقفان"
    }
  ],
  "body": {
    "en": "New villa, 4 bedrooms with an external annex and two parking spaces.",
    "ar": "فيلا حديثة ٤ غرف مع ملحق خارجي وموقفين."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-sa-05",
  "kind": "apartment",
  "deal": "sale",
  "country": "SA",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/villa-XBZRACNE.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/villa-XBZRACNE.jpg"
  ],
  "authorId": "c1",
  "title": {
    "en": "120 m² apartment, Khobar",
    "ar": "شقة ١٢٠ متر في الخبر"
  },
  "price": {
    "en": "SAR 1.2M",
    "ar": "١.٢ مليون ر.س"
  },
  "location": {
    "en": "Khobar, Khobar",
    "ar": "الخبر، الخبر"
  },
  "specs": [
    {
      "en": "2 bedrooms",
      "ar": "غرفتان"
    },
    {
      "en": "120 m²",
      "ar": "١٢٠ متر"
    },
    {
      "en": "Sea view",
      "ar": "إطلالة بحرية"
    }
  ],
  "body": {
    "en": "Sea-view apartment, two bedrooms and a large living room.",
    "ar": "شقة مطلة على البحر، غرفتين وصالة واسعة."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-sa-06",
  "kind": "villa",
  "deal": "sale",
  "country": "SA",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg"
  ],
  "authorId": "c1",
  "title": {
    "en": "260 m² villa, Dammam",
    "ar": "فيلا ٢٦٠ متر في الدمام"
  },
  "price": {
    "en": "SAR 2.6M",
    "ar": "٢.٦ مليون ر.س"
  },
  "location": {
    "en": "Dammam, Dammam",
    "ar": "الدمام، الدمام"
  },
  "specs": [
    {
      "en": "4 bedrooms",
      "ar": "٤ غرف"
    },
    {
      "en": "260 m²",
      "ar": "٢٦٠ متر"
    },
    {
      "en": "Ready to move in",
      "ar": "جاهزة للتسليم"
    }
  ],
  "body": {
    "en": "Two-storey villa, 4 bedrooms, finished and ready to move in.",
    "ar": "فيلا دورين، ٤ غرف، تشطيب جاهز للتسليم."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-sa-07",
  "kind": "apartment",
  "deal": "rent",
  "country": "SA",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p05-RHL2KY4S.jpg"
  ],
  "authorId": "c2",
  "title": {
    "en": "Apartment for rent, Narjis, Riyadh",
    "ar": "شقة للإيجار في النرجس، الرياض"
  },
  "price": {
    "en": "SAR 6,200/mo",
    "ar": "٦,٢٠٠ ر.س/شهر"
  },
  "location": {
    "en": "Narjis, Riyadh",
    "ar": "النرجس، الرياض"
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
      "en": "Fitted kitchen",
      "ar": "مطبخ راكب"
    }
  ],
  "body": {
    "en": "New 3-bedroom apartment in Narjis with a fitted kitchen.",
    "ar": "شقة جديدة ٣ غرف في حي النرجس، مطبخ راكب."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-sa-08",
  "kind": "chalet",
  "deal": "sale",
  "country": "SA",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg"
  ],
  "authorId": "c1",
  "title": {
    "en": "160 m² beach chalet, Umluj",
    "ar": "شاليه ١٦٠ متر على البحر في أملج"
  },
  "price": {
    "en": "SAR 1.9M",
    "ar": "١.٩ مليون ر.س"
  },
  "location": {
    "en": "Umluj, Tabuk",
    "ar": "أملج، تبوك"
  },
  "specs": [
    {
      "en": "Chalet",
      "ar": "شاليه"
    },
    {
      "en": "160 m²",
      "ar": "١٦٠ متر"
    },
    {
      "en": "Private pool",
      "ar": "مسبح خاص"
    }
  ],
  "body": {
    "en": "Beach chalet with a private pool and terrace, set up for summer.",
    "ar": "شاليه على البحر بمسبح خاص وتراس، مناسب للمصيف."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-ae-01",
  "kind": "apartment",
  "deal": "sale",
  "country": "AE",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg"
  ],
  "authorId": "e1",
  "title": {
    "en": "150 m² apartment, Dubai Marina",
    "ar": "شقة ١٥٠ متر في دبي مارينا"
  },
  "price": {
    "en": "AED 2.5M",
    "ar": "٢.٥ مليون د.إ"
  },
  "location": {
    "en": "Dubai Marina, Dubai",
    "ar": "دبي مارينا، دبي"
  },
  "specs": [
    {
      "en": "2 bedrooms",
      "ar": "غرفتان"
    },
    {
      "en": "150 m²",
      "ar": "١٥٠ متر"
    },
    {
      "en": "Marina view",
      "ar": "إطلالة مارينا"
    }
  ],
  "body": {
    "en": "Two-bedroom with a marina view in a full-service tower.",
    "ar": "شقة بغرفتين بإطلالة على المارينا، برج بخدمات كاملة."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-ae-02",
  "kind": "apartment",
  "deal": "sale",
  "country": "AE",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg"
  ],
  "authorId": "e1",
  "title": {
    "en": "120 m² apartment, Downtown Dubai",
    "ar": "شقة ١٢٠ متر في وسط دبي"
  },
  "price": {
    "en": "AED 3.8M",
    "ar": "٣.٨ مليون د.إ"
  },
  "location": {
    "en": "Downtown Dubai, Dubai",
    "ar": "وسط دبي، دبي"
  },
  "specs": [
    {
      "en": "1 bedroom",
      "ar": "غرفة واحدة"
    },
    {
      "en": "120 m²",
      "ar": "١٢٠ متر"
    },
    {
      "en": "Burj Khalifa view",
      "ar": "إطلالة برج خليفة"
    }
  ],
  "body": {
    "en": "One-bedroom with a Burj Khalifa view.",
    "ar": "شقة بغرفة واحدة بإطلالة على برج خليفة."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-ae-03",
  "kind": "villa",
  "deal": "sale",
  "country": "AE",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg"
  ],
  "authorId": "e1",
  "title": {
    "en": "420 m² villa, Palm Jumeirah",
    "ar": "فيلا ٤٢٠ متر على نخلة جميرا"
  },
  "price": {
    "en": "AED 7.2M",
    "ar": "٧.٢ مليون د.إ"
  },
  "location": {
    "en": "Palm Jumeirah, Dubai",
    "ar": "نخلة جميرا، دبي"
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
      "en": "Private pool",
      "ar": "مسبح خاص"
    }
  ],
  "body": {
    "en": "Beachfront villa, 5 bedrooms and a private pool.",
    "ar": "فيلا على الشاطئ، ٥ غرف ومسبح خاص."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-ae-04",
  "kind": "apartment",
  "deal": "rent",
  "country": "AE",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg"
  ],
  "authorId": "e2",
  "title": {
    "en": "Furnished apartment for rent, Business Bay",
    "ar": "شقة مفروشة للإيجار في الخليج التجاري"
  },
  "price": {
    "en": "AED 9,500/mo",
    "ar": "٩,٥٠٠ د.إ/شهر"
  },
  "location": {
    "en": "Business Bay, Dubai",
    "ar": "الخليج التجاري، دبي"
  },
  "specs": [
    {
      "en": "Furnished",
      "ar": "مفروشة"
    },
    {
      "en": "95 m²",
      "ar": "٩٥ متر"
    },
    {
      "en": "Monthly rent",
      "ar": "إيجار شهري"
    }
  ],
  "body": {
    "en": "Fully furnished, monthly rent, close to the metro.",
    "ar": "شقة مفروشة بالكامل، إيجار شهري، قريبة من المترو."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-ae-05",
  "kind": "apartment",
  "deal": "sale",
  "country": "AE",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg"
  ],
  "authorId": "e2",
  "title": {
    "en": "110 m² apartment, Al Reem Island",
    "ar": "شقة ١١٠ متر في جزيرة الريم"
  },
  "price": {
    "en": "AED 1.6M",
    "ar": "١.٦ مليون د.إ"
  },
  "location": {
    "en": "Al Reem Island, Abu Dhabi",
    "ar": "جزيرة الريم، أبوظبي"
  },
  "specs": [
    {
      "en": "2 bedrooms",
      "ar": "غرفتان"
    },
    {
      "en": "110 m²",
      "ar": "١١٠ متر"
    },
    {
      "en": "Sea view",
      "ar": "إطلالة بحرية"
    }
  ],
  "body": {
    "en": "Two-bedroom sea view in Shams towers.",
    "ar": "شقة بغرفتين بإطلالة على البحر، أبراج شمس."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-ae-06",
  "kind": "villa",
  "deal": "sale",
  "country": "AE",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg"
  ],
  "authorId": "e2",
  "title": {
    "en": "350 m² villa, Khalifa City",
    "ar": "فيلا ٣٥٠ متر في مدينة خليفة"
  },
  "price": {
    "en": "AED 4.3M",
    "ar": "٤.٣ مليون د.إ"
  },
  "location": {
    "en": "Khalifa City, Abu Dhabi",
    "ar": "مدينة خليفة، أبوظبي"
  },
  "specs": [
    {
      "en": "5 bedrooms",
      "ar": "٥ غرف"
    },
    {
      "en": "350 m²",
      "ar": "٣٥٠ متر"
    },
    {
      "en": "Garden",
      "ar": "حديقة"
    }
  ],
  "body": {
    "en": "Detached villa, 5 bedrooms with a garden and annex.",
    "ar": "فيلا مستقلة ٥ غرف مع حديقة وملحق."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-ae-07",
  "kind": "apartment",
  "deal": "sale",
  "country": "AE",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p19-K5NKU6VF.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p19-K5NKU6VF.jpg"
  ],
  "authorId": "e1",
  "title": {
    "en": "85 m² apartment, Al Majaz, Sharjah",
    "ar": "شقة ٨٥ متر في المجاز، الشارقة"
  },
  "price": {
    "en": "AED 1M",
    "ar": "١ مليون د.إ"
  },
  "location": {
    "en": "Al Majaz, Sharjah",
    "ar": "المجاز، الشارقة"
  },
  "specs": [
    {
      "en": "2 bedrooms",
      "ar": "غرفتان"
    },
    {
      "en": "85 m²",
      "ar": "٨٥ متر"
    },
    {
      "en": "Lagoon view",
      "ar": "إطلالة بحيرة"
    }
  ],
  "body": {
    "en": "Lagoon-view apartment, two bedrooms, ready to live in.",
    "ar": "شقة مطلة على البحيرة، غرفتان، جاهزة للسكن."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
  "comments": []
},
{
  "id": "demo-ae-08",
  "kind": "chalet",
  "deal": "rent",
  "country": "AE",
  "photo": "https://mahmoud3mo2-maker.github.io/arx/assets/p24-6HAY2Q4U.jpg",
  "photos": [
    "https://mahmoud3mo2-maker.github.io/arx/assets/p24-6HAY2Q4U.jpg"
  ],
  "authorId": "e2",
  "title": {
    "en": "Chalet for rent, Marjan Island",
    "ar": "شاليه للإيجار في جزيرة المرجان"
  },
  "price": {
    "en": "AED 14,000/mo",
    "ar": "١٤,٠٠٠ د.إ/شهر"
  },
  "location": {
    "en": "Marjan Island, Ras Al Khaimah",
    "ar": "جزيرة المرجان، رأس الخيمة"
  },
  "specs": [
    {
      "en": "Chalet",
      "ar": "شاليه"
    },
    {
      "en": "130 m²",
      "ar": "١٣٠ متر"
    },
    {
      "en": "Pool",
      "ar": "مسبح"
    }
  ],
  "body": {
    "en": "Beach chalet with a pool, monthly rent.",
    "ar": "شاليه على البحر بمسبح، إيجار شهري."
  },
  "time": {
    "en": "2 h",
    "ar": "قبل ٢ ساعة"
  },
  "likes": 60,
  "rating": 4.4,
  "reviews": 9,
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
