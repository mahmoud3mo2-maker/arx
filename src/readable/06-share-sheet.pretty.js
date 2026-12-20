//! 06-share-sheet.js bytes=61251
var Br = ee(Ze()),
  Fl = ee(Vn());
var S1 = ee(Ze());
var Ee = ee(Ie());
function z4({ filled: e, error: n }) {
  return (0, Ee.jsx)("div", {
    className: "bn-pin-dots" + (n ? " is-error" : ""),
    "aria-hidden": "true",
    children: [0, 1, 2, 3].map((i) =>
      (0, Ee.jsx)(
        "span",
        { className: "bn-pin-dot" + (i < e ? " is-on" : "") },
        i,
      ),
    ),
  });
}
function ca({
  title: e,
  subtitle: n,
  onSubmit: i,
  onCancel: r,
  error: t,
  busy: s,
}) {
  let [o, U] = (0, Br.useState)("");
  function a(c) {
    if (s) return;
    let T = (o + c).slice(0, 4);
    (U(T), T.length === 4 && (i(T), U("")));
  }
  return (0, Ee.jsxs)("div", {
    className: "bn-pin-sheet",
    children: [
      (0, Ee.jsx)("h2", { className: "bn-pin-title", children: e }),
      n && (0, Ee.jsx)("p", { className: "bn-pin-sub", children: n }),
      (0, Ee.jsx)(z4, { filled: o.length, error: !!t }),
      t &&
        (0, Ee.jsx)("p", {
          className: "bn-pin-error",
          role: "alert",
          children: t,
        }),
      (0, Ee.jsxs)("div", {
        className: "bn-pin-pad",
        children: [
          ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((c) =>
            (0, Ee.jsx)(
              "button",
              {
                type: "button",
                className: "bn-pin-key",
                onClick: () => a(c),
                children: c,
              },
              c,
            ),
          ),
          (0, Ee.jsx)("button", {
            type: "button",
            className: "bn-pin-key is-ghost",
            onClick: () => U(""),
            children: "C",
          }),
          (0, Ee.jsx)("button", {
            type: "button",
            className: "bn-pin-key",
            onClick: () => a("0"),
            children: "0",
          }),
          (0, Ee.jsx)("button", {
            type: "button",
            className: "bn-pin-key is-ghost",
            onClick: () => U(o.slice(0, -1)),
            "aria-label": "backspace",
            children: (0, Ee.jsx)(f, { name: "back", size: 18 }),
          }),
        ],
      }),
      r &&
        (0, Ee.jsx)("button", {
          type: "button",
          className: "bn-ghost-btn bn-pin-cancel",
          onClick: r,
          children: "Cancel",
        }),
    ],
  });
}
function g1({ onUnlock: e, onForgot: n, mode: i }) {
  let [r, t] = (0, Br.useState)(""),
    [s, o] = (0, Br.useState)(!1);
  return (0, Fl.createPortal)(
    (0, Ee.jsxs)("div", {
      className: "bn-lock",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "App lock",
      children: [
        (0, Ee.jsxs)("div", {
          className: "bn-lock-brand",
          children: [
            (0, Ee.jsx)("span", { className: "bn-lock-mark", children: "Arx" }),
            (0, Ee.jsx)("span", {
              className: "bn-lock-sub",
              children:
                i === "live" ? "Your app is locked" : "Demo app is locked",
            }),
          ],
        }),
        (0, Ee.jsx)(ca, {
          title: "Enter your PIN",
          subtitle: "Four digits to open Arx",
          busy: s,
          error: r,
          onSubmit: async (U) => {
            (o(!0), t(""), (await e(U)) || t("That PIN is not right."), o(!1));
          },
        }),
        (0, Ee.jsxs)("button", {
          type: "button",
          className: "bn-lock-forgot",
          onClick: n,
          children: [
            "Forgot PIN? ",
            i === "live" ? "Sign out" : "Reset the demo",
          ],
        }),
      ],
    }),
    document.body,
  );
}
function D1() {
  let e = (0, S1.useContext)(qe),
    { t: n } = e,
    [i, r] = (0, Br.useState)("idle"),
    [t, s] = (0, Br.useState)(""),
    [o, U] = (0, Br.useState)(""),
    a = !!e.pinEnabled;
  return (0, Ee.jsxs)(Ee.Fragment, {
    children: [
      (0, Ee.jsxs)("button", {
        type: "button",
        className: "bn-set" + (a ? " is-on" : ""),
        onClick: () => {
          (U(""), r(a ? "verify" : "create"));
        },
        "aria-pressed": a,
        children: [
          (0, Ee.jsx)(f, { name: "shield", size: 18 }),
          (0, Ee.jsxs)("span", {
            className: "bn-set-label bn-set-label-col",
            children: [
              (0, Ee.jsx)("span", { children: n("appLock") }),
              (0, Ee.jsx)("span", {
                className: "bn-note",
                children: n(a ? "appLockOn" : "appLockOff"),
              }),
            ],
          }),
          (0, Ee.jsx)("span", {
            className: "bn-switch",
            "aria-hidden": "true",
            children: (0, Ee.jsx)("span", { className: "bn-knob" }),
          }),
        ],
      }),
      i !== "idle" &&
        (0, Fl.createPortal)(
          (0, Ee.jsx)("div", {
            className: "bn-modal-back",
            onClick: () => r("idle"),
            children: (0, Ee.jsxs)("div", {
              className: "bn-modal",
              onClick: (c) => c.stopPropagation(),
              children: [
                i === "create" &&
                  (0, Ee.jsx)(ca, {
                    title: n("setPin"),
                    subtitle: n("setPinHint"),
                    error: o,
                    onCancel: () => r("idle"),
                    onSubmit: (c) => {
                      (s(c), U(""), r("confirm"));
                    },
                  }),
                i === "confirm" &&
                  (0, Ee.jsx)(ca, {
                    title: n("confirmPin"),
                    error: o,
                    onCancel: () => r("idle"),
                    onSubmit: async (c) => {
                      if (c !== t) {
                        (U(n("pinMismatch")), s(""), r("create"));
                        return;
                      }
                      (await e.enablePin(c),
                        r("idle"),
                        e.setFlash(n("pinSet")));
                    },
                  }),
                i === "verify" &&
                  (0, Ee.jsx)(ca, {
                    title: n("enterCurrentPin"),
                    error: o,
                    onCancel: () => r("idle"),
                    onSubmit: async (c) => {
                      if (!(await e.checkPin(c))) {
                        U(n("pinWrong"));
                        return;
                      }
                      (await e.enablePin(null),
                        r("idle"),
                        e.setFlash(n("pinCleared")));
                    },
                  }),
              ],
            }),
          }),
          document.body,
        ),
    ],
  });
}
function ua(e) {
  return new Promise((n) => {
    try {
      let i = URL.createObjectURL(e),
        r = new Image();
      ((r.onload = () => {
        try {
          let t = Math.min(r.width || 240, r.height || 240),
            s = document.createElement("canvas");
          ((s.width = 240), (s.height = 240));
          let o = s.getContext("2d");
          if (!o) {
            n("");
            return;
          }
          (o.drawImage(
            r,
            (r.width - t) / 2,
            (r.height - t) / 2,
            t,
            t,
            0,
            0,
            240,
            240,
          ),
            n(s.toDataURL("image/jpeg", 0.82)));
        } catch {
          n("");
        }
        URL.revokeObjectURL(i);
      }),
        (r.onerror = () => {
          (URL.revokeObjectURL(i), n(""));
        }),
        (r.src = i));
    } catch {
      n("");
    }
  });
}
var Z4 = ["apartment", "villa", "engineer", "contractor", "worker"],
  x1 = [
    "#3f3f3f",
    "#4a4a4a",
    "#4f4f4f",
    "#5a5a5a",
    "#6a6a6a",
    "#2a2a2a",
    "#333333",
    "#242424",
  ];
function eo(e) {
  let n = 0;
  for (let i = 0; i < e.length; i++) n = (n + e.charCodeAt(i)) % 997;
  return x1[n % x1.length];
}
function bi(e) {
  let n = (e || "Arx").trim().split(/\s+/),
    i = n[0] ? n[0][0] : "A",
    r = n.length > 1 ? n[1][0] : "";
  return (i + r).toUpperCase();
}
function Vi(e) {
  return e ? (/^https?:\/\//i.test(e) ? e : _U(e)) : "";
}
function la(e) {
  let n = (e && (e.display_name || e.handle)) || "Arx member";
  return {
    id: (e && e.id) || "unknown",
    name: { en: n, ar: n },
    role: {
      en: (e && (e.role || e.city)) || "Arx member",
      ar:
        (e && (e.role || e.city)) ||
        "\u0639\u0636\u0648 \u0623\u0631\u0643\u0633",
    },
    verified: !!(e && e.is_verified),
    initials: { en: bi(n), ar: bi(n) },
    tint: eo((e && e.id) || n),
    photo: e && e.avatar_url ? Vi(e.avatar_url) : void 0,
  };
}
function Ci(e) {
  let n = new Date(e).getTime(),
    i = Math.max(0, Math.round((Date.now() - n) / 6e4));
  if (i < 1) return { en: "Just now", ar: "\u0627\u0644\u0622\u0646" };
  if (i < 60)
    return {
      en: i + " m",
      ar: "\u0642\u0628\u0644 " + i + " \u062F\u0642\u064A\u0642\u0629",
    };
  let r = Math.round(i / 60);
  if (r < 24)
    return {
      en: r + " h",
      ar: "\u0642\u0628\u0644 " + r + " \u0633\u0627\u0639\u0629",
    };
  let t = Math.round(r / 24);
  return t < 30
    ? { en: t + " d", ar: "\u0642\u0628\u0644 " + t + " \u064A\u0648\u0645" }
    : {
        en: new Date(e).toLocaleDateString("en-GB"),
        ar: new Date(e).toLocaleDateString("en-GB"),
      };
}
function pa(e, n, i) {
  let r = e.price ?? 0,
    t = Z4.includes(e.category || "") ? e.category : "apartment",
    s = [e.city, e.area].filter(Boolean),
    o = s.length === 2 && s[0] === s[1] ? s[0] : s.join(", "),
    U = [];
  (e.bedrooms &&
    U.push({
      en: e.bedrooms + " bedrooms",
      ar: e.bedrooms + " \u063A\u0631\u0641",
    }),
    e.size_sqm &&
      U.push({
        en: e.size_sqm + " m\xB2",
        ar: e.size_sqm + " \u0645\u062A\u0631",
      }));
  let a = {
    apartment: { en: "Apartment", ar: "\u0634\u0642\u0629" },
    villa: { en: "Villa", ar: "\u0641\u064A\u0644\u0627" },
    engineer: { en: "Engineer", ar: "\u0645\u0647\u0646\u062F\u0633" },
    contractor: { en: "Contractor", ar: "\u0645\u0642\u0627\u0648\u0644" },
    worker: { en: "Worker", ar: "\u0639\u0627\u0645\u0644" },
  };
  e.category && a[e.category] && U.push(a[e.category]);
  let _m = (e.description || "").match(/\[\[arx:([\s\S]*?)\]\]/),
    _d = null;
  if (_m) {
    try {
      _d = JSON.parse(_m[1]);
    } catch {}
  }
  let _x = (e.description || "").replace(/\[\[arx:[\s\S]*?\]\]/g, "").trim();
  return {
    id: e.id,
    kind: t,
    details: _d,
    photo: Vi(e.photos && e.photos[0]),
    photos: (e.photos || []).map((c) => Vi(c)).filter(Boolean),
    authorId: e.owner_id,
    title: { en: e.title, ar: e.title },
    price: {
      en: "EGP " + r.toLocaleString("en-US"),
      ar: r.toLocaleString("en-US") + " \u062C.\u0645",
    },
    location: { en: o || "Egypt", ar: o || "\u0645\u0635\u0631" },
    specs: U,
    body: { en: _x, ar: _x },
    time: Ci(e.created_at),
    likes: n,
    rating: (e.owner && e.owner.rating) || 0,
    reviews: 0,
    comments: i,
  };
}
function J1(e) {
  let n =
    (e.author && (e.author.display_name || e.author.handle)) || "Arx member";
  return {
    id: e.id,
    name: { en: n, ar: n },
    text: { en: e.body, ar: e.body },
    time: Ci(e.created_at),
  };
}
function w1(e, n, i, r) {
  let t = la(r),
    s = n.length ? n[n.length - 1] : null;
  return {
    id: e.id,
    postId: e.listing_id || "",
    otherId: r ? r.id : void 0,
    name: t.name,
    initials: t.initials,
    tint: t.tint,
    verified: t.verified,
    unread: n.filter((o) => o.sender_id !== i && !o.read_at).length,
    stamp: Ci(s ? s.created_at : e.created_at),
    messages: n.map((o) => ({
      id: o.id,
      from: o.sender_id === i ? "me" : "them",
      text: { en: o.body, ar: o.body },
      time: Ci(o.created_at),
      photo:
        o.attachment_type === "audio" || o.attachment_type === "post"
          ? void 0
          : o.attachment_url
            ? Ni(o.attachment_url)
            : void 0,
      story: o.attachment_type === "story",
      audio:
        o.attachment_type === "audio" && o.attachment_url
          ? o.attachment_url
          : void 0,
      post: o.attachment_type === "post" ? o.attachment_url : void 0,
    })),
  };
}
var $ = ee(Ie());
function K1() {
  let e = (0, Qe.useContext)(qe),
    {
      t: n,
      tr: i,
      myPosts: r,
      openPost: t,
      liked: s,
      chatCount: o,
      verified: U,
      theme: a,
      setTheme: c,
      lang: T,
      setLang: b,
      go: q,
      profilePhoto: F,
      resetDemo: Q,
      displayName: y,
      accountHandle: K,
      twoFA: d,
      setTwoFA: u,
      saved: p,
      posts: A,
    } = e,
    k = A.filter((O) => p[O.id]),
    I = Object.keys(s).filter((O) => s[O]).length,
    [R, h] = (0, Qe.useState)(!1),
    [M, j] = (0, Qe.useState)(0);
  (0, Qe.useEffect)(() => {
    if (e.mode !== "live") return;
    let O = !0;
    return (
      BU()
        .then((We) => {
          O && j(We.length);
        })
        .catch(() => {}),
      () => {
        O = !1;
      }
    );
  }, [e.mode]);
  let [E, V] = (0, Qe.useState)(!1),
    [Z, w] = (0, Qe.useState)(!1),
    [Y, re] = (0, Qe.useState)({
      display_name: "",
      specialty: "",
      bio: "",
      phone: "",
      city: "",
    }),
    de = (0, Qe.useRef)(null),
    fe = (0, Qe.useRef)(null);
  function S() {
    (re({
      display_name: (B && B.display_name) || "",
      specialty: (B && B.specialty) || "",
      bio: (B && B.bio) || "",
      phone: (B && B.phone) || "",
      city: (B && B.city) || "",
    }),
      V(!0));
  }
  async function N() {
    if (!Z) {
      w(!0);
      try {
        (await LU({
          display_name: Y.display_name.trim() || void 0,
          specialty: Y.specialty.trim(),
          bio: Y.bio.trim(),
          phone: Y.phone.trim(),
          city: Y.city.trim(),
        }),
          await e.reloadLive(),
          V(!1),
          e.setFlash(n("profileSaved")));
      } catch (O) {
        e.setFlash(le(O));
      }
      w(!1);
    }
  }
  async function ce(O, We) {
    if (O)
      try {
        let Fe = await Lr(O, We);
        (await LU(We === "avatar" ? { avatar_url: Fe } : { cover_url: Fe }),
          await e.reloadLive(),
          e.setFlash(n("profileSaved")));
      } catch (Fe) {
        e.setFlash(le(Fe));
      }
  }
  let J = e.mode === "live",
    B = e.liveProfile,
    H = J
      ? (B && (B.display_name || B.handle)) || "Arx member"
      : y || i(ol.name),
    ie = J ? !!(B && B.is_verified) : U,
    me = J
      ? [B && B.role, B && B.city].filter(Boolean).join(" \xB7 ") ||
        n("liveAccount")
      : K || n("demoAccount"),
    P = J ? (B && B.avatar_url ? Vi(B.avatar_url) : void 0) : (F ?? void 0);
  return (0, $.jsxs)("div", {
    className: "bn-screen bn-profile",
    children: [
      (0, $.jsxs)("div", {
        className:
          "bn-cover" +
          (J && B && B.cover_url ? " has-photo" : "") +
          (J ? " is-editable" : ""),
        onClick: J ? () => fe.current?.click() : void 0,
        role: J ? "button" : void 0,
        tabIndex: J ? 0 : void 0,
        "aria-label": J ? n("changeCover") : void 0,
        onKeyDown: J
          ? (O) => {
              (O.key === "Enter" || O.key === " ") &&
                (O.preventDefault(), fe.current?.click());
            }
          : void 0,
        children: [
          J && B && B.cover_url
            ? (0, $.jsx)("img", {
                className: "bn-cover-img",
                src: Vi(B.cover_url),
                alt: "",
              })
            : null,
        ],
      }),
      (0, $.jsx)("input", {
        ref: fe,
        type: "file",
        accept: "image/*",
        className: "bn-file",
        onChange: (O) => {
          (ce(O.target.files?.[0], "cover"), (O.currentTarget.value = ""));
        },
      }),
      (0, $.jsxs)("div", {
        className: "bn-profile-head",
        children: [
          J
            ? (0, $.jsx)("button", {
                type: "button",
                className: "bn-avatar-btn",
                onClick: () => de.current?.click(),
                "aria-label": n("changePhoto"),
                children: (0, $.jsx)(Zn, {
                  initials: i(ol.initials),
                  tint: "#3f3f3f",
                  size: 68,
                  ring: !0,
                  photo: P,
                }),
              })
            : (0, $.jsx)(Zn, {
                initials: i(ol.initials),
                tint: "#3f3f3f",
                size: 68,
                ring: !0,
                photo: P,
              }),
          (0, $.jsxs)("h1", {
            className: "bn-profile-name",
            children: [H, " ", ie && (0, $.jsx)(dn, { size: 17 })],
          }),
          (0, $.jsx)("p", { className: "bn-meta", children: me }),
          J && B && B.specialty
            ? (0, $.jsx)("p", {
                className: "bn-profile-specialty",
                children: B.specialty,
              })
            : null,
          J && B && B.bio
            ? (0, $.jsx)("p", { className: "bn-profile-bio", children: B.bio })
            : null,
          J &&
            B &&
            (0, $.jsxs)("div", {
              className: "bn-profile-meta-row",
              children: [
                (0, $.jsxs)("span", {
                  className: "bn-stars",
                  "aria-label": n("rating"),
                  children: [
                    [1, 2, 3, 4, 5].map((O) =>
                      (0, $.jsx)(
                        "span",
                        {
                          className:
                            "bn-star-i" +
                            (O <= Math.round(B.rating || 0) ? " is-on" : ""),
                          children: "\u2605",
                        },
                        O,
                      ),
                    ),
                    (0, $.jsx)("span", {
                      className: "bn-rating-num",
                      children: B.rating ? B.rating.toFixed(1) : n("noRating"),
                    }),
                  ],
                }),
                B.phone
                  ? (0, $.jsx)("a", {
                      className: "bn-phone-link",
                      href: "tel:" + B.phone.replace(/\s+/g, ""),
                      children: B.phone,
                    })
                  : null,
              ],
            }),
          J &&
            (0, $.jsxs)("div", {
              className: "bn-profile-actions",
              children: [
                (0, $.jsx)("button", {
                  type: "button",
                  className: "bn-mini-btn",
                  onClick: S,
                  children: n("editProfile"),
                }),
                (0, $.jsx)("input", {
                  ref: de,
                  type: "file",
                  accept: "image/*",
                  className: "bn-file",
                  onChange: (O) => {
                    (ce(O.target.files?.[0], "avatar"),
                      (O.currentTarget.value = ""));
                  },
                }),
              ],
            }),
          J &&
            E &&
            (0, $.jsxs)("div", {
              className: "bn-profile-form",
              children: [
                (0, $.jsxs)("label", {
                  className: "bn-field",
                  children: [
                    (0, $.jsx)("span", {
                      className: "bn-field-label",
                      children: n("nameLabel"),
                    }),
                    (0, $.jsx)("input", {
                      className: "bn-input",
                      value: Y.display_name,
                      onChange: (O) =>
                        re({ ...Y, display_name: O.target.value }),
                    }),
                  ],
                }),
                (0, $.jsxs)("label", {
                  className: "bn-field",
                  children: [
                    (0, $.jsx)("span", {
                      className: "bn-field-label",
                      children: n("specialtyLabel"),
                    }),
                    (0, $.jsx)("input", {
                      className: "bn-input",
                      value: Y.specialty,
                      onChange: (O) => re({ ...Y, specialty: O.target.value }),
                      placeholder: n("specialtyHint"),
                    }),
                  ],
                }),
                (0, $.jsxs)("label", {
                  className: "bn-field",
                  children: [
                    (0, $.jsx)("span", {
                      className: "bn-field-label",
                      children: n("phoneLabel"),
                    }),
                    (0, $.jsx)("input", {
                      className: "bn-input",
                      value: Y.phone,
                      onChange: (O) => re({ ...Y, phone: O.target.value }),
                      placeholder: "+20 10 2345 6789",
                      inputMode: "tel",
                    }),
                  ],
                }),
                (0, $.jsxs)("label", {
                  className: "bn-field",
                  children: [
                    (0, $.jsx)("span", {
                      className: "bn-field-label",
                      children: n("cityLabel"),
                    }),
                    (0, $.jsx)("input", {
                      className: "bn-input",
                      value: Y.city,
                      onChange: (O) => re({ ...Y, city: O.target.value }),
                      placeholder: n("locationHint"),
                    }),
                  ],
                }),
                (0, $.jsxs)("label", {
                  className: "bn-field",
                  children: [
                    (0, $.jsx)("span", {
                      className: "bn-field-label",
                      children: n("bioLabel"),
                    }),
                    (0, $.jsx)("textarea", {
                      className: "bn-input bn-textarea",
                      rows: 3,
                      value: Y.bio,
                      onChange: (O) => re({ ...Y, bio: O.target.value }),
                    }),
                  ],
                }),
                B &&
                  B.cover_url &&
                  (0, $.jsx)("button", {
                    type: "button",
                    className: "bn-cover-remove",
                    onClick: async () => {
                      try {
                        (await LU({ cover_url: null }),
                          await e.reloadLive(),
                          e.setFlash(n("coverRemoved")));
                      } catch (We) {
                        e.setFlash(le(We));
                      }
                    },
                    children: n("removeCover"),
                  }),
                (0, $.jsxs)("div", {
                  className: "bn-profile-form-actions",
                  children: [
                    (0, $.jsx)("button", {
                      type: "button",
                      className: "bn-primary-btn",
                      onClick: N,
                      disabled: Z,
                      children: n(Z ? "liveWorking" : "save"),
                    }),
                    (0, $.jsx)("button", {
                      type: "button",
                      className: "bn-ghost-btn",
                      onClick: () => V(!1),
                      children: n("cancel"),
                    }),
                  ],
                }),
              ],
            }),
          (0, $.jsxs)("div", {
            className: "bn-stats",
            children: [
              (0, $.jsxs)("div", {
                className: "bn-stat",
                children: [(0, $.jsx)("span", { children: n("followers") })],
              }),
              (0, $.jsxs)("div", {
                className: "bn-stat",
                children: [(0, $.jsx)("span", { children: n("following") })],
              }),
              (0, $.jsxs)("div", {
                className: "bn-stat",
                children: [
                  (0, $.jsx)("b", { children: r.length }),
                  (0, $.jsx)("span", {
                    children: n(
                      r.length >= 3 && r.length <= 10
                        ? "listingsPl"
                        : "listingsOne",
                    ),
                  }),
                ],
              }),
              (0, $.jsxs)("div", {
                className: "bn-stat",
                children: [(0, $.jsx)("span", { children: n("likedPosts") })],
              }),
              (0, $.jsxs)("div", {
                className: "bn-stat",
                children: [
                  (0, $.jsx)("b", { children: o }),
                  (0, $.jsx)("span", { children: n("chats") }),
                ],
              }),
            ],
          }),
        ],
      }),
      r.filter((O) => O.photo).length > 0 &&
        (0, $.jsxs)("div", {
          className: "bn-section",
          children: [
            (0, $.jsx)("h2", {
              className: "bn-section-title",
              children: n("myPhotos"),
            }),
            (0, $.jsx)("div", {
              className: "bn-photo-grid",
              children: r
                .filter((O) => O.photo)
                .slice(0, 9)
                .map((O) =>
                  (0, $.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "bn-photo-cell",
                      onClick: () => t(O.id),
                      "aria-label": i(O.title),
                      children: (0, $.jsx)("img", {
                        src: O.photo,
                        alt: "",
                        loading: "lazy",
                        decoding: "async",
                      }),
                    },
                    O.id,
                  ),
                ),
            }),
          ],
        }),
      (0, $.jsxs)("div", {
        className: "bn-section",
        children: [
          (0, $.jsx)("h2", {
            className: "bn-section-title",
            children: n("settings"),
          }),
          (0, $.jsxs)("div", {
            className: "bn-set-list",
            children: [
              (0, $.jsxs)("button", {
                type: "button",
                className: "bn-set" + (a === "dark" ? " is-on" : ""),
                onClick: () => c(a === "light" ? "dark" : "light"),
                "aria-pressed": a === "dark",
                children: [
                  (0, $.jsx)(f, {
                    name: a === "dark" ? "moon" : "sun",
                    size: 18,
                  }),
                  (0, $.jsx)("span", {
                    className: "bn-set-label",
                    children: n("darkMode"),
                  }),
                  (0, $.jsx)("span", {
                    className: "bn-switch",
                    "aria-hidden": "true",
                    children: (0, $.jsx)("span", { className: "bn-knob" }),
                  }),
                ],
              }),
              (0, $.jsxs)("button", {
                type: "button",
                className: "bn-set" + (T === "ar" ? " is-on" : ""),
                onClick: () => b(T === "en" ? "ar" : "en"),
                "aria-pressed": T === "ar",
                "aria-label": n("languageLabel"),
                children: [
                  (0, $.jsx)(f, { name: "compass", size: 18 }),
                  (0, $.jsx)("span", {
                    className: "bn-set-label",
                    children: n("languageRow"),
                  }),
                  (0, $.jsx)("span", {
                    className: "bn-set-value",
                    children: n("langName"),
                  }),
                  (0, $.jsx)("span", {
                    className: "bn-switch",
                    "aria-hidden": "true",
                    children: (0, $.jsx)("span", { className: "bn-knob" }),
                  }),
                ],
              }),
              (0, $.jsx)(D1, {}),
              (0, $.jsx)(A1, {}),
              (0, $.jsxs)("button", {
                type: "button",
                className: "bn-set",
                onClick: () => q(e.mode === "live" || ie ? "verify" : "signup"),
                children: [
                  (0, $.jsx)(f, { name: "shield", size: 18 }),
                  (0, $.jsx)("span", {
                    className: "bn-set-label",
                    children: n("verifiedStatus"),
                  }),
                  (0, $.jsx)("span", {
                    className: "bn-set-value" + (ie ? " is-ok" : ""),
                    children: n(ie ? "verifiedPro" : "notVerified"),
                  }),
                ],
              }),
              e.mode === "live"
                ? (0, $.jsxs)("div", {
                    className: "bn-set bn-set-static",
                    children: [
                      (0, $.jsx)(f, { name: "shield", size: 18 }),
                      (0, $.jsxs)("span", {
                        className: "bn-set-label bn-set-label-col",
                        children: [
                          (0, $.jsx)("span", { children: n("liveAccount") }),
                          (0, $.jsx)("span", {
                            className: "bn-note",
                            children: e.liveEmail || n("liveMode"),
                          }),
                        ],
                      }),
                      (0, $.jsx)("button", {
                        type: "button",
                        className: "bn-mini-btn",
                        onClick: () => {
                          e.signOutLive();
                        },
                        children: n("liveSignOut"),
                      }),
                    ],
                  })
                : (0, $.jsxs)("button", {
                    type: "button",
                    className: "bn-set",
                    onClick: () => q("signin"),
                    children: [
                      (0, $.jsx)(f, { name: "user", size: 18 }),
                      (0, $.jsxs)("span", {
                        className: "bn-set-label bn-set-label-col",
                        children: [
                          (0, $.jsx)("span", { children: n("liveSignIn") }),
                          (0, $.jsx)("span", {
                            className: "bn-note",
                            children: n("liveAccountHint"),
                          }),
                        ],
                      }),
                      (0, $.jsx)(f, { name: "chevron", size: 14 }),
                    ],
                  }),
              e.mode !== "live" &&
                (0, $.jsxs)("button", {
                  type: "button",
                  className: "bn-set",
                  onClick: () => q("signup"),
                  children: [
                    (0, $.jsx)(f, { name: "user", size: 18 }),
                    (0, $.jsxs)("span", {
                      className: "bn-set-label bn-set-label-col",
                      children: [
                        (0, $.jsx)("span", { children: n("signUp") }),
                        (0, $.jsx)("span", {
                          className: "bn-note",
                          children: n("signUpHint"),
                        }),
                      ],
                    }),
                    (0, $.jsx)(f, { name: "chevron", size: 14 }),
                  ],
                }),
              (0, $.jsxs)("button", {
                type: "button",
                className: "bn-set",
                onClick: () => q("admin"),
                children: [
                  (0, $.jsx)(f, { name: "shield", size: 18 }),
                  (0, $.jsxs)("span", {
                    className: "bn-set-label bn-set-label-col",
                    children: [
                      (0, $.jsx)("span", { children: n("admin") }),
                      (0, $.jsx)("span", {
                        className: "bn-note",
                        children: n("adminHint"),
                      }),
                    ],
                  }),
                  (0, $.jsx)(f, { name: "chevron", size: 14 }),
                ],
              }),
              (0, $.jsxs)("div", {
                className: "bn-set bn-set-static is-off",
                "aria-disabled": "true",
                children: [
                  (0, $.jsx)(f, { name: "shield", size: 18 }),
                  (0, $.jsxs)("span", {
                    className: "bn-set-label bn-set-label-col",
                    children: [
                      (0, $.jsx)("span", { children: n("twoFA") }),
                      (0, $.jsx)("span", {
                        className: "bn-note",
                        children: n("twoFAUnavailable"),
                      }),
                    ],
                  }),
                  (0, $.jsx)("span", {
                    className: "bn-set-value",
                    children: n("notInPrototype"),
                  }),
                ],
              }),
              e.mode !== "live" &&
                (0, $.jsxs)("button", {
                  type: "button",
                  className: "bn-set bn-set-danger" + (R ? " is-armed" : ""),
                  onClick: () => {
                    R
                      ? (h(!1), Q())
                      : (h(!0), window.setTimeout(() => h(!1), 5e3));
                  },
                  children: [
                    (0, $.jsx)(f, { name: "close", size: 18 }),
                    (0, $.jsxs)("span", {
                      className: "bn-set-label bn-set-label-col",
                      children: [
                        (0, $.jsx)("span", {
                          children: n(R ? "resetConfirm" : "resetData"),
                        }),
                        (0, $.jsx)("span", {
                          className: "bn-note",
                          children: n("resetHint"),
                        }),
                      ],
                    }),
                    (0, $.jsx)(f, { name: "chevron", size: 14 }),
                  ],
                }),
            ],
          }),
        ],
      }),
      (0, $.jsxs)("div", {
        className: "bn-section",
        children: [
          (0, $.jsx)("h2", {
            className: "bn-section-title",
            children: n("savedSection"),
          }),
          k.length === 0 &&
            (0, $.jsx)("p", { className: "bn-empty", children: n("noSaved") }),
          (0, $.jsx)("ul", {
            className: "bn-result-list",
            children: k.map((O) =>
              (0, $.jsx)(
                "li",
                {
                  children: (0, $.jsxs)("button", {
                    type: "button",
                    className: "bn-result",
                    onClick: () => t(O.id),
                    children: [
                      (0, $.jsx)("img", {
                        className: "bn-result-photo",
                        src: O.photo,
                        alt: "",
                      }),
                      (0, $.jsxs)("span", {
                        className: "bn-result-body",
                        children: [
                          (0, $.jsx)("span", {
                            className: "bn-result-price",
                            children: i(O.price),
                          }),
                          (0, $.jsx)("span", {
                            className: "bn-result-title",
                            children: i(O.title),
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                O.id,
              ),
            ),
          }),
        ],
      }),
      (0, $.jsxs)("div", {
        className: "bn-section",
        children: [
          (0, $.jsx)("h2", {
            className: "bn-section-title",
            children: n("myPosts"),
          }),
          r.length === 0 &&
            (0, $.jsx)("p", { className: "bn-empty", children: n("noPosts") }),
          (0, $.jsx)("ul", {
            className: "bn-result-list",
            children: r.map((O) =>
              (0, $.jsx)(
                "li",
                {
                  children: (0, $.jsxs)("button", {
                    type: "button",
                    className: "bn-result",
                    onClick: () => t(O.id),
                    children: [
                      (0, $.jsx)("img", {
                        className: "bn-result-photo",
                        src: O.photo,
                        alt: "",
                      }),
                      (0, $.jsxs)("span", {
                        className: "bn-result-body",
                        children: [
                          (0, $.jsx)("span", {
                            className: "bn-result-price",
                            children: i(O.price),
                          }),
                          (0, $.jsx)("span", {
                            className: "bn-result-title",
                            children: i(O.title),
                          }),
                          (0, $.jsxs)("span", {
                            className: "bn-result-loc",
                            children: [
                              (0, $.jsx)(f, { name: "pin", size: 12 }),
                              i(O.location),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                O.id,
              ),
            ),
          }),
        ],
      }),
      (0, $.jsxs)("div", {
        className: "bn-section bn-about",
        children: [
          (0, $.jsx)("h2", {
            className: "bn-section-title",
            children: n("about"),
          }),
          (0, $.jsx)("p", {
            className: "bn-about-body",
            children: n("aboutBody"),
          }),
          (0, $.jsx)("p", {
            className: "bn-note",
            children: n("aboutStorage"),
          }),
          (0, $.jsx)("p", { className: "bn-note", children: n("aboutPhotos") }),
        ],
      }),
    ],
  });
}
var da = ["idStep", "selfieStep", "photoStep"];
function P1({ onDone: e, onBack: n }) {
  let i = (0, Qe.useContext)(qe),
    { t: r } = i,
    [t, s] = (0, Qe.useState)(0),
    [o, U] = (0, Qe.useState)([null, null, null]),
    [a, c] = (0, Qe.useState)([null, null, null]),
    T = (0, Qe.useRef)(null),
    b = (0, Qe.useRef)(null),
    q = (0, Qe.useRef)([null, null, null]),
    [F, Q] = (0, Qe.useState)(!1),
    [y, K] = (0, Qe.useState)("");
  function d(A, k) {
    if (!k) return;
    q.current[A] = k;
    let I = [...o];
    ((I[A] = k.name), U(I), A === da.length - 1 && (b.current = k));
    let R = [...a];
    try {
      R[A] = URL.createObjectURL(k);
    } catch {
      R[A] = null;
    }
    c(R);
  }
  let u = o.every((A) => !!A);
  async function p() {
    let A,
      k = b.current;
    if (k) {
      let I = await ua(k);
      I && (A = I);
    }
    if (i.mode === "live") {
      let I = q.current[0];
      if (!I) {
        K(r("needFields"));
        return;
      }
      (Q(!0), K(""));
      try {
        (await i.submitKyc("national_id", I),
          e(A),
          i.setFlash(r("liveKycSent")));
      } catch (R) {
        K(le(R));
      }
      Q(!1);
      return;
    }
    e(A);
  }
  return (0, $.jsxs)("div", {
    className: "bn-screen bn-verify",
    children: [
      (0, $.jsxs)("div", {
        className: "bn-screen-head",
        children: [
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-icon-btn bn-flip",
            onClick: n,
            "aria-label": r("back"),
            children: (0, $.jsx)(f, { name: "back", size: 20 }),
          }),
          (0, $.jsx)("h1", {
            className: "bn-screen-title",
            children: r("verifyTitle"),
          }),
        ],
      }),
      i.mode === "live" &&
        (0, $.jsxs)("p", {
          className: "bn-warn-box",
          role: "note",
          children: [
            (0, $.jsx)(f, { name: "shield", size: 15 }),
            (0, $.jsx)("span", { children: r("kycProtoWarn") }),
          ],
        }),
      (0, $.jsx)("p", {
        className: "bn-auth-note" + (i.mode === "live" ? "" : " is-warn"),
        children: i.mode === "live" ? r("liveKycNote") : r("demoNoUpload"),
      }),
      (0, $.jsx)("div", {
        className: "bn-steps",
        children: da.map((A, k) =>
          (0, $.jsxs)(
            "div",
            {
              className:
                "bn-step" +
                (k === t ? " is-active" : "") +
                (o[k] ? " is-done" : ""),
              children: [
                (0, $.jsxs)("div", {
                  className: "bn-step-top",
                  children: [
                    (0, $.jsx)("span", {
                      className: "bn-step-num",
                      children: k + 1,
                    }),
                    (0, $.jsx)("span", {
                      className: "bn-step-name",
                      children: r(A),
                    }),
                    o[k] && (0, $.jsx)(f, { name: "check", size: 16 }),
                  ],
                }),
                k === t &&
                  (0, $.jsxs)("div", {
                    className: "bn-step-body",
                    children: [
                      a[k] &&
                        (0, $.jsx)("img", {
                          className: "bn-step-preview",
                          src: a[k],
                          alt: "",
                        }),
                      o[k] &&
                        (0, $.jsxs)("p", {
                          className: "bn-note",
                          children: [r("chosenFile"), ": ", o[k]],
                        }),
                      (0, $.jsxs)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => T.current?.click(),
                        children: [
                          (0, $.jsx)(f, { name: "camera", size: 15 }),
                          (0, $.jsx)("span", {
                            children: r(k === 1 ? "takePhoto" : "uploadPhoto"),
                          }),
                        ],
                      }),
                      k < da.length - 1 &&
                        (0, $.jsx)("button", {
                          type: "button",
                          className: "bn-mini-btn is-primary",
                          onClick: () => s(k + 1),
                          disabled: !o[k],
                          children: r("continue"),
                        }),
                    ],
                  }),
              ],
            },
            A,
          ),
        ),
      }),
      (0, $.jsx)("input", {
        ref: T,
        type: "file",
        accept: "image/*",
        className: "bn-file",
        onChange: (A) => d(t, A.target.files?.[0]),
        "aria-label": r(da[t]),
      }),
      y && (0, $.jsx)("p", { className: "bn-error", children: y }),
      (0, $.jsx)("button", {
        type: "button",
        className: "bn-primary-btn bn-shimmer",
        onClick: p,
        disabled: !u || F,
        children: r(F ? "liveUploading" : "finish"),
      }),
      i.mode !== "live" &&
        (0, $.jsx)("p", {
          className: "bn-note bn-center",
          children: r("demoNoUpload"),
        }),
    ],
  });
}
function kl({ storyId: e, onClose: n }) {
  let i = (0, Qe.useContext)(qe),
    { t: r, tr: t } = i,
    [s, o] = (0, Qe.useState)(0),
    [U, a] = (0, Qe.useState)(!1),
    [c, T] = (0, Qe.useState)(!1),
    [b, q] = (0, Qe.useState)(""),
    [F, Q] = (0, Qe.useState)(!1),
    [y, K] = (0, Qe.useState)(!1),
    d = (0, Qe.useRef)(null),
    u = (0, Qe.useMemo)(() => {
      let w = [],
        Y = {};
      for (let re of gt) {
        let de = re.name.en;
        (Y[de] || ((Y[de] = []), w.push(de)), Y[de].push(re));
      }
      return w.map((re) => ({
        name: Y[re][0].name,
        tint: Y[re][0].tint,
        frames: Y[re],
      }));
    }, []),
    p = Math.max(
      0,
      u.findIndex((w) => w.frames.some((Y) => Y.id === e)),
    ),
    [A, k] = (0, Qe.useState)(p),
    [I, R] = (0, Qe.useState)(() => {
      let w = u[p] ? u[p].frames.findIndex((Y) => Y.id === e) : 0;
      return w < 0 ? 0 : w;
    }),
    h = u[A],
    M = h.frames[I];
  (0, Qe.useEffect)(() => {
    o(0);
  }, [A, I]);
  let j = () => {
      I < h.frames.length - 1
        ? R(I + 1)
        : A < u.length - 1
          ? (k(A + 1), R(0))
          : n();
    },
    E = () => {
      I > 0 ? R(I - 1) : A > 0 && (k(A - 1), R(u[A - 1].frames.length - 1));
    };
  (0, Qe.useEffect)(() => {
    if (U) return;
    let w = window.setInterval(() => {
      o((Y) => (Y >= 100 ? (j(), 0) : Y + 1.2));
    }, 60);
    return () => window.clearInterval(w);
  }, [A, I, U]);
  function V(w) {
    (q(w), window.setTimeout(() => q(""), 1900));
  }
  async function Z() {
    let w =
      location.origin +
      location.pathname +
      "#story=" +
      encodeURIComponent(M.id);
    try {
      (await navigator.clipboard.writeText(w), V(r("storyCopied")));
    } catch {
      V(w);
    }
    Q(!1);
  }
  return (0, $.jsxs)("div", {
    className: "bn-story-view",
    role: "dialog",
    "aria-modal": "true",
    onTouchStart: (w) => {
      let Y = w.touches[0];
      d.current = { x: Y.clientX, y: Y.clientY };
    },
    onTouchEnd: (w) => {
      let Y = d.current;
      if (((d.current = null), !Y)) return;
      let re = w.changedTouches[0],
        de = re.clientX - Y.x,
        fe = re.clientY - Y.y;
      Math.abs(de) < 45 ||
        Math.abs(fe) > Math.abs(de) ||
        (de < 0
          ? A < u.length - 1
            ? (k(A + 1), R(0))
            : n()
          : A > 0 && (k(A - 1), R(0)));
    },
    children: [
      (0, $.jsx)("div", {
        className: "bn-story-bars" + (U ? " is-paused" : ""),
        children: h.frames.map((w, Y) =>
          (0, $.jsx)(
            "span",
            {
              className: "bn-story-bar",
              children: (0, $.jsx)("span", {
                style: {
                  transform:
                    "scaleX(" +
                    (Y < I ? 1 : Y === I ? Math.min(1, s / 100) : 0) +
                    ")",
                },
              }),
            },
            w.id,
          ),
        ),
      }),
      (0, $.jsxs)("div", {
        className: "bn-story-top",
        children: [
          (0, $.jsx)("span", {
            className: "bn-tap",
            role: "button",
            tabIndex: 0,
            onClick: () => {
              (n(),
                i.openUser({
                  type: "demo",
                  name: h.name,
                  photo: M.photo,
                  tint: h.tint,
                }));
            },
            children: (0, $.jsx)(Zn, {
              initials: t(h.name).slice(0, 2),
              tint: h.tint,
              size: 34,
            }),
          }),
          (0, $.jsxs)("span", {
            className: "bn-story-who bn-tap",
            role: "button",
            tabIndex: 0,
            onClick: () => {
              (n(),
                i.openUser({
                  type: "demo",
                  name: h.name,
                  photo: M.photo,
                  tint: h.tint,
                }));
            },
            children: [
              (0, $.jsx)("b", { children: t(h.name) }),
              (0, $.jsx)("span", { children: t(M.time) }),
            ],
          }),
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-story-icon",
            onClick: () => a((w) => !w),
            "aria-label": r(U ? "storyPlay" : "storyPause"),
            children: (0, $.jsx)(f, { name: U ? "play" : "pause", size: 16 }),
          }),
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-story-icon",
            onClick: () => Q(!0),
            "aria-label": r("storyMore"),
            children: (0, $.jsx)(f, { name: "more", size: 18 }),
          }),
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-story-icon",
            onClick: n,
            "aria-label": r("close"),
            children: (0, $.jsx)(f, { name: "close", size: 17 }),
          }),
        ],
      }),
      (0, $.jsxs)("div", {
        className: "bn-story-media",
        children: [
          (0, $.jsx)(
            "img",
            { className: "bn-story-img bn-story-frame", src: M.photo, alt: "" },
            M.id,
          ),
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-story-nav is-prev",
            onClick: E,
            "aria-label": r("back"),
          }),
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-story-nav is-next",
            onClick: j,
            "aria-label": r("continue"),
          }),
          U &&
            (0, $.jsx)("span", {
              className: "bn-story-paused",
              "aria-hidden": "true",
              children: (0, $.jsx)(f, { name: "play", size: 38 }),
            }),
          !!M.caption &&
            (0, $.jsx)("p", {
              className: "bn-story-caption is-over",
              children: t(M.caption),
            }),
        ],
      }),
      (0, $.jsxs)("div", {
        className: "bn-story-reply is-off",
        children: [
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-input bn-reply-off",
            onClick: () => {
              (n(), i.go("signin"));
            },
            children: r("signInToReply"),
          }),
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-story-heart",
            onClick: () => {
              (n(), i.go("signin"));
            },
            "aria-label": r("storyLike"),
            children: (0, $.jsx)(f, { name: "heart", size: 22 }),
          }),
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-story-plane",
            onClick: () => {
              window.arxShare && window.arxShare(M.photo, "story");
            },
            "aria-label": r("storyShare"),
            children: (0, $.jsx)(f, { name: "send", size: 20 }),
          }),
        ],
      }),
      b && (0, $.jsx)("span", { className: "bn-story-sent", children: b }),
      y &&
        (0, $.jsx)(Li, {
          target: { type: "profile", id: M.id, label: t(h.name) },
          onClose: () => K(!1),
        }),
      F &&
        (0, Y1.createPortal)(
          (0, $.jsx)("div", {
            className: "bn-modal-back is-over-story",
            onClick: () => Q(!1),
            children: (0, $.jsxs)("div", {
              className: "bn-sheet bn-glass",
              onClick: (w) => w.stopPropagation(),
              role: "dialog",
              "aria-modal": "true",
              children: [
                (0, $.jsxs)("header", {
                  className: "bn-report-head",
                  children: [
                    (0, $.jsx)("h2", { children: r("storyShare") }),
                    (0, $.jsx)("button", {
                      type: "button",
                      className: "bn-icon-btn",
                      onClick: () => Q(!1),
                      "aria-label": r("close"),
                      children: (0, $.jsx)(f, { name: "close", size: 18 }),
                    }),
                  ],
                }),
                (0, $.jsx)("p", {
                  className: "bn-note",
                  children: r("demoStoryOff"),
                }),
                (0, $.jsxs)("div", {
                  className: "bn-report-actions is-col",
                  children: [
                    (0, $.jsx)("button", {
                      type: "button",
                      className: "bn-ghost-btn",
                      onClick: () => void Z(),
                      children: r("copyLink"),
                    }),
                    (0, $.jsx)("button", {
                      type: "button",
                      className: "bn-ghost-btn",
                      onClick: () => {
                        (Q(!1), K(!0));
                      },
                      children: r("report"),
                    }),
                  ],
                }),
              ],
            }),
          }),
          document.body,
        ),
    ],
  });
}
function z1({ post: e, onBack: n }) {
  let i = (0, Qe.useContext)(qe),
    { t: r, tr: t } = i;
  return (0, $.jsxs)("div", {
    className: "bn-screen",
    children: [
      (0, $.jsxs)("div", {
        className: "bn-screen-head",
        children: [
          (0, $.jsx)("button", {
            type: "button",
            className: "bn-icon-btn bn-flip",
            onClick: n,
            "aria-label": r("back"),
            children: (0, $.jsx)(f, { name: "back", size: 20 }),
          }),
          (0, $.jsx)("h1", {
            className: "bn-screen-title",
            children: r("listingDetails"),
          }),
        ],
      }),
      (0, $.jsx)("div", {
        className: "bn-detail-photo",
        children: (0, $.jsx)(hl, {
          photos: (e.photos && e.photos.length ? e.photos : [e.photo]).filter(
            Boolean,
          ),
          alt: t(e.title),
        }),
      }),
      (0, $.jsx)(oa, { post: e, bare: !0 }),
      (0, $.jsxs)("div", {
        className: "bn-detail-body",
        children: [
          (0, $.jsx)("span", {
            className: "bn-price bn-price-lg",
            children: t(e.price),
          }),
          (0, $.jsx)("h2", {
            className: "bn-detail-title",
            children: t(e.title),
          }),
          (0, $.jsxs)("div", {
            className: "bn-loc",
            children: [
              (0, $.jsx)(f, { name: "pin", size: 14 }),
              (0, $.jsx)("span", { children: t(e.location) }),
            ],
          }),
          (0, $.jsx)("ul", {
            className: "bn-specs",
            children: e.specs.map((s, o) =>
              (0, $.jsx)("li", { children: t(s) }, o),
            ),
          }),
          e.details &&
            (0, $.jsxs)("div", {
              className: "bn-facts",
              children: [
                (0, $.jsx)("h3", {
                  className: "bn-facts-title",
                  children: r("detailsTitle"),
                }),
                (0, $.jsxs)("div", {
                  className: "bn-fact-grid",
                  children: [
                    e.details.finishing
                      ? (0, $.jsxs)("div", {
                          className: "bn-fact",
                          children: [
                            (0, $.jsx)("span", {
                              children: r("finishingLabel"),
                            }),
                            (0, $.jsx)("b", {
                              children: r(e.details.finishing),
                            }),
                          ],
                        })
                      : null,
                    e.details.payment
                      ? (0, $.jsxs)("div", {
                          className: "bn-fact",
                          children: [
                            (0, $.jsx)("span", { children: r("paymentLabel") }),
                            (0, $.jsx)("b", { children: r(e.details.payment) }),
                          ],
                        })
                      : null,
                    e.details.down
                      ? (0, $.jsxs)("div", {
                          className: "bn-fact",
                          children: [
                            (0, $.jsx)("span", { children: r("downLabel") }),
                            (0, $.jsx)("b", {
                              children:
                                Number(e.details.down).toLocaleString("en-US") +
                                " EGP",
                            }),
                          ],
                        })
                      : null,
                    e.details.floor !== null && e.details.floor !== void 0
                      ? (0, $.jsxs)("div", {
                          className: "bn-fact",
                          children: [
                            (0, $.jsx)("span", { children: r("floorLabel") }),
                            (0, $.jsx)("b", {
                              children:
                                e.details.floor === 0
                                  ? r("groundFloor")
                                  : String(e.details.floor),
                            }),
                          ],
                        })
                      : null,
                    e.details.negotiable
                      ? (0, $.jsxs)("div", {
                          className: "bn-fact",
                          children: [
                            (0, $.jsx)("span", {
                              children: r("negotiableLabel"),
                            }),
                            (0, $.jsx)("b", { children: r("yes") }),
                          ],
                        })
                      : null,
                  ],
                }),
                e.details.features && e.details.features.length
                  ? (0, $.jsxs)("div", {
                      className: "bn-fact-block",
                      children: [
                        (0, $.jsx)("span", {
                          className: "bn-field-label",
                          children: r("featuresLabel"),
                        }),
                        (0, $.jsx)("div", {
                          className: "bn-chip-row",
                          children: e.details.features.map((o) =>
                            (0, $.jsx)(
                              "span",
                              {
                                className: "bn-chip is-static",
                                children: r(o),
                              },
                              o,
                            ),
                          ),
                        }),
                      ],
                    })
                  : null,
                e.details.nearby && e.details.nearby.length
                  ? (0, $.jsxs)("div", {
                      className: "bn-fact-block",
                      children: [
                        (0, $.jsx)("span", {
                          className: "bn-field-label",
                          children: r("nearbyLabel"),
                        }),
                        (0, $.jsx)("div", {
                          className: "bn-chip-row",
                          children: e.details.nearby.map((o) =>
                            (0, $.jsx)(
                              "span",
                              {
                                className: "bn-chip is-static",
                                children: r(o),
                              },
                              o,
                            ),
                          ),
                        }),
                      ],
                    })
                  : null,
              ],
            }),
          (0, $.jsx)("p", { className: "bn-detail-text", children: t(e.body) }),
        ],
      }),
    ],
  });
}
var Te = ee(Ze()),
  Ol = ee(Vn());
var Z1 = "./assets/posted-1-HZE4NRRY.mp4";
var v1 = "./assets/posted-2-NUMYOQZ5.mp4";
var X1 = "./assets/posted-3-CK7WZYJR.mp4";
var M1 = "./assets/posted-1-GVLJE47Q.jpg";
var N1 = "./assets/posted-2-MJVU7EM5.jpg";
var L1 = "./assets/posted-3-AVY744RS.jpg";
var B1 = "./assets/clip-1-XDYDLSEK.mp4";
var C1 = "./assets/clip-1-6YDFGYYW.jpg";
var _1 = "./assets/clip-2-DTEXMU4Y.mp4";
var eq = "./assets/clip-2-2RP2XUZI.jpg";
var nq = "./assets/clip-3-3E4BLP22.mp4";
var iq = "./assets/clip-3-6XKUYBRE.jpg";
var rq = "./assets/clip-4-NSADIPJ7.mp4";
var tq = "./assets/clip-4-2ZB6I4OA.jpg";
var sq = "./assets/clip-5-WSAEKVSX.mp4";
var oq = "./assets/clip-5-FGT7GFQV.jpg";
var Uq = "./assets/clip-6-OSSKUVI2.mp4";
var aq = "./assets/clip-6-74OGGKB2.jpg";
var cq = "./assets/clip-7-LOEE65E3.mp4";
var uq = "./assets/clip-7-4IOYHXRY.jpg";
var lq = "./assets/clip-8-MTLO6QR7.mp4";
var pq = "./assets/clip-8-MVK4QLN4.jpg";
var no = [
  {
    id: "clip-1",
    src: B1,
    poster: C1,
    authorId: "a8",
    name: {
      en: "Mostafa El-Sayed",
      ar: "\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0633\u064A\u062F",
    },
    initials: { en: "MS", ar: "\u0645 \u0633" },
    tint: "#242424",
    verified: !0,
    caption: {
      en: "Drilling into a brick wall next to an exposed pipe: how a renovation starts on a 1970s flat.",
      ar: "\u062A\u062E\u0631\u064A\u0645 \u062D\u064A\u0637\u0629 \u0637\u0648\u0628 \u0623\u062D\u0645\u0631 \u062C\u0646\u0628 \u0645\u0648\u0627\u0633\u064A\u0631 \u0645\u0643\u0634\u0648\u0641\u0629: \u0623\u0648\u0644 \u062E\u0637\u0648\u0629 \u0641\u064A \u062A\u062C\u062F\u064A\u062F \u0634\u0642\u0629 \u0645\u0646 \u0627\u0644\u0633\u0628\u0639\u064A\u0646\u0627\u062A.",
    },
    place: { en: "Maadi", ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A" },
    price: {
      en: "EGP 6,500 / m\xB2",
      ar: "6,500 \u062C.\u0645 / \u0645\u062A\u0631",
    },
    likes: 0,
    comments: [],
  },
  {
    id: "clip-2",
    src: _1,
    poster: eq,
    authorId: "a7",
    name: {
      en: "El-Banna Contracting",
      ar: "\u0627\u0644\u0628\u0646\u0627 \u0644\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
    },
    initials: { en: "EB", ar: "\u0628 \u0645" },
    tint: "#4f4f4f",
    verified: !0,
    caption: {
      en: "Roofer on a tiled roof, shot from above. Tile work in progress on a villa in Sheikh Zayed.",
      ar: "\u0645\u0628\u0644\u0637 \u0639\u0644\u0649 \u0633\u0642\u0641 \u0642\u0631\u0645\u064A\u062F\u060C \u062A\u0635\u0648\u064A\u0631 \u0645\u0646 \u0641\u0648\u0642. \u0634\u063A\u0644 \u0627\u0644\u0642\u0631\u0645\u064A\u062F \u0634\u063A\u0627\u0644 \u0641\u064A \u0641\u064A\u0644\u0627 \u0628\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F.",
    },
    place: {
      en: "Sheikh Zayed",
      ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
    },
    price: {
      en: "from EGP 8,500,000",
      ar: "\u064A\u0628\u062F\u0623 \u0645\u0646 8,500,000 \u062C.\u0645",
    },
    likes: 0,
    comments: [],
  },
  {
    id: "clip-3",
    src: nq,
    poster: iq,
    authorId: "a3",
    name: {
      en: "Tarek Mansour",
      ar: "\u0637\u0627\u0631\u0642 \u0645\u0646\u0635\u0648\u0631",
    },
    initials: { en: "TM", ar: "\u0637 \u0645" },
    tint: "#5a5a5a",
    verified: !0,
    caption: {
      en: "Furnished flat opening onto a balcony with a sea view. This is the listing shot, not a render.",
      ar: "\u0634\u0642\u0629 \u0645\u0641\u0631\u0648\u0634\u0629 \u0628\u062A\u0641\u062A\u062D \u0639\u0644\u0649 \u0628\u0644\u0643\u0648\u0646\u0629 \u0628\u0641\u064A\u0648 \u0628\u062D\u0631. \u062F\u064A \u0635\u0648\u0631\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0646\u0641\u0633\u0647\u0627\u060C \u0645\u0634 \u0631\u0646\u062F\u0631.",
    },
    place: {
      en: "Ain Sokhna",
      ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629",
    },
    price: { en: "EGP 3,200,000", ar: "3,200,000 \u062C.\u0645" },
    likes: 0,
    comments: [],
  },
  {
    id: "clip-4",
    src: rq,
    poster: tq,
    authorId: "a10",
    name: {
      en: "Hassan Abdel Rahman",
      ar: "\u062D\u0633\u0646 \u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646",
    },
    initials: { en: "HA", ar: "\u062D \u0639" },
    tint: "#6a6a6a",
    verified: !0,
    caption: {
      en: "Two carpenters at the saw bench cutting door frames for a flat in 6th of October.",
      ar: "\u0646\u062C\u0627\u0631\u064A\u0646 \u0639\u0644\u0649 \u0645\u0646\u0634\u0627\u0631 \u0627\u0644\u062E\u0634\u0628 \u0628\u064A\u0642\u0635\u0648\u0627 \u062D\u0644\u0648\u0642 \u0623\u0628\u0648\u0627\u0628 \u0644\u0634\u0642\u0629 \u0641\u064A 6 \u0623\u0643\u062A\u0648\u0628\u0631.",
    },
    place: {
      en: "6th of October",
      ar: "6 \u0623\u0643\u062A\u0648\u0628\u0631",
    },
    price: {
      en: "EGP 1,800 / m",
      ar: "1,800 \u062C.\u0645 / \u0645\u062A\u0631",
    },
    likes: 0,
    comments: [],
  },
  {
    id: "clip-5",
    src: sq,
    poster: oq,
    authorId: "a10",
    name: {
      en: "Hassan Abdel Rahman",
      ar: "\u062D\u0633\u0646 \u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646",
    },
    initials: { en: "HA", ar: "\u062D \u0639" },
    tint: "#6a6a6a",
    verified: !0,
    caption: {
      en: "Cutting timber frames to size. Every frame on this job is measured on site first.",
      ar: "\u0642\u0635 \u0627\u0644\u062D\u0644\u0648\u0642 \u0627\u0644\u062E\u0634\u0628 \u0639\u0644\u0649 \u0627\u0644\u0645\u0642\u0627\u0633. \u0643\u0644 \u062D\u0644\u0642 \u0641\u064A \u0627\u0644\u0634\u063A\u0644 \u062F\u0647 \u0628\u064A\u062A\u0642\u0627\u0633 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636 \u0627\u0644\u0623\u0648\u0644.",
    },
    place: {
      en: "6th of October",
      ar: "6 \u0623\u0643\u062A\u0648\u0628\u0631",
    },
    price: {
      en: "EGP 1,800 / m",
      ar: "1,800 \u062C.\u0645 / \u0645\u062A\u0631",
    },
    likes: 0,
    comments: [],
  },
  {
    id: "clip-6",
    src: Uq,
    poster: aq,
    authorId: "a8",
    name: {
      en: "Mostafa El-Sayed",
      ar: "\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0633\u064A\u062F",
    },
    initials: { en: "MS", ar: "\u0645 \u0633" },
    tint: "#242424",
    verified: !0,
    caption: {
      en: "A worker on ropes drilling the facade of a building, floor by floor.",
      ar: "\u0639\u0627\u0645\u0644 \u0639\u0644\u0649 \u062D\u0628\u0627\u0644 \u0628\u064A\u062E\u0631\u0651\u0645 \u0648\u0627\u062C\u0647\u0629 \u0627\u0644\u0639\u0645\u0627\u0631\u0629\u060C \u062F\u0648\u0631 \u0648\u0631\u0627 \u062F\u0648\u0631.",
    },
    place: {
      en: "Nasr City",
      ar: "\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631",
    },
    price: { en: "EGP 240 / m", ar: "240 \u062C.\u0645 / \u0645\u062A\u0631" },
    likes: 0,
    comments: [],
  },
  {
    id: "clip-7",
    src: cq,
    poster: uq,
    authorId: "a7",
    name: {
      en: "El-Banna Contracting",
      ar: "\u0627\u0644\u0628\u0646\u0627 \u0644\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
    },
    initials: { en: "EB", ar: "\u0628 \u0645" },
    tint: "#4f4f4f",
    verified: !0,
    caption: {
      en: "Cement bags coming off a truck with a forklift, straight onto the site.",
      ar: "\u0634\u0643\u0627\u064A\u0631 \u0623\u0633\u0645\u0646\u062A \u0628\u062A\u0646\u0632\u0644 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0628\u0627\u0644\u0643\u0644\u0627\u0631\u0643\u060C \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0645\u0628\u0627\u0634\u0631\u0629.",
    },
    place: {
      en: "New Capital",
      ar: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629",
    },
    price: {
      en: "EGP 92 / bag",
      ar: "92 \u062C.\u0645 / \u0634\u064A\u0643\u0627\u0631\u0629",
    },
    likes: 0,
    comments: [],
  },
  {
    id: "clip-8",
    src: lq,
    poster: pq,
    authorId: "a5",
    name: {
      en: "Hassan El-Sherif",
      ar: "\u062D\u0633\u0646 \u0627\u0644\u0634\u0631\u064A\u0641",
    },
    initials: { en: "HS", ar: "\u062D \u0634" },
    tint: "#6a6a6a",
    verified: !0,
    caption: {
      en: "Repairing a tap close up: the cartridge, not the whole mixer, is what usually needs changing.",
      ar: "\u062A\u0635\u0644\u064A\u062D \u062E\u0644\u0627\u0637 \u0642\u0631\u064A\u0628: \u0627\u0644\u0643\u0627\u0631\u062A\u062F\u062C \u0647\u0648 \u0627\u0644\u0644\u064A \u0628\u064A\u062A\u063A\u064A\u0631 \u0639\u0627\u062F\u0629\u060C \u0645\u0634 \u0627\u0644\u062E\u0644\u0627\u0637 \u0643\u0644\u0647.",
    },
    place: { en: "Maadi", ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A" },
    price: {
      en: "EGP 350 visit",
      ar: "350 \u062C.\u0645 \u0632\u064A\u0627\u0631\u0629",
    },
    likes: 0,
    comments: [],
  },
  {
    id: "reel-1",
    src: Z1,
    poster: M1,
    authorId: "a3",
    name: {
      en: "Tarek Mansour",
      ar: "\u0637\u0627\u0631\u0642 \u0645\u0646\u0635\u0648\u0631",
    },
    initials: { en: "TM", ar: "\u0637 \u0645" },
    tint: "#5a5a5a",
    verified: !0,
    caption: {
      en: "Handover day at the chalet: the keys, the contract and the welcome pack, straight at the door.",
      ar: "\u064A\u0648\u0645 \u062A\u0633\u0644\u064A\u0645 \u0627\u0644\u0634\u0627\u0644\u064A\u0647: \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D \u0648\u0627\u0644\u0639\u0642\u062F \u0648\u0627\u0644\u0634\u0646\u0637\u0629 \u0643\u0644\u0647 \u0639\u0646\u062F \u0627\u0644\u0628\u0627\u0628.",
    },
    place: {
      en: "Ain Sokhna",
      ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629",
    },
    price: { en: "EGP 3,200,000", ar: "3,200,000 \u062C.\u0645" },
    likes: 412,
    comments: [
      {
        name: {
          en: "Amr Sobhy",
          ar: "\u0639\u0645\u0631\u0648 \u0635\u0628\u062D\u064A",
        },
        text: {
          en: "Is the price negotiable on cash?",
          ar: "\u0627\u0644\u0633\u0639\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0641\u0627\u0648\u0636 \u0643\u0627\u0634\u061F",
        },
        initials: { en: "AS", ar: "\u0639 \u0635" },
        tint: "#242424",
      },
      {
        name: {
          en: "Dina Kamel",
          ar: "\u062F\u064A\u0646\u0627 \u0643\u0627\u0645\u0644",
        },
        text: {
          en: "Send me the location please.",
          ar: "\u0627\u0628\u0639\u062A\u0644\u064A \u0627\u0644\u0644\u0648\u0643\u064A\u0634\u0646 \u0644\u0648 \u0633\u0645\u062D\u062A.",
        },
        initials: { en: "DK", ar: "\u062F \u0643" },
        tint: "#2a2a2a",
      },
    ],
  },
  {
    id: "reel-2",
    src: v1,
    poster: N1,
    authorId: "a7",
    name: {
      en: "El-Banna Contracting",
      ar: "\u0627\u0644\u0628\u0646\u0627 \u0644\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
    },
    initials: { en: "EB", ar: "\u0628 \u0645" },
    tint: "#4f4f4f",
    verified: !0,
    caption: {
      en: "Slab poured for the first floor of the 400 m\xB2 villa in Sheikh Zayed, and the crew celebrates on site.",
      ar: "\u0635\u0628\u0651\u064A\u0646\u0627 \u0633\u0642\u0641 \u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u0623\u0648\u0644 \u0641\u064A \u0641\u064A\u0644\u0627 400 \u0645\u062A\u0631 \u0628\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F\u060C \u0648\u0627\u0644\u0641\u0631\u064A\u0642 \u0628\u064A\u062D\u062A\u0641\u0644 \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0639.",
    },
    place: {
      en: "Sheikh Zayed",
      ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
    },
    price: {
      en: "from EGP 8,500,000",
      ar: "\u064A\u0628\u062F\u0623 \u0645\u0646 8,500,000 \u062C.\u0645",
    },
    likes: 268,
    comments: [
      {
        name: {
          en: "Hassan El-Sherif",
          ar: "\u062D\u0633\u0646 \u0627\u0644\u0634\u0631\u064A\u0641",
        },
        text: {
          en: "Concrete grade?",
          ar: "\u0627\u0644\u062E\u0631\u0633\u0627\u0646\u0629 \u062F\u0631\u062C\u0629 \u0643\u0627\u0645\u061F",
        },
        initials: { en: "HS", ar: "\u062D \u0634" },
        tint: "#6a6a6a",
      },
    ],
  },
  {
    id: "reel-3",
    src: X1,
    poster: L1,
    authorId: "a2",
    name: {
      en: "Nour Real Estate",
      ar: "\u0646\u0648\u0631 \u0644\u0644\u0639\u0642\u0627\u0631\u0627\u062A",
    },
    initials: { en: "NR", ar: "\u0646 \u0639" },
    tint: "#4a4a4a",
    verified: !0,
    caption: {
      en: "Walking the furnished 110 m\xB2 flat in Sheikh Zayed: smart intercom and thermostat already live at the entrance.",
      ar: "\u062F\u062E\u0644\u0646\u0627 \u0627\u0644\u0634\u0642\u0629 \u0627\u0644\u0645\u0641\u0631\u0648\u0634\u0629 110 \u0645\u062A\u0631 \u0641\u064A \u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F: \u0627\u0644\u0625\u0646\u062A\u0631\u0643\u0645 \u0648\u0627\u0644\u062B\u0631\u0645\u0648\u0633\u062A\u0627\u062A \u0627\u0644\u0630\u0643\u064A \u0634\u063A\u0627\u0644\u064A\u0646 \u0645\u0646 \u0639\u0646\u062F \u0627\u0644\u0628\u0627\u0628.",
    },
    place: {
      en: "Sheikh Zayed",
      ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F",
    },
    price: {
      en: "EGP 18,000 / month",
      ar: "18,000 \u062C.\u0645 / \u0634\u0647\u0631",
    },
    likes: 197,
    comments: [
      {
        name: {
          en: "Mona Helmy",
          ar: "\u0645\u0646\u0649 \u062D\u0644\u0645\u064A",
        },
        text: {
          en: "Furnished with AC?",
          ar: "\u0645\u0641\u0631\u0648\u0634 \u0628\u062A\u0643\u064A\u064A\u0641\u061F",
        },
        initials: { en: "MH", ar: "\u0645 \u062D" },
        tint: "#333333",
      },
    ],
  },
];
var G = ee(Ie()),
  my = [{ key: "off_topic", label: "Unrelated to real estate" }],
  Tq = { liked: {}, saved: {}, hidden: {} },
  dq = new Set();
function $q() {
  let [, e] = (0, Te.useState)(0);
  return (
    (0, Te.useEffect)(() => {
      let n = () => e((i) => i + 1);
      return (
        dq.add(n),
        () => {
          dq.delete(n);
        }
      );
    }, []),
    Tq
  );
}
function qq(e) {
  return !!Tq.hidden[e];
}
var ze = { stats: {}, liked: {}, saved: {}, comments: {} },
  jl = new Set();
function _r() {
  jl.forEach((e) => e());
}
var mq = !1;
async function Ty() {
  if (!(
    mq && Object.keys(ze.liked).length + Object.keys(ze.saved).length > 0
  )) {
    mq = !0;
    try {
      let e = no.map((t) => t.id),
        n = await ea(e);
      Object.assign(ze.stats, n);
      let [i, r] = await Promise.all([Al(), yl()]);
      (i.forEach((t) => {
        ze.liked[t] = !0;
      }),
        r.forEach((t) => {
          ze.saved[t] = !0;
        }),
        _r());
    } catch {}
  }
}
function Hl() {
  let [, e] = (0, Te.useState)(0);
  return (
    (0, Te.useEffect)(() => {
      let n = () => e((i) => i + 1);
      return (
        jl.add(n),
        Ty(),
        () => {
          jl.delete(n);
        }
      );
    }, []),
    ze
  );
}
async function ma(e) {
  try {
    ((ze.comments[e] = await na(e)), _r());
  } catch {}
}
async function Ta(e) {
  try {
    let [n, i, r] = await Promise.all([ea([e]), Al(), yl()]);
    (n[e] && (ze.stats[e] = n[e]),
      (ze.liked[e] = i.includes(e)),
      (ze.saved[e] = r.includes(e)),
      _r());
  } catch {}
}
async function Cr(e, n) {
  let i = e === "likes" ? "reel_likes" : "reel_saves",
    r = e === "likes" ? !!ze.liked[n] : !!ze.saved[n];
  try {
    await R1(i, n, !r);
  } catch (s) {
    let o = String(s.message || "");
    if (!/duplicate|23505|conflict/i.test(o)) throw s;
    return (e === "likes" ? (ze.liked[n] = !0) : (ze.saved[n] = !0), _r(), !0);
  }
  e === "likes" ? (ze.liked[n] = !r) : (ze.saved[n] = !r);
  let t = await ea([n]);
  return (t[n] && (ze.stats[n] = t[n]), _r(), !r);
}
function Iq({ reel: e, onOpen: n }) {
  let i = (0, Te.useContext)(qe),
    { t: r, tr: t } = i,
    s = $q(),
    o = (0, Te.useRef)(null),
    [U, a] = (0, Te.useState)(!1);
  ((0, Te.useEffect)(() => {
    let Q = o.current;
    if (!Q) return;
    let y = new IntersectionObserver(
      (K) => {
        K.forEach((d) => a(d.isIntersecting && d.intersectionRatio > 0.55));
      },
      { threshold: [0, 0.55, 0.9] },
    );
    return (y.observe(Q), () => y.disconnect());
  }, []),
    (0, Te.useEffect)(() => {
      let Q = o.current;
      Q && (U ? Q.play().catch(() => {}) : Q.pause());
    }, [U]));
  let c = Hl(),
    T = c.stats[e.id] || { like_count: 0, comment_count: 0, save_count: 0 },
    b = T.like_count,
    q = i.mode === "live";
  async function F(Q) {
    if ((Q.stopPropagation(), !q)) {
      (i.setFlash(r("signInToLike")), i.go("signin"));
      return;
    }
    try {
      await Cr("likes", e.id);
    } catch (y) {
      i.setFlash(le(y));
    }
  }
  return (0, G.jsxs)("article", {
    className: "bn-card bn-feed-video",
    children: [
      (0, G.jsxs)("button", {
        type: "button",
        className: "bn-feed-video-media",
        onClick: n,
        "aria-label": t(e.caption).slice(0, 40),
        children: [
          (0, G.jsx)("video", {
            ref: o,
            src: e.src,
            poster: e.poster,
            muted: !0,
            playsInline: !0,
            loop: !0,
            preload: "metadata",
          }),
          (0, G.jsx)("span", {
            className: "bn-feed-video-play",
            "aria-hidden": "true",
            children: (0, G.jsx)(f, { name: "play", size: 26 }),
          }),
        ],
      }),
      (0, G.jsxs)("div", {
        className: "bn-feed-video-bar",
        children: [
          (0, G.jsx)(Zn, { initials: t(e.initials), tint: e.tint, size: 34 }),
          (0, G.jsxs)("span", {
            className: "bn-feed-video-who",
            children: [
              (0, G.jsxs)("span", {
                className: "bn-name",
                children: [t(e.name), e.verified && (0, G.jsx)(dn, {})],
              }),
              (0, G.jsx)("span", {
                className: "bn-feed-video-cap",
                children: t(e.caption),
              }),
            ],
          }),
          (0, G.jsxs)("button", {
            type: "button",
            className: "bn-feed-video-act" + (c.liked[e.id] ? " is-on" : ""),
            onClick: F,
            "aria-pressed": !!c.liked[e.id],
            "aria-label": r("like"),
            children: [
              (0, G.jsx)(f, {
                name: "heart",
                size: 19,
                filled: !!c.liked[e.id],
              }),
              (0, G.jsx)("span", { children: b }),
            ],
          }),
          (0, G.jsxs)("button", {
            type: "button",
            className: "bn-feed-video-act",
            onClick: n,
            "aria-label": r("comment"),
            children: [
              (0, G.jsx)(f, { name: "comment", size: 19 }),
              (0, G.jsx)("span", { children: T.comment_count }),
            ],
          }),
        ],
      }),
    ],
  });
}
function bq({ reel: e, onClose: n }) {
  let i = (0, Te.useContext)(qe),
    { t: r, tr: t } = i,
    s = $q(),
    [o, U] = (0, Te.useState)(!1),
    [a, c] = (0, Te.useState)(!1),
    [T, b] = (0, Te.useState)(null),
    [q, F] = (0, Te.useState)(""),
    [Q, y] = (0, Te.useState)([]),
    [K, d] = (0, Te.useState)(""),
    [u, p] = (0, Te.useState)(!1),
    [A, k] = (0, Te.useState)(null),
    [I, R] = (0, Te.useState)(!1),
    h = (0, Te.useRef)(null),
    M = (0, Te.useRef)(null),
    j = (0, Te.useRef)(null);
  (0, Te.useEffect)(() => {
    let J = j.current;
    J &&
      ((J.muted = o),
      a
        ? J.pause()
        : J.play().catch(() => {
            ((J.muted = !0), U(!0), J.play().catch(() => c(!0)));
          }));
  }, [o, a]);
  function E(J) {
    (d(J), window.setTimeout(() => d(""), 1800));
  }
  let V = Hl(),
    Z = V.stats[e.id] || { like_count: 0, comment_count: 0, save_count: 0 },
    w = i.mode === "live",
    Y = (V.comments[e.id] || []).map((J) => ({
      name:
        (J.profile && (J.profile.display_name || J.profile.handle)) ||
        r("arxMember"),
      text: J.body,
    }));
  (0, Te.useEffect)(() => {
    T === "comments" && ma(e.id);
  }, [T, e.id]);
  async function re() {
    if (!w) {
      (E(r("signInToLike")), i.go("signin"));
      return;
    }
    try {
      await Cr("likes", e.id);
    } catch (J) {
      E(le(J));
    }
  }
  async function de() {
    if (!w) {
      (E(r("signInToSave")), i.go("signin"));
      return;
    }
    try {
      let J = await Cr("saves", e.id);
      E(r(J ? "reelsSaved" : "reelsUnsaved"));
    } catch (J) {
      E(le(J));
    }
  }
  async function fe() {
    let J = q.trim();
    if (J) {
      if (!w) {
        (E(r("signInToComment")), i.go("signin"));
        return;
      }
      try {
        (await Ms(e.id, J), F(""), await ma(e.id));
      } catch {
        E(r("commentFailed"));
      }
    }
  }
  async function S(J, B) {
    if (!w) {
      E(r("signInToLike"));
      return;
    }
    if (!V.liked[e.id]) {
      (k({ x: J, y: B, k: Date.now() }), window.setTimeout(() => k(null), 900));
      try {
        await Cr("likes", e.id);
      } catch (H) {
        if ((await Ta(e.id), !ze.liked[e.id])) {
          (k(null), E(le(H)));
          return;
        }
      }
      ze.liked[e.id] || (await Ta(e.id), ze.liked[e.id] || k(null));
    }
  }
  function N(J) {
    let B = Date.now(),
      H = h.current;
    if (H && B - H.t < 300) {
      ((h.current = null),
        M.current && (window.clearTimeout(M.current), (M.current = null)),
        S(J.clientX, J.clientY));
      return;
    }
    ((h.current = { t: B, x: J.clientX, y: J.clientY }),
      M.current && window.clearTimeout(M.current),
      (M.current = window.setTimeout(() => c((ie) => !ie), 280)));
  }
  async function ce() {
    if (i.mode !== "live") {
      (E(r("signInToFollow")), i.go("signin"));
      return;
    }
    try {
      I ? (await Wi(e.authorId), R(!1)) : (await hr(e.authorId), R(!0));
    } catch (J) {
      E(le(J));
    }
  }
  return (0, Ol.createPortal)(
    (0, G.jsxs)("div", {
      className: "bn-video-full",
      role: "dialog",
      "aria-modal": "true",
      children: [
        (0, G.jsx)("video", {
          ref: j,
          className: "bn-video-full-media",
          src: e.src,
          poster: e.poster,
          autoPlay: !0,
          playsInline: !0,
          loop: !0,
          muted: o,
          onClick: N,
        }),
        o &&
          (0, G.jsxs)("button", {
            type: "button",
            className: "bn-sound-pill",
            onClick: function () {
              U(!1);
            },
            children: [
              (0, G.jsx)(f, { name: "volume", size: 15 }),
              (0, G.jsx)("span", { children: r("storyUnmute") }),
            ],
          }),
        A &&
          (0, G.jsx)(
            "span",
            {
              className: "bn-heart-burst",
              style: { left: A.x, top: A.y },
              "aria-hidden": "true",
              children: (0, G.jsx)(f, { name: "heart", size: 92, filled: !0 }),
            },
            A.k,
          ),
        (0, G.jsxs)("div", {
          className: "bn-reel-top",
          children: [
            (0, G.jsx)("button", {
              type: "button",
              className: "bn-reel-icon",
              onClick: () => c((J) => !J),
              "aria-label": r(a ? "storyPlay" : "storyPause"),
              children: (0, G.jsx)(f, { name: a ? "play" : "pause", size: 17 }),
            }),
            (0, G.jsx)("button", {
              type: "button",
              className: "bn-reel-icon",
              onClick: () => U((J) => !J),
              "aria-label": r(o ? "storyUnmute" : "storyMute"),
              children: (0, G.jsx)(f, {
                name: o ? "mute" : "volume",
                size: 17,
              }),
            }),
            (0, G.jsx)("button", {
              type: "button",
              className: "bn-reel-icon",
              onClick: n,
              "aria-label": r("close"),
              children: (0, G.jsx)(f, { name: "close", size: 17 }),
            }),
          ],
        }),
        (0, G.jsxs)("div", {
          className: "bn-reel-rail",
          children: [
            (0, G.jsxs)("button", {
              type: "button",
              className: "bn-reel-act" + (V.liked[e.id] ? " is-on" : ""),
              onClick: () => void re(),
              "aria-pressed": !!V.liked[e.id],
              "aria-label": r("like"),
              children: [
                (0, G.jsx)(f, {
                  name: "heart",
                  size: 26,
                  filled: !!V.liked[e.id],
                }),
              ],
            }),
            (0, G.jsxs)("button", {
              type: "button",
              className: "bn-reel-act",
              onClick: () => b("comments"),
              "aria-label": r("comment"),
              children: [
                (0, G.jsx)(f, { name: "comment", size: 25 }),
                (0, G.jsx)("span", { children: Z.comment_count }),
              ],
            }),
            (0, G.jsxs)("button", {
              type: "button",
              className: "bn-reel-act",
              onClick: () => b("share"),
              "aria-label": r("share"),
              children: [
                (0, G.jsx)(f, { name: "share", size: 25 }),
                (0, G.jsx)("span", { children: r("share") }),
              ],
            }),
            (0, G.jsxs)("button", {
              type: "button",
              className: "bn-reel-act" + (V.saved[e.id] ? " is-on" : ""),
              onClick: () => void de(),
              "aria-pressed": !!V.saved[e.id],
              "aria-label": r("reelsSave"),
              children: [
                (0, G.jsx)(f, {
                  name: "bookmark",
                  size: 24,
                  filled: !!V.saved[e.id],
                }),
                (0, G.jsx)("span", { children: r("reelsSave") }),
              ],
            }),
            (0, G.jsx)("button", {
              type: "button",
              className: "bn-reel-act",
              onClick: () => b("more"),
              "aria-label": r("more"),
              children: (0, G.jsx)(f, { name: "more", size: 19 }),
            }),
          ],
        }),
        (0, G.jsxs)("div", {
          className: "bn-reel-info",
          children: [
            (0, G.jsxs)("div", {
              className: "bn-reel-who",
              children: [
                (0, G.jsx)(Zn, {
                  initials: t(e.initials) || bi(t(e.name) || ""),
                  tint: e.tint,
                  size: 36,
                }),
                (0, G.jsxs)("span", {
                  className: "bn-reel-name",
                  children: [t(e.name), e.verified && (0, G.jsx)(dn, {})],
                }),
                (0, G.jsx)("button", {
                  type: "button",
                  className: "bn-reel-follow" + (I ? " is-following" : ""),
                  onClick: (J) => {
                    (J.stopPropagation(), ce());
                  },
                  children: r(I ? "following" : "follow"),
                }),
              ],
            }),
            (0, G.jsx)("p", {
              className: "bn-reel-caption",
              children: t(e.caption),
            }),
            (0, G.jsxs)("div", {
              className: "bn-reel-tags",
              children: [
                (0, G.jsxs)("span", {
                  className: "bn-reel-chip",
                  children: [
                    (0, G.jsx)(f, { name: "pin", size: 12 }),
                    t(e.place),
                  ],
                }),
                !!(e.price && String(e.price).trim()) &&
                  (0, G.jsx)("span", {
                    className: "bn-reel-chip is-price",
                    children: t(e.price),
                  }),
                (0, G.jsx)("span", {
                  className: "bn-reel-chip is-sample",
                  children: r("sampleTag"),
                }),
              ],
            }),
            (0, G.jsxs)("button", {
              type: "button",
              className: "bn-reel-contact",
              onClick: () => {
                (n(),
                  i.openChatWithPerson({
                    type: "demo",
                    authorId: e.authorId,
                    name: e.name,
                    initials: e.initials,
                    tint: e.tint,
                    verified: e.verified,
                  }));
              },
              children: [
                (0, G.jsx)(f, { name: "chat", size: 16 }),
                r("reelsContact"),
              ],
            }),
          ],
        }),
        K &&
          (0, G.jsx)("span", {
            className: "bn-reel-toast",
            role: "status",
            children: K,
          }),
        T === "comments" &&
          (0, G.jsx)(Ls, {
            targetId: e.id,
            signedIn: w,
            onSignIn: () => {
              (b(null), n(), i.go("signin"));
            },
            onClose: () => b(null),
            onCountChange: (J) => {
              ((ze.stats[e.id] = { ...Z, comment_count: J }), _r());
            },
            t: r,
          }),
        T &&
          T !== "comments" &&
          (0, G.jsx)("div", {
            className: "bn-modal-back",
            onClick: () => b(null),
            children: (0, G.jsxs)("div", {
              className: "bn-sheet bn-glass",
              onClick: (J) => J.stopPropagation(),
              role: "dialog",
              "aria-modal": "true",
              children: [
                (0, G.jsxs)("header", {
                  className: "bn-report-head",
                  children: [
                    (0, G.jsx)("h2", {
                      children: r(T === "share" ? "share" : "more"),
                    }),
                    (0, G.jsx)("button", {
                      type: "button",
                      className: "bn-icon-btn",
                      onClick: () => b(null),
                      "aria-label": r("close"),
                      children: (0, G.jsx)(f, { name: "close", size: 18 }),
                    }),
                  ],
                }),
                T === "share" &&
                  (0, G.jsxs)("div", {
                    className: "bn-report-actions is-col",
                    children: [
                      (0, G.jsx)(zr, {
                        text:
                          "Arx \xB7 " +
                          t(e.caption).slice(0, 90) +
                          "\n" +
                          window.arxItemUrl("post", e.id),
                        label: r("copyLink"),
                      }),
                      (0, G.jsx)("button", {
                        type: "button",
                        className: "bn-primary-btn",
                        onClick: () => {
                          let J =
                            "Arx \xB7 " +
                            t(e.caption).slice(0, 80) +
                            "\n" +
                            window.arxItemUrl("post", e.id);
                          (b(null),
                            n(),
                            i.openChatWithPerson(
                              {
                                type: "demo",
                                authorId: e.authorId,
                                name: e.name,
                                initials: e.initials,
                                tint: e.tint,
                                verified: e.verified,
                              },
                              J,
                            ));
                        },
                        children: r("reelsSendInChat"),
                      }),
                    ],
                  }),
                T === "more" &&
                  (0, G.jsxs)("div", {
                    className: "bn-report-actions is-col",
                    children: [
                      (0, G.jsx)(zr, {
                        text:
                          "Arx \xB7 " +
                          t(e.caption).slice(0, 90) +
                          "\n" +
                          window.arxItemUrl("post", e.id),
                        label: r("copyLink"),
                      }),
                      (0, G.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => {
                          (b(null), de());
                        },
                        children: r("reelsSave"),
                      }),
                      (0, G.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => {
                          (b(null), p(!0));
                        },
                        children: r("report"),
                      }),
                      (0, G.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => {
                          (b(null), n(), E(r("reelsHidden")));
                        },
                        children: r("reelsNotInterested"),
                      }),
                    ],
                  }),
              ],
            }),
          }),
        u &&
          (0, G.jsx)(Li, {
            target: {
              type: "listing",
              id: null,
              label: t(e.caption).slice(0, 60),
            },
            extraReasons: [{ key: "off_topic", label: r("reelsOffTopic") }],
            onClose: () => p(!1),
          }),
      ],
    }),
    document.body,
  );
}
function Rq() {
  let e = (0, Te.useContext)(qe),
    { t: n, tr: i } = e,
    [r, t] = (0, Te.useState)(!1),
    [s, o] = (0, Te.useState)(!1),
    [U, a] = (0, Te.useState)(0),
    [c, T] = (0, Te.useState)({}),
    [b, q] = (0, Te.useState)({}),
    [F, Q] = (0, Te.useState)({}),
    [y, K] = (0, Te.useState)(null),
    [d, u] = (0, Te.useState)(null),
    [p, A] = (0, Te.useState)(""),
    [k, I] = (0, Te.useState)({}),
    [R, h] = (0, Te.useState)(""),
    [M, j] = (0, Te.useState)(null),
    [E, V] = (0, Te.useState)(!1),
    Z = (0, Te.useRef)(null),
    w = (0, Te.useRef)(null),
    Y = (0, Te.useRef)(null),
    re = (0, Te.useRef)(0),
    de = (0, Te.useRef)(0),
    prog = (0, Te.useRef)(null),
    fe = (0, Te.useMemo)(
      () => [...(e.myReels || []), ...no].filter((te) => !c[te.id]),
      [c, e.myReels],
    ),
    S = fe[Math.min(U, Math.max(fe.length - 1, 0))];
  ((0, Te.useEffect)(() => {
    U > fe.length - 1 && a(0);
  }, [U, fe.length]),
    (0, Te.useEffect)(() => {
      let te = Y.current;
      te && ((te.muted = r), s ? te.pause() : te.play().catch(() => {}));
      try {
        if (S && S.authorId) {
          if (/^[0-9a-f-]{36}$/.test(S.authorId))
            BU()
              .then((Ye) => {
                V(Array.isArray(Ye) && Ye.indexOf(S.authorId) >= 0);
              })
              .catch(() => {});
          else V(arxDemoFollows().indexOf(S.authorId) >= 0);
        }
      } catch (Ye) {}
    }, [r, s, S ? S.id : ""]));
  function N(te) {
    (h(te), window.setTimeout(() => h(""), 1900));
  }
  function ce(te) {
    (o(!1), a((Ye) => Math.min(Math.max(Ye + te, 0), fe.length - 1)));
  }
  if (!S)
    return (0, G.jsx)("div", {
      className: "bn-screen",
      children: (0, G.jsx)("p", {
        className: "bn-empty",
        children: n("reelsEmpty"),
      }),
    });
  let J = Hl(),
    B = J.stats[S.id] || { like_count: 0, comment_count: 0, save_count: 0 },
    H = e.mode === "live",
    ie = B.like_count,
    me = (J.comments[S.id] || []).map((te) => ({
      name:
        (te.profile && (te.profile.display_name || te.profile.handle)) ||
        n("arxMember"),
      text: te.body,
    }));
  async function P() {
    if (!H) {
      (N(n("signInToLike")), e.go("signin"));
      return;
    }
    try {
      await Cr("likes", S.id);
    } catch (te) {
      N(le(te));
    }
  }
  async function O() {
    if (!H) {
      (N(n("signInToSave")), e.go("signin"));
      return;
    }
    try {
      let te = await Cr("saves", S.id);
      N(n(te ? "reelsSaved" : "reelsUnsaved"));
    } catch (te) {
      N(le(te));
    }
  }
  async function We(te, Ye) {
    if (!H) {
      N(n("signInToLike"));
      return;
    }
    if (!J.liked[S.id]) {
      (j({ x: te, y: Ye, k: Date.now() }),
        window.setTimeout(() => j(null), 900));
      try {
        await Cr("likes", S.id);
      } catch (Mn) {
        if ((await Ta(S.id), !ze.liked[S.id])) {
          (j(null), N(le(Mn)));
          return;
        }
      }
      ze.liked[S.id] || (await Ta(S.id), ze.liked[S.id] || j(null));
    }
  }
  function Fe(te) {
    let Ye = Date.now(),
      Mn = Z.current;
    if (Mn && Ye - Mn.t < 300) {
      ((Z.current = null),
        w.current && (window.clearTimeout(w.current), (w.current = null)),
        We(te.clientX, te.clientY));
      return;
    }
    ((Z.current = { t: Ye, x: te.clientX, y: te.clientY }),
      w.current && window.clearTimeout(w.current),
      (w.current = window.setTimeout(() => o((Aa) => !Aa), 280)));
  }
  async function Ce() {
    if (e.mode !== "live") {
      (N(n("signInToFollow")), e.go("signin"));
      return;
    }
    if (!S || !S.authorId) return;
    if (!/^[0-9a-f-]{36}$/.test(S.authorId)) {
      let te = !E;
      (arxDemoFollow(S.authorId, te), V(te), N(n(te ? "following" : "follow")));
      return;
    }
    try {
      E
        ? (await Wi(S.authorId), V(!1), N(n("follow")))
        : (await hr(S.authorId), V(!0), N(n("following")));
    } catch (te) {
      N(le(te));
    }
  }
  async function Dn() {
    let te = p.trim();
    if (te) {
      if (!H) {
        (N(n("signInToComment")), e.go("signin"));
        return;
      }
      try {
        (await Ms(S.id, te), A(""), await ma(S.id));
      } catch {
        N(n("commentFailed"));
      }
    }
  }
  function Jt() {
    let te = p.trim();
    if (!te || !S) return;
    let Ye =
      e.mode === "live" && e.liveProfile
        ? e.liveProfile.display_name || e.liveProfile.handle || "You"
        : e.displayName || "You";
    (I((Mn) => ({
      ...Mn,
      [S.id]: [...(Mn[S.id] || []), { name: Ye, text: te }],
    })),
      A(""));
  }
  return (0, G.jsxs)("div", {
    className: "bn-reels",
    onTouchStart: (te) => {
      re.current = te.touches[0].clientY;
    },
    onTouchEnd: (te) => {
      let Ye = te.changedTouches[0].clientY - re.current;
      Math.abs(Ye) > 45 && ce(Ye < 0 ? 1 : -1);
    },
    onWheel: (te) => {
      let Ye = Date.now();
      Ye - de.current < 500 ||
        Math.abs(te.deltaY) < 16 ||
        ((de.current = Ye), ce(te.deltaY > 0 ? 1 : -1));
    },
    children: [
      (0, G.jsxs)(
        "div",
        {
          className: "bn-reel",
          children: [
            (0, G.jsx)("div", {
              className: "bn-reel-progress",
              "aria-hidden": "true",
              children: (0, G.jsx)("span", { ref: prog }),
            }),
            (0, G.jsx)("video", {
              ref: Y,
              className: "bn-reel-video",
              src: S.src,
              poster: S.poster,
              loop: !0,
              playsInline: !0,
              muted: r,
              autoPlay: !0,
              onClick: Fe,
              onTimeUpdate: (te) => {
                const Ye = te.currentTarget;
                if (prog.current && Ye.duration)
                  prog.current.style.transform =
                    "scaleX(" + Math.min(1, Ye.currentTime / Ye.duration) + ")";
              },
            }),
            M &&
              (0, G.jsx)(
                "span",
                {
                  className: "bn-heart-burst",
                  style: { left: M.x, top: M.y },
                  "aria-hidden": "true",
                  children: (0, G.jsx)(f, {
                    name: "heart",
                    size: 92,
                    filled: !0,
                  }),
                },
                M.k,
              ),
            s &&
              (0, G.jsx)("span", {
                className: "bn-reel-paused",
                "aria-hidden": "true",
                children: (0, G.jsx)(f, { name: "play", size: 34 }),
              }),
            r &&
              (0, G.jsxs)("button", {
                type: "button",
                className: "bn-sound-pill",
                onClick: function (te) {
                  (te.stopPropagation(), t(!1));
                },
                children: [
                  (0, G.jsx)(f, { name: "volume", size: 15 }),
                  (0, G.jsx)("span", { children: n("storyUnmute") }),
                ],
              }),
            (0, G.jsxs)("div", {
              className: "bn-reel-rail",
              children: [
                (0, G.jsxs)("button", {
                  type: "button",
                  className: "bn-reel-me" + (E ? " is-following" : ""),
                  onClick: (te) => {
                    (te.stopPropagation(),
                      e.mode === "live" && /^[0-9a-f-]{36}$/.test(S.authorId)
                        ? e.openUser({ type: "live", id: S.authorId })
                        : e.openUser({ type: "demo", authorId: S.authorId }));
                  },
                  "aria-label": n(E ? "following" : "follow"),
                  children: [
                    (0, G.jsx)(Zn, {
                      initials: bi(i(S.name) || "") || i(S.initials),
                      tint: S.tint,
                      size: 44,
                    }),
                    (0, G.jsx)("span", {
                      className: "bn-reel-plus",
                      role: "button",
                      tabIndex: 0,
                      onClick: (te) => {
                        (te.stopPropagation(), Ce());
                      },
                      "aria-label": n(E ? "following" : "follow"),
                      children: "+",
                    }),
                  ],
                }),
                (0, G.jsxs)("button", {
                  type: "button",
                  className: "bn-reel-act" + (J.liked[S.id] ? " is-on" : ""),
                  onClick: () => void P(),
                  "aria-pressed": !!J.liked[S.id],
                  "aria-label": n("like"),
                  children: [
                    (0, G.jsx)(f, {
                      name: "heart",
                      size: 26,
                      filled: !!J.liked[S.id],
                    }),
                  ],
                }),
                (0, G.jsxs)("button", {
                  type: "button",
                  className: "bn-reel-act",
                  onClick: () => {
                    (K({ kind: "comments", reel: S }), ma(S.id));
                  },
                  "aria-label": n("comment"),
                  children: [
                    (0, G.jsx)(f, { name: "comment", size: 25 }),
                    (0, G.jsx)("span", { children: B.comment_count }),
                  ],
                }),
                (0, G.jsxs)("button", {
                  type: "button",
                  className: "bn-reel-act" + (J.saved[S.id] ? " is-on" : ""),
                  onClick: () => void O(),
                  "aria-pressed": !!J.saved[S.id],
                  "aria-label": n("reelsSave"),
                  children: [
                    (0, G.jsx)(f, {
                      name: "bookmark",
                      size: 24,
                      filled: !!J.saved[S.id],
                    }),
                    (0, G.jsx)("span", { children: B.save_count || 0 }),
                  ],
                }),
                (0, G.jsxs)("button", {
                  type: "button",
                  className: "bn-reel-act",
                  onClick: () =>
                    window.arxShareSheet({
                      itemTitle: t(S.caption),
                      url: window.arxItemUrl("post", S.id),
                      sendLabel: n("reelsSendInChat"),
                      onSend: function () {
                        window.arxShare(S.id, "post");
                      },
                    }),
                  "aria-label": n("share"),
                  children: [
                    (0, G.jsx)(f, { name: "share", size: 25 }),
                    (0, G.jsx)("span", { children: B.share_count || 0 }),
                  ],
                }),
                (0, G.jsx)("button", {
                  type: "button",
                  className: "bn-reel-act",
                  onClick: () => K({ kind: "more", reel: S }),
                  "aria-label": n("more"),
                  children: (0, G.jsx)(f, { name: "more", size: 19 }),
                }),
              ],
            }),
            ,
            (0, G.jsxs)("div", {
              className: "bn-reel-info",
              children: [
                (0, G.jsxs)("div", {
                  className: "bn-reel-who",
                  children: [
                    (0, G.jsxs)("span", {
                      className: "bn-reel-name",
                      children: [i(S.name), S.verified && (0, G.jsx)(dn, {})],
                    }),
                  ],
                }),
                (0, G.jsx)("p", {
                  className: "bn-reel-caption",
                  children: i(S.caption),
                }),
                (0, G.jsxs)("div", {
                  className: "bn-reel-tags",
                  children: [
                    (0, G.jsxs)("span", {
                      className: "bn-reel-chip",
                      children: [
                        (0, G.jsx)(f, { name: "pin", size: 12 }),
                        i(S.place),
                      ],
                    }),
                    (0, G.jsx)("span", {
                      className: "bn-reel-chip is-price",
                      children: i(S.price),
                    }),
                    (0, G.jsx)("span", {
                      className: "bn-reel-chip is-sample",
                      children: n("sampleTag"),
                    }),
                  ],
                }),
              ],
            }),
            R &&
              (0, G.jsx)("span", {
                className: "bn-reel-toast",
                role: "status",
                children: R,
              }),
          ],
        },
        S.id,
      ),
      y &&
        y.kind === "comments" &&
        (0, G.jsx)(Ls, {
          targetId: y.reel.id,
          signedIn: H,
          onSignIn: () => {
            (K(null), e.go("signin"));
          },
          onClose: () => K(null),
          onCountChange: (te) => {
            let Ye = J.stats[y.reel.id];
            Ye && ((ze.stats[y.reel.id] = { ...Ye, comment_count: te }), _r());
          },
          t: n,
        }),
      y &&
        y.kind !== "comments" &&
        (0, Ol.createPortal)(
          (0, G.jsx)("div", {
            className: "bn-modal-back",
            onClick: () => K(null),
            children: (0, G.jsxs)("div", {
              className: "bn-sheet bn-glass",
              onClick: (te) => te.stopPropagation(),
              role: "dialog",
              "aria-modal": "true",
              children: [
                (0, G.jsxs)("header", {
                  className: "bn-report-head",
                  children: [
                    (0, G.jsx)("h2", {
                      children: y.kind === "share" ? n("share") : n("more"),
                    }),
                    (0, G.jsx)("button", {
                      type: "button",
                      className: "bn-icon-btn",
                      onClick: () => K(null),
                      "aria-label": n("close"),
                      children: (0, G.jsx)(f, { name: "close", size: 18 }),
                    }),
                  ],
                }),
                y.kind === "share" &&
                  (0, G.jsxs)("div", {
                    className: "bn-report-actions is-col",
                    children: [
                      (0, G.jsx)(zr, {
                        text:
                          "Arx \xB7 " +
                          i(y.reel.caption).slice(0, 90) +
                          "\n" +
                          window.arxItemUrl("post", y.reel.id),
                        label: n("copyLink"),
                      }),
                      (0, G.jsx)("button", {
                        type: "button",
                        className: "bn-primary-btn",
                        onClick: () => {
                          let te = y.reel,
                            Ye =
                              "Arx \xB7 " +
                              i(te.caption).slice(0, 80) +
                              "\n" +
                              window.arxItemUrl("post", y.reel.id);
                          (K(null),
                            e.openChatWithPerson(
                              {
                                type: "demo",
                                authorId: te.authorId,
                                name: te.name,
                                initials: te.initials,
                                tint: te.tint,
                                verified: te.verified,
                              },
                              Ye,
                            ));
                        },
                        children: n("reelsSendInChat"),
                      }),
                    ],
                  }),
                y.kind === "more" &&
                  (0, G.jsxs)("div", {
                    className: "bn-report-actions is-col",
                    children: [
                      (0, G.jsx)(zr, {
                        text:
                          "Arx \xB7 " +
                          i(y.reel.caption).slice(0, 90) +
                          "\n" +
                          window.arxItemUrl("post", y.reel.id),
                        label: n("copyLink"),
                      }),
                      (0, G.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => {
                          let te = y.reel;
                          (K(null), O());
                        },
                        children: n("reelsSave"),
                      }),
                      (0, G.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => {
                          (u(y.reel), K(null));
                        },
                        children: n("report"),
                      }),
                      (0, G.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => {
                          let te = y.reel.id;
                          (K(null),
                            T((Ye) => ({ ...Ye, [te]: !0 })),
                            a(0),
                            N(n("reelsNotInterestedDone")));
                        },
                        children: n("reelsNotInterested"),
                      }),
                    ],
                  }),
              ],
            }),
          }),
          document.body,
        ),
      d &&
        (0, G.jsx)(Li, {
          target: {
            type: "listing",
            id: null,
            label: i(d.caption).slice(0, 60),
          },
          extraReasons: my.map((te) => ({
            key: te.key,
            label: n("reelsOffTopic"),
          })),
          onClose: () => u(null),
        }),
    ],
  });
}
var Wl = "./assets/p01-E6Y4KUCM.jpg";
