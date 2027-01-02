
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
              (0, Ee.jsx)("span", {
                className: "bn-lock-mark",
                children: "Arx",
              }),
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
              (o(!0),
                t(""),
                (await e(U)) || t("That PIN is not right."),
                o(!1));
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
  function zxCountText(t, base, n) {
    var key =
      base +
      (n === 0
        ? "Zero"
        : n === 1
          ? "One"
          : n === 2
            ? "Two"
            : n <= 10
              ? "Few"
              : "Many");
    var s = t(key);
    if (typeof s !== "string") return s;
    var num = n;
    try {
      num = Number(n || 0).toLocaleString(arxLocale());
    } catch (e) {
      num = String(n);
    }
    return s.replace("{n}", String(num));
  }
  function zxCountKey(base, n) {
    return (
      base +
      (n === 0
        ? "Pl"
        : n === 1
          ? "One"
          : n === 2
            ? "Two"
            : n <= 10
              ? "Few"
              : "Many")
    );
  }
  function zxRoleLabel(v) {
    let k = "role_" + (v || "");
    return v && kn[k] ? kn[k] : { en: v || "", ar: v || "" };
  }
  function la(e) {
    let n = (e && (e.display_name || e.handle)) || "Arx member";
    return {
      id: (e && e.id) || "unknown",
      name: { en: n, ar: n },
      role: {
        en: (e && (zxRoleLabel(e.role).en || e.city)) || "Arx member",
        ar:
          (e && (zxRoleLabel(e.role).ar || e.city)) ||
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
  function pa(e, n, i, _sh, _vw) {
    let r = e.price ?? 0,
      t = Z4.includes(e.category || "") ? e.category : "apartment",
      s = [e.area, e.city].filter(Boolean),
      o = s.length === 2 && s[0] === s[1] ? s[0] : s.join(", "),
      U = [];
    (e.bedrooms &&
      U.push({
        en: e.bedrooms + " bedrooms",
        ar: e.bedrooms + " \u063A\u0631\u0641",
      }),
      e.size_sqm &&
        U.push({
          en: e.size_sqm + " m\u00b2",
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
      photo: Vi(
        (e.photos || []).filter(function (u) {
          return u && !/\.(mp4|webm|mov|m4v)(\?|$)/i.test(String(u));
        })[0] || "",
      ),
      photos: (e.photos || []).map((c) => Vi(c)).filter(Boolean),
      authorId: e.owner_id,
      title: { en: e.title, ar: e.title },
      price: {
        en: "EGP " + r.toLocaleString("en-US"),
        ar: r.toLocaleString(arxLocale()) + " \u062C.\u0645",
      },
      location: { en: o || "Egypt", ar: o || "\u0645\u0635\u0631" },
      lat: typeof e.lat === "number" ? e.lat : null,
      lng: typeof e.lng === "number" ? e.lng : null,
      mapUrl: e.map_url || "",
      specs: U,
      body: { en: _x, ar: _x },
      time: Ci(e.created_at),
      likes: n,
      shares: _sh || 0,
      views: _vw || 0,
      ownerName: {
        en: (e.owner && (e.owner.display_name || e.owner.handle)) || "",
        ar: (e.owner && (e.owner.display_name || e.owner.handle)) || "",
      },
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
        loc: o.attachment_type === "location" ? o.attachment_url : void 0,
        photo:
          o.attachment_type === "audio" ||
          o.attachment_type === "post" ||
          o.attachment_type === "location"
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
  function MiniMapBlock({ lat, lng, lang }) {
    let ref = (0, Qe.useRef)(null);
    (0, Qe.useEffect)(() => {
      if (!ref.current || !window.arxMiniMap) return;
      return window.arxMiniMap(ref.current, { lat, lng, lang });
    }, [lat, lng]);
    return (0, $.jsx)("div", { className: "arx-mini-map", ref: ref });
  }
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
      [_pt, _sp] = (0, Qe.useState)("photos"),
      _isVid = (O) =>
        (O.photos || []).some((We) => /\.(mp4|webm|mov)(\?|$)/i.test(String(We))),
      _shown =
        _pt === "saved"
          ? k
          : _pt === "videos"
            ? r.filter(_isVid)
            : _pt === "tagged"
              ? A.filter((O) => {
                  let _cap = String(i(O.title) || ""),
                    _nm = String(y || "").trim();
                  return !!_nm && _cap.indexOf(_nm) >= 0;
                })
              : r.filter((O) => !_isVid(O)),
      [R, h] = (0, Qe.useState)(!1),
      [M, j] = (0, Qe.useState)(0),
      [_fol, _setFol] = (0, Qe.useState)(0),
      [_hl, _setHl] = (0, Qe.useState)([]);
    (0, Qe.useEffect)(() => {
      if (e.mode !== "live") return;
      let O = !0;
      BU()
        .then((We) => {
          O && j(We.length);
        })
        .catch(() => {});
      try {
        var _api = window.arxApi,
          _me = _api && _api.me();
        _me &&
          _api
            .se("/rest/v1/follows?select=follower_id&following_id=eq." + _me)
            .then(function (L) {
              O && _setFol(Array.isArray(L) ? L.length : 0);
            })
            .catch(function () {});
        _me &&
          _api
            .se(
              "/rest/v1/story_highlights?select=id,title,cover_url,story_ids&user_id=eq." +
                _me +
                "&order=created_at.desc&limit=20",
            )
            .then(function (L) {
              O && _setHl(Array.isArray(L) ? L : []);
            })
            .catch(function () {});
      } catch (err) {}
      return () => {
        O = !1;
      };
    }, [e.mode]);
    let [E, V] = (0, Qe.useState)(!1),
      [Z, w] = (0, Qe.useState)(!1),
      [Y, re] = (0, Qe.useState)({
        display_name: "",
        specialty: "",
        bio: "",
        phone: "",
        city: "",
        lat: null,
        lng: null,
        map_url: "",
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
        lat: (B && typeof B.lat === "number" && B.lat) || null,
        lng: (B && typeof B.lng === "number" && B.lng) || null,
        map_url: (B && B.map_url) || "",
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
            lat: Y.lat,
            lng: Y.lng,
            map_url: Y.map_url || null,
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
        ? [B && B.role ? n(B.role) : null, B && B.city]
            .filter(Boolean)
            .join(" \u00b7 ") || n("liveAccount")
        : K || "",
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
              ? (0, $.jsx)("p", {
                  className: "bn-profile-bio",
                  children: B.bio,
                })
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
                        children: B.rating
                          ? Number(B.rating).toLocaleString(arxLocale(), {
                              minimumFractionDigits: 1,
                              maximumFractionDigits: 1,
                            })
                          : n("noRating"),
                      }),
                    ],
                  }),
                  null,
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
                        onChange: (O) =>
                          re({ ...Y, specialty: O.target.value }),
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
            (0, $.jsx)("button", {
              type: "button",
              className: "bn-profile-gear",
              onClick: () => q("settings"),
              "aria-label": n("settings"),
              children: (0, $.jsx)("svg", {
                width: 20,
                height: 20,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 1.7,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                  (0, $.jsx)("circle", { cx: 12, cy: 12, r: 3 }),
                  (0, $.jsx)("path", {
                    d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
                  }),
                ],
              }),
            }),
            (0, $.jsxs)("div", {
              className: "bn-stats",
              children: [
                (0, $.jsxs)("div", {
                  className: "bn-stat",
                  children: [
                    (0, $.jsx)("b", { children: r.length }),
                    (0, $.jsx)("span", {
                      children: n(
                        r.length === 0
                          ? "postsPl"
                          : r.length === 1
                            ? "postOne"
                            : r.length === 2
                              ? "postTwo"
                              : r.length <= 10
                                ? "postFew"
                                : "postMany",
                      ),
                    }),
                  ],
                }),
                (0, $.jsxs)("button", {
                  type: "button",
                  className: "bn-stat",
                  onClick: () =>
                    window.arxFollowList && window.arxFollowList("followers"),
                  children: [
                    (0, $.jsx)("b", { children: _fol }),
                    (0, $.jsx)("span", { children: n("followers") }),
                  ],
                }),
                (0, $.jsxs)("button", {
                  type: "button",
                  className: "bn-stat",
                  onClick: () =>
                    window.arxFollowList && window.arxFollowList("following"),
                  children: [
                    (0, $.jsx)("b", { children: M }),
                    (0, $.jsx)("span", { children: n("following") }),
                  ],
                }),
              ],
            }),
            (0, $.jsxs)("div", {
              style: {
                display: "flex",
                gap: "12px",
                overflowX: "auto",
                padding: "12px 16px 4px",
                alignItems: "flex-start",
              },
              children: [
                ..._hl.map((h) =>
                  (0, $.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () =>
                        window.arxOpenHighlight
                          ? window.arxOpenHighlight(h)
                          : window.arxViewStory &&
                            window.arxViewStory(h.cover_url),
                      style: {
                        flex: "0 0 auto",
                        border: 0,
                        background: "transparent",
                        padding: 0,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "6px",
                        cursor: "pointer",
                        color: "var(--bn-ink)",
                      },
                      children: [
                        (0, $.jsx)("span", {
                          style: {
                            width: "58px",
                            height: "58px",
                            borderRadius: "50%",
                            border: "2px solid var(--bn-line)",
                            backgroundImage:
                              h.cover_url &&
                              !/\.(mp4|webm|mov)(\?|$)/i.test(h.cover_url)
                                ? "url(" + h.cover_url + ")"
                                : void 0,
                            backgroundColor: "var(--bn-sunken)",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            display: "block",
                            overflow: "hidden",
                          },
                          children:
                            h.cover_url &&
                            /\.(mp4|webm|mov)(\?|$)/i.test(h.cover_url)
                              ? (0, $.jsx)("video", {
                                  src: h.cover_url,
                                  muted: true,
                                  playsInline: true,
                                  preload: "metadata",
                                  style: {
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    display: "block",
                                  },
                                })
                              : void 0,
                        }),
                        (0, $.jsx)("span", {
                          style: { fontSize: "11px" },
                          children: h.title || "هايلايت",
                        }),
                      ],
                    },
                    h.id,
                  ),
                ),
                (0, $.jsxs)("button", {
                  type: "button",
                  onClick: () =>
                    window.arxOpenArchive && window.arxOpenArchive(),
                  style: {
                    flex: "0 0 auto",
                    border: 0,
                    background: "transparent",
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "6px",
                    cursor: "pointer",
                    color: "var(--bn-ink)",
                  },
                  children: [
                    (0, $.jsx)("span", {
                      style: {
                        width: "58px",
                        height: "58px",
                        borderRadius: "50%",
                        border: "1px dashed var(--bn-line)",
                        display: "grid",
                        placeItems: "center",
                        fontSize: "22px",
                        color: "var(--bn-ink-3)",
                      },
                      children: "+",
                    }),
                    (0, $.jsx)("span", {
                      style: { fontSize: "11px" },
                      children: n("archive"),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, $.jsxs)("div", {
            className: "bn-section bn-profile-grid",
            children: [
              (0, $.jsxs)("div", {
                className: "bn-prof-tabs is-four",
                role: "tablist",
                children: [
                  (0, $.jsx)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": _pt === "photos",
                    "aria-label": n("postsPl"),
                    className:
                      "bn-prof-tab" + (_pt === "photos" ? " is-active" : ""),
                    onClick: () => _sp("photos"),
                    children: (0, $.jsx)("svg", {
                      width: 22,
                      height: 22,
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: 1.7,
                      strokeLinejoin: "round",
                      "aria-hidden": "true",
                      children: [
                        (0, $.jsx)("rect", { x: 3, y: 3, width: 7.5, height: 7.5, rx: 1.2 }),
                        (0, $.jsx)("rect", { x: 13.5, y: 3, width: 7.5, height: 7.5, rx: 1.2 }),
                        (0, $.jsx)("rect", { x: 3, y: 13.5, width: 7.5, height: 7.5, rx: 1.2 }),
                        (0, $.jsx)("rect", { x: 13.5, y: 13.5, width: 7.5, height: 7.5, rx: 1.2 }),
                      ],
                    }),
                  }),
                  (0, $.jsx)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": _pt === "videos",
                    "aria-label": n("reels"),
                    className:
                      "bn-prof-tab" + (_pt === "videos" ? " is-active" : ""),
                    onClick: () => _sp("videos"),
                    children: (0, $.jsx)("svg", {
                      width: 22,
                      height: 22,
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: 1.7,
                      strokeLinejoin: "round",
                      "aria-hidden": "true",
                      children: [
                        (0, $.jsx)("rect", { x: 3, y: 3, width: 18, height: 18, rx: 4.5 }),
                        (0, $.jsx)("path", { d: "M3 8.2h18" }),
                        (0, $.jsx)("path", { d: "M8 3.2l2.6 5" }),
                        (0, $.jsx)("path", { d: "M15.4 3.2l2.6 5" }),
                        (0, $.jsx)("path", { d: "M10.6 12.2v5l4.4-2.5z", fill: "currentColor", stroke: "none" }),
                      ],
                    }),
                  }),
                  (0, $.jsx)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": _pt === "saved",
                    "aria-label": n("savedSection"),
                    className:
                      "bn-prof-tab" + (_pt === "saved" ? " is-active" : ""),
                    onClick: () => _sp("saved"),
                    children: (0, $.jsx)(f, { name: "bookmark", size: 22 }),
                  }),
                  (0, $.jsx)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": _pt === "tagged",
                    "aria-label": n("taggedSection"),
                    className:
                      "bn-prof-tab" + (_pt === "tagged" ? " is-active" : ""),
                    onClick: () => _sp("tagged"),
                    children: (0, $.jsx)("svg", {
                      width: 22,
                      height: 22,
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: 1.7,
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      "aria-hidden": "true",
                      children: [
                        (0, $.jsx)("path", {
                          d: "M20.6 13.4 12.8 21.2a2 2 0 0 1-2.8 0L3.4 14.6a2 2 0 0 1-.6-1.4V5.2A2 2 0 0 1 4.8 3.2h8a2 2 0 0 1 1.4.6l6.4 6.4a2 2 0 0 1 0 3.2z",
                        }),
                        (0, $.jsx)("circle", { cx: 8, cy: 8, r: 1.4 }),
                      ],
                    }),
                  }),
                  (0, $.jsx)("span", {
                    className:
                      "bn-prof-ind" +
                      (_pt === "videos"
                        ? " is-videos"
                        : _pt === "saved"
                          ? " is-saved"
                          : _pt === "tagged"
                            ? " is-tagged"
                            : ""),
                  }),
                ],
              }),
              _shown.length === 0 &&
                (0, $.jsx)("p", {
                  className: "bn-note bn-profile-empty",
                  children:
                    _pt === "saved"
                      ? n("noSavedYet")
                      : _pt === "tagged"
                        ? n("noTaggedYet")
                        : n("noPostsYet"),
                }),
              (0, $.jsx)("div", {
                className: "bn-photo-grid",
                children: _shown
                  .slice(0, 30)
                  .map((O) =>
                    (0, $.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "bn-photo-cell",
                        onClick: () => t(O.id),
                        "aria-label": i(O.title),
                        children: /\.(mp4|webm|mov)(\?|$)/i.test(String(O.photo))
                          ? [
                              (0, $.jsx)(
                                "video",
                                {
                                  src: O.photo,
                                  muted: !0,
                                  playsInline: !0,
                                  preload: "metadata",
                                  "aria-hidden": "true",
                                },
                                "v",
                              ),
                              (0, $.jsx)("span", {
                                className: "bn-cell-play",
                                "aria-hidden": "true",
                                children: (0, $.jsx)("svg", {
                                  width: 16,
                                  height: 16,
                                  viewBox: "0 0 24 24",
                                  fill: "currentColor",
                                  children: (0, $.jsx)("path", {
                                    d: "M8 5.5v13l11-6.5z",
                                  }),
                                }),
                              }),
                            ]
                          : (0, $.jsx)("img", {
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
                              children: r(
                                k === 1 ? "takePhoto" : "uploadPhoto",
                              ),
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
              {
                className: "bn-story-img bn-story-frame",
                src: M.photo,
                alt: "",
              },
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
            /* The listing screen had no way to reach the seller: a visitor
               could read a flat and then hit a dead end. One button, the same
               conversation path the card's chat button uses. */
            (e.authorId || e.proId) &&
              (!i.liveProfile ||
                (e.authorId || e.proId) !== i.liveProfile.id) &&
              (0, $.jsxs)("button", {
                type: "button",
                className: "bn-primary-btn bn-detail-cta",
                onClick: () => {
                  /* signed out, the button used to fail silently: it now goes
                     where every other signed-out action goes. */
                  if (!i.liveProfile) {
                    i.go("signin");
                    return;
                  }
                  i.openChatWithPerson({
                    type: "live",
                    id: e.authorId || e.proId,
                  });
                },
                children: [
                  (0, $.jsx)(f, { name: "chat", size: 15 }),
                  (0, $.jsx)("span", { children: r("chatNow") }),
                ],
              }),
            (0, $.jsxs)("div", {
              className:
                "bn-loc" + (e.lat || e.mapUrl ? " bn-loc-btn" : ""),
              role: e.lat || e.mapUrl ? "button" : void 0,
              tabIndex: e.lat || e.mapUrl ? 0 : void 0,
              onClick:
                e.lat || e.mapUrl
                  ? function () {
                      if (e.lat && e.lng) {
                        window.arxMapView({
                          lat: e.lat,
                          lng: e.lng,
                          title: t(e.location),
                          lang: i.lang,
                        });
                      } else if (e.mapUrl) {
                        window.open(e.mapUrl, "_blank", "noopener");
                      }
                    }
                  : void 0,
              onKeyDown:
                e.lat || e.mapUrl
                  ? function (O) {
                      if (O.key === "Enter" || O.key === " ") {
                        O.preventDefault();
                        O.currentTarget.click();
                      }
                    }
                  : void 0,
              children: [
                (0, $.jsx)(f, { name: "pin", size: 14 }),
                (0, $.jsx)("span", { children: t(e.location) }),
              ],
            }),
            e.lat && e.lng
              ? (0, $.jsx)(MiniMapBlock, {
                  lat: e.lat,
                  lng: e.lng,
                  lang: i.lang,
                })
              : null,
            (e.lat || e.mapUrl) &&
              (0, $.jsx)("button", {
                type: "button",
                className: "bn-ghost-btn bn-map-btn",
                onClick: function () {
                  if (e.lat && e.lng) {
                    window.arxMapView({
                      lat: e.lat,
                      lng: e.lng,
                      title: t(e.location),
                      lang: i.lang,
                    });
                  } else if (e.mapUrl) {
                    window.open(e.mapUrl, "_blank", "noopener");
                  }
                },
                children: i.lang === "en" ? "Location on the map" : "\u0627\u0644\u0645\u0648\u0642\u0639 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629",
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
                              (0, $.jsx)("span", {
                                children: r("paymentLabel"),
                              }),
                              (0, $.jsx)("b", {
                                children: r(e.details.payment),
                              }),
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
                                  Number(e.details.down).toLocaleString(
                                    "en-US",
                                  ) + " EGP",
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
            (0, $.jsx)("p", {
              className: "bn-detail-text",
              children: t(e.body),
            }),
          ],
        }),
      ],
    });
  }
  var Te = ee(Ze()),
    Ol = ee(Vn());

  function SettingsScreen() {
    let e = (0, Qe.useContext)(qe),
      {
        t: n,
        tr: i,
        theme: a,
        setTheme: c,
        lang: T,
        setLang: b,
        go: q,
        resetDemo: Q,
        verified: U,
        twoFA: d,
        setTwoFA: u,
        saved: p,
        posts: A,
        openPost: t,
      } = e,
      k = A.filter((O) => p[O.id]),
      [R, h] = (0, Qe.useState)(!1),
      [nt, setNt] = (0, Qe.useState)(() => {
        try {
          return localStorage.getItem("arx.notify") !== "0";
        } catch (err) {
          return true;
        }
      }),
      ie = U;
    return (0, $.jsxs)("div", {
      className: "bn-screen bn-settings-screen",
      children: [
        (0, $.jsxs)("div", {
          className: "bn-top-row",
          children: [
            (0, $.jsx)("button", {
              type: "button",
              className: "bn-icon-btn bn-flip",
              onClick: () => q("profile"),
              "aria-label": n("back"),
              children: (0, $.jsx)(f, { name: "back", size: 18 }),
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
              className: "bn-group",
              children: [
                (0, $.jsx)("h3", { className: "bn-group-title", children: e.lang === "en" ? "Account" : "الحساب" }),
                (0, $.jsxs)("div", {
                  className: "bn-group-body",
                  children: [
                    (0, $.jsxs)("button", {
                      type: "button",
                      className: "bn-row",
                      onClick: () => q("profile"),
                      children: [
                        (0, $.jsx)("span", { className: "bn-row-icon", children: (0, $.jsx)(f, { name: "user", size: 18 }) }),
                        (0, $.jsx)("span", { className: "bn-row-label", children: e.lang === "en" ? "Edit profile" : "تعديل البروفايل" }),
                        (0, $.jsx)("span", { className: "bn-row-tail", children: (0, $.jsx)(f, { name: "chevron", size: 14 }) }),
                      ],
                    }),
                    (0, $.jsxs)("button", {
                      type: "button",
                      className: "bn-row",
                      onClick: () => {
                        if (e.mode === "live") window.arxPassword && window.arxPassword(e.lang);
                        else q("signin");
                      },
                      children: [
                        (0, $.jsx)("span", { className: "bn-row-icon", children: (0, $.jsx)(f, { name: "shield", size: 18 }) }),
                        (0, $.jsx)("span", { className: "bn-row-label", children: e.lang === "en" ? "Password" : "كلمة السر" }),
                        (0, $.jsx)("span", { className: "bn-row-tail", children: (0, $.jsx)(f, { name: "chevron", size: 14 }) }),
                      ],
                    }),
                    (0, $.jsxs)("button", {
                      type: "button",
                      className: "bn-row",
                      onClick: () => q("verify"),
                      children: [
                        (0, $.jsx)("span", { className: "bn-row-icon", children: (0, $.jsx)(f, { name: "shield", size: 18 }) }),
                        (0, $.jsx)("span", { className: "bn-row-label", children: e.lang === "en" ? "Verification" : "حالة التوثيق" }),
                        (0, $.jsx)("span", { className: "bn-row-value" + (ie ? " is-ok" : ""), children: n(ie ? "verifiedPro" : "notVerified") }),
                        (0, $.jsx)("span", { className: "bn-row-tail", children: (0, $.jsx)(f, { name: "chevron", size: 14 }) }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, $.jsxs)("div", {
              className: "bn-group",
              children: [
                (0, $.jsx)("h3", { className: "bn-group-title", children: e.lang === "en" ? "Privacy and security" : "الخصوصية والأمان" }),
                (0, $.jsx)("div", { className: "bn-group-body", children: (0, $.jsxs)(Qe.Fragment, { children: [(0, $.jsx)(D1, {}), (0, $.jsx)(A1, {})] }) }),
              ],
            }),
            (0, $.jsxs)("div", {
              className: "bn-group",
              children: [
                (0, $.jsx)("h3", { className: "bn-group-title", children: e.lang === "en" ? "Notifications" : "الإشعارات" }),
                (0, $.jsx)("div", {
                  className: "bn-group-body",
                  children: (0, $.jsxs)("button", {
                    type: "button",
                    className: "bn-row" + (nt ? " is-on" : ""),
                    "aria-pressed": nt,
                    onClick: () => {
                      let v = !nt;
                      setNt(v);
                      try {
                        localStorage.setItem("arx.notify", v ? "1" : "0");
                      } catch (err) {}
                    },
                    children: [
                      (0, $.jsx)("span", { className: "bn-row-icon", children: (0, $.jsx)(f, { name: "bell", size: 18 }) }),
                      (0, $.jsx)("span", { className: "bn-row-label", children: n("notifications") }),
                      (0, $.jsx)("span", { className: "bn-switch", "aria-hidden": "true", children: (0, $.jsx)("span", { className: "bn-knob" }) }),
                    ],
                  }),
                }),
              ],
            }),
            (0, $.jsxs)("div", {
              className: "bn-group",
              children: [
                (0, $.jsx)("h3", { className: "bn-group-title", children: e.lang === "en" ? "Display" : "العرض" }),
                (0, $.jsxs)("div", {
                  className: "bn-group-body",
                  children: [
                    (0, $.jsxs)("button", {
                      type: "button",
                      className: "bn-row" + (a === "dark" ? " is-on" : ""),
                      "aria-pressed": a === "dark",
                      onClick: () => c(a === "light" ? "dark" : "light"),
                      children: [
                        (0, $.jsx)("span", { className: "bn-row-icon", children: (0, $.jsx)(f, { name: a === "dark" ? "moon" : "sun", size: 18 }) }),
                        (0, $.jsx)("span", { className: "bn-row-label", children: n("darkMode") }),
                        (0, $.jsx)("span", { className: "bn-switch", "aria-hidden": "true", children: (0, $.jsx)("span", { className: "bn-knob" }) }),
                      ],
                    }),
                    (0, $.jsxs)("button", {
                      type: "button",
                      className: "bn-row",
                      onClick: () =>
                        window.arxChoice({
                          title: e.lang === "en" ? "Language" : "اللغة",
                          options: [
                            { label: "العربية", on: T === "ar", onClick: () => b("ar") },
                            { label: "English", on: T === "en", onClick: () => b("en") },
                          ],
                        }),
                      children: [
                        (0, $.jsx)("span", { className: "bn-row-icon", children: (0, $.jsx)(f, { name: "compass", size: 18 }) }),
                        (0, $.jsx)("span", { className: "bn-row-label", children: n("languageRow") }),
                        (0, $.jsx)("span", { className: "bn-row-value", children: n("langName") }),
                        (0, $.jsx)("span", { className: "bn-row-tail", children: (0, $.jsx)(f, { name: "chevron", size: 14 }) }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, $.jsxs)("div", {
              className: "bn-group",
              children: [
                (0, $.jsx)("h3", { className: "bn-group-title", children: e.lang === "en" ? "Support" : "الدعم" }),
                (0, $.jsxs)("div", {
                  className: "bn-group-body",
                  children: [
                    (0, $.jsxs)("button", {
                      type: "button",
                      className: "bn-row",
                      onClick: () => {
                        window.arxOpenActivityFeed
                          ? window.arxOpenActivityFeed()
                          : window.arxOpenActivity &&
                            window.arxOpenActivity();
                      },
                      children: [
                        (0, $.jsx)("span", { className: "bn-row-icon", children: (0, $.jsx)(f, { name: "bell", size: 18 }) }),
                        (0, $.jsx)("span", { className: "bn-row-label", children: n("activity") }),
                        (0, $.jsx)("span", { className: "bn-row-tail", children: (0, $.jsx)(f, { name: "chevron", size: 14 }) }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.mode === "live" &&
              (0, $.jsxs)("div", {
                className: "bn-group",
                children: [
                  (0, $.jsx)("h3", { className: "bn-group-title", children: e.lang === "en" ? "Signed in" : "الحساب المسجل" }),
                  (0, $.jsxs)("div", {
                    className: "bn-group-body",
                    children: [
                      (0, $.jsxs)("div", {
                        className: "bn-row bn-row-static",
                        children: [
                          (0, $.jsx)("span", { className: "bn-row-icon", children: (0, $.jsx)(f, { name: "user", size: 18 }) }),
                          (0, $.jsxs)("span", { className: "bn-row-label", children: [n("liveAccount"), (0, $.jsx)("span", { className: "bn-row-sub", children: e.liveEmail || n("liveMode") })] }),
                        ],
                      }),
                      (0, $.jsxs)("button", {
                        type: "button",
                        className: "bn-row bn-row-danger",
                        onClick: () => {
                          e.signOutLive();
                        },
                        children: [
                          (0, $.jsx)("span", { className: "bn-row-icon", children: (0, $.jsx)(f, { name: "close", size: 18 }) }),
                          (0, $.jsx)("span", { className: "bn-row-label", children: n("liveSignOut") }),
                          (0, $.jsx)("span", { className: "bn-row-tail", children: (0, $.jsx)(f, { name: "chevron", size: 14 }) }),
                        ],
                      }),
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
              (0, $.jsx)("p", {
                className: "bn-note",
                children: n("noSavedYet"),
              }),
            (0, $.jsx)("div", {
              className: "bn-photo-grid",
              children: k.map((O) =>
                (0, $.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "bn-photo-cell",
                    onClick: () => {
                      q("profile");
                      t(O.id);
                    },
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
            (0, $.jsx)("p", {
              className: "bn-note",
              children: n("aboutPhotos"),
            }),
          ],
        }),
      ],
    });
  }
