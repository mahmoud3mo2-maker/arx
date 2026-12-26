/* Arx geo taxonomy: 27 Egyptian governorates, 13 Saudi regions, 7 emirates,
   with districts for each. Country switcher, currency and search read this. */
(function () {
  window.ARX_GEO = {
 "countries": [
  {
   "code": "EG",
   "currency": "EGP",
   "dial": "+20",
   "name": {
    "en": "Egypt",
    "ar": "مصر"
   },
   "regions": [
    {
     "id": "cairo",
     "name": {
      "en": "Cairo",
      "ar": "القاهرة"
     },
     "districts": [
      {
       "en": "Maadi",
       "ar": "المعادي"
      },
      {
       "en": "Zamalek",
       "ar": "الزمالك"
      },
      {
       "en": "Heliopolis",
       "ar": "مصر الجديدة"
      },
      {
       "en": "Nasr City",
       "ar": "مدينة نصر"
      },
      {
       "en": "New Cairo",
       "ar": "القاهرة الجديدة"
      },
      {
       "en": "Downtown",
       "ar": "وسط البلد"
      },
      {
       "en": "Helwan",
       "ar": "حلوان"
      },
      {
       "en": "Shubra",
       "ar": "شبرا"
      }
     ]
    },
    {
     "id": "giza",
     "name": {
      "en": "Giza",
      "ar": "الجيزة"
     },
     "districts": [
      {
       "en": "Dokki",
       "ar": "الدقي"
      },
      {
       "en": "Mohandessin",
       "ar": "المهندسين"
      },
      {
       "en": "Haram",
       "ar": "الهرم"
      },
      {
       "en": "Faisal",
       "ar": "فيصل"
      },
      {
       "en": "6th of October City",
       "ar": "مدينة ٦ أكتوبر"
      },
      {
       "en": "Sheikh Zayed City",
       "ar": "مدينة الشيخ زايد"
      }
     ]
    },
    {
     "id": "alexandria",
     "name": {
      "en": "Alexandria",
      "ar": "الإسكندرية"
     },
     "districts": [
      {
       "en": "Sidi Gaber",
       "ar": "سيدي جابر"
      },
      {
       "en": "Smouha",
       "ar": "سموحة"
      },
      {
       "en": "Miami",
       "ar": "ميامي"
      },
      {
       "en": "Agami",
       "ar": "العجمي"
      },
      {
       "en": "Montazah",
       "ar": "المنتزه"
      },
      {
       "en": "Borg El Arab",
       "ar": "برج العرب"
      }
     ]
    },
    {
     "id": "dakahlia",
     "name": {
      "en": "Dakahlia",
      "ar": "الدقهلية"
     },
     "districts": [
      {
       "en": "Mansoura",
       "ar": "المنصورة"
      },
      {
       "en": "Mit Ghamr",
       "ar": "ميت غمر"
      },
      {
       "en": "Talkha",
       "ar": "طلخا"
      },
      {
       "en": "Aga",
       "ar": "أجا"
      }
     ]
    },
    {
     "id": "red-sea",
     "name": {
      "en": "Red Sea",
      "ar": "البحر الأحمر"
     },
     "districts": [
      {
       "en": "Hurghada",
       "ar": "الغردقة"
      },
      {
       "en": "El Gouna",
       "ar": "الجونة"
      },
      {
       "en": "Sahl Hasheesh",
       "ar": "سهل حشيش"
      },
      {
       "en": "Marsa Alam",
       "ar": "مرسى علم"
      },
      {
       "en": "Safaga",
       "ar": "سفاجا"
      }
     ]
    },
    {
     "id": "beheira",
     "name": {
      "en": "Beheira",
      "ar": "البحيرة"
     },
     "districts": [
      {
       "en": "Damanhour",
       "ar": "دمنهور"
      },
      {
       "en": "Kafr El Dawwar",
       "ar": "كفر الدوار"
      },
      {
       "en": "Rashid",
       "ar": "رشيد"
      },
      {
       "en": "Itay El Barud",
       "ar": "إيتاي البارود"
      }
     ]
    },
    {
     "id": "fayoum",
     "name": {
      "en": "Fayoum",
      "ar": "الفيوم"
     },
     "districts": [
      {
       "en": "Fayoum City",
       "ar": "مدينة الفيوم"
      },
      {
       "en": "Sinnuris",
       "ar": "سنورس"
      },
      {
       "en": "Ibshway",
       "ar": "إبشواي"
      }
     ]
    },
    {
     "id": "gharbia",
     "name": {
      "en": "Gharbia",
      "ar": "الغربية"
     },
     "districts": [
      {
       "en": "Tanta",
       "ar": "طنطا"
      },
      {
       "en": "El Mahalla El Kubra",
       "ar": "المحلة الكبرى"
      },
      {
       "en": "Kafr El Zayat",
       "ar": "كفر الزيات"
      },
      {
       "en": "Zefta",
       "ar": "زفتى"
      }
     ]
    },
    {
     "id": "ismailia",
     "name": {
      "en": "Ismailia",
      "ar": "الإسماعيلية"
     },
     "districts": [
      {
       "en": "Ismailia City",
       "ar": "مدينة الإسماعيلية"
      },
      {
       "en": "Fayed",
       "ar": "فايد"
      },
      {
       "en": "Abu Suwayr",
       "ar": "أبو صوير"
      }
     ]
    },
    {
     "id": "menofia",
     "name": {
      "en": "Menofia",
      "ar": "المنوفية"
     },
     "districts": [
      {
       "en": "Shebin El Kom",
       "ar": "شبين الكوم"
      },
      {
       "en": "Menouf",
       "ar": "منوف"
      },
      {
       "en": "Shibin El Qanater",
       "ar": "شبين القناطر"
      },
      {
       "en": "Ashmoun",
       "ar": "أشمون"
      }
     ]
    },
    {
     "id": "minya",
     "name": {
      "en": "Minya",
      "ar": "المنيا"
     },
     "districts": [
      {
       "en": "Minya City",
       "ar": "مدينة المنيا"
      },
      {
       "en": "Mallawi",
       "ar": "ملوي"
      },
      {
       "en": "Beni Mazar",
       "ar": "بني مزار"
      },
      {
       "en": "Samalut",
       "ar": "سمالوط"
      }
     ]
    },
    {
     "id": "qalyubia",
     "name": {
      "en": "Qalyubia",
      "ar": "القليوبية"
     },
     "districts": [
      {
       "en": "Banha",
       "ar": "بنها"
      },
      {
       "en": "Shubra El Kheima",
       "ar": "شبرا الخيمة"
      },
      {
       "en": "Qalyub",
       "ar": "قليوب"
      },
      {
       "en": "Khanka",
       "ar": "الخانكة"
      }
     ]
    },
    {
     "id": "new-valley",
     "name": {
      "en": "New Valley",
      "ar": "الوادي الجديد"
     },
     "districts": [
      {
       "en": "Kharga",
       "ar": "الخارجة"
      },
      {
       "en": "Dakhla",
       "ar": "الداخلة"
      },
      {
       "en": "Farafra",
       "ar": "الفرافرة"
      }
     ]
    },
    {
     "id": "suez",
     "name": {
      "en": "Suez",
      "ar": "السويس"
     },
     "districts": [
      {
       "en": "Suez City",
       "ar": "مدينة السويس"
      },
      {
       "en": "Ain Sokhna",
       "ar": "العين السخنة"
      },
      {
       "en": "Arbaeen",
       "ar": "الأربعين"
      }
     ]
    },
    {
     "id": "aswan",
     "name": {
      "en": "Aswan",
      "ar": "أسوان"
     },
     "districts": [
      {
       "en": "Aswan City",
       "ar": "مدينة أسوان"
      },
      {
       "en": "Kom Ombo",
       "ar": "كوم أمبو"
      },
      {
       "en": "Edfu",
       "ar": "إدفو"
      },
      {
       "en": "Abu Simbel",
       "ar": "أبو سمبل"
      }
     ]
    },
    {
     "id": "assiut",
     "name": {
      "en": "Assiut",
      "ar": "أسيوط"
     },
     "districts": [
      {
       "en": "Assiut City",
       "ar": "مدينة أسيوط"
      },
      {
       "en": "Abnoub",
       "ar": "أبنوب"
      },
      {
       "en": "Manfalut",
       "ar": "منفلوط"
      },
      {
       "en": "Dairut",
       "ar": "ديروط"
      }
     ]
    },
    {
     "id": "beni-suef",
     "name": {
      "en": "Beni Suef",
      "ar": "بني سويف"
     },
     "districts": [
      {
       "en": "Beni Suef City",
       "ar": "مدينة بني سويف"
      },
      {
       "en": "Nasser",
       "ar": "ناصر"
      },
      {
       "en": "Ihnasia",
       "ar": "إهناسيا"
      }
     ]
    },
    {
     "id": "port-said",
     "name": {
      "en": "Port Said",
      "ar": "بورسعيد"
     },
     "districts": [
      {
       "en": "Port Said City",
       "ar": "مدينة بورسعيد"
      },
      {
       "en": "Port Fouad",
       "ar": "بورفؤاد"
      }
     ]
    },
    {
     "id": "damietta",
     "name": {
      "en": "Damietta",
      "ar": "دمياط"
     },
     "districts": [
      {
       "en": "Damietta City",
       "ar": "مدينة دمياط"
      },
      {
       "en": "New Damietta",
       "ar": "دمياط الجديدة"
      },
      {
       "en": "Ras El Bar",
       "ar": "رأس البر"
      }
     ]
    },
    {
     "id": "sharqia",
     "name": {
      "en": "Sharqia",
      "ar": "الشرقية"
     },
     "districts": [
      {
       "en": "Zagazig",
       "ar": "الزقازيق"
      },
      {
       "en": "10th of Ramadan",
       "ar": "العاشر من رمضان"
      },
      {
       "en": "Bilbeis",
       "ar": "بلبيس"
      },
      {
       "en": "New Salhia",
       "ar": "الصالحية الجديدة"
      }
     ]
    },
    {
     "id": "south-sinai",
     "name": {
      "en": "South Sinai",
      "ar": "جنوب سيناء"
     },
     "districts": [
      {
       "en": "Sharm El Sheikh",
       "ar": "شرم الشيخ"
      },
      {
       "en": "Dahab",
       "ar": "دهب"
      },
      {
       "en": "Nuweiba",
       "ar": "نويبع"
      },
      {
       "en": "El Tor",
       "ar": "الطور"
      }
     ]
    },
    {
     "id": "kafr-el-sheikh",
     "name": {
      "en": "Kafr El Sheikh",
      "ar": "كفر الشيخ"
     },
     "districts": [
      {
       "en": "Kafr El Sheikh City",
       "ar": "مدينة كفر الشيخ"
      },
      {
       "en": "Desouk",
       "ar": "دسوق"
      },
      {
       "en": "Baltim",
       "ar": "بلطيم"
      }
     ]
    },
    {
     "id": "matrouh",
     "name": {
      "en": "Matrouh",
      "ar": "مطروح"
     },
     "districts": [
      {
       "en": "Marsa Matrouh",
       "ar": "مرسى مطروح"
      },
      {
       "en": "El Alamein",
       "ar": "العلمين"
      },
      {
       "en": "Siwa",
       "ar": "سيوة"
      },
      {
       "en": "Sidi Heneish",
       "ar": "سيدي حنيش"
      }
     ]
    },
    {
     "id": "luxor",
     "name": {
      "en": "Luxor",
      "ar": "الأقصر"
     },
     "districts": [
      {
       "en": "Luxor City",
       "ar": "مدينة الأقصر"
      },
      {
       "en": "Karnak",
       "ar": "الكرنك"
      },
      {
       "en": "Esna",
       "ar": "إسنا"
      },
      {
       "en": "Armant",
       "ar": "أرمنت"
      }
     ]
    },
    {
     "id": "qena",
     "name": {
      "en": "Qena",
      "ar": "قنا"
     },
     "districts": [
      {
       "en": "Qena City",
       "ar": "مدينة قنا"
      },
      {
       "en": "Nag Hammadi",
       "ar": "نجع حمادي"
      },
      {
       "en": "Qus",
       "ar": "قوص"
      }
     ]
    },
    {
     "id": "north-sinai",
     "name": {
      "en": "North Sinai",
      "ar": "شمال سيناء"
     },
     "districts": [
      {
       "en": "Arish",
       "ar": "العريش"
      },
      {
       "en": "Bir El Abd",
       "ar": "بئر العبد"
      },
      {
       "en": "Sheikh Zuweid",
       "ar": "الشيخ زويد"
      }
     ]
    },
    {
     "id": "sohag",
     "name": {
      "en": "Sohag",
      "ar": "سوهاج"
     },
     "districts": [
      {
       "en": "Sohag City",
       "ar": "مدينة سوهاج"
      },
      {
       "en": "Girga",
       "ar": "جرجا"
      },
      {
       "en": "Tahta",
       "ar": "طهطا"
      },
      {
       "en": "Akhmim",
       "ar": "أخميم"
      }
     ]
    }
   ]
  },
  {
   "code": "SA",
   "currency": "SAR",
   "dial": "+966",
   "name": {
    "en": "Saudi Arabia",
    "ar": "السعودية"
   },
   "regions": [
    {
     "id": "riyadh",
     "name": {
      "en": "Riyadh",
      "ar": "الرياض"
     },
     "districts": [
      {
       "en": "Olaya",
       "ar": "العليا"
      },
      {
       "en": "Malqa",
       "ar": "الملقا"
      },
      {
       "en": "Narjis",
       "ar": "النرجس"
      },
      {
       "en": "Hittin",
       "ar": "حطين"
      },
      {
       "en": "Diriyah",
       "ar": "الدرعية"
      },
      {
       "en": "Al Khobar Road",
       "ar": "طريق الخبر"
      }
     ]
    },
    {
     "id": "makkah",
     "name": {
      "en": "Makkah",
      "ar": "مكة المكرمة"
     },
     "districts": [
      {
       "en": "Jeddah",
       "ar": "جدة"
      },
      {
       "en": "Al Hamra",
       "ar": "الحمراء"
      },
      {
       "en": "Al Rawdah",
       "ar": "الروضة"
      },
      {
       "en": "Taif",
       "ar": "الطائف"
      },
      {
       "en": "Makkah City",
       "ar": "مدينة مكة"
      }
     ]
    },
    {
     "id": "madinah",
     "name": {
      "en": "Madinah",
      "ar": "المدينة المنورة"
     },
     "districts": [
      {
       "en": "Quba",
       "ar": "قباء"
      },
      {
       "en": "Al Aqeeq",
       "ar": "العقيق"
      },
      {
       "en": "Yanbu",
       "ar": "ينبع"
      },
      {
       "en": "Madinah City",
       "ar": "مدينة المدينة"
      }
     ]
    },
    {
     "id": "eastern-province",
     "name": {
      "en": "Eastern Province",
      "ar": "المنطقة الشرقية"
     },
     "districts": [
      {
       "en": "Khobar",
       "ar": "الخبر"
      },
      {
       "en": "Dammam",
       "ar": "الدمام"
      },
      {
       "en": "Dhahran",
       "ar": "الظهران"
      },
      {
       "en": "Jubail",
       "ar": "الجبيل"
      },
      {
       "en": "Ahsa",
       "ar": "الأحساء"
      }
     ]
    },
    {
     "id": "asir",
     "name": {
      "en": "Asir",
      "ar": "عسير"
     },
     "districts": [
      {
       "en": "Abha",
       "ar": "أبها"
      },
      {
       "en": "Khamis Mushait",
       "ar": "خميس مشيط"
      },
      {
       "en": "Bisha",
       "ar": "بيشة"
      }
     ]
    },
    {
     "id": "tabuk",
     "name": {
      "en": "Tabuk",
      "ar": "تبوك"
     },
     "districts": [
      {
       "en": "Tabuk City",
       "ar": "مدينة تبوك"
      },
      {
       "en": "Umluj",
       "ar": "أملج"
      },
      {
       "en": "Haql",
       "ar": "حقل"
      }
     ]
    },
    {
     "id": "qassim",
     "name": {
      "en": "Qassim",
      "ar": "القصيم"
     },
     "districts": [
      {
       "en": "Buraydah",
       "ar": "بريدة"
      },
      {
       "en": "Unaizah",
       "ar": "عنيزة"
      },
      {
       "en": "Rass",
       "ar": "الرس"
      }
     ]
    },
    {
     "id": "hail",
     "name": {
      "en": "Hail",
      "ar": "حائل"
     },
     "districts": [
      {
       "en": "Hail City",
       "ar": "مدينة حائل"
      },
      {
       "en": "Baqaa",
       "ar": "بقعاء"
      }
     ]
    },
    {
     "id": "jazan",
     "name": {
      "en": "Jazan",
      "ar": "جازان"
     },
     "districts": [
      {
       "en": "Jazan City",
       "ar": "مدينة جازان"
      },
      {
       "en": "Sabya",
       "ar": "صبيا"
      },
      {
       "en": "Farasan",
       "ar": "فرسان"
      }
     ]
    },
    {
     "id": "najran",
     "name": {
      "en": "Najran",
      "ar": "نجران"
     },
     "districts": [
      {
       "en": "Najran City",
       "ar": "مدينة نجران"
      },
      {
       "en": "Sharurah",
       "ar": "شرورة"
      }
     ]
    },
    {
     "id": "al-bahah",
     "name": {
      "en": "Al Bahah",
      "ar": "الباحة"
     },
     "districts": [
      {
       "en": "Bahah City",
       "ar": "مدينة الباحة"
      },
      {
       "en": "Baljurashi",
       "ar": "بلجرشي"
      }
     ]
    },
    {
     "id": "al-jawf",
     "name": {
      "en": "Al Jawf",
      "ar": "الجوف"
     },
     "districts": [
      {
       "en": "Sakaka",
       "ar": "سكاكا"
      },
      {
       "en": "Qurayyat",
       "ar": "القريات"
      },
      {
       "en": "Dawmat Al Jandal",
       "ar": "دومة الجندل"
      }
     ]
    },
    {
     "id": "northern-borders",
     "name": {
      "en": "Northern Borders",
      "ar": "الحدود الشمالية"
     },
     "districts": [
      {
       "en": "Arar",
       "ar": "عرعر"
      },
      {
       "en": "Rafha",
       "ar": "رفحاء"
      },
      {
       "en": "Turaif",
       "ar": "طريف"
      }
     ]
    }
   ]
  },
  {
   "code": "AE",
   "currency": "AED",
   "dial": "+971",
   "name": {
    "en": "United Arab Emirates",
    "ar": "الإمارات"
   },
   "regions": [
    {
     "id": "abu-dhabi",
     "name": {
      "en": "Abu Dhabi",
      "ar": "أبوظبي"
     },
     "districts": [
      {
       "en": "Al Reem Island",
       "ar": "جزيرة الريم"
      },
      {
       "en": "Khalifa City",
       "ar": "مدينة خليفة"
      },
      {
       "en": "Yas Island",
       "ar": "جزيرة ياس"
      },
      {
       "en": "Saadiyat",
       "ar": "السعديات"
      },
      {
       "en": "Al Ain",
       "ar": "العين"
      },
      {
       "en": "Al Raha",
       "ar": "الراحة"
      }
     ]
    },
    {
     "id": "dubai",
     "name": {
      "en": "Dubai",
      "ar": "دبي"
     },
     "districts": [
      {
       "en": "Dubai Marina",
       "ar": "دبي مارينا"
      },
      {
       "en": "Downtown Dubai",
       "ar": "وسط دبي"
      },
      {
       "en": "Business Bay",
       "ar": "الخليج التجاري"
      },
      {
       "en": "JVC",
       "ar": "قرية جميرا الدائرية"
      },
      {
       "en": "Palm Jumeirah",
       "ar": "نخلة جميرا"
      },
      {
       "en": "Dubai Hills",
       "ar": "دبي هيلز"
      },
      {
       "en": "Deira",
       "ar": "ديرة"
      }
     ]
    },
    {
     "id": "sharjah",
     "name": {
      "en": "Sharjah",
      "ar": "الشارقة"
     },
     "districts": [
      {
       "en": "Al Majaz",
       "ar": "المجاز"
      },
      {
       "en": "Al Khan",
       "ar": "الخان"
      },
      {
       "en": "Muwaileh",
       "ar": "مويلح"
      },
      {
       "en": "Khor Fakkan",
       "ar": "خورفكان"
      }
     ]
    },
    {
     "id": "ajman",
     "name": {
      "en": "Ajman",
      "ar": "عجمان"
     },
     "districts": [
      {
       "en": "Al Nuaimiya",
       "ar": "النعيمية"
      },
      {
       "en": "Al Rashidiya",
       "ar": "الراشدية"
      },
      {
       "en": "Corniche",
       "ar": "الكورنيش"
      }
     ]
    },
    {
     "id": "umm-al-quwain",
     "name": {
      "en": "Umm Al Quwain",
      "ar": "أم القيوين"
     },
     "districts": [
      {
       "en": "Al Salamah",
       "ar": "السلامة"
      },
      {
       "en": "Umm Al Quwain City",
       "ar": "مدينة أم القيوين"
      }
     ]
    },
    {
     "id": "ras-al-khaimah",
     "name": {
      "en": "Ras Al Khaimah",
      "ar": "رأس الخيمة"
     },
     "districts": [
      {
       "en": "Al Hamra",
       "ar": "الحمرا"
      },
      {
       "en": "Khuzam",
       "ar": "خزام"
      },
      {
       "en": "Marjan Island",
       "ar": "جزيرة المرجان"
      }
     ]
    },
    {
     "id": "fujairah",
     "name": {
      "en": "Fujairah",
      "ar": "الفجيرة"
     },
     "districts": [
      {
       "en": "Fujairah City",
       "ar": "مدينة الفجيرة"
      },
      {
       "en": "Dibba",
       "ar": "دبا"
      },
      {
       "en": "Al Aqah",
       "ar": "العقة"
      }
     ]
    }
   ]
  }
 ]
};
  var CUR = { EG: { ar: "\u062c.\u0645", en: "EGP", word: { ar: "\u0645\u0644\u064a\u0648\u0646", en: "M" } },
              SA: { ar: "\u0631.\u0633", en: "SAR", word: { ar: "\u0645\u0644\u064a\u0648\u0646", en: "M" } },
              AE: { ar: "\u062f.\u0625", en: "AED", word: { ar: "\u0645\u0644\u064a\u0648\u0646", en: "M" } } };
  var AR_DIGITS = ["\u0660","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669"];
  function digits(s, lang) {
    if (lang !== "ar") return String(s);
    return String(s).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; }).replace(/\./g, "\u066b");
  }
  function money(v, code, lang, deal) {
    var c = CUR[code] || CUR.EG, n = Number(v) || 0, txt, tail = "";
    if (deal === "rent") tail = lang === "ar" ? " / \u0634\u0647\u0631" : " /mo";
    if (n >= 1e6) {
      txt = digits((n / 1e6).toFixed(1), lang) + " " + (lang === "ar" ? c.word.ar : c.word.en) + " " + (lang === "ar" ? c.ar : c.en);
    } else if (n >= 1e5) {
      txt = digits(String(Math.round(n / 1e3)), lang) + " " + (lang === "ar" ? "\u0623\u0644\u0641" : "K") + " " + (lang === "ar" ? c.ar : c.en);
    } else if (n >= 1e3) {
      txt = digits((n / 1e3).toFixed(1), lang) + " " + (lang === "ar" ? "\u0623\u0644\u0641" : "K") + " " + (lang === "ar" ? c.ar : c.en);
    } else {
      var grp = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "ar" ? "\u066c" : ",");
      txt = digits(grp, lang) + " " + (lang === "ar" ? c.ar : c.en);
    }
    return txt + tail;
  }
  function country(code) {
    var list = window.ARX_GEO.countries;
    for (var i = 0; i < list.length; i++) if (list[i].code === code) return list[i];
    return list[0];
  }
  window.ARX_MONEY = money;
  window.ARX_DIGITS = digits;
  window.ARX_COUNTRY = country;
  try {
    if (!localStorage.getItem("arx.country")) localStorage.setItem("arx.country", "EG");
  } catch (e) {}
  window.ARX_CURRENT_COUNTRY = function () {
    try { return localStorage.getItem("arx.country") || "EG"; } catch (e) { return "EG"; }
  };
  window.ARX_SET_COUNTRY = function (code) {
    try { localStorage.setItem("arx.country", code); } catch (e) {}
    window.dispatchEvent(new CustomEvent("arx:country", { detail: { code: code } }));
  };
})();
