
  function q$(e) {
    return e.ptype
      ? e.ptype
      : e.kind === "apartment"
        ? "apartment"
        : e.kind === "villa"
          ? "villa"
          : null;
  }
  function I$(e) {
    return e.furnish
      ? e.furnish
      : e.kind !== "apartment" && e.kind !== "villa"
        ? null
        : /furnished/i.test(e.title.en) && !/semi/i.test(e.title.en)
          ? "furnished"
          : "unfurnished";
  }
  function b$(e) {
    return e.building
      ? e.building
      : e.kind !== "apartment" && e.kind !== "villa"
        ? null
        : "concrete";
  }
  var Mr = [ki, mi, ji, Qn, vr, $i, ri, Ar, Sn, Oi, yr, Xi, fr, Ti, Zr, Ds, Xr],
    R$ = [
      {
        id: "pb1",
        kind: "apartment",
        deal: "sale",
        photo: p$,
        authorId: "a2",
        title: {
          en: "Red brick building, 3 flats, 320 m\u00b2 total, Maadi",
          ar: "\u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631\u060c \u0663 \u0634\u0642\u0642\u060c \u0663\u0662\u0660 \u0645\u062a\u0631 \u0625\u062c\u0645\u0627\u0644\u064a\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a",
        },
        price: { en: "EGP 9,400,000", ar: "\u0669\u066c\u0664\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Maadi, Cairo",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          {
            en: "Red brick",
            ar: "\u0637\u0648\u0628 \u0623\u062D\u0645\u0631",
          },
          { en: "3 flats", ar: "\u0663 \u0634\u0642\u0642" },
          { en: "320 m\u00b2", ar: "\u0663\u0662\u0660 \u0645\u062a\u0631" },
        ],
        body: {
          en: "A red brick walk-up with three flats, one per floor, on a quiet Maadi street. Brick facade, wooden windows and a shared roof terrace. Each flat is separately metered and the ground floor has a small garden.",
          ar: "\u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631 \u0641\u064a\u0647\u0627 \u0663 \u0634\u0642\u0642\u060c \u0634\u0642\u0629 \u0641\u064a \u0643\u0644 \u062f\u0648\u0631\u060c \u0641\u064a \u0634\u0627\u0631\u0639 \u0647\u0627\u062f\u064a \u0641\u064a \u0627\u0644\u0645\u0639\u0627\u062f\u064a. \u0627\u0644\u0648\u0627\u062c\u0647\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631\u060c \u0627\u0644\u0634\u0628\u0627\u0628\u064a\u0643 \u062e\u0634\u0628\u060c \u0648\u0633\u0637\u062d \u0645\u0634\u062a\u0631\u0643. \u0643\u0644 \u0634\u0642\u0629 \u0628\u0639\u062f\u0627\u062f \u0644\u0648\u062d\u062f\u0647\u0627 \u0648\u0627\u0644\u062f\u0648\u0631 \u0627\u0644\u0623\u0631\u0636\u064a \u0641\u064a\u0647 \u062c\u0646\u064a\u0646\u0629 \u0635\u063a\u064a\u0631\u0629.",
        },
        time: { en: "1 h", ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u0629" },
        likes: 96,
        rating: 4.7,
        reviews: 14,
        comments: [
          {
            id: "cb1",
            name: {
              en: "Hala Fathy",
              ar: "\u0647\u0627\u0644\u0629 \u0641\u062A\u062D\u064A",
            },
            text: {
              en: "Is the brick real or cladding?",
              ar: "\u0627\u0644\u0637\u0648\u0628 \u062D\u0642\u064A\u0642\u064A \u0648\u0644\u0627 \u062F\u064A\u0643\u0648\u0631\u061F",
            },
            time: {
              en: "40 m",
              ar: "\u0642\u0628\u0644 \u0664\u0660 \u062f\u0642\u064a\u0642\u0629",
            },
          },
        ],
      },
      {
        id: "pb2",
        kind: "apartment",
        deal: "sale",
        photo: d$,
        authorId: "a3",
        title: {
          en: "Red brick flat, 130 m\u00b2, Shubra",
          ar: "\u0634\u0642\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631\u060c \u0661\u0663\u0660 \u0645\u062a\u0631\u060c \u0634\u0628\u0631\u0627",
        },
        price: { en: "EGP 3,150,000", ar: "\u0663\u066c\u0661\u0665\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Shubra, Cairo",
          ar: "\u0634\u0628\u0631\u0627\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          {
            en: "Red brick",
            ar: "\u0637\u0648\u0628 \u0623\u062D\u0645\u0631",
          },
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "130 m\u00b2", ar: "\u0661\u0663\u0660 \u0645\u062a\u0631" },
        ],
        body: {
          en: "Third floor in a red brick building, three bedrooms and a wide reception. Old building, solid walls, and a lift was added last year. Close to the metro and the market street.",
          ar: "\u0627\u0644\u062f\u0648\u0631 \u0627\u0644\u062a\u0627\u0644\u062a \u0641\u064a \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631\u060c \u0663 \u063a\u0631\u0641 \u0648\u0631\u064a\u0633\u0628\u0634\u0646 \u0648\u0627\u0633\u0639. \u0639\u0645\u0627\u0631\u0629 \u0642\u062f\u064a\u0645\u0629 \u0648\u062d\u0648\u0627\u0626\u0637 \u0633\u0645\u064a\u0643\u0629\u060c \u0648\u0627\u0644\u0623\u0633\u0627\u0646\u0633\u064a\u0631 \u0627\u062a\u0639\u0645\u0644 \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0644\u064a \u0641\u0627\u062a\u062a. \u0642\u0631\u064a\u0628 \u0645\u0646 \u0627\u0644\u0645\u062a\u0631\u0648 \u0648\u0634\u0627\u0631\u0639 \u0627\u0644\u0633\u0648\u0642.",
        },
        time: {
          en: "3 h",
          ar: "\u0642\u0628\u0644 \u0663 \u0633\u0627\u0639\u0627\u062a",
        },
        likes: 71,
        rating: 4.4,
        reviews: 9,
        comments: [
          {
            id: "cb2",
            name: {
              en: "Sherif Adel",
              ar: "\u0634\u0631\u064A\u0641 \u0639\u0627\u062F\u0644",
            },
            text: {
              en: "How old is the building?",
              ar: "\u0627\u0644\u0639\u0645\u0627\u0631\u0629 \u0628\u0642\u0627\u0644\u0647\u0627 \u0643\u0627\u0645 \u0633\u0646\u0629\u061F",
            },
            time: {
              en: "2 h",
              ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u062A\u064A\u0646",
            },
          },
        ],
      },
      {
        id: "pb3",
        kind: "apartment",
        deal: "rent",
        rent: { period: "month", deposit: 3e4 },
        photo: m$,
        authorId: "a7",
        title: {
          en: "Red brick flat for rent, 120 m\u00b2, Heliopolis",
          ar: "\u0634\u0642\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631 \u0644\u0644\u0625\u064a\u062c\u0627\u0631\u060c \u0661\u0662\u0660 \u0645\u062a\u0631\u060c \u0645\u0635\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        price: {
          en: "EGP 11,000 / month",
          ar: "\u0661\u0661\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Heliopolis, Cairo",
          ar: "\u0645\u0635\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          {
            en: "Red brick",
            ar: "\u0637\u0648\u0628 \u0623\u062D\u0645\u0631",
          },
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "120 m\u00b2", ar: "\u0661\u0662\u0660 \u0645\u062a\u0631" },
        ],
        body: {
          en: "Second floor in a red brick block on a tree-lined street. Two bedrooms, a balcony over the garden, and the building has a doorman. Unfurnished, one year minimum.",
          ar: "\u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u062A\u0627\u0646\u064A \u0641\u064A \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062D\u0645\u0631 \u0641\u064A \u0634\u0627\u0631\u0639 \u0645\u0644\u064A\u0627\u0646 \u0634\u062C\u0631. \u063A\u0631\u0641\u062A\u064A\u0646 \u0648\u0628\u0644\u0643\u0648\u0646\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0646\u064A\u0646\u0629\u060C \u0648\u0627\u0644\u0639\u0645\u0627\u0631\u0629 \u0641\u064A\u0647\u0627 \u0628\u0648\u0627\u0628. \u0645\u0646 \u063A\u064A\u0631 \u0641\u0631\u0634\u060C \u0633\u0646\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.",
        },
        time: {
          en: "5 h",
          ar: "\u0642\u0628\u0644 \u0665 \u0633\u0627\u0639\u0627\u062a",
        },
        likes: 44,
        rating: 4.5,
        reviews: 7,
        comments: [],
      },
      {
        id: "p1",
        kind: "apartment",
        deal: "sale",
        photo: ki,
        authorId: "a1",
        title: {
          en: "3-bedroom flat with garden view, 145 m\u00b2, Fifth Settlement",
          ar: "\u0634\u0642\u0629 \u0663 \u063a\u0631\u0641 \u0628\u0641\u064a\u0648 \u0639\u0644\u0649 \u0627\u0644\u062d\u062f\u064a\u0642\u0629\u060c \u0661\u0664\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u062a\u062c\u0645\u0639 \u0627\u0644\u062e\u0627\u0645\u0633",
        },
        price: { en: "EGP 4,850,000", ar: "\u0664\u066c\u0668\u0665\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Fifth Settlement, New Cairo",
          ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "145 m\u00b2", ar: "\u0661\u0664\u0665 \u0645\u062a\u0631" },
          {
            en: "Super lux",
            ar: "\u0633\u0648\u0628\u0631 \u0644\u0648\u0643\u0633",
          },
        ],
        body: {
          en: "Ready to move, first use. South-facing reception with a private garden view, German kitchen, two bathrooms and one parking space. Six-year instalments with 20 per cent down.",
          ar: "\u0627\u0633\u062a\u0644\u0627\u0645 \u0641\u0648\u0631\u064a\u060c \u0623\u0648\u0644 \u0633\u0643\u0646. \u0631\u064a\u0633\u0628\u0634\u0646 \u0642\u0628\u0644\u064a \u0628\u0641\u064a\u0648 \u0639\u0644\u0649 \u0627\u0644\u062d\u062f\u064a\u0642\u0629\u060c \u0645\u0637\u0628\u062e \u0623\u0644\u0645\u0627\u0646\u064a\u060c \u062d\u0645\u0627\u0645\u0627\u0646\u060c \u0648\u062c\u0631\u0627\u062c \u062e\u0627\u0635. \u062a\u0642\u0633\u064a\u0637 \u0666 \u0633\u0646\u0648\u0627\u062a \u0628\u0645\u0642\u062f\u0645 \u0662\u0660 \u0628\u0627\u0644\u0645\u0626\u0629.",
        },
        time: {
          en: "2 h",
          ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u062A\u064A\u0646",
        },
        likes: 148,
        rating: 4.8,
        reviews: 26,
        comments: [
          {
            id: "c1",
            name: {
              en: "Karim Adel",
              ar: "\u0643\u0631\u064A\u0645 \u0639\u0627\u062F\u0644",
            },
            text: {
              en: "Is the price negotiable? Is the garden private?",
              ar: "\u0627\u0644\u0633\u0639\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0641\u0627\u0648\u0636\u061F \u0648\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u062E\u0627\u0635\u0629\u061F",
            },
            time: {
              en: "1 h",
              ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u0629",
            },
          },
        ],
      },
      {
        id: "p2",
        rent: { period: "month", deposit: 72e3 },
        kind: "apartment",
        deal: "rent",
        photo: mi,
        authorId: "a2",
        title: {
          en: "Furnished 2-bedroom flat, 110 m\u00b2, Sheikh Zayed",
          ar: "\u0634\u0642\u0629 \u0645\u0641\u0631\u0648\u0634\u0629 \u063a\u0631\u0641\u062a\u064a\u0646\u060c \u0661\u0661\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f",
        },
        price: {
          en: "EGP 18,000 / month",
          ar: "\u0661\u0668\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Sheikh Zayed, Giza",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F\u060C \u0627\u0644\u062C\u064A\u0632\u0629",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "110 m\u00b2", ar: "\u0661\u0661\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634\u0629" },
        ],
        body: {
          en: "Fully furnished and ready to move in. Compound with 24-hour security and a pool. Minimum one year, four months deposit.",
          ar: "\u0645\u0641\u0631\u0648\u0634\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0648\u062c\u0627\u0647\u0632\u0629 \u0644\u0644\u0633\u0643\u0646. \u0643\u0645\u0628\u0648\u0646\u062f \u0628\u0623\u0645\u0646 \u0662\u0664 \u0633\u0627\u0639\u0629 \u0648\u062d\u0645\u0627\u0645 \u0633\u0628\u0627\u062d\u0629. \u0627\u0644\u062d\u062f \u0627\u0644\u0623\u062f\u0646\u0649 \u0633\u0646\u0629\u060c \u0648\u062a\u0623\u0645\u064a\u0646 \u0623\u0631\u0628\u0639\u0629 \u0634\u0647\u0648\u0631.",
        },
        time: {
          en: "6 h",
          ar: "\u0642\u0628\u0644 \u0666 \u0633\u0627\u0639\u0627\u062a",
        },
        likes: 63,
        rating: 4.6,
        reviews: 18,
        comments: [
          {
            id: "c2",
            name: {
              en: "Youssef Nabil",
              ar: "\u064A\u0648\u0633\u0641 \u0646\u0628\u064A\u0644",
            },
            text: {
              en: "Is the deposit refundable at the end?",
              ar: "\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0628\u064A\u0631\u062C\u0639 \u0641\u064A \u0627\u0644\u0622\u062E\u0631\u061F",
            },
            time: {
              en: "5 h",
              ar: "\u0642\u0628\u0644 \u0665 \u0633\u0627\u0639\u0627\u062a",
            },
          },
        ],
      },
      {
        id: "p3",
        kind: "apartment",
        deal: "sale",
        photo: Qn,
        authorId: "a3",
        title: {
          en: "Sea-view flat, 95 m\u00b2, Ain Sokhna, 300 m from the beach",
          ar: "\u0634\u0642\u0629 \u0641\u064a\u0648 \u0628\u062d\u0631\u060c \u0669\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629\u060c \u0663\u0660\u0660 \u0645\u062a\u0631 \u0645\u0646 \u0627\u0644\u0628\u062d\u0631",
        },
        price: { en: "EGP 2,300,000", ar: "\u0662\u066c\u0663\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "95 m\u00b2", ar: "\u0669\u0665 \u0645\u062a\u0631" },
          { en: "Sea view", ar: "\u0641\u064A\u0648 \u0628\u062D\u0631" },
        ],
        body: {
          en: "Second row from the beach, furnished, with a 40 m\u00b2 terrace. The village has two pools and a restaurant. Registered contract.",
          ar: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062a\u0627\u0646\u064a \u0645\u0646 \u0627\u0644\u0628\u062d\u0631\u060c \u0645\u0641\u0631\u0648\u0634\u0629\u060c \u0628\u062a\u0631\u0627\u0633 \u0664\u0660 \u0645\u062a\u0631. \u0627\u0644\u0642\u0631\u064a\u0629 \u0641\u064a\u0647\u0627 \u062d\u0645\u0627\u0645\u0627\u0646 \u0648\u0645\u0637\u0639\u0645. \u0639\u0642\u062f \u0645\u0633\u062c\u0644.",
        },
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        likes: 204,
        rating: 4.9,
        reviews: 41,
        comments: [
          {
            id: "c3",
            name: {
              en: "Sherif Amin",
              ar: "\u0634\u0631\u064A\u0641 \u0623\u0645\u064A\u0646",
            },
            text: {
              en: "Is the terrace covered?",
              ar: "\u0627\u0644\u062A\u0631\u0627\u0633 \u0645\u062A\u063A\u0637\u064A\u061F",
            },
            time: {
              en: "22 h",
              ar: "\u0642\u0628\u0644 \u0662\u0662 \u0633\u0627\u0639\u0629",
            },
          },
        ],
      },
      {
        id: "p4",
        kind: "apartment",
        deal: "sale",
        photo: ji,
        authorId: "a4",
        title: {
          en: "New tower, 2 and 3-bedroom flats, New Cairo, from 3,900,000",
          ar: "\u0628\u0631\u062c \u062c\u062f\u064a\u062f\u060c \u0634\u0642\u0642 \u063a\u0631\u0641\u062a\u064a\u0646 \u0648\u0663 \u063a\u0631\u0641\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629\u060c \u0645\u0646 \u0663\u066c\u0669\u0660\u0660\u066c\u0660\u0660\u0660",
        },
        price: {
          en: "from EGP 3,900,000",
          ar: "\u064a\u0628\u062f\u0623 \u0645\u0646 \u0663\u066c\u0669\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645",
        },
        location: {
          en: "New Cairo, Cairo",
          ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "Delivery 2027", ar: "\u062a\u0633\u0644\u064a\u0645 \u0662\u0660\u0662\u0667" },
          { en: "2 to 3 bedrooms", ar: "\u0662 \u0644\u0640 \u0663 \u063a\u0631\u0641" },
          { en: "Instalments", ar: "\u062A\u0642\u0633\u064A\u0637" },
        ],
        body: {
          en: "Launch prices for the first 40 units. 10 per cent down and seven years. The show flat is open daily from 11 am.",
          ar: "\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0627\u0641\u062a\u062a\u0627\u062d \u0644\u0623\u0648\u0644 \u0664\u0660 \u0648\u062d\u062f\u0629. \u0645\u0642\u062f\u0645 \u0661\u0660 \u0628\u0627\u0644\u0645\u0626\u0629 \u0648\u062a\u0642\u0633\u064a\u0637 \u0667 \u0633\u0646\u0648\u0627\u062a. \u0627\u0644\u0634\u0642\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062c\u064a\u0629 \u0645\u0641\u062a\u0648\u062d\u0629 \u064a\u0648\u0645\u064a\u064b\u0627 \u0645\u0646 \u0661\u0661 \u0627\u0644\u0635\u0628\u062d.",
        },
        time: {
          en: "2 d",
          ar: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646",
        },
        likes: 175,
        rating: 4.7,
        reviews: 33,
        comments: [
          {
            id: "c4",
            name: {
              en: "Omar Talaat",
              ar: "\u0639\u0645\u0631 \u0637\u0644\u0639\u062A",
            },
            text: {
              en: "How much is the maintenance deposit?",
              ar: "\u0643\u0627\u0645 \u0648\u062F\u064A\u0639\u0629 \u0627\u0644\u0635\u064A\u0627\u0646\u0629\u061F",
            },
            time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
          },
        ],
      },
      {
        id: "p5",
        rent: { period: "month", deposit: 37e3 },
        kind: "apartment",
        deal: "rent",
        photo: vr,
        authorId: "a5",
        title: {
          en: "Bright 3-bedroom flat, 130 m\u00b2, Maadi",
          ar: "\u0634\u0642\u0629 \u0663 \u063a\u0631\u0641 \u0645\u0646\u0648\u0631\u0629\u060c \u0661\u0663\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a",
        },
        price: {
          en: "EGP 12,500 / month",
          ar: "\u0661\u0662\u066c\u0665\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Maadi, Cairo",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "130 m\u00b2", ar: "\u0661\u0663\u0660 \u0645\u062a\u0631" },
          {
            en: "Semi furnished",
            ar: "\u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u0629",
          },
        ],
        body: {
          en: "Fourth floor with a lift, two balconies and a maid room. Near Road 9 and the metro. Annual contract, three months deposit.",
          ar: "\u0627\u0644\u062f\u0648\u0631 \u0627\u0644\u0631\u0627\u0628\u0639 \u0628\u0623\u0633\u0627\u0646\u0633\u064a\u0631\u060c \u0628\u0644\u0643\u0648\u0646\u062a\u064a\u0646 \u0648\u0623\u0648\u0636\u0629 \u062e\u062f\u0627\u0645\u0629. \u0642\u0631\u064a\u0628 \u0645\u0646 \u0634\u0627\u0631\u0639 \u0669 \u0648\u0627\u0644\u0645\u062a\u0631\u0648. \u0639\u0642\u062f \u0633\u0646\u0648\u064a \u0648\u062a\u0623\u0645\u064a\u0646 \u062b\u0644\u0627\u062b\u0629 \u0634\u0647\u0648\u0631.",
        },
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        likes: 41,
        rating: 4.4,
        reviews: 12,
        comments: [
          {
            id: "c5",
            name: {
              en: "Rania Fouad",
              ar: "\u0631\u0627\u0646\u064A\u0627 \u0641\u0624\u0627\u062F",
            },
            text: {
              en: "Is parking included?",
              ar: "\u0627\u0644\u062C\u0631\u0627\u062C \u062F\u0627\u062E\u0644 \u0641\u064A \u0627\u0644\u0633\u0639\u0631\u061F",
            },
            time: {
              en: "20 h",
              ar: "\u0642\u0628\u0644 \u0662\u0660 \u0633\u0627\u0639\u0629",
            },
          },
        ],
      },
      {
        id: "p6",
        kind: "apartment",
        deal: "sale",
        photo: $i,
        authorId: "a1",
        title: {
          en: "2-bedroom flat, 90 m\u00b2, Nasr City",
          ar: "\u0634\u0642\u0629 \u063a\u0631\u0641\u062a\u064a\u0646\u060c \u0669\u0660 \u0645\u062a\u0631\u060c \u0645\u062f\u064a\u0646\u0629 \u0646\u0635\u0631",
        },
        price: { en: "EGP 2,150,000", ar: "\u0662\u066c\u0661\u0665\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Nasr City, Cairo",
          ar: "\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "90 m\u00b2", ar: "\u0669\u0660 \u0645\u062a\u0631" },
          { en: "First use", ar: "\u0623\u0648\u0644 \u0633\u0643\u0646" },
        ],
        body: {
          en: "Third floor, two lifts, gas and fibre ready. Five minutes from City Stars. Cash or short instalments.",
          ar: "\u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u062B\u0627\u0644\u062B\u060C \u0623\u0633\u0627\u0646\u0633\u064A\u0631\u064A\u0646\u060C \u063A\u0627\u0632 \u0648\u0641\u0627\u064A\u0628\u0631 \u062C\u0627\u0647\u0632\u064A\u0646. \u062E\u0645\u0633 \u062F\u0642\u0627\u064A\u0642 \u0645\u0646 \u0633\u064A\u062A\u064A \u0633\u062A\u0627\u0631\u0632. \u0643\u0627\u0634 \u0623\u0648 \u062A\u0642\u0633\u064A\u0637 \u0642\u0635\u064A\u0631.",
        },
        time: {
          en: "2 d",
          ar: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646",
        },
        likes: 58,
        rating: 4.5,
        reviews: 9,
        comments: [
          {
            id: "c6",
            name: {
              en: "Amr Sobhy",
              ar: "\u0639\u0645\u0631\u0648 \u0635\u0628\u062D\u064A",
            },
            text: {
              en: "Which street exactly?",
              ar: "\u0623\u0646\u0647\u064A \u0634\u0627\u0631\u0639 \u0628\u0627\u0644\u0638\u0628\u0637\u061F",
            },
            time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
          },
        ],
      },
      {
        id: "p7",
        rent: { period: "month", deposit: 22500 },
        kind: "apartment",
        deal: "rent",
        photo: ri,
        authorId: "a2",
        title: {
          en: "Furnished studio, 55 m\u00b2, Maadi",
          ar: "\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0645\u0641\u0631\u0648\u0634\u060c \u0665\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a",
        },
        price: {
          en: "EGP 7,500 / month",
          ar: "\u0667\u066c\u0665\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Maadi, Cairo",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "Studio", ar: "\u0627\u0633\u062A\u0648\u062F\u064A\u0648" },
          { en: "55 m\u00b2", ar: "\u0665\u0665 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Quiet ground-floor studio with a separate kitchenette and a small garden. Bills included, minimum six months.",
          ar: "\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0647\u0627\u062f\u064a \u0641\u064a \u0627\u0644\u0623\u0631\u0636\u064a \u0628\u0645\u0637\u0628\u062e \u0645\u0646\u0641\u0635\u0644 \u0648\u062c\u0646\u064a\u0646\u0629 \u0635\u063a\u064a\u0631\u0629. \u0627\u0644\u0641\u0648\u0627\u062a\u064a\u0631 \u062f\u0627\u062e\u0644\u0629\u060c \u0648\u0627\u0644\u062d\u062f \u0627\u0644\u0623\u062f\u0646\u0649 \u0666 \u0634\u0647\u0648\u0631.",
        },
        time: {
          en: "3 d",
          ar: "\u0642\u0628\u0644 \u0663 \u0623\u064a\u0627\u0645",
        },
        likes: 37,
        rating: 4.3,
        reviews: 7,
        comments: [
          {
            id: "c7",
            name: {
              en: "Hala Maged",
              ar: "\u0647\u0627\u0644\u0629 \u0645\u0627\u062C\u062F",
            },
            text: {
              en: "Is it available from next month?",
              ar: "\u0645\u062A\u0627\u062D \u0645\u0646 \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u062C\u0627\u064A\u061F",
            },
            time: {
              en: "2 d",
              ar: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646",
            },
          },
        ],
      },
      {
        id: "p8",
        rent: { period: "month", deposit: 44e3 },
        kind: "apartment",
        deal: "rent",
        photo: mi,
        authorId: "a4",
        title: {
          en: "Semi-furnished 2-bedroom flat, 130 m\u00b2, Fifth Settlement",
          ar: "\u0634\u0642\u0629 \u063a\u0631\u0641\u062a\u064a\u0646 \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u0629\u060c \u0661\u0663\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u062a\u062c\u0645\u0639 \u0627\u0644\u062e\u0627\u0645\u0633",
        },
        price: {
          en: "EGP 22,000 / month",
          ar: "\u0662\u0662\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Fifth Settlement, New Cairo",
          ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "130 m\u00b2", ar: "\u0661\u0663\u0660 \u0645\u062a\u0631" },
          {
            en: "Semi-furnished",
            ar: "\u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u0629",
          },
        ],
        body: {
          en: "Third floor with a lift, kitchen appliances included, one covered parking spot. Two months deposit, one year minimum, and the landlord asks for post-dated cheques.",
          ar: "\u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u062B\u0627\u0644\u062B \u0628\u0623\u0633\u0627\u0646\u0633\u064A\u0631\u060C \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0641\u064A \u0627\u0644\u0645\u0637\u0628\u062E \u0645\u0648\u062C\u0648\u062F\u0629\u060C \u0648\u0628\u0627\u0631\u0643\u064A\u0646\u062C \u0645\u063A\u0637\u0649. \u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646\u060C \u0623\u0642\u0644 \u0645\u062F\u0629 \u0633\u0646\u0629\u060C \u0648\u0627\u0644\u0645\u0627\u0644\u0643 \u0628\u064A\u0637\u0644\u0628 \u0634\u064A\u0643\u0627\u062A \u0645\u0624\u062C\u0644\u0629.",
        },
        time: { en: "1 h", ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u0629" },
        likes: 41,
        rating: 4.5,
        reviews: 9,
        comments: [
          {
            id: "c14",
            name: {
              en: "Hala Samy",
              ar: "\u0647\u0627\u0644\u0629 \u0633\u0627\u0645\u064A",
            },
            text: {
              en: "Is the deposit two months or four?",
              ar: "\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646 \u0648\u0644\u0627 \u0623\u0631\u0628\u0639\u0629\u061F",
            },
            time: {
              en: "40 m",
              ar: "\u0642\u0628\u0644 \u0664\u0660 \u062f\u0642\u064a\u0642\u0629",
            },
          },
        ],
      },
      {
        id: "p9",
        rent: { period: "month", deposit: 6e4 },
        kind: "apartment",
        deal: "rent",
        photo: $i,
        authorId: "a5",
        title: {
          en: "3-bedroom flat for rent, 160 m\u00b2, Maadi Degla",
          ar: "\u0634\u0642\u0629 \u0663 \u063a\u0631\u0641 \u0644\u0644\u0625\u064a\u062c\u0627\u0631\u060c \u0661\u0666\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a \u062f\u062c\u0644\u0629",
        },
        price: {
          en: "EGP 30,000 / month",
          ar: "\u0663\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Maadi, Cairo",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "160 m\u00b2", ar: "\u0661\u0666\u0660 \u0645\u062a\u0631" },
          {
            en: "Unfurnished",
            ar: "\u063A\u064A\u0631 \u0645\u0641\u0631\u0648\u0634\u0629",
          },
        ],
        body: {
          en: "Quiet street off the Corniche, big reception, two bathrooms, balcony on the garden. Suits a family, no pets. Two months deposit.",
          ar: "\u0634\u0627\u0631\u0639 \u0647\u0627\u062F\u064A \u0645\u0646 \u0646\u0627\u062D\u064A\u0629 \u0627\u0644\u0643\u0648\u0631\u0646\u064A\u0634\u060C \u0631\u064A\u0633\u064A\u0628\u0634\u0646 \u0643\u0628\u064A\u0631\u060C \u062D\u0645\u0627\u0645\u064A\u0646\u060C \u0648\u0628\u0644\u0643\u0648\u0646\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0646\u064A\u0646\u0629. \u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0623\u0633\u0631\u0629\u060C \u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A. \u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646.",
        },
        time: {
          en: "3 h",
          ar: "\u0642\u0628\u0644 \u0663 \u0633\u0627\u0639\u0627\u062a",
        },
        likes: 28,
        rating: 4.4,
        reviews: 6,
        comments: [],
      },
      {
        id: "p10",
        rent: { period: "month", deposit: 19e3 },
        kind: "apartment",
        deal: "rent",
        photo: ri,
        authorId: "a6",
        title: {
          en: "Studio, 55 m\u00b2, furnished, 6th of October",
          ar: "\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0665\u0665 \u0645\u062a\u0631 \u0645\u0641\u0631\u0648\u0634\u060c \u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
        },
        price: {
          en: "EGP 9,500 / month",
          ar: "\u0669\u066c\u0665\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "6th of October, Giza",
          ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631\u060c \u0627\u0644\u062c\u064a\u0632\u0629",
        },
        specs: [
          { en: "Studio", ar: "\u0627\u0633\u062A\u0648\u062F\u064A\u0648" },
          { en: "55 m\u00b2", ar: "\u0665\u0665 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "New building near Central Axis, fully furnished with a washing machine and AC. Bills separate. Two months deposit, three months minimum.",
          ar: "\u0639\u0645\u0627\u0631\u0629 \u062c\u062f\u064a\u062f\u0629 \u062c\u0646\u0628 \u0627\u0644\u0645\u062d\u0648\u0631 \u0627\u0644\u0645\u0631\u0643\u0632\u064a\u060c \u0645\u0641\u0631\u0648\u0634 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0628\u063a\u0633\u0627\u0644\u0629 \u0648\u062a\u0643\u064a\u064a\u0641. \u0627\u0644\u0641\u0648\u0627\u062a\u064a\u0631 \u0644\u0648\u062d\u062f\u0647\u0627. \u062a\u0623\u0645\u064a\u0646 \u0634\u0647\u0631\u064a\u0646\u060c \u0648\u0623\u0642\u0644 \u0645\u062f\u0629 \u0663 \u0634\u0647\u0648\u0631.",
        },
        time: {
          en: "5 h",
          ar: "\u0642\u0628\u0644 \u0665 \u0633\u0627\u0639\u0627\u062a",
        },
        likes: 19,
        rating: 4.3,
        reviews: 4,
        comments: [],
      },
      {
        id: "p11",
        rent: { period: "month", deposit: 32e3 },
        kind: "apartment",
        deal: "rent",
        photo: ki,
        authorId: "a9",
        title: {
          en: "2-bedroom flat in Downtown, 120 m\u00b2, New Capital",
          ar: "\u0634\u0642\u0629 \u063a\u0631\u0641\u062a\u064a\u0646 \u0641\u064a \u0627\u0644\u062f\u0627\u0648\u0646 \u062a\u0627\u0648\u0646\u060c \u0661\u0662\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062f\u0627\u0631\u064a\u0629",
        },
        price: {
          en: "EGP 16,000 / month",
          ar: "\u0661\u0666\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "New Capital, Downtown",
          ar: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629\u060C \u0627\u0644\u062F\u0627\u0648\u0646 \u062A\u0627\u0648\u0646",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "120 m\u00b2", ar: "\u0661\u0662\u0660 \u0645\u062a\u0631" },
          { en: "First use", ar: "\u0623\u0648\u0644 \u0633\u0643\u0646" },
        ],
        body: {
          en: "First tenant, flat never lived in, two lifts and a gym in the building. Ten minutes from the government district. Two months deposit.",
          ar: "\u0623\u0648\u0644 \u0633\u0627\u0643\u0646\u060C \u0627\u0644\u0634\u0642\u0629 \u0639\u0645\u0631\u0647\u0627 \u0645\u0627 \u0627\u062A\u0633\u0643\u0646\u062A\u060C \u0623\u0633\u0627\u0646\u0633\u064A\u0631\u064A\u0646 \u0648\u062C\u064A\u0645 \u0641\u064A \u0627\u0644\u0639\u0645\u0627\u0631\u0629. \u0639\u0634\u0631 \u062F\u0642\u0627\u064A\u0642 \u0645\u0646 \u0627\u0644\u062D\u064A \u0627\u0644\u062D\u0643\u0648\u0645\u064A. \u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646.",
        },
        time: {
          en: "8 h",
          ar: "\u0642\u0628\u0644 \u0668 \u0633\u0627\u0639\u0627\u062a",
        },
        likes: 33,
        rating: 4.6,
        reviews: 7,
        comments: [],
      },
      {
        id: "p12",
        rent: { period: "year", deposit: 8e4 },
        kind: "apartment",
        deal: "rent",
        photo: ji,
        authorId: "a1",
        title: {
          en: "Flat with Nile view, 200 m\u00b2, Zamalek, yearly",
          ar: "\u0634\u0642\u0629 \u0641\u064a\u0648 \u0646\u064a\u0644\u060c \u0662\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0632\u0645\u0627\u0644\u0643\u060c \u0625\u064a\u062c\u0627\u0631 \u0633\u0646\u0648\u064a",
        },
        price: {
          en: "EGP 480,000 / year",
          ar: "\u0664\u0668\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0633\u0646\u0629",
        },
        location: {
          en: "Zamalek, Cairo",
          ar: "\u0627\u0644\u0632\u0645\u0627\u0644\u0643\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "200 m\u00b2", ar: "\u0662\u0660\u0660 \u0645\u062a\u0631" },
          { en: "Nile view", ar: "\u0641\u064A\u0648 \u0646\u064A\u0644" },
        ],
        body: {
          en: "Full Nile view, high floor, old Zamalek building with a doorman. Paid yearly in advance, deposit refunded at the end. Embassies and schools nearby.",
          ar: "\u0641\u064A\u0648 \u0646\u064A\u0644 \u0643\u0627\u0645\u0644\u060C \u062F\u0648\u0631 \u0639\u0627\u0644\u064A\u060C \u0639\u0645\u0627\u0631\u0629 \u0632\u0645\u0627\u0644\u0643 \u0642\u062F\u064A\u0645\u0629 \u0648\u0641\u064A\u0647\u0627 \u0628\u0648\u0627\u0628. \u0627\u0644\u062F\u0641\u0639 \u0633\u0646\u0648\u064A \u0645\u0642\u062F\u0645\u064B\u0627\u060C \u0648\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0628\u064A\u0631\u062C\u0639 \u0641\u064A \u0627\u0644\u0622\u062E\u0631. \u0633\u0641\u0627\u0631\u0627\u062A \u0648\u0645\u062F\u0627\u0631\u0633 \u0642\u0631\u064A\u0628\u0629.",
        },
        time: {
          en: "12 h",
          ar: "\u0642\u0628\u0644 \u0661\u0662 \u0633\u0627\u0639\u0629",
        },
        likes: 88,
        rating: 4.8,
        reviews: 12,
        comments: [],
      },
    ],
    A$ = [
      {
        id: "v1",
        kind: "villa",
        deal: "sale",
        photo: Ar,
        authorId: "a7",
        title: {
          en: "Standalone villa, 320 m\u00b2, Sheikh Zayed",
          ar: "\u0641\u064a\u0644\u0627 \u0645\u0633\u062a\u0642\u0644\u0629\u060c \u0663\u0662\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f",
        },
        price: { en: "EGP 12,500,000", ar: "\u0661\u0662\u066c\u0665\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Sheikh Zayed, Giza",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F\u060C \u0627\u0644\u062C\u064A\u0632\u0629",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "320 m\u00b2", ar: "\u0663\u0662\u0660 \u0645\u062a\u0631" },
          {
            en: "Garden 200 m\u00b2",
            ar: "\u062d\u062f\u064a\u0642\u0629 \u0662\u0660\u0660 \u0645\u062a\u0631",
          },
        ],
        body: {
          en: "Two floors plus a roof, private garden with palms, driver room and garage. Delivered with kitchen and ACs.",
          ar: "\u062F\u0648\u0631\u064A\u0646 \u0648\u0631\u0648\u0641\u060C \u062D\u062F\u064A\u0642\u0629 \u062E\u0627\u0635\u0629 \u0628\u0646\u062E\u0644\u060C \u0623\u0648\u0636\u0629 \u0633\u0648\u0627\u0642 \u0648\u062C\u0631\u0627\u062C. \u0628\u062A\u062A\u0633\u0644\u0645 \u0628\u0627\u0644\u0645\u0637\u0628\u062E \u0648\u0627\u0644\u062A\u0643\u064A\u064A\u0641\u0627\u062A.",
        },
        time: {
          en: "4 h",
          ar: "\u0642\u0628\u0644 \u0664 \u0633\u0627\u0639\u0627\u062a",
        },
        likes: 212,
        rating: 4.9,
        reviews: 38,
        comments: [
          {
            id: "c8",
            name: {
              en: "Sherif Amin",
              ar: "\u0634\u0631\u064A\u0641 \u0623\u0645\u064A\u0646",
            },
            text: {
              en: "Is the price including the finishing?",
              ar: "\u0627\u0644\u0633\u0639\u0631 \u0634\u0627\u0645\u0644 \u0627\u0644\u062A\u0634\u0637\u064A\u0628\u061F",
            },
            time: {
              en: "3 h",
              ar: "\u0642\u0628\u0644 \u0663 \u0633\u0627\u0639\u0627\u062a",
            },
          },
        ],
      },
      {
        id: "v2",
        kind: "villa",
        deal: "sale",
        photo: Sn,
        authorId: "a4",
        title: {
          en: "Villa with private pool, 400 m\u00b2, New Cairo",
          ar: "\u0641\u064a\u0644\u0627 \u0628\u062d\u0645\u0627\u0645 \u0633\u0628\u0627\u062d\u0629 \u062e\u0627\u0635\u060c \u0664\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        price: { en: "EGP 18,900,000", ar: "\u0661\u0668\u066c\u0669\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "New Cairo, Cairo",
          ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "5 bedrooms", ar: "\u0665 \u063a\u0631\u0641" },
          { en: "400 m\u00b2", ar: "\u0664\u0660\u0660 \u0645\u062a\u0631" },
          {
            en: "Pool",
            ar: "\u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629",
          },
        ],
        body: {
          en: "Corner villa in a gated compound, 5 bedrooms, staff room, pool and landscape. Ready title deed.",
          ar: "\u0641\u064a\u0644\u0627 \u0639\u0644\u0649 \u0646\u0627\u0635\u064a\u0629 \u0641\u064a \u0643\u0645\u0628\u0648\u0646\u062f \u0645\u0633\u0648\u0631\u060c \u0665 \u063a\u0631\u0641\u060c \u0623\u0648\u0636\u0629 \u062e\u062f\u0645\u060c \u062d\u0645\u0627\u0645 \u0633\u0628\u0627\u062d\u0629 \u0648\u0644\u0627\u0646\u062f \u0633\u0643\u064a\u0628. \u0639\u0642\u062f \u0645\u0633\u062c\u0644.",
        },
        time: {
          en: "8 h",
          ar: "\u0642\u0628\u0644 \u0668 \u0633\u0627\u0639\u0627\u062a",
        },
        likes: 178,
        rating: 4.8,
        reviews: 22,
        comments: [
          {
            id: "c9",
            name: {
              en: "Karim Adel",
              ar: "\u0643\u0631\u064A\u0645 \u0639\u0627\u062F\u0644",
            },
            text: {
              en: "What are the compound fees?",
              ar: "\u0645\u0635\u0627\u0631\u064A\u0641 \u0627\u0644\u0643\u0645\u0628\u0648\u0646\u062F \u0643\u0627\u0645\u061F",
            },
            time: {
              en: "6 h",
              ar: "\u0642\u0628\u0644 \u0666 \u0633\u0627\u0639\u0627\u062a",
            },
          },
        ],
      },
      {
        id: "v3",
        rent: { period: "month", deposit: 135e3 },
        kind: "villa",
        deal: "rent",
        photo: Oi,
        authorId: "a5",
        title: {
          en: "Mediterranean villa for rent, 280 m\u00b2, New Cairo",
          ar: "\u0641\u064a\u0644\u0627 \u0645\u064a\u062f\u064a\u062a\u064a\u0631\u064a\u0646\u064a\u0627\u0646 \u0644\u0644\u0625\u064a\u062c\u0627\u0631\u060c \u0662\u0668\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        price: {
          en: "EGP 45,000 / month",
          ar: "\u0664\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "New Cairo, Cairo",
          ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "280 m\u00b2", ar: "\u0662\u0668\u0660 \u0645\u062a\u0631" },
          {
            en: "Unfurnished",
            ar: "\u063A\u064A\u0631 \u0645\u0641\u0631\u0648\u0634\u0629",
          },
        ],
        body: {
          en: "Family villa with a large garden and a separate annex. Minimum two years, six months deposit.",
          ar: "\u0641\u064a\u0644\u0627 \u0639\u0627\u0626\u0644\u064a\u0629 \u0628\u062d\u062f\u064a\u0642\u0629 \u0643\u0628\u064a\u0631\u0629 \u0648\u0645\u0644\u062d\u0642 \u0645\u0646\u0641\u0635\u0644. \u0627\u0644\u062d\u062f \u0627\u0644\u0623\u062f\u0646\u0649 \u0633\u0646\u062a\u064a\u0646\u060c \u0648\u062a\u0623\u0645\u064a\u0646 \u0666 \u0634\u0647\u0648\u0631.",
        },
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        likes: 96,
        rating: 4.6,
        reviews: 14,
        comments: [
          {
            id: "c10",
            name: {
              en: "Mona Helmy",
              ar: "\u0645\u0646\u0649 \u062D\u0644\u0645\u064A",
            },
            text: {
              en: "Is the annex counted in the rent?",
              ar: "\u0627\u0644\u0645\u0644\u062D\u0642 \u062F\u0627\u062E\u0644 \u0641\u064A \u0627\u0644\u0625\u064A\u062C\u0627\u0631\u061F",
            },
            time: {
              en: "20 h",
              ar: "\u0642\u0628\u0644 \u0662\u0660 \u0633\u0627\u0639\u0629",
            },
          },
        ],
      },
      {
        id: "v4",
        kind: "villa",
        deal: "sale",
        photo: yr,
        authorId: "a6",
        title: {
          en: "Twin house, 260 m\u00b2, 6th of October",
          ar: "\u062a\u0648\u064a\u0646 \u0647\u0627\u0648\u0633\u060c \u0662\u0666\u0660 \u0645\u062a\u0631\u060c \u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
        },
        price: { en: "EGP 7,400,000", ar: "\u0667\u066c\u0664\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "6th of October, Giza",
          ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631\u060c \u0627\u0644\u062c\u064a\u0632\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "260 m\u00b2", ar: "\u0662\u0666\u0660 \u0645\u062a\u0631" },
          { en: "Delivery 2026", ar: "\u062a\u0633\u0644\u064a\u0645 \u0662\u0660\u0662\u0666" },
        ],
        body: {
          en: "In a compound with a club and schools. 10 per cent down and eight years, or cash with a discount.",
          ar: "\u062f\u0627\u062e\u0644 \u0643\u0645\u0628\u0648\u0646\u062f \u0641\u064a\u0647 \u0643\u0644\u0648\u0628 \u0648\u0645\u062f\u0627\u0631\u0633. \u0645\u0642\u062f\u0645 \u0661\u0660 \u0628\u0627\u0644\u0645\u0626\u0629 \u0648\u062a\u0642\u0633\u064a\u0637 \u0668 \u0633\u0646\u0648\u0627\u062a\u060c \u0623\u0648 \u0643\u0627\u0634 \u0628\u062e\u0635\u0645.",
        },
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        likes: 88,
        rating: 4.5,
        reviews: 11,
        comments: [
          {
            id: "c11",
            name: {
              en: "Youssef Nabil",
              ar: "\u064A\u0648\u0633\u0641 \u0646\u0628\u064A\u0644",
            },
            text: {
              en: "When is the handover exactly?",
              ar: "\u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u0627\u0645\u062A\u0649 \u0628\u0627\u0644\u0638\u0628\u0637\u061F",
            },
            time: {
              en: "18 h",
              ar: "\u0642\u0628\u0644 \u0661\u0668 \u0633\u0627\u0639\u0629",
            },
          },
        ],
      },
      {
        id: "v5",
        kind: "villa",
        deal: "sale",
        photo: Xi,
        authorId: "a4",
        title: {
          en: "Modern villa, double-height reception, 350 m\u00b2, New Cairo",
          ar: "\u0641\u064a\u0644\u0627 \u0645\u0648\u062f\u0631\u0646\u060c \u0631\u064a\u0633\u0628\u0634\u0646 \u0628\u062f\u0628\u0644 \u0647\u0627\u064a\u062a\u060c \u0663\u0665\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        price: { en: "EGP 15,200,000", ar: "\u0661\u0665\u066c\u0662\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "New Cairo, Cairo",
          ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "5 bedrooms", ar: "\u0665 \u063a\u0631\u0641" },
          { en: "350 m\u00b2", ar: "\u0663\u0665\u0660 \u0645\u062a\u0631" },
          { en: "Finished 2025", ar: "\u062a\u0634\u0637\u064a\u0628 \u0662\u0660\u0662\u0665" },
        ],
        body: {
          en: "Designed by a Cairo studio, stone and oak finishes, garden with a fireplace corner. Fully finished, never lived in.",
          ar: "\u062A\u0635\u0645\u064A\u0645 \u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0641\u064A \u0627\u0644\u0642\u0627\u0647\u0631\u0629\u060C \u062A\u0634\u0637\u064A\u0628\u0627\u062A \u062D\u062C\u0631 \u0648\u0628\u0644\u0648\u0637\u060C \u0648\u062C\u0646\u064A\u0646\u0629 \u0641\u064A\u0647\u0627 \u0631\u0643\u0646\u0629 \u0646\u0627\u0631. \u062A\u0634\u0637\u064A\u0628 \u0643\u0627\u0645\u0644 \u0648\u0639\u0645\u0631\u0647\u0627 \u0645\u0627 \u0627\u062A\u0633\u0643\u0646\u062A.",
        },
        time: {
          en: "2 d",
          ar: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646",
        },
        likes: 143,
        rating: 4.9,
        reviews: 19,
        comments: [
          {
            id: "c12",
            name: {
              en: "Rania Fouad",
              ar: "\u0631\u0627\u0646\u064A\u0627 \u0641\u0624\u0627\u062F",
            },
            text: {
              en: "Who did the interiors?",
              ar: "\u0645\u064A\u0646 \u0639\u0645\u0644 \u0627\u0644\u062F\u064A\u0643\u0648\u0631\u061F",
            },
            time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
          },
        ],
      },
      {
        id: "v6",
        rent: { period: "month", deposit: 18e4 },
        furnish: "furnished",
        kind: "villa",
        deal: "rent",
        photo: fr,
        authorId: "a3",
        title: {
          en: "Villa with garden for rent, 300 m\u00b2, Ain Sokhna",
          ar: "\u0641\u064a\u0644\u0627 \u0628\u062d\u062f\u064a\u0642\u0629 \u0644\u0644\u0625\u064a\u062c\u0627\u0631\u060c \u0663\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629",
        },
        price: {
          en: "EGP 60,000 / month",
          ar: "\u0666\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "300 m\u00b2", ar: "\u0663\u0660\u0660 \u0645\u062a\u0631" },
          { en: "Sea view", ar: "\u0641\u064A\u0648 \u0628\u062D\u0631" },
        ],
        body: {
          en: "Summer villa a minute from the beach, furnished, with a lawn and an outdoor kitchen. Monthly or season.",
          ar: "\u0641\u064A\u0644\u0627 \u0635\u064A\u0641\u064A\u0629 \u0639\u0644\u0649 \u062F\u0642\u064A\u0642\u0629 \u0645\u0646 \u0627\u0644\u0628\u062D\u0631\u060C \u0645\u0641\u0631\u0648\u0634\u0629\u060C \u0628\u062C\u0646\u064A\u0646\u0629 \u0635\u063A\u064A\u0631\u0629 \u0648\u0645\u0637\u0628\u062E \u062E\u0627\u0631\u062C\u064A. \u0625\u064A\u062C\u0627\u0631 \u0634\u0647\u0631\u064A \u0623\u0648 \u0644\u0644\u0645\u0648\u0633\u0645.",
        },
        time: {
          en: "3 d",
          ar: "\u0642\u0628\u0644 \u0663 \u0623\u064a\u0627\u0645",
        },
        likes: 67,
        rating: 4.7,
        reviews: 8,
        comments: [
          {
            id: "c13",
            name: {
              en: "Omar Talaat",
              ar: "\u0639\u0645\u0631 \u0637\u0644\u0639\u062A",
            },
            text: {
              en: "Is it available in July?",
              ar: "\u0645\u062A\u0627\u062D\u0629 \u0641\u064A \u064A\u0648\u0644\u064A\u0648\u061F",
            },
            time: {
              en: "2 d",
              ar: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646",
            },
          },
        ],
      },
      {
        id: "v7",
        rent: { period: "month", deposit: 19e4 },
        kind: "villa",
        deal: "rent",
        photo: Sn,
        authorId: "a7",
        title: {
          en: "Standalone villa for rent, 400 m\u00b2, Sheikh Zayed",
          ar: "\u0641\u064a\u0644\u0627 \u0645\u0633\u062a\u0642\u0644\u0629 \u0644\u0644\u0625\u064a\u062c\u0627\u0631\u060c \u0664\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f",
        },
        price: {
          en: "EGP 95,000 / month",
          ar: "\u0669\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Sheikh Zayed, Giza",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F\u060C \u0627\u0644\u062C\u064A\u0632\u0629",
        },
        specs: [
          { en: "5 bedrooms", ar: "\u0665 \u063a\u0631\u0641" },
          { en: "400 m\u00b2", ar: "\u0664\u0660\u0660 \u0645\u062a\u0631" },
          {
            en: "Private pool",
            ar: "\u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629 \u062E\u0627\u0635",
          },
        ],
        body: {
          en: "Family villa in a compound with a private pool and a driver room. Semi-furnished, garden maintained by the compound. Two months deposit, yearly contract.",
          ar: "\u0641\u064A\u0644\u0627 \u0639\u0627\u0626\u0644\u064A\u0629 \u0641\u064A \u0643\u0645\u0628\u0648\u0646\u062F \u0628\u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629 \u062E\u0627\u0635 \u0648\u0623\u0648\u0636\u0629 \u0633\u0648\u0627\u0642. \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u0629\u060C \u0648\u0627\u0644\u062C\u0646\u064A\u0646\u0629 \u0628\u064A\u062A\u0627\u0628\u0639\u0647\u0627 \u0627\u0644\u0643\u0645\u0628\u0648\u0646\u062F. \u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646 \u0648\u0639\u0642\u062F \u0633\u0646\u0648\u064A.",
        },
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        likes: 54,
        rating: 4.7,
        reviews: 5,
        comments: [],
      },
      {
        id: "v8",
        rent: { period: "month", deposit: 11e4 },
        kind: "villa",
        deal: "rent",
        photo: Xi,
        authorId: "a4",
        title: {
          en: "Twin house for rent, 280 m\u00b2, Rehab City",
          ar: "\u062a\u0648\u064a\u0646 \u0647\u0627\u0648\u0633 \u0644\u0644\u0625\u064a\u062c\u0627\u0631\u060c \u0662\u0668\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0631\u062d\u0627\u0628",
        },
        price: {
          en: "EGP 55,000 / month",
          ar: "\u0665\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Rehab City, New Cairo",
          ar: "\u0627\u0644\u0631\u062D\u0627\u0628\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "280 m\u00b2", ar: "\u0662\u0668\u0660 \u0645\u062a\u0631" },
          {
            en: "Finished",
            ar: "\u062A\u0634\u0637\u064A\u0628 \u0643\u0627\u0645\u0644",
          },
        ],
        body: {
          en: "Twin house with a small garden, finished and ready, close to the club gates. Two months deposit and a one-year contract.",
          ar: "\u062A\u0648\u064A\u0646 \u0647\u0627\u0648\u0633 \u0628\u062C\u0646\u064A\u0646\u0629 \u0635\u063A\u064A\u0631\u0629\u060C \u062A\u0634\u0637\u064A\u0628 \u0643\u0627\u0645\u0644 \u0648\u062C\u0627\u0647\u0632\u060C \u0642\u0631\u064A\u0628 \u0645\u0646 \u0628\u0648\u0627\u0628\u0627\u062A \u0627\u0644\u0646\u0627\u062F\u064A. \u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646 \u0648\u0639\u0642\u062F \u0633\u0646\u0629.",
        },
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        likes: 37,
        rating: 4.5,
        reviews: 6,
        comments: [],
      },
    ];
  var XU = "./assets/h8-EELQP5NX.jpg";
  var MU = "./assets/h9-S2BEKRJD.jpg";
  var h$ = [
      "electrician",
      "plumber",
      "carpenter",
      "painter",
      "plasterer",
      "hvac",
      "aluminium",
      "ceramic",
      "blacksmith",
      "finishing",
      "engineer",
      "contractor",
      "worker",
    ],
    St = [
      {
        id: "e1",
        trade: "engineer",
        name: {
          en: "Omar El-Badry",
          ar: "\u0639\u0645\u0631 \u0627\u0644\u0628\u062F\u0631\u064A",
        },
        title: {
          en: "Land surveyor",
          ar: "\u0645\u0647\u0646\u062F\u0633 \u0645\u0633\u0627\u062D\u0629",
        },
        photo: xs,
        initials: { en: "OE", ar: "\u0639 \u0628" },
        tint: "#3f3f3f",
        verified: !0,
        rate: {
          en: "EGP 900 / hour",
          ar: "\u0669\u0660\u0660 \u062c.\u0645 / \u0633\u0627\u0639\u0629",
        },
        rating: 4.9,
        jobs: 134,
        location: {
          en: "New Cairo",
          ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        bio: {
          en: "Boundary and level surveys for villas and compounds, with a total station and a signed report.",
          ar: "\u0631\u0641\u0639 \u0645\u0633\u0627\u062D\u064A \u0648\u062D\u062F\u0648\u062F \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0644\u0644\u0641\u064A\u0644\u0627\u062A \u0648\u0627\u0644\u0643\u0645\u0628\u0648\u0646\u062F\u0627\u062A\u060C \u0628\u062A\u0648\u062A\u0627\u0644 \u0633\u062A\u0627\u0634\u0646 \u0648\u062A\u0642\u0631\u064A\u0631 \u0645\u0648\u0642\u0651\u0639.",
        },
      },
      {
        id: "e2",
        trade: "engineer",
        name: {
          en: "Salma Fathy",
          ar: "\u0633\u0644\u0645\u0649 \u0641\u062A\u062D\u064A",
        },
        title: {
          en: "Structural engineer",
          ar: "\u0645\u0647\u0646\u062F\u0633\u0629 \u0625\u0646\u0634\u0627\u0626\u064A\u0629",
        },
        photo: Js,
        initials: { en: "SF", ar: "\u0633 \u0641" },
        tint: "#242424",
        verified: !0,
        rate: {
          en: "from EGP 12,000 / project",
          ar: "\u0645\u0646 \u0661\u0662\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0645\u0634\u0631\u0648\u0639",
        },
        rating: 4.8,
        jobs: 61,
        location: {
          en: "New Administrative Capital",
          ar: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629",
        },
        bio: {
          en: "Structural design with calculations and shop drawings, plus weekly supervision until handover.",
          ar: "\u062A\u0635\u0645\u064A\u0645 \u0625\u0646\u0634\u0627\u0626\u064A \u0628\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0648\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u060C \u0645\u0639 \u0625\u0634\u0631\u0627\u0641 \u0623\u0633\u0628\u0648\u0639\u064A \u0644\u062D\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645.",
        },
      },
      {
        id: "e3",
        trade: "engineer",
        name: {
          en: "Hala Maged",
          ar: "\u0647\u0627\u0644\u0629 \u0645\u0627\u062C\u062F",
        },
        title: {
          en: "Architect",
          ar: "\u0645\u0647\u0646\u062F\u0633\u0629 \u0645\u0639\u0645\u0627\u0631\u064A\u0629",
        },
        photo: ws,
        initials: { en: "HM", ar: "\u0647 \u0645" },
        tint: "#4a4a4a",
        verified: !0,
        rate: {
          en: "EGP 350 / m\u00b2",
          ar: "\u0663\u0665\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
        rating: 4.9,
        jobs: 48,
        location: {
          en: "Sheikh Zayed",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
        },
        bio: {
          en: "Villa and apartment design, 3D visuals and a full permit package.",
          ar: "\u062a\u0635\u0645\u064a\u0645 \u0641\u064a\u0644\u0627\u062a \u0648\u0634\u0642\u0642\u060c \u0663D \u0648\u0628\u0627\u0643\u062f\u062c \u062a\u0631\u0627\u062e\u064a\u0635 \u0643\u0627\u0645\u0644.",
        },
      },
      {
        id: "e4",
        trade: "engineer",
        name: {
          en: "Karim Adel",
          ar: "\u0643\u0631\u064A\u0645 \u0639\u0627\u062F\u0644",
        },
        title: {
          en: "Electrical engineer",
          ar: "\u0645\u0647\u0646\u062F\u0633 \u0643\u0647\u0631\u0628\u0627\u0621",
        },
        photo: MU,
        initials: { en: "KA", ar: "\u0643 \u0639" },
        tint: "#5a5a5a",
        verified: !0,
        rate: {
          en: "EGP 700 / hour",
          ar: "\u0667\u0660\u0660 \u062c.\u0645 / \u0633\u0627\u0639\u0629",
        },
        rating: 4.6,
        jobs: 92,
        location: {
          en: "Maadi",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A",
        },
        bio: {
          en: "Load studies, panel schedules and supervision for flats and small buildings.",
          ar: "\u062D\u0633\u0627\u0628\u0627\u062A \u0623\u062D\u0645\u0627\u0644 \u0648\u0644\u0648\u062D\u0627\u062A \u062A\u0648\u0632\u064A\u0639 \u0648\u0625\u0634\u0631\u0627\u0641 \u0644\u0644\u0634\u0642\u0642 \u0648\u0627\u0644\u0645\u0628\u0627\u0646\u064A \u0627\u0644\u0635\u063A\u064A\u0631\u0629.",
        },
      },
      {
        id: "e5",
        trade: "engineer",
        name: {
          en: "Youssef Nabil",
          ar: "\u064A\u0648\u0633\u0641 \u0646\u0628\u064A\u0644",
        },
        title: {
          en: "Quantity surveyor",
          ar: "\u0645\u0647\u0646\u062F\u0633 \u0643\u0645\u064A\u0627\u062A",
        },
        photo: Vt,
        initials: { en: "YN", ar: "\u064A \u0646" },
        tint: "#4f4f4f",
        verified: !0,
        rate: { en: "from EGP 6,000", ar: "\u0645\u0646 \u0666\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        rating: 4.7,
        jobs: 73,
        location: {
          en: "Nasr City",
          ar: "\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631",
        },
        bio: {
          en: "Bills of quantities and cost checks before you sign a contractor contract.",
          ar: "\u062D\u0635\u0631 \u0643\u0645\u064A\u0627\u062A \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u062A\u0643\u0627\u0644\u064A\u0641 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0648\u0642\u0651\u0639 \u0639\u0642\u062F \u0627\u0644\u0645\u0642\u0627\u0648\u0644.",
        },
      },
      {
        id: "e6",
        trade: "engineer",
        name: {
          en: "Amr Sobhy",
          ar: "\u0639\u0645\u0631\u0648 \u0635\u0628\u062D\u064A",
        },
        title: {
          en: "Mechanical engineer",
          ar: "\u0645\u0647\u0646\u062F\u0633 \u0645\u064A\u0643\u0627\u0646\u064A\u0643\u0627",
        },
        photo: XU,
        initials: { en: "AS", ar: "\u0639 \u0635" },
        tint: "#6a6a6a",
        verified: !1,
        rate: {
          en: "EGP 650 / hour",
          ar: "\u0666\u0665\u0660 \u062c.\u0645 / \u0633\u0627\u0639\u0629",
        },
        rating: 4.4,
        jobs: 39,
        location: {
          en: "6th of October",
          ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
        },
        bio: {
          en: "HVAC and plumbing design for villas, with equipment selection.",
          ar: "\u062A\u0635\u0645\u064A\u0645 \u062A\u0643\u064A\u064A\u0641 \u0648\u0633\u0628\u0627\u0643\u0629 \u0644\u0644\u0641\u064A\u0644\u0627\u062A\u060C \u0645\u0639 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0639\u062F\u0627\u062A.",
        },
      },
      {
        id: "c1",
        trade: "contractor",
        name: {
          en: "Mostafa El-Sayed",
          ar: "\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0633\u064A\u062F",
        },
        title: {
          en: "Finishing contractor",
          ar: "\u0645\u0642\u0627\u0648\u0644 \u062A\u0634\u0637\u064A\u0628\u0627\u062A",
        },
        photo: Zs,
        initials: { en: "MS", ar: "\u0645 \u0633" },
        tint: "#242424",
        verified: !0,
        rate: {
          en: "from EGP 6,500 / m\u00b2",
          ar: "\u0645\u0646 \u0666\u066c\u0665\u0660\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
        rating: 4.8,
        jobs: 156,
        location: {
          en: "Maadi",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A",
        },
        bio: {
          en: "Turnkey finishing, fixed quote after a free visit, 45 working days and a one-year plumbing warranty.",
          ar: "\u062a\u0634\u0637\u064a\u0628 \u0639\u0644\u0649 \u0627\u0644\u0645\u0641\u062a\u0627\u062d\u060c \u0639\u0631\u0636 \u0633\u0639\u0631 \u062b\u0627\u0628\u062a \u0628\u0639\u062f \u0645\u0639\u0627\u064a\u0646\u0629 \u0645\u062c\u0627\u0646\u064a\u0629\u060c \u0664\u0665 \u064a\u0648\u0645 \u0639\u0645\u0644 \u0648\u0636\u0645\u0627\u0646 \u0633\u0646\u0629 \u0639\u0644\u0649 \u0627\u0644\u0633\u0628\u0627\u0643\u0629.",
        },
      },
      {
        id: "c2",
        trade: "contractor",
        name: {
          en: "El-Banna Contracting",
          ar: "\u0627\u0644\u0628\u0646\u0627 \u0644\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
        },
        title: {
          en: "General contractor",
          ar: "\u0645\u0642\u0627\u0648\u0644 \u0639\u0627\u0645",
        },
        photo: zs,
        initials: { en: "EB", ar: "\u0628 \u0645" },
        tint: "#4f4f4f",
        verified: !0,
        rate: {
          en: "from EGP 8,500,000",
          ar: "\u0645\u0646 \u0668\u066c\u0665\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645",
        },
        rating: 4.9,
        jobs: 22,
        location: {
          en: "Sheikh Zayed",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
        },
        bio: {
          en: "Villa construction from structure to landscape, payments tied to milestones.",
          ar: "\u0628\u0646\u0627\u0621 \u0641\u064A\u0644\u0627\u062A \u0645\u0646 \u0627\u0644\u0647\u064A\u0643\u0644 \u0644\u0644\u0627\u0646\u062F \u0633\u0643\u064A\u0628\u060C \u0648\u0627\u0644\u062F\u0641\u0639 \u0645\u0631\u062A\u0628\u0637 \u0628\u0645\u0631\u0627\u062D\u0644 \u0627\u0644\u062A\u0646\u0641\u064A\u0630.",
        },
      },
      {
        id: "c3",
        trade: "contractor",
        name: {
          en: "Tarek Mansour",
          ar: "\u0637\u0627\u0631\u0642 \u0645\u0646\u0635\u0648\u0631",
        },
        title: {
          en: "Electrical contractor",
          ar: "\u0645\u0642\u0627\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0621",
        },
        photo: Gt,
        initials: { en: "TM", ar: "\u0637 \u0645" },
        tint: "#5a5a5a",
        verified: !0,
        rate: {
          en: "EGP 220 / point",
          ar: "\u0662\u0662\u0660 \u062c.\u0645 / \u0646\u0642\u0637\u0629",
        },
        rating: 4.5,
        jobs: 88,
        location: {
          en: "Nasr City",
          ar: "\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631",
        },
        bio: {
          en: "Full electrical installation for flats and shops, tested and certified on handover.",
          ar: "\u062A\u0631\u0643\u064A\u0628 \u0643\u0647\u0631\u0628\u0627\u0621 \u0643\u0627\u0645\u0644 \u0644\u0644\u0634\u0642\u0642 \u0648\u0627\u0644\u0645\u062D\u0644\u0627\u062A\u060C \u0645\u0639 \u0627\u062E\u062A\u0628\u0627\u0631 \u0648\u062A\u0633\u0644\u064A\u0645 \u0628\u0634\u0647\u0627\u062F\u0629.",
        },
      },
      {
        id: "c4",
        trade: "contractor",
        name: {
          en: "Sherif Amin",
          ar: "\u0634\u0631\u064A\u0641 \u0623\u0645\u064A\u0646",
        },
        title: {
          en: "Plumbing contractor",
          ar: "\u0645\u0642\u0627\u0648\u0644 \u0633\u0628\u0627\u0643\u0629",
        },
        photo: Vt,
        initials: { en: "SA", ar: "\u0634 \u0623" },
        tint: "#6a6a6a",
        verified: !0,
        rate: {
          en: "from EGP 380 / point",
          ar: "\u0645\u0646 \u0663\u0668\u0660 \u062c.\u0645 / \u0646\u0642\u0637\u0629",
        },
        rating: 4.7,
        jobs: 104,
        location: {
          en: "6th of October",
          ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
        },
        bio: {
          en: "PPR and PVC networks, pressure testing and a five-year leak warranty.",
          ar: "\u0634\u0628\u0643\u0627\u062a PPR \u0648PVC\u060c \u0627\u062e\u062a\u0628\u0627\u0631 \u0636\u063a\u0637 \u0648\u0636\u0645\u0627\u0646 \u0665 \u0633\u0646\u0648\u0627\u062a \u0639\u0644\u0649 \u0627\u0644\u062a\u0633\u0631\u064a\u0628.",
        },
      },
      {
        id: "c5",
        trade: "contractor",
        name: {
          en: "Dina Kamel",
          ar: "\u062F\u064A\u0646\u0627 \u0643\u0627\u0645\u0644",
        },
        title: {
          en: "Fit-out contractor",
          ar: "\u0645\u0642\u0627\u0648\u0644 \u062F\u064A\u0643\u0648\u0631",
        },
        photo: Ps,
        initials: { en: "DK", ar: "\u062F \u0643" },
        tint: "#333333",
        verified: !0,
        rate: {
          en: "from EGP 4,200 / m\u00b2",
          ar: "\u0645\u0646 \u0664\u066c\u0662\u0660\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
        rating: 4.6,
        jobs: 47,
        location: {
          en: "New Cairo",
          ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        bio: {
          en: "Shops, clinics and offices fitted out in 30 days, with drawings and a site engineer.",
          ar: "\u0645\u062d\u0644\u0627\u062a \u0648\u0639\u064a\u0627\u062f\u0627\u062a \u0648\u0645\u0643\u0627\u062a\u0628 \u0628\u062a\u062a\u0633\u0644\u0645 \u0641\u064a \u0663\u0660 \u064a\u0648\u0645\u060c \u0628\u0631\u0633\u0648\u0645\u0627\u062a \u0648\u0645\u0647\u0646\u062f\u0633 \u0645\u0648\u0642\u0639.",
        },
      },
      {
        id: "c6",
        trade: "contractor",
        name: {
          en: "Rania Fouad",
          ar: "\u0631\u0627\u0646\u064A\u0627 \u0641\u0624\u0627\u062F",
        },
        title: {
          en: "Landscape contractor",
          ar: "\u0645\u0642\u0627\u0648\u0644 \u0644\u0627\u0646\u062F \u0633\u0643\u064A\u0628",
        },
        photo: Ys,
        initials: { en: "RF", ar: "\u0631 \u0641" },
        tint: "#2a2a2a",
        verified: !1,
        rate: {
          en: "from EGP 900 / m\u00b2",
          ar: "\u0645\u0646 \u0669\u0660\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
        rating: 4.5,
        jobs: 31,
        location: {
          en: "Sheikh Zayed",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
        },
        bio: {
          en: "Gardens, irrigation and lighting for villas, with a maintenance contract.",
          ar: "\u062D\u062F\u0627\u0626\u0642 \u0648\u0631\u064A \u0648\u0625\u0636\u0627\u0621\u0629 \u0644\u0644\u0641\u064A\u0644\u0627\u062A\u060C \u0645\u0639 \u0639\u0642\u062F \u0635\u064A\u0627\u0646\u0629.",
        },
      },
      {
        id: "w1",
        trade: "worker",
        name: {
          en: "Hassan Abdel Rahman",
          ar: "\u062D\u0633\u0646 \u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646",
        },
        title: { en: "Tiler", ar: "\u0645\u0628\u0644\u0637" },
        photo: Ks,
        initials: { en: "HA", ar: "\u062D \u0639" },
        tint: "#6a6a6a",
        verified: !0,
        rate: {
          en: "EGP 350 / m\u00b2",
          ar: "\u0663\u0665\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
        rating: 4.8,
        jobs: 210,
        location: {
          en: "6th of October",
          ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
        },
        bio: {
          en: "Large-format porcelain, marble stairs and skirting. Crew of four, own tools and transport.",
          ar: "\u0628\u0648\u0631\u0633\u0644\u064a\u0646 \u0643\u0628\u064a\u0631 \u0648\u0631\u062e\u0627\u0645 \u0633\u0644\u0627\u0644\u0645 \u0648\u0648\u0632\u0631\u0627\u062a. \u0637\u0642\u0645 \u0664 \u0623\u0641\u0631\u0627\u062f\u060c \u0648\u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0648\u0627\u0644\u0645\u0648\u0627\u0635\u0644\u0627\u062a \u0645\u0639\u0627\u0646\u0627.",
        },
      },
      {
        id: "w2",
        trade: "worker",
        name: {
          en: "Mahmoud El-Gohary",
          ar: "\u0645\u062D\u0645\u0648\u062F \u0627\u0644\u062C\u0648\u0647\u0631\u064A",
        },
        title: {
          en: "Electrician",
          ar: "\u0643\u0647\u0631\u0628\u0627\u0626\u064A",
        },
        photo: MU,
        initials: { en: "MG", ar: "\u0645 \u062C" },
        tint: "#242424",
        verified: !0,
        rate: {
          en: "EGP 600 / day",
          ar: "\u0666\u0660\u0660 \u062c.\u0645 / \u064a\u0648\u0645",
        },
        rating: 4.7,
        jobs: 178,
        location: {
          en: "Nasr City",
          ar: "\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631",
        },
        bio: {
          en: "Flats and shops, wiring, boards and lighting. Works evenings and Fridays.",
          ar: "\u0634\u0642\u0642 \u0648\u0645\u062D\u0644\u0627\u062A\u060C \u062A\u0623\u0633\u064A\u0633 \u0648\u0644\u0648\u062D\u0627\u062A \u0648\u0625\u0636\u0627\u0621\u0629. \u0628\u064A\u0634\u062A\u063A\u0644 \u0628\u0627\u0644\u0644\u064A\u0644 \u0648\u0627\u0644\u062C\u0645\u0639\u0629.",
        },
      },
      {
        id: "w3",
        trade: "worker",
        name: {
          en: "Sayed Ibrahim",
          ar: "\u0633\u064A\u062F \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
        },
        title: { en: "Carpenter", ar: "\u0646\u062C\u0627\u0631" },
        photo: Gt,
        initials: { en: "SI", ar: "\u0633 \u0625" },
        tint: "#4f4f4f",
        verified: !0,
        rate: {
          en: "EGP 450 / m\u00b2",
          ar: "\u0664\u0665\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
        rating: 4.6,
        jobs: 143,
        location: {
          en: "Maadi",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A",
        },
        bio: {
          en: "Doors, wardrobes and kitchens in MDF and beech, measured and fitted on site.",
          ar: "\u0623\u0628\u0648\u0627\u0628 \u0648\u062F\u0648\u0627\u0644\u064A\u0628 \u0648\u0645\u0637\u0627\u0628\u062E MDF \u0648\u0632\u0646\u0643\u060C \u0628\u0645\u0642\u0627\u0633\u0627\u062A \u0648\u062A\u0631\u0643\u064A\u0628 \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0639.",
        },
      },
      {
        id: "w4",
        trade: "worker",
        name: {
          en: "Mohamed Abdo",
          ar: "\u0645\u062D\u0645\u062F \u0639\u0628\u062F\u0647",
        },
        title: { en: "Plumber", ar: "\u0633\u0628\u0627\u0643" },
        initials: { en: "MA", ar: "\u0645 \u0639" },
        tint: "#5a5a5a",
        verified: !0,
        rate: {
          en: "EGP 550 / day",
          ar: "\u0665\u0665\u0660 \u062c.\u0645 / \u064a\u0648\u0645",
        },
        rating: 4.5,
        jobs: 167,
        location: {
          en: "6th of October",
          ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
        },
        bio: {
          en: "Leaks, replacements and full bathroom installations, with a two-year warranty.",
          ar: "\u062A\u0633\u0631\u064A\u0628\u0627\u062A \u0648\u062A\u063A\u064A\u064A\u0631 \u0648\u062A\u0631\u0643\u064A\u0628 \u062D\u0645\u0627\u0645\u0627\u062A \u0643\u0627\u0645\u0644\u0629\u060C \u0628\u0636\u0645\u0627\u0646 \u0633\u0646\u062A\u064A\u0646.",
        },
      },
      {
        id: "w5",
        trade: "worker",
        name: {
          en: "Essam Fathy",
          ar: "\u0639\u0635\u0627\u0645 \u0641\u062A\u062D\u064A",
        },
        title: {
          en: "Plasterer and painter",
          ar: "\u0645\u062D\u0627\u0631\u0629 \u0648\u062F\u0647\u0627\u0646\u0627\u062A",
        },
        photo: XU,
        initials: { en: "EF", ar: "\u0639 \u0641" },
        tint: "#4a4a4a",
        verified: !0,
        rate: {
          en: "EGP 90 / m\u00b2",
          ar: "\u0669\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
        rating: 4.4,
        jobs: 121,
        location: {
          en: "New Cairo",
          ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        bio: {
          en: "Smooth plaster and Jotun paint, ceilings included, dust sheets and clean-up.",
          ar: "\u0645\u062D\u0627\u0631\u0629 \u0646\u0627\u0639\u0645\u0629 \u0648\u062F\u0647\u0627\u0646\u0627\u062A \u062C\u0648\u062A\u0646\u060C \u0628\u0627\u0644\u0633\u0642\u0641\u060C \u0648\u062A\u063A\u0637\u064A\u0629 \u0648\u062A\u0646\u0636\u064A\u0641 \u0628\u0639\u062F \u0627\u0644\u0634\u063A\u0644.",
        },
      },
      {
        id: "w6",
        trade: "worker",
        name: {
          en: "Abdelrahman Zaki",
          ar: "\u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646 \u0632\u0643\u064A",
        },
        title: {
          en: "Gypsum and decor",
          ar: "\u062C\u0628\u0633 \u0628\u0648\u0631\u062F \u0648\u062F\u064A\u0643\u0648\u0631",
        },
        initials: { en: "AZ", ar: "\u0639 \u0632" },
        tint: "#333333",
        verified: !1,
        rate: {
          en: "EGP 280 / m\u00b2",
          ar: "\u0662\u0668\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
        rating: 4.3,
        jobs: 64,
        location: {
          en: "Sheikh Zayed",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
        },
        bio: {
          en: "Gypsum ceilings, lighting coves and TV units, drawn before cutting.",
          ar: "\u0623\u0633\u0642\u0641 \u062C\u0628\u0633 \u0648\u062F\u0648\u0627\u064A\u0631 \u0625\u0636\u0627\u0621\u0629 \u0648\u0648\u062D\u062F\u0627\u062A \u062A\u0644\u0641\u0632\u064A\u0648\u0646\u060C \u0628\u0631\u0633\u0645 \u0642\u0628\u0644 \u0627\u0644\u0642\u0635.",
        },
      },
    ],
    y$ = [xs, Js, Gt, ws, Vt, Ys, Ks, XU, MU, Ps, zs, Zs],
    f$ = [Ti, Zr, Xr, Sn, ki, Ds, Ar, Oi, yr, Xi, ji, Qn, vr, $i, ri, mi, fr],
    k4 = { e1: Xr, e2: Ds, c1: Ti, c2: Sn, w1: Zr, w5: ki },
    NU = {
      e1: {
        title: {
          en: "Land survey and levels for villas and compounds",
          ar: "\u0631\u0641\u0639 \u0645\u0633\u0627\u062D\u064A \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0644\u0644\u0641\u064A\u0644\u0627\u062A \u0648\u0627\u0644\u0643\u0645\u0628\u0648\u0646\u062F\u0627\u062A",
        },
        body: {
          en: "Boundary, levels and a signed survey report within three days, total station and GPS.",
          ar: "\u062d\u062f\u0648\u062f \u0648\u0645\u0646\u0627\u0633\u064a\u0628 \u0648\u062a\u0642\u0631\u064a\u0631 \u0631\u0641\u0639 \u0645\u0648\u0642\u0651\u0639 \u0641\u064a \u0663 \u0623\u064a\u0627\u0645\u060c \u0628\u062a\u0648\u062a\u0627\u0644 \u0633\u062a\u0627\u0634\u0646 \u0648GPS.",
        },
        price: {
          en: "EGP 900 / hour",
          ar: "\u0669\u0660\u0660 \u062c.\u0645 / \u0633\u0627\u0639\u0629",
        },
      },
      e2: {
        title: {
          en: "Structural design and site supervision, New Capital",
          ar: "\u062A\u0635\u0645\u064A\u0645 \u0625\u0646\u0634\u0627\u0626\u064A \u0648\u0625\u0634\u0631\u0627\u0641 \u0639\u0644\u0649 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u060C \u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629",
        },
        body: {
          en: "Full design package with calculations and shop drawings, plus weekly site visits until handover.",
          ar: "\u0628\u0627\u0643\u062F\u062C \u062A\u0635\u0645\u064A\u0645 \u0643\u0627\u0645\u0644 \u0628\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0648\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u060C \u0645\u0639 \u0632\u064A\u0627\u0631\u0627\u062A \u0623\u0633\u0628\u0648\u0639\u064A\u0629 \u0644\u0644\u0645\u0648\u0642\u0639 \u0644\u062D\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645.",
        },
        price: {
          en: "from EGP 12,000",
          ar: "\u064a\u0628\u062f\u0623 \u0645\u0646 \u0661\u0662\u066c\u0660\u0660\u0660 \u062c.\u0645",
        },
      },
      c1: {
        title: {
          en: "Turnkey finishing, 60 to 200 m\u00b2, Maadi",
          ar: "\u062a\u0634\u0637\u064a\u0628 \u0639\u0644\u0649 \u0627\u0644\u0645\u0641\u062a\u0627\u062d \u0645\u0646 \u0666\u0660 \u0644\u0640 \u0662\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a",
        },
        body: {
          en: "Plumbing, electricity, plaster, paint, doors and kitchen. Fixed quote after a free visit, 45 working days.",
          ar: "\u0633\u0628\u0627\u0643\u0629 \u0648\u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u0645\u062d\u0627\u0631\u0629 \u0648\u062f\u0647\u0627\u0646\u0627\u062a \u0648\u0623\u0628\u0648\u0627\u0628 \u0648\u0645\u0637\u0628\u062e. \u0639\u0631\u0636 \u0633\u0639\u0631 \u062b\u0627\u0628\u062a \u0628\u0639\u062f \u0645\u0639\u0627\u064a\u0646\u0629 \u0645\u062c\u0627\u0646\u064a\u0629\u060c \u0664\u0665 \u064a\u0648\u0645 \u0639\u0645\u0644.",
        },
        price: {
          en: "from EGP 6,500 / m\u00b2",
          ar: "\u064a\u0628\u062f\u0623 \u0645\u0646 \u0666\u066c\u0665\u0660\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
      },
      c2: {
        title: {
          en: "Turnkey villa construction, 300 to 500 m\u00b2, Sheikh Zayed",
          ar: "\u0628\u0646\u0627\u0621 \u0641\u064a\u0644\u0627 \u0639\u0644\u0649 \u0627\u0644\u0645\u0641\u062a\u0627\u062d \u0645\u0646 \u0663\u0660\u0660 \u0644\u0640 \u0665\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f",
        },
        body: {
          en: "Structure, finishes and landscape under a fixed contract. Six villas delivered since 2021.",
          ar: "\u0625\u0646\u0634\u0627\u0621\u0627\u062a \u0648\u062a\u0634\u0637\u064a\u0628\u0627\u062a \u0648\u0644\u0627\u0646\u062f \u0633\u0643\u064a\u0628 \u0628\u0639\u0642\u062f \u062b\u0627\u0628\u062a. \u0633\u0644\u0645\u0646\u0627 \u0666 \u0641\u064a\u0644\u0627\u062a \u0645\u0646 \u0662\u0660\u0662\u0661.",
        },
        price: {
          en: "from EGP 8,500,000",
          ar: "\u064a\u0628\u062f\u0623 \u0645\u0646 \u0668\u066c\u0665\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645",
        },
      },
      w1: {
        title: {
          en: "Tiling and marble crew, 6th of October and Sheikh Zayed",
          ar: "\u0637\u0642\u0645 \u0645\u0628\u0644\u0637 \u0648\u0631\u062e\u0627\u0645\u060c \u0666 \u0623\u0643\u062a\u0648\u0628\u0631 \u0648\u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f",
        },
        body: {
          en: "Crew of four, 11 years on site. Large-format porcelain, marble stairs and skirting.",
          ar: "\u0637\u0642\u0645 \u0645\u0646 \u0664 \u0623\u0641\u0631\u0627\u062f\u060c \u0661\u0661 \u0633\u0646\u0629 \u0641\u064a \u0627\u0644\u0645\u0648\u0627\u0642\u0639. \u0628\u0648\u0631\u0633\u0644\u064a\u0646 \u0643\u0628\u064a\u0631 \u0648\u0631\u062e\u0627\u0645 \u0633\u0644\u0627\u0644\u0645 \u0648\u0648\u0632\u0631\u0627\u062a.",
        },
        price: {
          en: "EGP 350 / m\u00b2",
          ar: "\u0663\u0665\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
      },
      w5: {
        title: {
          en: "Plaster and paint, flats and villas, New Cairo",
          ar: "\u0645\u062D\u0627\u0631\u0629 \u0648\u062F\u0647\u0627\u0646\u0627\u062A\u060C \u0634\u0642\u0642 \u0648\u0641\u064A\u0644\u0627\u062A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        body: {
          en: "Smooth plaster and two coats of paint, ceilings included, clean-up after the job.",
          ar: "\u0645\u062D\u0627\u0631\u0629 \u0646\u0627\u0639\u0645\u0629 \u0648\u0648\u0634\u064A\u0646 \u062F\u0647\u0627\u0646\u060C \u0628\u0627\u0644\u0633\u0642\u0641\u060C \u0648\u062A\u0646\u0636\u064A\u0641 \u0628\u0639\u062F \u0627\u0644\u0634\u063A\u0644.",
        },
        price: {
          en: "EGP 90 / m\u00b2",
          ar: "\u0669\u0660 \u062c.\u0645 / \u0645\u062a\u0631",
        },
      },
    },
    E$ = St.filter((e) => NU[e.id]).map((e) => ({
      id: "sp-" + e.id,
      kind: e.trade,
      photo: k4[e.id],
      authorId: e.id,
      title: NU[e.id].title,
      price: NU[e.id].price,
      location: e.location,
      specs: [
        {
          en: "Verified pro",
          ar: "\u0645\u062D\u062A\u0631\u0641 \u0645\u0648\u062B\u0651\u0642",
        },
        {
          en: e.rating.toFixed(1) + " stars",
          ar: e.rating.toFixed(1) + " \u0646\u062C\u0648\u0645",
        },
        {
          en: e.jobs + " jobs",
          ar: e.jobs + " \u0645\u0634\u0631\u0648\u0639",
        },
      ],
      body: NU[e.id].body,
      time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
      likes: 40 + (e.jobs % 90),
      rating: e.rating,
      reviews: Math.round(e.jobs / 3),
      comments: [
        {
          id: "sc-" + e.id,
          name: {
            en: "Amr Sobhy",
            ar: "\u0639\u0645\u0631\u0648 \u0635\u0628\u062D\u064A",
          },
          text: {
            en: "Do you cover my area this month?",
            ar: "\u0628\u062A\u063A\u0637\u0648\u0627 \u0645\u0646\u0637\u0642\u062A\u064A \u0627\u0644\u0634\u0647\u0631 \u062F\u0647\u061F",
          },
          time: {
            en: "5 h",
            ar: "\u0642\u0628\u0644 \u0665 \u0633\u0627\u0639\u0627\u062a",
          },
        },
      ],
    })),
    j4 = {
      electrician: [
        {
          id: "el1",
          name: {
            en: "Sherif Kamal",
            ar: "\u0634\u0631\u064A\u0641 \u0643\u0645\u0627\u0644",
          },
          area: {
            en: "New Cairo",
            ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
          },
          rating: 4.9,
          jobs: 132,
          line: {
            en: "Villa and flat wiring, boards, lighting design. Certificates for handover.",
            ar: "\u062A\u0623\u0633\u064A\u0633 \u0643\u0647\u0631\u0628\u0627\u0621 \u0641\u064A\u0644\u0627\u062A \u0648\u0634\u0642\u0642\u060C \u0644\u0648\u062D\u0627\u062A \u0648\u0625\u0636\u0627\u0621\u0629. \u0634\u0647\u0627\u062F\u0627\u062A \u0644\u0644\u062A\u0633\u0644\u064A\u0645.",
          },
          photos: [0, 4, 6],
        },
        {
          id: "el2",
          name: {
            en: "Hany Mostafa",
            ar: "\u0647\u0627\u0646\u064A \u0645\u0635\u0637\u0641\u0649",
          },
          area: {
            en: "Maadi",
            ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A",
          },
          rating: 4.6,
          jobs: 74,
          line: {
            en: "Fault finding and old-wiring replacement, same-day callouts.",
            ar: "\u0643\u0634\u0641 \u0623\u0639\u0637\u0627\u0644 \u0648\u062A\u063A\u064A\u064A\u0631 \u0623\u0633\u0644\u0627\u0643 \u0642\u062F\u064A\u0645\u0629\u060C \u0646\u0641\u0633 \u0627\u0644\u064A\u0648\u0645.",
          },
          photos: [2, 7, 11],
        },
        {
          id: "el3",
          name: {
            en: "Karim Fawzy",
            ar: "\u0643\u0631\u064A\u0645 \u0641\u0648\u0632\u064A",
          },
          area: {
            en: "Sheikh Zayed",
            ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
          },
          rating: 4.8,
          jobs: 96,
          line: {
            en: "Smart home wiring, intercoms and CCTV for compounds.",
            ar: "\u0643\u0647\u0631\u0628\u0627\u0621 \u0633\u0645\u0627\u0631\u062A \u0647\u0648\u0645\u060C \u0627\u0646\u062A\u0631\u0643\u0645 \u0648\u0643\u0627\u0645\u064A\u0631\u0627\u062A \u0644\u0644\u0643\u0645\u0628\u0648\u0646\u062F\u0627\u062A.",
          },
          photos: [3, 8, 5],
        },
      ],
      plumber: [
        {
          id: "pl1",
          name: {
            en: "Emad Hassan",
            ar: "\u0639\u0645\u0627\u062F \u062D\u0633\u0646",
          },
          area: {
            en: "6th of October",
            ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
          },
          rating: 4.7,
          jobs: 118,
          line: {
            en: "Full plumbing for new flats, pressure tested before plaster.",
            ar: "\u0633\u0628\u0627\u0643\u0629 \u0643\u0627\u0645\u0644\u0629 \u0644\u0644\u0634\u0642\u0642 \u0627\u0644\u062C\u062F\u064A\u062F\u0629\u060C \u0627\u062E\u062A\u0628\u0627\u0631 \u0636\u063A\u0637 \u0642\u0628\u0644 \u0627\u0644\u0645\u062D\u0627\u0631\u0629.",
          },
          photos: [1, 6, 9],
        },
        {
          id: "pl2",
          name: {
            en: "Sameh Adel",
            ar: "\u0633\u0627\u0645\u062D \u0639\u0627\u062F\u0644",
          },
          area: {
            en: "Nasr City",
            ar: "\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631",
          },
          rating: 4.5,
          jobs: 63,
          line: {
            en: "Leak repair, water heaters, kitchen and bath replacement.",
            ar: "\u0625\u0635\u0644\u0627\u062D \u062A\u0633\u0631\u064A\u0628\u0627\u062A\u060C \u0633\u062E\u0627\u0646\u0627\u062A\u060C \u062A\u063A\u064A\u064A\u0631 \u0645\u0637\u0627\u0628\u062E \u0648\u062D\u0645\u0627\u0645\u0627\u062A.",
          },
          photos: [4, 10, 2],
        },
        {
          id: "pl3",
          name: {
            en: "Ramy Talaat",
            ar: "\u0631\u0627\u0645\u064A \u0637\u0644\u0639\u062A",
          },
          area: {
            en: "New Capital",
            ar: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629",
          },
          rating: 4.8,
          jobs: 51,
          line: {
            en: "Villa drainage and septic systems, drawings included.",
            ar: "\u0635\u0631\u0641 \u0641\u064A\u0644\u0627\u062A \u0648\u0628\u064A\u0627\u0631\u0627\u062A\u060C \u0628\u0627\u0644\u0631\u0633\u0648\u0645\u0627\u062A.",
          },
          photos: [7, 3, 0],
        },
      ],
      carpenter: [
        {
          id: "ca1",
          name: {
            en: "Ashraf Nabil",
            ar: "\u0623\u0634\u0631\u0641 \u0646\u0628\u064A\u0644",
          },
          area: {
            en: "Sheikh Zayed",
            ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
          },
          rating: 4.9,
          jobs: 141,
          line: {
            en: "Kitchens, wardrobes and doors in oak and MDF, workshop made.",
            ar: "\u0645\u0637\u0627\u0628\u062E \u0648\u062F\u0648\u0627\u0644\u064A\u0628 \u0648\u0623\u0628\u0648\u0627\u0628 \u0628\u0644\u0648\u0637 \u0648MDF\u060C \u0634\u063A\u0644 \u0648\u0631\u0634\u0629.",
          },
          photos: [5, 9, 1],
        },
        {
          id: "ca2",
          name: {
            en: "Sayed Abdo",
            ar: "\u0633\u064A\u062F \u0639\u0628\u062F\u0647",
          },
          area: {
            en: "Ain Sokhna",
            ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629",
          },
          rating: 4.6,
          jobs: 58,
          line: {
            en: "Chalet woodwork, pergolas and outdoor decks.",
            ar: "\u0646\u062C\u0627\u0631\u0629 \u0634\u0627\u0644\u064A\u0647\u0627\u062A \u0648\u0628\u0631\u062C\u0648\u0644\u0627\u062A \u0648\u0623\u0631\u0636\u064A\u0627\u062A \u062E\u0634\u0628 \u062E\u0627\u0631\u062C\u064A\u0629.",
          },
          photos: [8, 2, 6],
        },
        {
          id: "ca3",
          name: {
            en: "Osama Zaki",
            ar: "\u0623\u0633\u0627\u0645\u0629 \u0632\u0643\u064A",
          },
          area: {
            en: "Maadi",
            ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A",
          },
          rating: 4.7,
          jobs: 87,
          line: {
            en: "Restoration of old doors and windows, French and Arabic styles.",
            ar: "\u062A\u0631\u0645\u064A\u0645 \u0623\u0628\u0648\u0627\u0628 \u0648\u0634\u0628\u0627\u0628\u064A\u0643 \u0642\u062F\u064A\u0645\u0629\u060C \u0641\u0631\u0646\u0633\u0627\u0648\u064A \u0648\u0639\u0631\u0628\u064A.",
          },
          photos: [11, 4, 7],
        },
      ],
      painter: [
        {
          id: "pa1",
          name: {
            en: "Magdy Roshdy",
            ar: "\u0645\u062C\u062F\u064A \u0631\u0634\u062F\u064A",
          },
          area: {
            en: "New Cairo",
            ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
          },
          rating: 4.8,
          jobs: 203,
          line: {
            en: "Smooth plaster and two-coat paint, ceilings and cornices.",
            ar: "\u0645\u062D\u0627\u0631\u0629 \u0646\u0627\u0639\u0645\u0629 \u0648\u0648\u0634\u064A\u0646 \u062F\u0647\u0627\u0646\u060C \u0628\u0627\u0644\u0633\u0642\u0641 \u0648\u0627\u0644\u0643\u0631\u0627\u0646\u064A\u0634.",
          },
          photos: [0, 6, 3],
        },
        {
          id: "pa2",
          name: {
            en: "Tamer Selim",
            ar: "\u062A\u0627\u0645\u0631 \u0633\u0644\u064A\u0645",
          },
          area: {
            en: "5th Settlement",
            ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633",
          },
          rating: 4.5,
          jobs: 91,
          line: {
            en: "Decorative finishes, stucco and venetian plaster.",
            ar: "\u062A\u0634\u0637\u064A\u0628\u0627\u062A \u062F\u064A\u0643\u0648\u0631\u060C \u0627\u0633\u062A\u0648\u0643\u0648 \u0648\u0641\u064A\u0646\u064A\u0633\u064A\u0627\u0646.",
          },
          photos: [9, 1, 5],
        },
        {
          id: "pa3",
          name: {
            en: "Nader Gamal",
            ar: "\u0646\u0627\u062F\u0631 \u062C\u0645\u0627\u0644",
          },
          area: {
            en: "6th of October",
            ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
          },
          rating: 4.6,
          jobs: 66,
          line: {
            en: "Flat repaints between tenants, three days, dust sheets included.",
            ar: "\u062f\u0647\u0627\u0646 \u0634\u0642\u0642 \u0628\u064a\u0646 \u0633\u0627\u0643\u0646\u064a\u0646\u060c \u0663 \u0623\u064a\u0627\u0645\u060c \u0628\u0627\u0644\u0641\u0631\u0634 \u0648\u0627\u0644\u062d\u0645\u0627\u064a\u0629.",
          },
          photos: [4, 8, 10],
        },
      ],
      plasterer: [
        {
          id: "ps1",
          name: {
            en: "Abdelrahman Saad",
            ar: "\u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646 \u0633\u0639\u062F",
          },
          area: {
            en: "Maadi",
            ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A",
          },
          rating: 4.7,
          jobs: 112,
          line: {
            en: "Plaster and gypsum board, straight corners, ready for paint.",
            ar: "\u0645\u062D\u0627\u0631\u0629 \u0648\u062C\u0628\u0633 \u0628\u0648\u0631\u062F\u060C \u0632\u0648\u0627\u064A\u0627 \u0645\u0638\u0628\u0648\u0637\u0629 \u0648\u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u062F\u0647\u0627\u0646.",
          },
          photos: [2, 7, 11],
        },
        {
          id: "ps2",
          name: {
            en: "Fathy Amin",
            ar: "\u0641\u062A\u062D\u064A \u0623\u0645\u064A\u0646",
          },
          area: {
            en: "Sheikh Zayed",
            ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
          },
          rating: 4.4,
          jobs: 47,
          line: {
            en: "Ceiling gypsum designs and hidden lighting coves.",
            ar: "\u0623\u0633\u0642\u0641 \u062C\u0628\u0633 \u0648\u062A\u0635\u0645\u064A\u0645\u0627\u062A \u0625\u0636\u0627\u0621\u0629 \u0645\u062E\u0641\u064A\u0629.",
          },
          photos: [5, 0, 8],
        },
        {
          id: "ps3",
          name: {
            en: "Gamal Shehata",
            ar: "\u062C\u0645\u0627\u0644 \u0634\u062D\u0627\u062A\u0629",
          },
          area: {
            en: "Nasr City",
            ar: "\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631",
          },
          rating: 4.6,
          jobs: 73,
          line: {
            en: "Repair of cracked walls before painting, mesh and bonding.",
            ar: "\u0645\u0639\u0627\u0644\u062C\u0629 \u0634\u0631\u0648\u062E \u0627\u0644\u062D\u064A\u0637\u0629 \u0642\u0628\u0644 \u0627\u0644\u062F\u0647\u0627\u0646\u060C \u0634\u0628\u0643 \u0648\u0631\u0628\u0637.",
          },
          photos: [10, 3, 6],
        },
      ],
      hvac: [
        {
          id: "hv1",
          name: {
            en: "Wael Samir",
            ar: "\u0648\u0627\u0626\u0644 \u0633\u0645\u064A\u0631",
          },
          area: {
            en: "New Cairo",
            ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
          },
          rating: 4.9,
          jobs: 154,
          line: {
            en: "Split and ducted AC installation, copper piping and drainage.",
            ar: "\u062A\u0631\u0643\u064A\u0628 \u062A\u0643\u064A\u064A\u0641\u0627\u062A \u0633\u0628\u0644\u064A\u062A \u0648\u0645\u0631\u0643\u0632\u064A\u060C \u0645\u0648\u0627\u0633\u064A\u0631 \u0646\u062D\u0627\u0633 \u0648\u0635\u0631\u0641.",
          },
          photos: [1, 9, 4],
        },
        {
          id: "hv2",
          name: {
            en: "Hisham Fouad",
            ar: "\u0647\u0634\u0627\u0645 \u0641\u0624\u0627\u062F",
          },
          area: {
            en: "New Capital",
            ar: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629",
          },
          rating: 4.7,
          jobs: 62,
          line: {
            en: "VRF systems for villas, load calculation and maintenance contracts.",
            ar: "\u0623\u0646\u0638\u0645\u0629 VRF \u0644\u0644\u0641\u064A\u0644\u0627\u062A\u060C \u062D\u0633\u0627\u0628 \u0623\u062D\u0645\u0627\u0644 \u0648\u0639\u0642\u0648\u062F \u0635\u064A\u0627\u0646\u0629.",
          },
          photos: [7, 2, 11],
        },
        {
          id: "hv3",
          name: {
            en: "Bassem Naguib",
            ar: "\u0628\u0627\u0633\u0645 \u0646\u062C\u064A\u0628",
          },
          area: {
            en: "Maadi",
            ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A",
          },
          rating: 4.5,
          jobs: 88,
          line: {
            en: "AC cleaning, gas refill and same-week repairs.",
            ar: "\u062A\u0646\u0638\u064A\u0641 \u062A\u0643\u064A\u064A\u0641\u0627\u062A \u0648\u0634\u062D\u0646 \u0641\u0631\u064A\u0648\u0646 \u0648\u0625\u0635\u0644\u0627\u062D \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0623\u0633\u0628\u0648\u0639.",
          },
          photos: [3, 6, 0],
        },
      ],
      aluminium: [
        {
          id: "al1",
          name: {
            en: "Khaled Shawky",
            ar: "\u062E\u0627\u0644\u062F \u0634\u0648\u0642\u064A",
          },
          area: {
            en: "Sheikh Zayed",
            ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
          },
          rating: 4.8,
          jobs: 121,
          line: {
            en: "Aluminium windows, sliding doors and glass balconies.",
            ar: "\u0634\u0628\u0627\u0628\u064A\u0643 \u0623\u0644\u0648\u0645\u064A\u062A\u0627\u0644 \u0648\u0623\u0628\u0648\u0627\u0628 \u0633\u062D\u0627\u0628 \u0648\u0628\u0644\u0643\u0648\u0646\u0627\u062A \u0632\u062C\u0627\u062C.",
          },
          photos: [8, 4, 1],
        },
        {
          id: "al2",
          name: {
            en: "Ibrahim Raslan",
            ar: "\u0625\u0628\u0631\u0627\u0647\u064A\u0645 \u0631\u0633\u0644\u0627\u0646",
          },
          area: {
            en: "6th of October",
            ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
          },
          rating: 4.6,
          jobs: 59,
          line: {
            en: "Kitchen aluminium and shower enclosures, measured and fitted.",
            ar: "\u0645\u0637\u0627\u0628\u062E \u0623\u0644\u0648\u0645\u064A\u062A\u0627\u0644 \u0648\u0642\u0648\u0627\u0637\u0639 \u0634\u0627\u0648\u0631\u060C \u0642\u064A\u0627\u0633 \u0648\u062A\u0631\u0643\u064A\u0628.",
          },
          photos: [5, 10, 2],
        },
        {
          id: "al3",
          name: {
            en: "Ayman Zayed",
            ar: "\u0623\u064A\u0645\u0646 \u0632\u0627\u064A\u062F",
          },
          area: {
            en: "Ain Sokhna",
            ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629",
          },
          rating: 4.7,
          jobs: 44,
          line: {
            en: "Sea-facing glazing and shutters for chalets.",
            ar: "\u0632\u062C\u0627\u062C \u0648\u0634\u064A\u0634 \u0644\u0644\u0634\u0627\u0644\u064A\u0647\u0627\u062A \u0627\u0644\u0644\u064A \u0639\u0644\u0649 \u0627\u0644\u0628\u062D\u0631.",
          },
          photos: [11, 0, 7],
        },
      ],
      ceramic: [
        {
          id: "ce1",
          name: {
            en: "Hassan Abdel Rahman",
            ar: "\u062D\u0633\u0646 \u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646",
          },
          area: {
            en: "6th of October",
            ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
          },
          rating: 4.8,
          jobs: 176,
          line: {
            en: "Large-format porcelain, marble stairs and skirting, crew of four.",
            ar: "\u0628\u0648\u0631\u0633\u0644\u064a\u0646 \u0643\u0628\u064a\u0631 \u0648\u0631\u062e\u0627\u0645 \u0633\u0644\u0627\u0644\u0645 \u0648\u0648\u0632\u0631\u0627\u062a\u060c \u0637\u0642\u0645 \u0664 \u0623\u0641\u0631\u0627\u062f.",
          },
          photos: [6, 9, 3],
        },
        {
          id: "ce2",
          name: {
            en: "Mostafa Kamel",
            ar: "\u0645\u0635\u0637\u0641\u0649 \u0643\u0627\u0645\u0644",
          },
          area: {
            en: "New Cairo",
            ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
          },
          rating: 4.5,
          jobs: 82,
          line: {
            en: "Bathroom tiling and waterproofing, level falls to drains.",
            ar: "\u0633\u064A\u0631\u0627\u0645\u064A\u0643 \u062D\u0645\u0627\u0645\u0627\u062A \u0648\u0639\u0632\u0644 \u0645\u0627\u0626\u064A\u060C \u0645\u064A\u0648\u0644 \u0645\u0638\u0628\u0648\u0637\u0629 \u0644\u0644\u0635\u0631\u0641.",
          },
          photos: [1, 5, 8],
        },
        {
          id: "ce3",
          name: {
            en: "Reda Soliman",
            ar: "\u0631\u0636\u0627 \u0633\u0644\u064A\u0645\u0627\u0646",
          },
          area: {
            en: "Sheikh Zayed",
            ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
          },
          rating: 4.7,
          jobs: 67,
          line: {
            en: "Villa floors, terraces and pool surrounds.",
            ar: "\u0623\u0631\u0636\u064A\u0627\u062A \u0641\u064A\u0644\u0627\u062A \u0648\u062A\u0631\u0627\u0633\u0627\u062A \u0648\u062D\u0648\u0644 \u062D\u0645\u0627\u0645\u0627\u062A \u0627\u0644\u0633\u0628\u0627\u062D\u0629.",
          },
          photos: [4, 11, 0],
        },
      ],
      blacksmith: [
        {
          id: "bl1",
          name: {
            en: "Sabry El-Masry",
            ar: "\u0635\u0628\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
          },
          area: {
            en: "Maadi",
            ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A",
          },
          rating: 4.7,
          jobs: 94,
          line: {
            en: "Gates, railings and window grilles, galvanised and painted.",
            ar: "\u0628\u0648\u0627\u0628\u0627\u062A \u0648\u062F\u0631\u0627\u0628\u0632\u064A\u0646 \u0648\u0634\u0628\u0643\u060C \u0645\u062C\u0644\u0641\u0646 \u0648\u062F\u0647\u0627\u0646 \u0641\u0631\u0646.",
          },
          photos: [2, 7, 10],
        },
        {
          id: "bl2",
          name: {
            en: "Hossam Deif",
            ar: "\u062D\u0633\u0627\u0645 \u0636\u064A\u0641",
          },
          area: {
            en: "Nasr City",
            ar: "\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631",
          },
          rating: 4.5,
          jobs: 55,
          line: {
            en: "Steel stairs and mezzanine structures for workshops.",
            ar: "\u0633\u0644\u0627\u0644\u0645 \u062D\u062F\u064A\u062F \u0648\u0645\u064A\u0632\u0627\u0646\u064A\u0646 \u0644\u0648\u0631\u0634.",
          },
          photos: [9, 3, 6],
        },
        {
          id: "bl3",
          name: {
            en: "Adel Barakat",
            ar: "\u0639\u0627\u062F\u0644 \u0628\u0631\u0643\u0627\u062A",
          },
          area: {
            en: "New Capital",
            ar: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629",
          },
          rating: 4.6,
          jobs: 38,
          line: {
            en: "Decorative ironwork and custom furniture frames.",
            ar: "\u0623\u0639\u0645\u0627\u0644 \u062D\u062F\u064A\u062F \u062F\u064A\u0643\u0648\u0631 \u0648\u0647\u064A\u0627\u0643\u0644 \u0623\u062B\u0627\u062B.",
          },
          photos: [5, 0, 4],
        },
      ],
      finishing: [
        {
          id: "fi1",
          name: {
            en: "Mostafa El-Sayed",
            ar: "\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0633\u064A\u062F",
          },
          area: {
            en: "Maadi",
            ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A",
          },
          rating: 4.9,
          jobs: 61,
          line: {
            en: "Turnkey finishing, 60 to 200 m\u00b2, fixed quote after a free visit.",
            ar: "\u062a\u0634\u0637\u064a\u0628 \u0639\u0644\u0649 \u0627\u0644\u0645\u0641\u062a\u0627\u062d \u0645\u0646 \u0666\u0660 \u0644\u0640 \u0662\u0660\u0660 \u0645\u062a\u0631\u060c \u0639\u0631\u0636 \u062b\u0627\u0628\u062a \u0628\u0639\u062f \u0645\u0639\u0627\u064a\u0646\u0629.",
          },
          photos: [3, 8, 1],
        },
        {
          id: "fi2",
          name: {
            en: "El-Banna Contracting",
            ar: "\u0627\u0644\u0628\u0646\u0627 \u0644\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
          },
          area: {
            en: "Sheikh Zayed",
            ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
          },
          rating: 4.8,
          jobs: 34,
          line: {
            en: "Villas from structure to handover under one contract.",
            ar: "\u0641\u064A\u0644\u0627\u062A \u0645\u0646 \u0627\u0644\u0647\u064A\u0643\u0644 \u0644\u0644\u062A\u0633\u0644\u064A\u0645 \u0628\u0639\u0642\u062F \u0648\u0627\u062D\u062F.",
          },
          photos: [10, 2, 5],
        },
        {
          id: "fi3",
          name: {
            en: "Nour El-Din",
            ar: "\u0646\u0648\u0631 \u0627\u0644\u062F\u064A\u0646",
          },
          area: {
            en: "New Cairo",
            ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
          },
          rating: 4.6,
          jobs: 49,
          line: {
            en: "Flats finished in 45 working days, weekly progress photos.",
            ar: "\u0634\u0642\u0642 \u062a\u062a\u0634\u0637\u0628 \u0641\u064a \u0664\u0665 \u064a\u0648\u0645 \u0639\u0645\u0644\u060c \u0635\u0648\u0631 \u062a\u0642\u062f\u0645 \u0643\u0644 \u0623\u0633\u0628\u0648\u0639.",
          },
          photos: [6, 11, 9],
        },
      ],
    },
    Q$ = {
      electrician: {
        en: "Electrician",
        ar: "\u0643\u0647\u0631\u0628\u0627\u0626\u064A",
      },
      plumber: { en: "Plumber", ar: "\u0633\u0628\u0627\u0643" },
      carpenter: { en: "Carpenter", ar: "\u0646\u062C\u0627\u0631" },
      painter: { en: "Painter", ar: "\u0646\u0642\u0627\u0634" },
      plasterer: { en: "Plasterer", ar: "\u0645\u062D\u0627\u0631\u0629" },
      hvac: {
        en: "AC and refrigeration",
        ar: "\u062A\u0643\u064A\u064A\u0641 \u0648\u062A\u0628\u0631\u064A\u062F",
      },
      aluminium: {
        en: "Aluminium and glass",
        ar: "\u0623\u0644\u0648\u0645\u064A\u062A\u0627\u0644 \u0648\u0632\u062C\u0627\u062C",
      },
      ceramic: {
        en: "Ceramic and tiling",
        ar: "\u0633\u064A\u0631\u0627\u0645\u064A\u0643 \u0648\u0628\u0644\u0627\u0637",
      },
      blacksmith: { en: "Blacksmith", ar: "\u062D\u062F\u0627\u062F" },
      finishing: {
        en: "Finishing contractor",
        ar: "\u0645\u0642\u0627\u0648\u0644 \u062A\u0634\u0637\u064A\u0628\u0627\u062A",
      },
      engineer: {
        en: "Site engineer",
        ar: "\u0645\u0647\u0646\u062F\u0633 \u0645\u0648\u0642\u0639",
      },
      contractor: { en: "Contractor", ar: "\u0645\u0642\u0627\u0648\u0644" },
      worker: {
        en: "Day labour",
        ar: "\u0635\u0646\u0627\u064A\u0639\u064A \u0628\u0627\u0644\u064A\u0648\u0645\u064A\u0629",
      },
    },
    Ul = Q$,
    O4 = Object.entries(j4).flatMap(([e, n]) =>
      n.map((i, r) => ({
        id: i.id,
        trade: e,
        name: i.name,
        title: Q$[e],
        initials: {
          en: i.name.en
            .split(" ")
            .map((t) => t[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
          ar: i.name.ar
            .split(" ")
            .map((t) => t[0])
            .join("")
            .slice(0, 2),
        },
        tint: [
          "#3f3f3f",
          "#4f4f4f",
          "#4a4a4a",
          "#6a6a6a",
          "#5a5a5a",
          "#333333",
          "#242424",
          "#2a2a2a",
        ][(r + e.length) % 8],
        verified: i.jobs > 50,
        rate: {
          en: "from EGP " + (250 + (r + 1) * 75) + " / visit",
          ar:
            "\u064A\u0628\u062F\u0623 \u0645\u0646 " +
            (250 + (r + 1) * 75) +
            " \u062C.\u0645 / \u0632\u064A\u0627\u0631\u0629",
        },
        rating: i.rating,
        jobs: i.jobs,
        location: i.area,
        bio: i.line,
        photo: y$[(r + e.length) % y$.length],
        work: i.photos.map((t) => f$[t % f$.length]),
      })),
    ),
    al = [...St, ...O4],
    F$ = {};