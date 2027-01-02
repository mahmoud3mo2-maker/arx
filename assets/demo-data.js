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
    "title": "شاليه ٢ غرف ١٢٠ متر في العلمين",
    "price": 7200000,
    "area": "العلمين",
    "city": "مطروح",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-18-el-alamein-beach.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-24T03:59:00.000+00:00",
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-02",
    "title": "فيلا مستقلة ٢٦٠ متر في العلمين",
    "price": 12500000,
    "area": "العلمين",
    "city": "مطروح",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa3-ZHXRX64P.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg"
    ],
    "size_sqm": 260,
    "created_at": "2026-12-24T03:14:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-03",
    "title": "شاليه ٢ غرف ٩٥ متر في سيدي حنيش",
    "price": 5400000,
    "area": "سيدي حنيش",
    "city": "مطروح",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg"
    ],
    "size_sqm": 95,
    "created_at": "2026-12-24T02:41:00.000+00:00",
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-04",
    "title": "شاليه ٣ غرف ١٤٠ متر في مرسى مطروح",
    "price": 6100000,
    "area": "مرسى مطروح",
    "city": "مطروح",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa6-FWKRU4UF.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg"
    ],
    "size_sqm": 140,
    "created_at": "2026-12-24T02:17:00.000+00:00",
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-05",
    "title": "فيلا مستقلة ٢٢٠ متر في الغردقة",
    "price": 8900000,
    "area": "الغردقة",
    "city": "البحر الأحمر",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa2-FWUCRQX5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg"
    ],
    "size_sqm": 220,
    "created_at": "2026-12-24T03:56:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-06",
    "title": "شاليه ٢ غرف ١٣٠ متر في الجونة",
    "price": 6800000,
    "area": "الجونة",
    "city": "البحر الأحمر",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-24T03:11:00.000+00:00",
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-07",
    "title": "شاليه ٣ غرف ١٤٥ متر في سهل حشيش",
    "price": 7500000,
    "area": "سهل حشيش",
    "city": "البحر الأحمر",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-19-sahl-hasheesh.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg"
    ],
    "size_sqm": 145,
    "created_at": "2026-12-24T02:38:00.000+00:00",
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-08",
    "title": "شقة ٢ غرف ١٠٥ متر في الغردقة",
    "price": 2900000,
    "area": "الغردقة",
    "city": "البحر الأحمر",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/tower-cairo-BFCTTZDT.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg"
    ],
    "size_sqm": 105,
    "created_at": "2026-12-24T02:14:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-09",
    "title": "شاليه ٢ غرف ٩٥ متر في سفاجا",
    "price": 2600000,
    "area": "سفاجا",
    "city": "البحر الأحمر",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p17-HY3JQMXD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p24-6HAY2Q4U.jpg"
    ],
    "size_sqm": 95,
    "created_at": "2026-12-24T01:56:00.000+00:00",
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-10",
    "title": "شاليه ٢ غرف ١٠٥ متر في العين السخنة",
    "price": 4800000,
    "area": "العين السخنة",
    "city": "السويس",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/chalet-BG5IS7A7.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p38-4N3PGDAR.jpg"
    ],
    "size_sqm": 105,
    "created_at": "2026-12-24T03:53:00.000+00:00",
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-11",
    "title": "فيلا مستقلة ٢٤٠ متر في العين السخنة",
    "price": 9500000,
    "area": "العين السخنة",
    "city": "السويس",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa4-MFNQ7TCR.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p40-VRN7PXVF.jpg"
    ],
    "size_sqm": 240,
    "created_at": "2026-12-24T03:08:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-12",
    "title": "شقة ٢ غرف ١٠٠ متر في مدينة السويس",
    "price": 2100000,
    "area": "مدينة السويس",
    "city": "السويس",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p43-2ZJ7DW6E.jpg"
    ],
    "size_sqm": 100,
    "created_at": "2026-12-24T02:35:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-13",
    "title": "فيلا مستقلة ٢٨٠ متر في شرم الشيخ",
    "price": 11000000,
    "area": "شرم الشيخ",
    "city": "جنوب سيناء",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p45-2LGGAN2Q.jpg"
    ],
    "size_sqm": 280,
    "created_at": "2026-12-24T03:50:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-14",
    "title": "شاليه ٢ غرف ١٢٥ متر في شرم الشيخ",
    "price": 6500000,
    "area": "شرم الشيخ",
    "city": "جنوب سيناء",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-26-sharm-chalet.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p47-C7DYOLHK.jpg"
    ],
    "size_sqm": 125,
    "created_at": "2026-12-24T03:05:00.000+00:00",
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-15",
    "title": "شقة ٣ غرف ١٣٠ متر في سيدي جابر",
    "price": 3400000,
    "area": "سيدي جابر",
    "city": "الإسكندرية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p34-SINDYTXH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p48-DH2TLUEZ.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-24T03:47:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-16",
    "title": "شقة ٢ غرف ١٢٠ متر في سموحة",
    "price": 2800000,
    "area": "سموحة",
    "city": "الإسكندرية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/brick-2-6LF4UZGC.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/apt-furnished-TZHE3KW3.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-24T03:02:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-17",
    "title": "شقة ٢ غرف ١٢٥ متر في المنتزه",
    "price": 3100000,
    "area": "المنتزه",
    "city": "الإسكندرية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p22-IZJKHQ5A.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/apt-newcairo-M74ZUYGB.jpg"
    ],
    "size_sqm": 125,
    "created_at": "2026-12-24T02:32:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-18",
    "title": "شقة ٢ غرف ١١٠ متر في ميامي",
    "price": 2400000,
    "area": "ميامي",
    "city": "الإسكندرية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-01-alex-miami.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p37-EOOT4G45.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-24T02:11:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-19",
    "title": "شقة ٣ غرف ١٤٠ متر في مدينة نصر",
    "price": 4600000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-1-6YDFGYYW.jpg"
    ],
    "size_sqm": 140,
    "created_at": "2026-12-24T03:44:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-20",
    "title": "شقة ٢ غرف ١١٥ متر في حلوان",
    "price": 2200000,
    "area": "حلوان",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p18-CRUXACJA.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-2-2RP2XUZI.jpg"
    ],
    "size_sqm": 115,
    "created_at": "2026-12-24T02:59:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-21",
    "title": "شقة ٢ غرف ١٠٠ متر في شبرا",
    "price": 1800000,
    "area": "شبرا",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p19-K5NKU6VF.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-3-6XKUYBRE.jpg"
    ],
    "size_sqm": 100,
    "created_at": "2026-12-24T02:29:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-22",
    "title": "شقة ٣ غرف ١٣٥ متر في مصر الجديدة",
    "price": 3900000,
    "area": "مصر الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/brick-1-5VRL6ZLX.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-4-2ZB6I4OA.jpg"
    ],
    "size_sqm": 135,
    "created_at": "2026-12-24T02:08:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-23",
    "title": "شقة ٣ غرف ١٥٠ متر في وسط البلد",
    "price": 5200000,
    "area": "وسط البلد",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p25-FDUSICRW.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-7-4IOYHXRY.jpg"
    ],
    "size_sqm": 150,
    "created_at": "2026-12-24T01:53:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-24",
    "title": "شقة ٢ غرف ١٣٠ متر في وسط البلد",
    "price": 4400000,
    "area": "وسط البلد",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p29-TFB7CEFD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-apt2-RDDVVETI.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-24T01:44:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-25",
    "title": "شقة ٢ غرف ١٢٠ متر في وسط البلد",
    "price": 3600000,
    "area": "وسط البلد",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p33-STSGEP2S.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-bed-ITDQ7U7B.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-24T01:38:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-26",
    "title": "فيلا مستقلة ٤٢٠ متر في الزمالك",
    "price": 18000000,
    "area": "الزمالك",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/villa-XBZRACNE.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-studio-CXFY4FQN.jpg"
    ],
    "size_sqm": 420,
    "created_at": "2026-12-24T01:32:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-27",
    "title": "فيلا مستقلة ٣٢٠ متر في القاهرة الجديدة",
    "price": 12800000,
    "area": "القاهرة الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa5-2FDKRQIB.jpg"
    ],
    "size_sqm": 320,
    "created_at": "2026-12-24T01:29:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-28",
    "title": "فيلا مستقلة ٤٠٠ متر في القاهرة الجديدة",
    "price": 15500000,
    "area": "القاهرة الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/site-interior-YSUIJJSG.jpg"
    ],
    "size_sqm": 400,
    "created_at": "2026-12-24T01:26:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-29",
    "title": "شقة ٣ غرف ١٧٥ متر في القاهرة الجديدة",
    "price": 5900000,
    "area": "القاهرة الجديدة",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p26-KRFIJPNI.jpg"
    ],
    "size_sqm": 175,
    "created_at": "2026-12-24T01:23:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-30",
    "title": "فيلا مستقلة ٣٠٠ متر في المعادي",
    "price": 9800000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/brick-3-PPKKTUZC.jpg"
    ],
    "size_sqm": 300,
    "created_at": "2026-12-24T01:20:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-31",
    "title": "شقة ٣ غرف ١٤٥ متر في المعادي",
    "price": 4700000,
    "area": "المعادي",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p32-G7DOAAMX.jpg"
    ],
    "size_sqm": 145,
    "created_at": "2026-12-24T01:17:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-32",
    "title": "شقة ٢ غرف ١٢٠ متر في مدينة نصر",
    "price": 3200000,
    "area": "مدينة نصر",
    "city": "القاهرة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-02-cairo-nasr-city.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p41-O7FFNNHL.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-24T01:14:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-33",
    "title": "فيلا مستقلة ٣٠٠ متر في مدينة الشيخ زايد",
    "price": 9400000,
    "area": "مدينة الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg"
    ],
    "size_sqm": 300,
    "created_at": "2026-12-24T03:41:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-34",
    "title": "فيلا مستقلة ٣٤٠ متر في مدينة الشيخ زايد",
    "price": 10600000,
    "area": "مدينة الشيخ زايد",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-20-sheikh-zayed-villa.jpg"
    ],
    "size_sqm": 340,
    "created_at": "2026-12-24T02:56:00.000+00:00",
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-35",
    "title": "شقة ٢ غرف ١٣٠ متر في مدينة ٦ أكتوبر",
    "price": 2600000,
    "area": "مدينة ٦ أكتوبر",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-03-giza-october.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p36-JAUWD2WL.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-24T02:26:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-36",
    "title": "شقة ٣ غرف ١٤٠ متر في الدقي",
    "price": 3800000,
    "area": "الدقي",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-04-giza-dokki.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p42-52EXXQJU.jpg"
    ],
    "size_sqm": 140,
    "created_at": "2026-12-24T02:05:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-37",
    "title": "شقة ٣ غرف ١٥٠ متر في المهندسين",
    "price": 4900000,
    "area": "المهندسين",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-05-giza-mohandessin.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p44-YW44WIHH.jpg"
    ],
    "size_sqm": 150,
    "created_at": "2026-12-24T01:50:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-38",
    "title": "شقة ٢ غرف ١١٠ متر في الهرم",
    "price": 1900000,
    "area": "الهرم",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-site2-SACFZEE7.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-24T01:41:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-39",
    "title": "شقة ٢ غرف ١١٥ متر في فيصل",
    "price": 2300000,
    "area": "فيصل",
    "city": "الجيزة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-06-giza-faisal.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p35-G5QSGD2A.jpg"
    ],
    "size_sqm": 115,
    "created_at": "2026-12-24T01:35:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-40",
    "title": "شقة ٢ غرف ١١٠ متر في شبرا الخيمة",
    "price": 2400000,
    "area": "شبرا الخيمة",
    "city": "القليوبية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-07-qalyubia-shubra.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p46-FTUQOGGL.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-24T03:38:00.000+00:00",
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-sa-01",
    "title": "شقة ٣ غرف ١٨٠ متر في العليا",
    "price": 1850000,
    "area": "العليا",
    "city": "الرياض",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-08-riyadh-olaya.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a1.jpg"
    ],
    "size_sqm": 180,
    "created_at": "2026-12-24T03:35:00.000+00:00",
    "country": "SA",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-sa-02",
    "title": "فيلا مستقلة ٣٨٠ متر في الملقا",
    "price": 4200000,
    "area": "الملقا",
    "city": "الرياض",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-21-riyadh-malqa-villa.jpg"
    ],
    "size_sqm": 380,
    "created_at": "2026-12-24T02:53:00.000+00:00",
    "country": "SA",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-sa-03",
    "title": "شقة ٣ غرف ١٤٠ متر في النرجس للإيجار",
    "price": 6200,
    "area": "النرجس",
    "city": "الرياض",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-09-riyadh-narjis.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a7.jpg"
    ],
    "size_sqm": 140,
    "created_at": "2026-12-24T02:23:00.000+00:00",
    "country": "SA",
    "kind": "apartment",
    "deal": "rent"
  },
  {
    "id": "demo-sa-04",
    "title": "فيلا مستقلة ٤٠٠ متر في حطين",
    "price": 4600000,
    "area": "حطين",
    "city": "الرياض",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-29-riyadh-hittin-villa-pool.jpg"
    ],
    "size_sqm": 400,
    "created_at": "2026-12-24T02:02:00.000+00:00",
    "country": "SA",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-sa-05",
    "title": "شقة ٢ غرف ١٣٠ متر في الحمراء للإيجار",
    "price": 8500,
    "area": "الحمراء",
    "city": "مكة المكرمة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-10-jeddah-hamra.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a3.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-24T03:32:00.000+00:00",
    "country": "SA",
    "kind": "apartment",
    "deal": "rent"
  },
  {
    "id": "demo-sa-06",
    "title": "شقة ٣ غرف ١٥٠ متر في الروضة",
    "price": 1600000,
    "area": "الروضة",
    "city": "مكة المكرمة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-11-jeddah-rawdah.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a4.jpg"
    ],
    "size_sqm": 150,
    "created_at": "2026-12-24T02:50:00.000+00:00",
    "country": "SA",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-sa-07",
    "title": "شقة ٢ غرف ١٢٠ متر في الخبر",
    "price": 1250000,
    "area": "الخبر",
    "city": "المنطقة الشرقية",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-12-khobar.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a2.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-24T03:29:00.000+00:00",
    "country": "SA",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-sa-08",
    "title": "شاليه ٣ غرف ١٦٠ متر في أملج",
    "price": 1900000,
    "area": "أملج",
    "city": "تبوك",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-22-umluj-chalets.jpg"
    ],
    "size_sqm": 160,
    "created_at": "2026-12-24T03:26:00.000+00:00",
    "country": "SA",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-ae-01",
    "title": "شقة ٢ غرف ١٥٠ متر في دبي مارينا",
    "price": 2450000,
    "area": "دبي مارينا",
    "city": "دبي",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-13-dubai-marina.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b1.jpg"
    ],
    "size_sqm": 150,
    "created_at": "2026-12-24T03:23:00.000+00:00",
    "country": "AE",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-ae-02",
    "title": "شقة ٢ غرف ١٢٠ متر في وسط دبي",
    "price": 3800000,
    "area": "وسط دبي",
    "city": "دبي",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-14-downtown-dubai.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b2.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-24T02:47:00.000+00:00",
    "country": "AE",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-ae-03",
    "title": "فيلا مستقلة ٤٢٠ متر في نخلة جميرا",
    "price": 7200000,
    "area": "نخلة جميرا",
    "city": "دبي",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-28-palm-jumeirah-villa-pool.jpg"
    ],
    "size_sqm": 420,
    "created_at": "2026-12-24T02:20:00.000+00:00",
    "country": "AE",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-ae-04",
    "title": "شقة ١ غرف ١١٠ متر في الخليج التجاري للإيجار",
    "price": 9500,
    "area": "الخليج التجاري",
    "city": "دبي",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-15-business-bay.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b3.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-24T01:59:00.000+00:00",
    "country": "AE",
    "kind": "apartment",
    "deal": "rent"
  },
  {
    "id": "demo-ae-05",
    "title": "فيلا مستقلة ٣٨٠ متر في دبي هيلز",
    "price": 6400000,
    "area": "دبي هيلز",
    "city": "دبي",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-23-dubai-hills-villa.jpg"
    ],
    "size_sqm": 380,
    "created_at": "2026-12-24T01:47:00.000+00:00",
    "country": "AE",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-ae-06",
    "title": "شقة ٢ غرف ١١٠ متر في جزيرة الريم",
    "price": 1650000,
    "area": "جزيرة الريم",
    "city": "أبوظبي",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-16-al-reem.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b4.jpg"
    ],
    "size_sqm": 110,
    "created_at": "2026-12-24T03:20:00.000+00:00",
    "country": "AE",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-ae-07",
    "title": "شقة ٣ غرف ١٢٠ متر في مدينة خليفة",
    "price": 1300000,
    "area": "مدينة خليفة",
    "city": "أبوظبي",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-17-khalifa-city.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b7.jpg"
    ],
    "size_sqm": 120,
    "created_at": "2026-12-24T02:44:00.000+00:00",
    "country": "AE",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-ae-08",
    "title": "شاليه ٢ غرف ١٣٠ متر في جزيرة المرجان للإيجار",
    "price": 14000,
    "area": "جزيرة المرجان",
    "city": "رأس الخيمة",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-24-marjan-island.jpg"
    ],
    "size_sqm": 130,
    "created_at": "2026-12-24T03:17:00.000+00:00",
    "country": "AE",
    "kind": "chalet",
    "deal": "rent"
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
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-18-el-alamein-beach.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p01-E6Y4KUCM.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "Chalet, 2 bedrooms, 120 m², El Alamein",
      "ar": "شاليه ٢ غرف ١٢٠ متر في العلمين"
    },
    "price": {
      "en": "7.2 M EGP",
      "ar": "٧٫٢ مليون ج.م"
    },
    "location": {
      "en": "El Alamein, Matrouh",
      "ar": "العلمين، مطروح"
    },
    "specs": [
      {
        "en": "Chalet",
        "ar": "شاليه"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "120 m²",
        "ar": "١٢٠ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "Chalet in El Alamein, Matrouh. Sea view.",
      "ar": "شاليه في العلمين، مطروح. فيو بحر."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ١ ساعة"
    },
    "likes": 87,
    "rating": 4.8,
    "reviews": 3,
    "comments": [],
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-02",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa3-ZHXRX64P.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p02-GEHU6HSW.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "Detached villa, 260 m², El Alamein",
      "ar": "فيلا مستقلة ٢٦٠ متر في العلمين"
    },
    "price": {
      "en": "12.5 M EGP",
      "ar": "١٢٫٥ مليون ج.م"
    },
    "location": {
      "en": "El Alamein, Matrouh",
      "ar": "العلمين، مطروح"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "260 m²",
        "ar": "٢٦٠ متر"
      },
      {
        "en": "Private pool",
        "ar": "مسبح خاص"
      }
    ],
    "body": {
      "en": "Detached villa in El Alamein, Matrouh. Private pool.",
      "ar": "فيلا مستقلة في العلمين، مطروح. مسبح خاص."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ٢ ساعة"
    },
    "likes": 64,
    "rating": 4.6,
    "reviews": 8,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-03",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p08-WU4WE6T5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p04-GHN2MK6J.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "Chalet, 2 bedrooms, 95 m², Sidi Heneish",
      "ar": "شاليه ٢ غرف ٩٥ متر في سيدي حنيش"
    },
    "price": {
      "en": "5.4 M EGP",
      "ar": "٥٫٤ مليون ج.م"
    },
    "location": {
      "en": "Sidi Heneish, Matrouh",
      "ar": "سيدي حنيش، مطروح"
    },
    "specs": [
      {
        "en": "Chalet",
        "ar": "شاليه"
      },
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
      "en": "Chalet in Sidi Heneish, Matrouh. Sea view.",
      "ar": "شاليه في سيدي حنيش، مطروح. فيو بحر."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعة"
    },
    "likes": 41,
    "rating": 4.5,
    "reviews": 13,
    "comments": [],
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-04",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa6-FWKRU4UF.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p06-WD3NSTWO.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "Chalet, 3 bedrooms, 140 m², Marsa Matrouh",
      "ar": "شاليه ٣ غرف ١٤٠ متر في مرسى مطروح"
    },
    "price": {
      "en": "6.1 M EGP",
      "ar": "٦٫١ مليون ج.م"
    },
    "location": {
      "en": "Marsa Matrouh, Matrouh",
      "ar": "مرسى مطروح، مطروح"
    },
    "specs": [
      {
        "en": "Chalet",
        "ar": "شاليه"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "140 m²",
        "ar": "١٤٠ متر"
      },
      {
        "en": "Garden",
        "ar": "حديقة"
      }
    ],
    "body": {
      "en": "Chalet in Marsa Matrouh, Matrouh. Garden.",
      "ar": "شاليه في مرسى مطروح، مطروح. حديقة."
    },
    "time": {
      "en": "4 h",
      "ar": "قبل ٤ ساعة"
    },
    "likes": 128,
    "rating": 4.9,
    "reviews": 4,
    "comments": [],
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-05",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa2-FWUCRQX5.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p07-O64RNHNO.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "Detached villa, 220 m², Hurghada",
      "ar": "فيلا مستقلة ٢٢٠ متر في الغردقة"
    },
    "price": {
      "en": "8.9 M EGP",
      "ar": "٨٫٩ مليون ج.م"
    },
    "location": {
      "en": "Hurghada, Red Sea",
      "ar": "الغردقة، البحر الأحمر"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "220 m²",
        "ar": "٢٢٠ متر"
      },
      {
        "en": "Private pool",
        "ar": "مسبح خاص"
      }
    ],
    "body": {
      "en": "Detached villa in Hurghada, Red Sea. Private pool.",
      "ar": "فيلا مستقلة في الغردقة، البحر الأحمر. مسبح خاص."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعة"
    },
    "likes": 53,
    "rating": 4.4,
    "reviews": 9,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-06",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p11-Q5PYWNTH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p09-7L2CLSOR.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "Chalet, 2 bedrooms, 130 m², El Gouna",
      "ar": "شاليه ٢ غرف ١٣٠ متر في الجونة"
    },
    "price": {
      "en": "6.8 M EGP",
      "ar": "٦٫٨ مليون ج.م"
    },
    "location": {
      "en": "El Gouna, Red Sea",
      "ar": "الجونة، البحر الأحمر"
    },
    "specs": [
      {
        "en": "Chalet",
        "ar": "شاليه"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "130 m²",
        "ar": "١٣٠ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "Chalet in El Gouna, Red Sea. Sea view.",
      "ar": "شاليه في الجونة، البحر الأحمر. فيو بحر."
    },
    "time": {
      "en": "6 h",
      "ar": "قبل ٦ ساعة"
    },
    "likes": 92,
    "rating": 4.7,
    "reviews": 14,
    "comments": [],
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-07",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-19-sahl-hasheesh.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p10-JAPK4NBI.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "Chalet, 3 bedrooms, 145 m², Sahl Hasheesh",
      "ar": "شاليه ٣ غرف ١٤٥ متر في سهل حشيش"
    },
    "price": {
      "en": "7.5 M EGP",
      "ar": "٧٫٥ مليون ج.م"
    },
    "location": {
      "en": "Sahl Hasheesh, Red Sea",
      "ar": "سهل حشيش، البحر الأحمر"
    },
    "specs": [
      {
        "en": "Chalet",
        "ar": "شاليه"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "145 m²",
        "ar": "١٤٥ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "Chalet in Sahl Hasheesh, Red Sea. Sea view.",
      "ar": "شاليه في سهل حشيش، البحر الأحمر. فيو بحر."
    },
    "time": {
      "en": "7 h",
      "ar": "قبل ٧ ساعة"
    },
    "likes": 36,
    "rating": 4.3,
    "reviews": 5,
    "comments": [],
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-08",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/tower-cairo-BFCTTZDT.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p14-VFIZP76Y.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "Flat, 2 bedrooms, 105 m², Hurghada",
      "ar": "شقة ٢ غرف ١٠٥ متر في الغردقة"
    },
    "price": {
      "en": "2.9 M EGP",
      "ar": "٢٫٩ مليون ج.م"
    },
    "location": {
      "en": "Hurghada, Red Sea",
      "ar": "الغردقة، البحر الأحمر"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "105 m²",
        "ar": "١٠٥ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Hurghada, Red Sea. Fully finished.",
      "ar": "شقة في الغردقة، البحر الأحمر. تشطيب كامل."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعة"
    },
    "likes": 71,
    "rating": 4.6,
    "reviews": 10,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-09",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p17-HY3JQMXD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p24-6HAY2Q4U.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "Chalet, 2 bedrooms, 95 m², Safaga",
      "ar": "شاليه ٢ غرف ٩٥ متر في سفاجا"
    },
    "price": {
      "en": "2.6 M EGP",
      "ar": "٢٫٦ مليون ج.م"
    },
    "location": {
      "en": "Safaga, Red Sea",
      "ar": "سفاجا، البحر الأحمر"
    },
    "specs": [
      {
        "en": "Chalet",
        "ar": "شاليه"
      },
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
      "en": "Chalet in Safaga, Red Sea. Sea view.",
      "ar": "شاليه في سفاجا، البحر الأحمر. فيو بحر."
    },
    "time": {
      "en": "9 h",
      "ar": "قبل ٩ ساعة"
    },
    "likes": 118,
    "rating": 4.8,
    "reviews": 15,
    "comments": [],
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-10",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/chalet-BG5IS7A7.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p38-4N3PGDAR.jpg"
    ],
    "authorId": "c1",
    "title": {
      "en": "Chalet, 2 bedrooms, 105 m², Ain Sokhna",
      "ar": "شاليه ٢ غرف ١٠٥ متر في العين السخنة"
    },
    "price": {
      "en": "4.8 M EGP",
      "ar": "٤٫٨ مليون ج.م"
    },
    "location": {
      "en": "Ain Sokhna, Suez",
      "ar": "العين السخنة، السويس"
    },
    "specs": [
      {
        "en": "Chalet",
        "ar": "شاليه"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "105 m²",
        "ar": "١٠٥ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "Chalet in Ain Sokhna, Suez. Sea view.",
      "ar": "شاليه في العين السخنة، السويس. فيو بحر."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ١ ساعة"
    },
    "likes": 45,
    "rating": 4.5,
    "reviews": 6,
    "comments": [],
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-11",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa4-MFNQ7TCR.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p40-VRN7PXVF.jpg"
    ],
    "authorId": "c2",
    "title": {
      "en": "Detached villa, 240 m², Ain Sokhna",
      "ar": "فيلا مستقلة ٢٤٠ متر في العين السخنة"
    },
    "price": {
      "en": "9.5 M EGP",
      "ar": "٩٫٥ مليون ج.م"
    },
    "location": {
      "en": "Ain Sokhna, Suez",
      "ar": "العين السخنة، السويس"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "240 m²",
        "ar": "٢٤٠ متر"
      },
      {
        "en": "Private pool",
        "ar": "مسبح خاص"
      }
    ],
    "body": {
      "en": "Detached villa in Ain Sokhna, Suez. Private pool.",
      "ar": "فيلا مستقلة في العين السخنة، السويس. مسبح خاص."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ٢ ساعة"
    },
    "likes": 84,
    "rating": 4.7,
    "reviews": 11,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-12",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p13-QZMCOPTE.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p43-2ZJ7DW6E.jpg"
    ],
    "authorId": "e1",
    "title": {
      "en": "Flat, 2 bedrooms, 100 m², Suez City",
      "ar": "شقة ٢ غرف ١٠٠ متر في مدينة السويس"
    },
    "price": {
      "en": "2.1 M EGP",
      "ar": "٢٫١ مليون ج.م"
    },
    "location": {
      "en": "Suez City, Suez",
      "ar": "مدينة السويس، السويس"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "100 m²",
        "ar": "١٠٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Suez City, Suez. Fully finished.",
      "ar": "شقة في مدينة السويس، السويس. تشطيب كامل."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعة"
    },
    "likes": 27,
    "rating": 4.2,
    "reviews": 16,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-13",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p12-SNM3L76H.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p45-2LGGAN2Q.jpg"
    ],
    "authorId": "e2",
    "title": {
      "en": "Detached villa, 280 m², Sharm El Sheikh",
      "ar": "فيلا مستقلة ٢٨٠ متر في شرم الشيخ"
    },
    "price": {
      "en": "11.0 M EGP",
      "ar": "١١٫٠ مليون ج.م"
    },
    "location": {
      "en": "Sharm El Sheikh, South Sinai",
      "ar": "شرم الشيخ، جنوب سيناء"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "280 m²",
        "ar": "٢٨٠ متر"
      },
      {
        "en": "Garden",
        "ar": "حديقة"
      }
    ],
    "body": {
      "en": "Detached villa in Sharm El Sheikh, South Sinai. Garden.",
      "ar": "فيلا مستقلة في شرم الشيخ، جنوب سيناء. حديقة."
    },
    "time": {
      "en": "4 h",
      "ar": "قبل ٤ ساعة"
    },
    "likes": 66,
    "rating": 4.6,
    "reviews": 7,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-14",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-26-sharm-chalet.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p47-C7DYOLHK.jpg"
    ],
    "authorId": "w1",
    "title": {
      "en": "Chalet, 2 bedrooms, 125 m², Sharm El Sheikh",
      "ar": "شاليه ٢ غرف ١٢٥ متر في شرم الشيخ"
    },
    "price": {
      "en": "6.5 M EGP",
      "ar": "٦٫٥ مليون ج.م"
    },
    "location": {
      "en": "Sharm El Sheikh, South Sinai",
      "ar": "شرم الشيخ، جنوب سيناء"
    },
    "specs": [
      {
        "en": "Chalet",
        "ar": "شاليه"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "125 m²",
        "ar": "١٢٥ متر"
      },
      {
        "en": "Private pool",
        "ar": "مسبح خاص"
      }
    ],
    "body": {
      "en": "Chalet in Sharm El Sheikh, South Sinai. Private pool.",
      "ar": "شاليه في شرم الشيخ، جنوب سيناء. مسبح خاص."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعة"
    },
    "likes": 103,
    "rating": 4.9,
    "reviews": 12,
    "comments": [],
    "country": "EG",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-l-15",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p34-SINDYTXH.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p48-DH2TLUEZ.jpg"
    ],
    "authorId": "w5",
    "title": {
      "en": "Flat, 3 bedrooms, 130 m², Sidi Gaber",
      "ar": "شقة ٣ غرف ١٣٠ متر في سيدي جابر"
    },
    "price": {
      "en": "3.4 M EGP",
      "ar": "٣٫٤ مليون ج.م"
    },
    "location": {
      "en": "Sidi Gaber, Alexandria",
      "ar": "سيدي جابر، الإسكندرية"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "130 m²",
        "ar": "١٣٠ متر"
      },
      {
        "en": "Heritage building",
        "ar": "عقار تراثي"
      }
    ],
    "body": {
      "en": "Flat in Sidi Gaber, Alexandria. Heritage building.",
      "ar": "شقة في سيدي جابر، الإسكندرية. عقار تراثي."
    },
    "time": {
      "en": "6 h",
      "ar": "قبل ٦ ساعة"
    },
    "likes": 59,
    "rating": 4.4,
    "reviews": 3,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-16",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/brick-2-6LF4UZGC.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/apt-furnished-TZHE3KW3.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "Flat, 2 bedrooms, 120 m², Smouha",
      "ar": "شقة ٢ غرف ١٢٠ متر في سموحة"
    },
    "price": {
      "en": "2.8 M EGP",
      "ar": "٢٫٨ مليون ج.م"
    },
    "location": {
      "en": "Smouha, Alexandria",
      "ar": "سموحة، الإسكندرية"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "120 m²",
        "ar": "١٢٠ متر"
      },
      {
        "en": "Heritage building",
        "ar": "عقار تراثي"
      }
    ],
    "body": {
      "en": "Flat in Smouha, Alexandria. Heritage building.",
      "ar": "شقة في سموحة، الإسكندرية. عقار تراثي."
    },
    "time": {
      "en": "7 h",
      "ar": "قبل ٧ ساعة"
    },
    "likes": 87,
    "rating": 4.8,
    "reviews": 8,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-17",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p22-IZJKHQ5A.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/apt-newcairo-M74ZUYGB.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "Flat, 2 bedrooms, 125 m², Montazah",
      "ar": "شقة ٢ غرف ١٢٥ متر في المنتزه"
    },
    "price": {
      "en": "3.1 M EGP",
      "ar": "٣٫١ مليون ج.م"
    },
    "location": {
      "en": "Montazah, Alexandria",
      "ar": "المنتزه، الإسكندرية"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "125 m²",
        "ar": "١٢٥ متر"
      },
      {
        "en": "Heritage building",
        "ar": "عقار تراثي"
      }
    ],
    "body": {
      "en": "Flat in Montazah, Alexandria. Heritage building.",
      "ar": "شقة في المنتزه، الإسكندرية. عقار تراثي."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعة"
    },
    "likes": 64,
    "rating": 4.6,
    "reviews": 13,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-18",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-01-alex-miami.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p37-EOOT4G45.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "Flat, 2 bedrooms, 110 m², Miami",
      "ar": "شقة ٢ غرف ١١٠ متر في ميامي"
    },
    "price": {
      "en": "2.4 M EGP",
      "ar": "٢٫٤ مليون ج.م"
    },
    "location": {
      "en": "Miami, Alexandria",
      "ar": "ميامي، الإسكندرية"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Miami, Alexandria. Fully finished.",
      "ar": "شقة في ميامي، الإسكندرية. تشطيب كامل."
    },
    "time": {
      "en": "9 h",
      "ar": "قبل ٩ ساعة"
    },
    "likes": 41,
    "rating": 4.5,
    "reviews": 4,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-19",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p03-75P2KFMF.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-1-6YDFGYYW.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "Flat, 3 bedrooms, 140 m², Nasr City",
      "ar": "شقة ٣ غرف ١٤٠ متر في مدينة نصر"
    },
    "price": {
      "en": "4.6 M EGP",
      "ar": "٤٫٦ مليون ج.م"
    },
    "location": {
      "en": "Nasr City, Cairo",
      "ar": "مدينة نصر، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "140 m²",
        "ar": "١٤٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Nasr City, Cairo. Fully finished.",
      "ar": "شقة في مدينة نصر، القاهرة. تشطيب كامل."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ١ ساعة"
    },
    "likes": 128,
    "rating": 4.9,
    "reviews": 9,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-20",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p18-CRUXACJA.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-2-2RP2XUZI.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "Flat, 2 bedrooms, 115 m², Helwan",
      "ar": "شقة ٢ غرف ١١٥ متر في حلوان"
    },
    "price": {
      "en": "2.2 M EGP",
      "ar": "٢٫٢ مليون ج.م"
    },
    "location": {
      "en": "Helwan, Cairo",
      "ar": "حلوان، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "115 m²",
        "ar": "١١٥ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Helwan, Cairo. Fully finished.",
      "ar": "شقة في حلوان، القاهرة. تشطيب كامل."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ٢ ساعة"
    },
    "likes": 53,
    "rating": 4.4,
    "reviews": 14,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-21",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p19-K5NKU6VF.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-3-6XKUYBRE.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "Flat, 2 bedrooms, 100 m², Shubra",
      "ar": "شقة ٢ غرف ١٠٠ متر في شبرا"
    },
    "price": {
      "en": "1.8 M EGP",
      "ar": "١٫٨ مليون ج.م"
    },
    "location": {
      "en": "Shubra, Cairo",
      "ar": "شبرا، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "100 m²",
        "ar": "١٠٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Shubra, Cairo. Fully finished.",
      "ar": "شقة في شبرا، القاهرة. تشطيب كامل."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعة"
    },
    "likes": 92,
    "rating": 4.7,
    "reviews": 5,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-22",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/brick-1-5VRL6ZLX.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-4-2ZB6I4OA.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "Flat, 3 bedrooms, 135 m², Heliopolis",
      "ar": "شقة ٣ غرف ١٣٥ متر في مصر الجديدة"
    },
    "price": {
      "en": "3.9 M EGP",
      "ar": "٣٫٩ مليون ج.م"
    },
    "location": {
      "en": "Heliopolis, Cairo",
      "ar": "مصر الجديدة، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "135 m²",
        "ar": "١٣٥ متر"
      },
      {
        "en": "Heritage building",
        "ar": "عقار تراثي"
      }
    ],
    "body": {
      "en": "Flat in Heliopolis, Cairo. Heritage building.",
      "ar": "شقة في مصر الجديدة، القاهرة. عقار تراثي."
    },
    "time": {
      "en": "4 h",
      "ar": "قبل ٤ ساعة"
    },
    "likes": 36,
    "rating": 4.3,
    "reviews": 10,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-23",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p25-FDUSICRW.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/clip-7-4IOYHXRY.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "Flat, 3 bedrooms, 150 m², Downtown",
      "ar": "شقة ٣ غرف ١٥٠ متر في وسط البلد"
    },
    "price": {
      "en": "5.2 M EGP",
      "ar": "٥٫٢ مليون ج.م"
    },
    "location": {
      "en": "Downtown, Cairo",
      "ar": "وسط البلد، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "150 m²",
        "ar": "١٥٠ متر"
      },
      {
        "en": "Heritage building",
        "ar": "عقار تراثي"
      }
    ],
    "body": {
      "en": "Flat in Downtown, Cairo. Heritage building.",
      "ar": "شقة في وسط البلد، القاهرة. عقار تراثي."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعة"
    },
    "likes": 71,
    "rating": 4.6,
    "reviews": 15,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-24",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p29-TFB7CEFD.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-apt2-RDDVVETI.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "Flat, 2 bedrooms, 130 m², Downtown",
      "ar": "شقة ٢ غرف ١٣٠ متر في وسط البلد"
    },
    "price": {
      "en": "4.4 M EGP",
      "ar": "٤٫٤ مليون ج.م"
    },
    "location": {
      "en": "Downtown, Cairo",
      "ar": "وسط البلد، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "130 m²",
        "ar": "١٣٠ متر"
      },
      {
        "en": "Heritage building",
        "ar": "عقار تراثي"
      }
    ],
    "body": {
      "en": "Flat in Downtown, Cairo. Heritage building.",
      "ar": "شقة في وسط البلد، القاهرة. عقار تراثي."
    },
    "time": {
      "en": "6 h",
      "ar": "قبل ٦ ساعة"
    },
    "likes": 118,
    "rating": 4.8,
    "reviews": 6,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-25",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p33-STSGEP2S.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-bed-ITDQ7U7B.jpg"
    ],
    "authorId": "c1",
    "title": {
      "en": "Flat, 2 bedrooms, 120 m², Downtown",
      "ar": "شقة ٢ غرف ١٢٠ متر في وسط البلد"
    },
    "price": {
      "en": "3.6 M EGP",
      "ar": "٣٫٦ مليون ج.م"
    },
    "location": {
      "en": "Downtown, Cairo",
      "ar": "وسط البلد، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "120 m²",
        "ar": "١٢٠ متر"
      },
      {
        "en": "Heritage building",
        "ar": "عقار تراثي"
      }
    ],
    "body": {
      "en": "Flat in Downtown, Cairo. Heritage building.",
      "ar": "شقة في وسط البلد، القاهرة. عقار تراثي."
    },
    "time": {
      "en": "7 h",
      "ar": "قبل ٧ ساعة"
    },
    "likes": 45,
    "rating": 4.5,
    "reviews": 11,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-26",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/villa-XBZRACNE.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-studio-CXFY4FQN.jpg"
    ],
    "authorId": "c2",
    "title": {
      "en": "Detached villa, 420 m², Zamalek",
      "ar": "فيلا مستقلة ٤٢٠ متر في الزمالك"
    },
    "price": {
      "en": "18.0 M EGP",
      "ar": "١٨٫٠ مليون ج.م"
    },
    "location": {
      "en": "Zamalek, Cairo",
      "ar": "الزمالك، القاهرة"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "420 m²",
        "ar": "٤٢٠ متر"
      },
      {
        "en": "Garden",
        "ar": "حديقة"
      }
    ],
    "body": {
      "en": "Detached villa in Zamalek, Cairo. Garden.",
      "ar": "فيلا مستقلة في الزمالك، القاهرة. حديقة."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعة"
    },
    "likes": 84,
    "rating": 4.7,
    "reviews": 16,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-27",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p15-JTICYOQU.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-villa5-2FDKRQIB.jpg"
    ],
    "authorId": "e1",
    "title": {
      "en": "Detached villa, 320 m², New Cairo",
      "ar": "فيلا مستقلة ٣٢٠ متر في القاهرة الجديدة"
    },
    "price": {
      "en": "12.8 M EGP",
      "ar": "١٢٫٨ مليون ج.م"
    },
    "location": {
      "en": "New Cairo, Cairo",
      "ar": "القاهرة الجديدة، القاهرة"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "320 m²",
        "ar": "٣٢٠ متر"
      },
      {
        "en": "Private pool",
        "ar": "مسبح خاص"
      }
    ],
    "body": {
      "en": "Detached villa in New Cairo, Cairo. Private pool.",
      "ar": "فيلا مستقلة في القاهرة الجديدة، القاهرة. مسبح خاص."
    },
    "time": {
      "en": "9 h",
      "ar": "قبل ٩ ساعة"
    },
    "likes": 27,
    "rating": 4.2,
    "reviews": 7,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-28",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p16-22TZY3VE.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/site-interior-YSUIJJSG.jpg"
    ],
    "authorId": "e2",
    "title": {
      "en": "Detached villa, 400 m², New Cairo",
      "ar": "فيلا مستقلة ٤٠٠ متر في القاهرة الجديدة"
    },
    "price": {
      "en": "15.5 M EGP",
      "ar": "١٥٫٥ مليون ج.م"
    },
    "location": {
      "en": "New Cairo, Cairo",
      "ar": "القاهرة الجديدة، القاهرة"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "400 m²",
        "ar": "٤٠٠ متر"
      },
      {
        "en": "Inside a compound",
        "ar": "داخل كمبوند"
      }
    ],
    "body": {
      "en": "Detached villa in New Cairo, Cairo. Inside a compound.",
      "ar": "فيلا مستقلة في القاهرة الجديدة، القاهرة. داخل كمبوند."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ١ ساعة"
    },
    "likes": 66,
    "rating": 4.6,
    "reviews": 12,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-29",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p27-BONH4WO3.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p26-KRFIJPNI.jpg"
    ],
    "authorId": "w1",
    "title": {
      "en": "Flat, 3 bedrooms, 175 m², New Cairo",
      "ar": "شقة ٣ غرف ١٧٥ متر في القاهرة الجديدة"
    },
    "price": {
      "en": "5.9 M EGP",
      "ar": "٥٫٩ مليون ج.م"
    },
    "location": {
      "en": "New Cairo, Cairo",
      "ar": "القاهرة الجديدة، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "175 m²",
        "ar": "١٧٥ متر"
      },
      {
        "en": "Inside a compound",
        "ar": "داخل كمبوند"
      }
    ],
    "body": {
      "en": "Flat in New Cairo, Cairo. Inside a compound.",
      "ar": "شقة في القاهرة الجديدة، القاهرة. داخل كمبوند."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ٢ ساعة"
    },
    "likes": 103,
    "rating": 4.9,
    "reviews": 3,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-30",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/brick-3-PPKKTUZC.jpg"
    ],
    "authorId": "w5",
    "title": {
      "en": "Detached villa, 300 m², Maadi",
      "ar": "فيلا مستقلة ٣٠٠ متر في المعادي"
    },
    "price": {
      "en": "9.8 M EGP",
      "ar": "٩٫٨ مليون ج.م"
    },
    "location": {
      "en": "Maadi, Cairo",
      "ar": "المعادي، القاهرة"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "300 m²",
        "ar": "٣٠٠ متر"
      },
      {
        "en": "Garden",
        "ar": "حديقة"
      }
    ],
    "body": {
      "en": "Detached villa in Maadi, Cairo. Garden.",
      "ar": "فيلا مستقلة في المعادي، القاهرة. حديقة."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعة"
    },
    "likes": 59,
    "rating": 4.4,
    "reviews": 8,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-31",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p32-G7DOAAMX.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "Flat, 3 bedrooms, 145 m², Maadi",
      "ar": "شقة ٣ غرف ١٤٥ متر في المعادي"
    },
    "price": {
      "en": "4.7 M EGP",
      "ar": "٤٫٧ مليون ج.م"
    },
    "location": {
      "en": "Maadi, Cairo",
      "ar": "المعادي، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "145 m²",
        "ar": "١٤٥ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Maadi, Cairo. Fully finished.",
      "ar": "شقة في المعادي، القاهرة. تشطيب كامل."
    },
    "time": {
      "en": "4 h",
      "ar": "قبل ٤ ساعة"
    },
    "likes": 87,
    "rating": 4.8,
    "reviews": 13,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-32",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-02-cairo-nasr-city.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p41-O7FFNNHL.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "Flat, 2 bedrooms, 120 m², Nasr City",
      "ar": "شقة ٢ غرف ١٢٠ متر في مدينة نصر"
    },
    "price": {
      "en": "3.2 M EGP",
      "ar": "٣٫٢ مليون ج.م"
    },
    "location": {
      "en": "Nasr City, Cairo",
      "ar": "مدينة نصر، القاهرة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "120 m²",
        "ar": "١٢٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Nasr City, Cairo. Fully finished.",
      "ar": "شقة في مدينة نصر، القاهرة. تشطيب كامل."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعة"
    },
    "likes": 64,
    "rating": 4.6,
    "reviews": 4,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-33",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p20-YDNDW6FG.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "Detached villa, 300 m², Sheikh Zayed City",
      "ar": "فيلا مستقلة ٣٠٠ متر في مدينة الشيخ زايد"
    },
    "price": {
      "en": "9.4 M EGP",
      "ar": "٩٫٤ مليون ج.م"
    },
    "location": {
      "en": "Sheikh Zayed City, Giza",
      "ar": "مدينة الشيخ زايد، الجيزة"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "300 m²",
        "ar": "٣٠٠ متر"
      },
      {
        "en": "Garden",
        "ar": "حديقة"
      }
    ],
    "body": {
      "en": "Detached villa in Sheikh Zayed City, Giza. Garden.",
      "ar": "فيلا مستقلة في مدينة الشيخ زايد، الجيزة. حديقة."
    },
    "time": {
      "en": "6 h",
      "ar": "قبل ٦ ساعة"
    },
    "likes": 41,
    "rating": 4.5,
    "reviews": 9,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-34",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-20-sheikh-zayed-villa.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "Detached villa, 340 m², Sheikh Zayed City",
      "ar": "فيلا مستقلة ٣٤٠ متر في مدينة الشيخ زايد"
    },
    "price": {
      "en": "10.6 M EGP",
      "ar": "١٠٫٦ مليون ج.م"
    },
    "location": {
      "en": "Sheikh Zayed City, Giza",
      "ar": "مدينة الشيخ زايد، الجيزة"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "340 m²",
        "ar": "٣٤٠ متر"
      },
      {
        "en": "Garden",
        "ar": "حديقة"
      }
    ],
    "body": {
      "en": "Detached villa in Sheikh Zayed City, Giza. Garden.",
      "ar": "فيلا مستقلة في مدينة الشيخ زايد، الجيزة. حديقة."
    },
    "time": {
      "en": "7 h",
      "ar": "قبل ٧ ساعة"
    },
    "likes": 128,
    "rating": 4.9,
    "reviews": 14,
    "comments": [],
    "country": "EG",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-l-35",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-03-giza-october.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p36-JAUWD2WL.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "Flat, 2 bedrooms, 130 m², 6th of October City",
      "ar": "شقة ٢ غرف ١٣٠ متر في مدينة ٦ أكتوبر"
    },
    "price": {
      "en": "2.6 M EGP",
      "ar": "٢٫٦ مليون ج.م"
    },
    "location": {
      "en": "6th of October City, Giza",
      "ar": "مدينة ٦ أكتوبر، الجيزة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "130 m²",
        "ar": "١٣٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in 6th of October City, Giza. Fully finished.",
      "ar": "شقة في مدينة ٦ أكتوبر، الجيزة. تشطيب كامل."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعة"
    },
    "likes": 53,
    "rating": 4.4,
    "reviews": 5,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-36",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-04-giza-dokki.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p42-52EXXQJU.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "Flat, 3 bedrooms, 140 m², Dokki",
      "ar": "شقة ٣ غرف ١٤٠ متر في الدقي"
    },
    "price": {
      "en": "3.8 M EGP",
      "ar": "٣٫٨ مليون ج.م"
    },
    "location": {
      "en": "Dokki, Giza",
      "ar": "الدقي، الجيزة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "140 m²",
        "ar": "١٤٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Dokki, Giza. Fully finished.",
      "ar": "شقة في الدقي، الجيزة. تشطيب كامل."
    },
    "time": {
      "en": "9 h",
      "ar": "قبل ٩ ساعة"
    },
    "likes": 92,
    "rating": 4.7,
    "reviews": 10,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-37",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-05-giza-mohandessin.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p44-YW44WIHH.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "Flat, 3 bedrooms, 150 m², Mohandessin",
      "ar": "شقة ٣ غرف ١٥٠ متر في المهندسين"
    },
    "price": {
      "en": "4.9 M EGP",
      "ar": "٤٫٩ مليون ج.م"
    },
    "location": {
      "en": "Mohandessin, Giza",
      "ar": "المهندسين، الجيزة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "150 m²",
        "ar": "١٥٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Mohandessin, Giza. Fully finished.",
      "ar": "شقة في المهندسين، الجيزة. تشطيب كامل."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ١ ساعة"
    },
    "likes": 36,
    "rating": 4.3,
    "reviews": 15,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-38",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/p-site2-SACFZEE7.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "Flat, 2 bedrooms, 110 m², Haram",
      "ar": "شقة ٢ غرف ١١٠ متر في الهرم"
    },
    "price": {
      "en": "1.9 M EGP",
      "ar": "١٫٩ مليون ج.م"
    },
    "location": {
      "en": "Haram, Giza",
      "ar": "الهرم، الجيزة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Off-plan",
        "ar": "تحت الإنشاء"
      }
    ],
    "body": {
      "en": "Flat in Haram, Giza. Off-plan.",
      "ar": "شقة في الهرم، الجيزة. تحت الإنشاء."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ٢ ساعة"
    },
    "likes": 71,
    "rating": 4.6,
    "reviews": 6,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-39",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-06-giza-faisal.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p35-G5QSGD2A.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "Flat, 2 bedrooms, 115 m², Faisal",
      "ar": "شقة ٢ غرف ١١٥ متر في فيصل"
    },
    "price": {
      "en": "2.3 M EGP",
      "ar": "٢٫٣ مليون ج.م"
    },
    "location": {
      "en": "Faisal, Giza",
      "ar": "فيصل، الجيزة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "115 m²",
        "ar": "١١٥ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Faisal, Giza. Fully finished.",
      "ar": "شقة في فيصل، الجيزة. تشطيب كامل."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعة"
    },
    "likes": 118,
    "rating": 4.8,
    "reviews": 11,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-l-40",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-07-qalyubia-shubra.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/p46-FTUQOGGL.jpg"
    ],
    "authorId": "c1",
    "title": {
      "en": "Flat, 2 bedrooms, 110 m², Shubra El Kheima",
      "ar": "شقة ٢ غرف ١١٠ متر في شبرا الخيمة"
    },
    "price": {
      "en": "2.4 M EGP",
      "ar": "٢٫٤ مليون ج.م"
    },
    "location": {
      "en": "Shubra El Kheima, Qalyubia",
      "ar": "شبرا الخيمة، القليوبية"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Shubra El Kheima, Qalyubia. Fully finished.",
      "ar": "شقة في شبرا الخيمة، القليوبية. تشطيب كامل."
    },
    "time": {
      "en": "4 h",
      "ar": "قبل ٤ ساعة"
    },
    "likes": 45,
    "rating": 4.5,
    "reviews": 16,
    "comments": [],
    "country": "EG",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-sa-01",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-08-riyadh-olaya.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a1.jpg"
    ],
    "authorId": "c2",
    "title": {
      "en": "Flat, 3 bedrooms, 180 m², Olaya",
      "ar": "شقة ٣ غرف ١٨٠ متر في العليا"
    },
    "price": {
      "en": "1.9 M SAR",
      "ar": "١٫٩ مليون ر.س"
    },
    "location": {
      "en": "Olaya, Riyadh",
      "ar": "العليا، الرياض"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "180 m²",
        "ar": "١٨٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Olaya, Riyadh. Fully finished.",
      "ar": "شقة في العليا، الرياض. تشطيب كامل."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعة"
    },
    "likes": 84,
    "rating": 4.7,
    "reviews": 7,
    "comments": [],
    "country": "SA",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-sa-02",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-21-riyadh-malqa-villa.jpg"
    ],
    "authorId": "e1",
    "title": {
      "en": "Detached villa, 380 m², Malqa",
      "ar": "فيلا مستقلة ٣٨٠ متر في الملقا"
    },
    "price": {
      "en": "4.2 M SAR",
      "ar": "٤٫٢ مليون ر.س"
    },
    "location": {
      "en": "Malqa, Riyadh",
      "ar": "الملقا، الرياض"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "380 m²",
        "ar": "٣٨٠ متر"
      },
      {
        "en": "Garden",
        "ar": "حديقة"
      }
    ],
    "body": {
      "en": "Detached villa in Malqa, Riyadh. Garden.",
      "ar": "فيلا مستقلة في الملقا، الرياض. حديقة."
    },
    "time": {
      "en": "6 h",
      "ar": "قبل ٦ ساعة"
    },
    "likes": 27,
    "rating": 4.2,
    "reviews": 12,
    "comments": [],
    "country": "SA",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-sa-03",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-09-riyadh-narjis.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a7.jpg"
    ],
    "authorId": "e2",
    "title": {
      "en": "Flat, 3 bedrooms, 140 m², Narjis for rent",
      "ar": "شقة ٣ غرف ١٤٠ متر في النرجس للإيجار"
    },
    "price": {
      "en": "6.2 K SAR /mo",
      "ar": "٦٫٢ ألف ر.س / شهر"
    },
    "location": {
      "en": "Narjis, Riyadh",
      "ar": "النرجس، الرياض"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "140 m²",
        "ar": "١٤٠ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "Flat in Narjis, Riyadh. Furnished.",
      "ar": "شقة في النرجس، الرياض. مفروش."
    },
    "time": {
      "en": "7 h",
      "ar": "قبل ٧ ساعة"
    },
    "likes": 66,
    "rating": 4.6,
    "reviews": 3,
    "comments": [],
    "country": "SA",
    "kind": "apartment",
    "deal": "rent"
  },
  {
    "id": "demo-sa-04",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-29-riyadh-hittin-villa-pool.jpg"
    ],
    "authorId": "w1",
    "title": {
      "en": "Detached villa, 400 m², Hittin",
      "ar": "فيلا مستقلة ٤٠٠ متر في حطين"
    },
    "price": {
      "en": "4.6 M SAR",
      "ar": "٤٫٦ مليون ر.س"
    },
    "location": {
      "en": "Hittin, Riyadh",
      "ar": "حطين، الرياض"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "400 m²",
        "ar": "٤٠٠ متر"
      },
      {
        "en": "Private pool",
        "ar": "مسبح خاص"
      }
    ],
    "body": {
      "en": "Detached villa in Hittin, Riyadh. Private pool.",
      "ar": "فيلا مستقلة في حطين، الرياض. مسبح خاص."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعة"
    },
    "likes": 103,
    "rating": 4.9,
    "reviews": 8,
    "comments": [],
    "country": "SA",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-sa-05",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-10-jeddah-hamra.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a3.jpg"
    ],
    "authorId": "w5",
    "title": {
      "en": "Flat, 2 bedrooms, 130 m², Al Hamra for rent",
      "ar": "شقة ٢ غرف ١٣٠ متر في الحمراء للإيجار"
    },
    "price": {
      "en": "8.5 K SAR /mo",
      "ar": "٨٫٥ ألف ر.س / شهر"
    },
    "location": {
      "en": "Al Hamra, Makkah",
      "ar": "الحمراء، مكة المكرمة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "130 m²",
        "ar": "١٣٠ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "Flat in Al Hamra, Makkah. Furnished.",
      "ar": "شقة في الحمراء، مكة المكرمة. مفروش."
    },
    "time": {
      "en": "9 h",
      "ar": "قبل ٩ ساعة"
    },
    "likes": 59,
    "rating": 4.4,
    "reviews": 13,
    "comments": [],
    "country": "SA",
    "kind": "apartment",
    "deal": "rent"
  },
  {
    "id": "demo-sa-06",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-11-jeddah-rawdah.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a4.jpg"
    ],
    "authorId": "a1",
    "title": {
      "en": "Flat, 3 bedrooms, 150 m², Al Rawdah",
      "ar": "شقة ٣ غرف ١٥٠ متر في الروضة"
    },
    "price": {
      "en": "1.6 M SAR",
      "ar": "١٫٦ مليون ر.س"
    },
    "location": {
      "en": "Al Rawdah, Makkah",
      "ar": "الروضة، مكة المكرمة"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "150 m²",
        "ar": "١٥٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Al Rawdah, Makkah. Fully finished.",
      "ar": "شقة في الروضة، مكة المكرمة. تشطيب كامل."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ١ ساعة"
    },
    "likes": 87,
    "rating": 4.8,
    "reviews": 4,
    "comments": [],
    "country": "SA",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-sa-07",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-12-khobar.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-a2.jpg"
    ],
    "authorId": "a2",
    "title": {
      "en": "Flat, 2 bedrooms, 120 m², Khobar",
      "ar": "شقة ٢ غرف ١٢٠ متر في الخبر"
    },
    "price": {
      "en": "1.3 M SAR",
      "ar": "١٫٣ مليون ر.س"
    },
    "location": {
      "en": "Khobar, Eastern Province",
      "ar": "الخبر، المنطقة الشرقية"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "120 m²",
        "ar": "١٢٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Khobar, Eastern Province. Fully finished.",
      "ar": "شقة في الخبر، المنطقة الشرقية. تشطيب كامل."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ٢ ساعة"
    },
    "likes": 64,
    "rating": 4.6,
    "reviews": 9,
    "comments": [],
    "country": "SA",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-sa-08",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-22-umluj-chalets.jpg"
    ],
    "authorId": "a3",
    "title": {
      "en": "Chalet, 3 bedrooms, 160 m², Umluj",
      "ar": "شاليه ٣ غرف ١٦٠ متر في أملج"
    },
    "price": {
      "en": "1.9 M SAR",
      "ar": "١٫٩ مليون ر.س"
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
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "160 m²",
        "ar": "١٦٠ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "Chalet in Umluj, Tabuk. Sea view.",
      "ar": "شاليه في أملج، تبوك. فيو بحر."
    },
    "time": {
      "en": "3 h",
      "ar": "قبل ٣ ساعة"
    },
    "likes": 41,
    "rating": 4.5,
    "reviews": 14,
    "comments": [],
    "country": "SA",
    "kind": "chalet",
    "deal": "sale"
  },
  {
    "id": "demo-ae-01",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-13-dubai-marina.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b1.jpg"
    ],
    "authorId": "a4",
    "title": {
      "en": "Flat, 2 bedrooms, 150 m², Dubai Marina",
      "ar": "شقة ٢ غرف ١٥٠ متر في دبي مارينا"
    },
    "price": {
      "en": "2.5 M AED",
      "ar": "٢٫٥ مليون د.إ"
    },
    "location": {
      "en": "Dubai Marina, Dubai",
      "ar": "دبي مارينا، دبي"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "150 m²",
        "ar": "١٥٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Dubai Marina, Dubai. Fully finished.",
      "ar": "شقة في دبي مارينا، دبي. تشطيب كامل."
    },
    "time": {
      "en": "4 h",
      "ar": "قبل ٤ ساعة"
    },
    "likes": 128,
    "rating": 4.9,
    "reviews": 5,
    "comments": [],
    "country": "AE",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-ae-02",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-14-downtown-dubai.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b2.jpg"
    ],
    "authorId": "a5",
    "title": {
      "en": "Flat, 2 bedrooms, 120 m², Downtown Dubai",
      "ar": "شقة ٢ غرف ١٢٠ متر في وسط دبي"
    },
    "price": {
      "en": "3.8 M AED",
      "ar": "٣٫٨ مليون د.إ"
    },
    "location": {
      "en": "Downtown Dubai, Dubai",
      "ar": "وسط دبي، دبي"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "120 m²",
        "ar": "١٢٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Downtown Dubai, Dubai. Fully finished.",
      "ar": "شقة في وسط دبي، دبي. تشطيب كامل."
    },
    "time": {
      "en": "5 h",
      "ar": "قبل ٥ ساعة"
    },
    "likes": 53,
    "rating": 4.4,
    "reviews": 10,
    "comments": [],
    "country": "AE",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-ae-03",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-28-palm-jumeirah-villa-pool.jpg"
    ],
    "authorId": "a6",
    "title": {
      "en": "Detached villa, 420 m², Palm Jumeirah",
      "ar": "فيلا مستقلة ٤٢٠ متر في نخلة جميرا"
    },
    "price": {
      "en": "7.2 M AED",
      "ar": "٧٫٢ مليون د.إ"
    },
    "location": {
      "en": "Palm Jumeirah, Dubai",
      "ar": "نخلة جميرا، دبي"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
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
      "en": "Detached villa in Palm Jumeirah, Dubai. Private pool.",
      "ar": "فيلا مستقلة في نخلة جميرا، دبي. مسبح خاص."
    },
    "time": {
      "en": "6 h",
      "ar": "قبل ٦ ساعة"
    },
    "likes": 92,
    "rating": 4.7,
    "reviews": 15,
    "comments": [],
    "country": "AE",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-ae-04",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-15-business-bay.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b3.jpg"
    ],
    "authorId": "a7",
    "title": {
      "en": "Flat, 1 bedrooms, 110 m², Business Bay for rent",
      "ar": "شقة ١ غرف ١١٠ متر في الخليج التجاري للإيجار"
    },
    "price": {
      "en": "9.5 K AED /mo",
      "ar": "٩٫٥ ألف د.إ / شهر"
    },
    "location": {
      "en": "Business Bay, Dubai",
      "ar": "الخليج التجاري، دبي"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "1 bedrooms",
        "ar": "١ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Furnished",
        "ar": "مفروش"
      }
    ],
    "body": {
      "en": "Flat in Business Bay, Dubai. Furnished.",
      "ar": "شقة في الخليج التجاري، دبي. مفروش."
    },
    "time": {
      "en": "7 h",
      "ar": "قبل ٧ ساعة"
    },
    "likes": 36,
    "rating": 4.3,
    "reviews": 6,
    "comments": [],
    "country": "AE",
    "kind": "apartment",
    "deal": "rent"
  },
  {
    "id": "demo-ae-05",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-23-dubai-hills-villa.jpg"
    ],
    "authorId": "a8",
    "title": {
      "en": "Detached villa, 380 m², Dubai Hills",
      "ar": "فيلا مستقلة ٣٨٠ متر في دبي هيلز"
    },
    "price": {
      "en": "6.4 M AED",
      "ar": "٦٫٤ مليون د.إ"
    },
    "location": {
      "en": "Dubai Hills, Dubai",
      "ar": "دبي هيلز، دبي"
    },
    "specs": [
      {
        "en": "Detached villa",
        "ar": "فيلا مستقلة"
      },
      {
        "en": "380 m²",
        "ar": "٣٨٠ متر"
      },
      {
        "en": "Garden",
        "ar": "حديقة"
      }
    ],
    "body": {
      "en": "Detached villa in Dubai Hills, Dubai. Garden.",
      "ar": "فيلا مستقلة في دبي هيلز، دبي. حديقة."
    },
    "time": {
      "en": "8 h",
      "ar": "قبل ٨ ساعة"
    },
    "likes": 71,
    "rating": 4.6,
    "reviews": 11,
    "comments": [],
    "country": "AE",
    "kind": "villa",
    "deal": "sale"
  },
  {
    "id": "demo-ae-06",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-16-al-reem.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b4.jpg"
    ],
    "authorId": "a9",
    "title": {
      "en": "Flat, 2 bedrooms, 110 m², Al Reem Island",
      "ar": "شقة ٢ غرف ١١٠ متر في جزيرة الريم"
    },
    "price": {
      "en": "1.6 M AED",
      "ar": "١٫٦ مليون د.إ"
    },
    "location": {
      "en": "Al Reem Island, Abu Dhabi",
      "ar": "جزيرة الريم، أبوظبي"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "110 m²",
        "ar": "١١٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Al Reem Island, Abu Dhabi. Fully finished.",
      "ar": "شقة في جزيرة الريم، أبوظبي. تشطيب كامل."
    },
    "time": {
      "en": "9 h",
      "ar": "قبل ٩ ساعة"
    },
    "likes": 118,
    "rating": 4.8,
    "reviews": 16,
    "comments": [],
    "country": "AE",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-ae-07",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-17-khalifa-city.jpg",
      "https://mahmoud3mo2-maker.github.io/arx/assets/mkt-b7.jpg"
    ],
    "authorId": "c1",
    "title": {
      "en": "Flat, 3 bedrooms, 120 m², Khalifa City",
      "ar": "شقة ٣ غرف ١٢٠ متر في مدينة خليفة"
    },
    "price": {
      "en": "1.3 M AED",
      "ar": "١٫٣ مليون د.إ"
    },
    "location": {
      "en": "Khalifa City, Abu Dhabi",
      "ar": "مدينة خليفة، أبوظبي"
    },
    "specs": [
      {
        "en": "Flat",
        "ar": "شقة"
      },
      {
        "en": "3 bedrooms",
        "ar": "٣ غرف"
      },
      {
        "en": "120 m²",
        "ar": "١٢٠ متر"
      },
      {
        "en": "Fully finished",
        "ar": "تشطيب كامل"
      }
    ],
    "body": {
      "en": "Flat in Khalifa City, Abu Dhabi. Fully finished.",
      "ar": "شقة في مدينة خليفة، أبوظبي. تشطيب كامل."
    },
    "time": {
      "en": "1 h",
      "ar": "قبل ١ ساعة"
    },
    "likes": 45,
    "rating": 4.5,
    "reviews": 7,
    "comments": [],
    "country": "AE",
    "kind": "apartment",
    "deal": "sale"
  },
  {
    "id": "demo-ae-08",
    "photos": [
      "https://mahmoud3mo2-maker.github.io/arx/assets/ext-24-marjan-island.jpg"
    ],
    "authorId": "c2",
    "title": {
      "en": "Chalet, 2 bedrooms, 130 m², Marjan Island for rent",
      "ar": "شاليه ٢ غرف ١٣٠ متر في جزيرة المرجان للإيجار"
    },
    "price": {
      "en": "14.0 K AED /mo",
      "ar": "١٤٫٠ ألف د.إ / شهر"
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
        "en": "2 bedrooms",
        "ar": "٢ غرف"
      },
      {
        "en": "130 m²",
        "ar": "١٣٠ متر"
      },
      {
        "en": "Sea view",
        "ar": "فيو بحر"
      }
    ],
    "body": {
      "en": "Chalet in Marjan Island, Ras Al Khaimah. Sea view.",
      "ar": "شاليه في جزيرة المرجان، رأس الخيمة. فيو بحر."
    },
    "time": {
      "en": "2 h",
      "ar": "قبل ٢ ساعة"
    },
    "likes": 84,
    "rating": 4.7,
    "reviews": 12,
    "comments": [],
    "country": "AE",
    "kind": "chalet",
    "deal": "rent"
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
        var at = {};
        for (var i = 0; i < st.posts.length; i++) at[st.posts[i].id] = i;
        var changed = 0;
        for (var j = 0; j < POSTS.length; j++) {
          var seed = POSTS[j], k = at[seed.id];
          // a saved copy of a seeded post can be older than the seed: keep the seed,
          // so a returning visitor never reads a stale price or a stale photograph
          if (k === undefined) { st.posts.push(seed); changed++; }
          else if (JSON.stringify(st.posts[k]) !== JSON.stringify(seed)) { st.posts[k] = seed; changed++; }
        }
        if (changed) { st.savedAt = Date.now(); localStorage.setItem(KEY, JSON.stringify(st)); }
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

  /* Rows that came out of the database are marked live; the samples are marked
     __demo, and a live row always sorts ahead of a sample. The samples are a
     fallback and a demonstration, never something a visitor can mistake for a
     real listing: the screen labels every one of them. */
  function answer(realRows, path) {
    var q = parse(path);
    var seen = {};
    var live = [], demo = [];
    shape(realRows || []).forEach(function (r) {
      if (!r || !r.id || seen[r.id]) return;
      seen[r.id] = 1; live.push(r);
    });
    LISTINGS.forEach(function (r) {
      if (!r || !r.id || seen[r.id]) return;
      seen[r.id] = 1;
      var copy = {};
      for (var k in r) if (Object.prototype.hasOwnProperty.call(r, k)) copy[k] = r[k];
      copy.__demo = true;
      /* a sample is older than anything real, so any sort the app applies -
         newest first, price, whatever - cannot lift a sample above a real row */
      if (!copy.created_at || String(copy.created_at) > "2024-12-31") copy.created_at = "2024-01-01T00:00:00.000Z";
      demo.push(copy);
    });
    var cmp;
    if (q.order === "price.asc") cmp = function (a, b) { return Number(a.price) - Number(b.price); };
    else if (q.order === "price.desc") cmp = function (a, b) { return Number(b.price) - Number(a.price); };
    else if (/^size_sqm/.test(q.order)) cmp = function (a, b) {
      var x = a.size_sqm, y = b.size_sqm;
      if (x === null || x === undefined) return 1;
      if (y === null || y === undefined) return -1;
      return y - x;
    };
    else cmp = function (a, b) { return String(b.created_at || "").localeCompare(String(a.created_at || "")); };
    live = live.filter(function (r) { return matches(r, q); }).sort(cmp);
    demo = demo.filter(function (r) { return matches(r, q); }).sort(cmp);
    window.__arxHasLive = live.length > 0;
    window.__arxDemoCount = demo.length;
    return live.concat(demo).slice(0, q.limit);
  }

  function install(api) {
    if (!api || typeof api.se !== "function" || api.__demoWrapped) return api;
    var se = api.se;
    api.se = function (path, opts) {
      var isListings = typeof path === "string" && path.indexOf("/rest/v1/listings?") === 0;
      var isRead = !opts || opts.body === undefined;
      if (!isListings || !isRead) return se.apply(api, arguments);
      /* the screens ask for a handful of columns and leave created_at out, so a
         real row arrives with no date while the samples carry one. Any sort by
         date then sinks the real rows to the bottom of the grid. Ask for the
         date too, so a real listing can be ordered where it belongs. */
      var args = [].slice.call(arguments);
      if (String(path).indexOf("created_at") < 0) {
        args[0] = String(path).replace("select=", "select=created_at,");
      }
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
  /* sellers for the Gulf listings: a Cairo agency on a Dubai flat is wrong, so
     the pool carries a country and the page picks from the listing's own */
  window.ARX_AUTHORS.a10 = { country: "AE", name: { en: "Mariam Al Suwaidi", ar: "مريم السويدي" }, agency: { en: "Marina Homes", ar: "مارينا هومز" }, reply: { en: "Replies in ~9 min", ar: "يرد خلال ٩ دقائق" } };
  window.ARX_AUTHORS.a11 = { country: "AE", name: { en: "Khalid Al Marzooqi", ar: "خالد المرزوقي" }, agency: { en: "Emirates Property House", ar: "دار الإمارات العقارية" }, reply: { en: "Replies in ~18 min", ar: "يرد خلال ١٨ دقيقة" } };
  window.ARX_AUTHORS.a12 = { country: "SA", name: { en: "Faisal Al Otaibi", ar: "فيصل العتيبي" }, agency: { en: "Riyadh Homes", ar: "رياض هومز" }, reply: { en: "Replies in ~14 min", ar: "يرد خلال ١٤ دقيقة" } };
  window.ARX_AUTHORS.a13 = { country: "SA", name: { en: "Noura Al Qahtani", ar: "نورة القحطاني" }, agency: { en: "Olaya Real Estate", ar: "العليا للعقارات" }, reply: { en: "Replies in ~21 min", ar: "يرد خلال ٢١ دقيقة" } };
  ["a1","a2","a3","a4","a5","a6","a7","a8","a9"].forEach(function (k) { if (window.ARX_AUTHORS[k]) window.ARX_AUTHORS[k].country = "EG"; });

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
  /* --- his own phone, and nobody else's ---
     the phone column is not readable by anyone through the API, so a profile row
     arrives without it. The database can still hand a signed-in person their own
     number, through a function that only ever answers for the caller. */
  (function () {
    try {
      var raw = localStorage.getItem("arx.session");
      if (!raw) return;
      var s = JSON.parse(raw);
      if (!s || !s.access_token) return;
      var K = "sb_publishable_RAj8ehqcmg3ElJoKAzYHeQ_0lil2J3A";
      fetch("https://bkrudfodyrflraadfyce.supabase.co/rest/v1/rpc/my_phone", {
        method: "POST",
        headers: { apikey: K, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" },
        body: "{}",
        cache: "no-store"
      }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (v) { if (typeof v === "string" && v) window.__arxMyPhone = v; })
        .catch(function () {});
    } catch (e) {}
  })();

  /* --- a sample listing says so ---
     Every card that is showing a sample gets a quiet tag, and one quiet line at
     the top of the list says what the tag means. It has to be quiet enough not
     to look like a fault, and it disappears the moment the screen holds only
     real rows. */
  /* a card is a sample when its photo comes from the app's own assets folder;
     a real listing's photo is served from the project's storage bucket */
  function isDemoCard(c) {
    var imgs = c.querySelectorAll("img");
    var sawLocal = false;
    for (var i = 0; i < imgs.length; i++) {
      var src = imgs[i].getAttribute("src") || imgs[i].getAttribute("data-src") || "";
      if (src.indexOf("supabase.co/storage") >= 0) return false;
      if (src.indexOf("/arx/assets/") >= 0 || src.indexOf("assets/ext-") >= 0 || /assets\/p\d\d-/.test(src)) sawLocal = true;
    }
    if (sawLocal) return true;
    var t = c.innerText || "";
    for (var title in DEMO_TITLES) {
      if (Object.prototype.hasOwnProperty.call(DEMO_TITLES, title) && t.indexOf(title) >= 0) return true;
    }
    return false;
  }
  var DEMO_TITLES = {};
  LISTINGS.forEach(function (r) { if (r && r.title) DEMO_TITLES[r.title] = 1; });
  function patchDemoMarks() {
    var lang = (document.documentElement.lang || "ar").indexOf("en") === 0 ? "en" : "ar";
    var label = lang === "en" ? "Sample" : "تجريبي";
    var noteText = lang === "en"
      ? "Anything tagged Sample is a demonstration listing, not one from the database."
      : "المعلَّم «تجريبي» نموذج عرض، مش إعلان في قاعدة البيانات.";
    var cards = document.querySelectorAll("article, main button");
    var any = false;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.querySelector(".arx-demo-chip")) { any = true; continue; }
      if (c.querySelector("[data-demo-tag]")) continue;
      if (!isDemoCard(c)) continue;
      /* the tag sits on the corner of the photo, out of the flow, so it costs
         no height and the grid stays a grid rather than a stack of stripes */
      if (getComputedStyle(c).position === "static") c.style.position = "relative";
      var chip = document.createElement("span");
      chip.className = "arx-demo-chip";
      chip.textContent = label;
      chip.style.cssText = "position:absolute;top:8px;inset-inline-start:8px;z-index:2;padding:0 6px;border-radius:7px;" +
        "background:rgba(0,0,0,.58);color:#fff;font:600 10px/1.7 Cairo,system-ui,sans-serif;pointer-events:none";
      /* geo.css pins every direct span of a grid tile to the bottom for the
         price badge; the tag sits at the top and keeps its own height */
      chip.style.setProperty("bottom", "auto", "important");
      chip.style.setProperty("height", "auto", "important");
      c.appendChild(chip);
      any = true;
    }
    if (document.querySelector(".bn-demo-note")) {
      var stale = document.getElementById("arx-demo-note");
      if (stale && stale.parentNode) stale.parentNode.removeChild(stale);
      return;
    }
    var note = document.getElementById("arx-demo-note");
    if (any && !note) {
      var host = document.querySelector("main");
      if (host) {
        note = document.createElement("p");
        note.id = "arx-demo-note";
        note.textContent = noteText;
        note.style.cssText = "margin:6px 12px 0;color:#8a8f98;font:500 11px/1.5 Cairo,system-ui,sans-serif;text-align:start";
        host.insertBefore(note, host.firstChild);
      }
    } else if (!any && note && note.parentNode) {
      note.parentNode.removeChild(note);
    }
  }
  var queued = false;
  function scheduleMedia() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; patchMedia(); patchReels(); patchDemoMarks(); });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleMedia, { once: true });
  } else { scheduleMedia(); }
  try {
    new MutationObserver(scheduleMedia).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
