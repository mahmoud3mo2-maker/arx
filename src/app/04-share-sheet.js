
  var Er = ee(Ie()),
    S4 = [
      "\u{1F600}",
      "\u{1F604}",
      "\u{1F601}",
      "\u{1F605}",
      "\u{1F602}",
      "\u{1F642}",
      "\u{1F609}",
      "\u{1F60D}",
      "\u{1F618}",
      "\u{1F60E}",
      "\u{1F914}",
      "\u{1F610}",
      "\u{1F634}",
      "\u{1F622}",
      "\u{1F62D}",
      "\u{1F621}",
      "\u{1F44D}",
      "\u{1F44E}",
      "\u{1F44F}",
      "\u{1F64F}",
      "\u{1F4AA}",
      "\u{1F91D}",
      "\u270C\uFE0F",
      "\u{1F44C}",
      "\u2764\uFE0F",
      "\u{1F499}",
      "\u{1F525}",
      "\u2728",
      "\u{1F389}",
      "\u{1F3E0}",
      "\u{1F3E2}",
      "\u{1F3D7}\uFE0F",
      "\u{1F511}",
      "\u{1F4D0}",
      "\u{1F6E0}\uFE0F",
      "\u{1F527}",
      "\u26A1",
      "\u{1F6BF}",
      "\u{1F9F1}",
      "\u{1F528}",
      "\u{1F4B0}",
      "\u{1F4DE}",
      "\u{1F4F7}",
      "\u{1F4CD}",
      "\u2705",
      "\u274C",
      "\u2B50",
      "\u{1F54C}",
    ],
    f1 = ["\u2764\uFE0F", "\u{1F602}", "\u{1F44D}", "\u{1F62E}"];
  function ra({ onPick: e, onClose: n }) {
    return (0, Er.jsxs)("div", {
      className: "bn-emoji-panel",
      role: "dialog",
      "aria-label": "Emoji",
      children: [
        (0, Er.jsxs)("div", {
          className: "bn-emoji-head",
          children: [
            (0, Er.jsx)("span", { children: "Emoji" }),
            (0, Er.jsx)("button", {
              type: "button",
              className: "bn-icon-btn",
              onClick: n,
              "aria-label": "Close",
              children: "\u00d7",
            }),
          ],
        }),
        (0, Er.jsx)("div", {
          className: "bn-emoji-grid",
          children: S4.map((i) =>
            (0, Er.jsx)(
              "button",
              {
                type: "button",
                className: "bn-emoji-cell",
                onClick: () => e(i),
                children: i,
              },
              i,
            ),
          ),
        }),
      ],
    });
  }
  function ta(e, n, i) {
    if (!e) return n + i;
    let r = e.selectionStart ?? n.length,
      t = e.selectionEnd ?? n.length,
      s = n.slice(0, r) + i + n.slice(t);
    return (
      window.requestAnimationFrame(() => {
        e.focus();
        let o = r + i.length;
        try {
          e.setSelectionRange(o, o);
        } catch {}
      }),
      s
    );
  }
  var be = ee(Ie());
  function _arxTint(s) {
    var pal = ["#3b5bdb", "#0b7285", "#5f3dc4", "#a61e4d", "#2b8a3e", "#c2410c"],
      str = String(s || ""),
      h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 997;
    return pal[h % pal.length];
  }
  function Ls({
    targetId: e,
    seed: n = [],
    signedIn: i,
    onSignIn: r,
    onClose: t,
    onCountChange: s,
    t: o,
    title: U,
    empty: a,
    kind: kd = "reel",
  }) {
    let [c, T] = (0, An.useState)(null),
      [_sl, _setSl] = (0, An.useState)({}),
      [b, q] = (0, An.useState)({}),
      [F, Q] = (0, An.useState)(new Set()),
      [y, K] = (0, An.useState)(""),
      [d, u] = (0, An.useState)(!1),
      [p, A] = (0, An.useState)(""),
      [k, I] = (0, An.useState)(!1),
      [R, h] = (0, An.useState)(null),
      [rp, sp] = (0, An.useState)(null),
      M = (0, An.useRef)(null),
      j = (0, An.useRef)(null);
    async function E() {
      try {
        let S = await (kd === "listing" ? naL(e) : na(e));
        (T(S), s?.(S.length));
        let N = S.map((ce) => ce.id);
        if (N.length) {
          let [ce, J] = await Promise.all([
            kd === "listing" ? qlL(N) : ql(N),
            i ? (kd === "listing" ? IlL() : Il()) : Promise.resolve([]),
          ]);
          (q(ce),
            Q(
              new Set(
                J.filter((B) => N.includes(B.comment_id)).map(
                  (B) => B.comment_id + "|" + B.emoji,
                ),
              ),
            ));
        } else (q({}), Q(new Set()));
      } catch {
        T([]);
      }
    }
    (0, An.useEffect)(() => {
      E();
    }, [e, i]);
    async function V() {
      let S = y.trim();
      if (!(!S || d)) {
        if (!i) {
          r();
          return;
        }
        (u(!0), A(""));
        try {
          (await (kd === "listing" ? MsL(e, S, rp && rp.id) : Ms(e, S)),
            K(""),
            sp(null),
            await E());
        } catch (N) {
          A(le ? le(N) : o("commentFailed"));
        } finally {
          u(!1);
        }
      }
    }
    async function Z(S, N) {
      if ((h(null), !i)) {
        r();
        return;
      }
      let ce = S + "|" + N,
        J = F.has(ce);
      (Q((H) => {
        let ie = new Set(H);
        return (J ? ie.delete(ce) : ie.add(ce), ie);
      }),
        q((H) => {
          let ie = (H[S] || []).map((P) => ({ ...P })),
            me = ie.find((P) => P.emoji === N);
          return (
            J
              ? me && (me.reaction_count = Math.max(0, me.reaction_count - 1))
              : me
                ? (me.reaction_count += 1)
                : ie.push({ emoji: N, reaction_count: 1 }),
            { ...H, [S]: ie.filter((P) => P.reaction_count > 0) }
          );
        }));
      try {
        kd === "listing"
          ? J
            ? await ZL(S, N)
            : await zL(S, N)
          : J
            ? await Z$(S, N)
            : await z$(S, N);
      } catch {
        A(o("commentFailed"));
      }
      let B = (c || []).map((H) => H.id);
      if (B.length) {
        let [H, ie] = await Promise.all([ql(B), Il()]);
        (q(H),
          Q(
            new Set(
              ie
                .filter((me) => B.includes(me.comment_id))
                .map((me) => me.comment_id + "|" + me.emoji),
            ),
          ));
      }
    }
    function w(S) {
      (M.current && window.clearTimeout(M.current),
        (M.current = window.setTimeout(() => {
          (h(S), (M.current = null));
        }, 420)));
    }
    function Y() {
      M.current && (window.clearTimeout(M.current), (M.current = null));
    }
    let re = c || [],
      de = re.length + n.length,
      fe = (0, An.useMemo)(() => re.slice().reverse(), [c]);
    let _roots = [],
      _kids = {};
    fe.forEach((S) => {
      S.parent_id
        ? (_kids[S.parent_id] = _kids[S.parent_id] || []).push(S)
        : _roots.push(S);
    });
    let _ordered = [];
    _roots.forEach((S) => {
      _ordered.push({ c: S, r: !1 });
      (_kids[S.id] || []).forEach((N2) => _ordered.push({ c: N2, r: !0 }));
    });
    Object.keys(_kids).forEach((pid) => {
      _roots.some((S) => S.id === pid) ||
        _kids[pid].forEach((N2) => _ordered.push({ c: N2, r: !1 }));
    });
    return (0, h1.createPortal)(
      (0, be.jsx)("div", {
        className: "bn-modal-back is-comments",
        onClick: t,
        children: (0, be.jsxs)("div", {
          className: "bn-sheet bn-comments-sheet",
          onClick: (S) => S.stopPropagation(),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": U || o("comments"),
          children: [
            (0, be.jsx)("span", {
              className: "bn-sheet-grip",
              "aria-hidden": "true",
            }),
            (0, be.jsxs)("header", {
              className: "bn-comments-head",
              children: [
                (0, be.jsxs)("h2", {
                  children: [
                    U || o("comments"),
                    de > 0 &&
                      (0, be.jsx)("span", {
                        className: "bn-comments-count",
                        children: zxCountText(o, "comment", de),
                      }),
                  ],
                }),
                (0, be.jsx)("button", {
                  type: "button",
                  className: "bn-icon-btn",
                  onClick: t,
                  "aria-label": o("close"),
                  children: (0, be.jsx)(f, { name: "close", size: 18 }),
                }),
              ],
            }),
            (0, be.jsxs)("ul", {
              className: "bn-comments-list",
              children: [
                de === 0 &&
                  (0, be.jsx)("li", {
                    className: "bn-comments-empty",
                    children: a || o("noComments"),
                  }),
                n.map((S) =>
                  (0, be.jsxs)(
                    "li",
                    {
                      className: "bn-comment is-seed",
                      children: [
                        (0, be.jsx)("span", {
                          className: "bn-comment-avatar",
                          "aria-hidden": "true",
                          style: { background: _arxTint(S.name) },
                          children: _arxIni(S.name),
                        }),
                        (0, be.jsxs)("span", {
                          className: "bn-comment-body",
                          children: [
                            (0, be.jsx)("span", {
                              className: "bn-comment-name",
                              children: S.name,
                            }),
                            (0, be.jsx)("span", {
                              className: "bn-comment-text",
                              children: S.text,
                            }),
                            S.time &&
                              (0, be.jsx)("span", {
                                className: "bn-comment-time",
                                children:
                                  S.time && typeof S.time === "object"
                                    ? arxIsEn()
                                      ? S.time.en
                                      : S.time.ar
                                    : S.time,
                              }),
                            (0, be.jsx)("span", {
                              className: "bn-comment-acts",
                              children: (0, be.jsxs)("button", {
                                type: "button",
                                className:
                                  "bn-comment-like" +
                                  (_sl[S.id] ? " is-on" : ""),
                                "aria-pressed": !!_sl[S.id],
                                "aria-label": _sl[S.id] ? o("unlike") : o("like"),
                                onClick: () =>
                                  _setSl((H) => ({ ...H, [S.id]: !H[S.id] })),
                                children: [
                                  (0, be.jsx)(f, {
                                    name: "heart",
                                    size: 13,
                                    filled: !!_sl[S.id],
                                  }),
                                  (Number(S.likes || 0) + (_sl[S.id] ? 1 : 0) ||
                                    null) &&
                                    (0, be.jsx)("span", {
                                      children: Number(
                                        Number(S.likes || 0) +
                                          (_sl[S.id] ? 1 : 0),
                                      ).toLocaleString(arxLocale()),
                                    }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      ],
                    },
                    S.id,
                  ),
                ),
                _ordered.map((_it) => {
                  let S = _it.c,
                    _isRep = _it.r,
                    N =
                      (S.profile &&
                        (S.profile.display_name || S.profile.handle)) ||
                      o("arxMember"),
                    ce = b[S.id] || [];
                  return (0, be.jsxs)(
                    "li",
                    {
                      className: "bn-comment" + (_isRep ? " is-reply" : ""),
                      style: _isRep ? { marginInlineStart: "30px" } : void 0,
                      children: [
                        (0, be.jsx)("span", {
                          className: "bn-comment-avatar",
                          "aria-hidden": "true",
                          style: { background: _arxTint(N) },
                          children: (N || "A").slice(0, 2).toUpperCase(),
                        }),
                        (0, be.jsxs)("span", {
                          className: "bn-comment-body",
                          onPointerDown: () => w(S.id),
                          onPointerUp: Y,
                          onPointerLeave: Y,
                          onPointerCancel: Y,
                          onContextMenu: (J) => {
                            (J.preventDefault(), h(S.id));
                          },
                          children: [
                            (0, be.jsx)("span", {
                              className: "bn-comment-name",
                              children: N,
                            }),
                            (0, be.jsx)("span", {
                              className: "bn-comment-text",
                              children: S.body,
                            }),
                            (0, be.jsx)("span", {
                              className: "bn-comment-acts",
                              children: (0, be.jsxs)("button", {
                                type: "button",
                                className:
                                  "bn-comment-like" +
                                  (F.has(S.id + "|\u2764\ufe0f")
                                    ? " is-on"
                                    : ""),
                                onClick: () => void Z(S.id, "\u2764\ufe0f"),
                                "aria-pressed": F.has(S.id + "|\u2764\ufe0f"),
                                "aria-label": F.has(S.id + "|\u2764\ufe0f")
                                  ? o("unlike")
                                  : o("like"),
                                children: [
                                  (0, be.jsx)(f, {
                                    name: "heart",
                                    size: 13,
                                    filled: F.has(S.id + "|\u2764\ufe0f"),
                                  }),
                                  (() => {
                                    let _h = ce.find(
                                      (J) => J.emoji === "\u2764\ufe0f",
                                    );
                                    return _h && _h.reaction_count > 0
                                      ? (0, be.jsx)("span", {
                                          children: Number(
                                            _h.reaction_count,
                                          ).toLocaleString(arxLocale()),
                                        })
                                      : null;
                                  })(),
                                ],
                              }),
                            }),
                            ce.filter((J) => J.emoji !== "\u2764\ufe0f").length > 0 &&
                              (0, be.jsx)("span", {
                                className: "bn-react-chips",
                                children: ce.filter((J) => J.emoji !== "\u2764\ufe0f").map((J) =>
                                  (0, be.jsxs)(
                                    "button",
                                    {
                                      type: "button",
                                      className:
                                        "bn-react-chip" +
                                        (F.has(S.id + "|" + J.emoji)
                                          ? " is-mine"
                                          : ""),
                                      onClick: () => void Z(S.id, J.emoji),
                                      children: [
                                        (0, be.jsx)("span", {
                                          "aria-hidden": "true",
                                          children: J.emoji,
                                        }),
                                        J.reaction_count,
                                      ],
                                    },
                                    J.emoji,
                                  ),
                                ),
                              }),
                            R === S.id &&
                              (0, be.jsx)("span", {
                                className: "bn-react-pick",
                                role: "group",
                                "aria-label": o("react"),
                                children: f1.map((J) =>
                                  (0, be.jsx)(
                                    "button",
                                    {
                                      type: "button",
                                      className: "bn-react-pick-btn",
                                      onClick: () => void Z(S.id, J),
                                      children: J,
                                    },
                                    J,
                                  ),
                                ),
                              }),
                            kd === "listing" &&
                              i &&
                              (0, be.jsx)("button", {
                                type: "button",
                                onClick: () => sp({ id: S.id, name: N }),
                                style: {
                                  background: "transparent",
                                  border: 0,
                                  padding: "2px 0 0",
                                  color: "var(--bn-ink-3)",
                                  fontSize: "11.5px",
                                  cursor: "pointer",
                                  textAlign: "start",
                                },
                                children: o("reply"),
                              }),
                          ],
                        }),
                      ],
                    },
                    S.id,
                  );
                }),
              ],
            }),
            rp &&
              (0, be.jsxs)("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 16px 0",
                  fontSize: "12px",
                  color: "var(--bn-ink-3)",
                },
                children: [
                  (0, be.jsx)("span", {
                    children: o("replyingTo") + rp.name,
                  }),
                  (0, be.jsx)("button", {
                    type: "button",
                    onClick: () => sp(null),
                    "aria-label": o("close"),
                    style: {
                      background: "transparent",
                      border: 0,
                      color: "var(--bn-ink-3)",
                      fontSize: "15px",
                      cursor: "pointer",
                      lineHeight: 1,
                    },
                    children: "\u00d7",
                  }),
                ],
              }),
            (0, be.jsx)("div", {
              className: "bn-comments-compose",
              children: i
                ? (0, be.jsxs)(be.Fragment, {
                    children: [
                      (0, be.jsx)("button", {
                        type: "button",
                        className: "bn-icon-btn bn-emoji-btn",
                        onClick: () => I((S) => !S),
                        "aria-label": o("emoji"),
                        "aria-expanded": k,
                        children: (0, be.jsxs)("svg", {
                          width: "20",
                          height: "20",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "1.7",
                          strokeLinecap: "round",
                          "aria-hidden": "true",
                          children: [
                            (0, be.jsx)("circle", {
                              cx: "12",
                              cy: "12",
                              r: "9",
                            }),
                            (0, be.jsx)("path", {
                              d: "M8.4 14.2a4.4 4.4 0 0 0 7.2 0",
                            }),
                            (0, be.jsx)("path", { d: "M9 9.6h.01M15 9.6h.01" }),
                          ],
                        }),
                      }),
                      (0, be.jsx)("input", {
                        ref: j,
                        className: "bn-input",
                        value: y,
                        onChange: (S) => K(S.target.value),
                        onKeyDown: (S) => {
                          S.key === "Enter" && (S.preventDefault(), V());
                        },
                        placeholder: o("writeComment"),
                        "aria-label": o("writeComment"),
                        enterKeyHint: "send",
                      }),
                      (0, be.jsx)("button", {
                        type: "button",
                        className: "bn-send bn-send-lg",
                        onClick: () => void V(),
                        disabled: !y.trim() || d,
                        "aria-label": o("send"),
                        children: (0, be.jsx)(f, { name: "send", size: 16 }),
                      }),
                      k &&
                        (0, be.jsx)(ra, {
                          onPick: (S) => K(ta(j.current, S, y)),
                          onClose: () => I(!1),
                        }),
                    ],
                  })
                : (0, be.jsx)("button", {
                    type: "button",
                    className: "bn-input bn-reply-off",
                    onClick: r,
                    children: o("signInToComment"),
                  }),
            }),
            p && (0, be.jsx)("p", { className: "bn-error", children: p }),
          ],
        }),
      }),
      document.querySelector(".bn-root") || document.body,
    );
  }
  var C = ee(Ie());
  function Zn({ initials: e, tint: n, size: i = 40, ring: r, photo: t }) {
    return (0, C.jsx)("span", {
      className: "bn-avatar" + (r ? " is-ring" : "") + (t ? " has-photo" : ""),
      style: {
        width: i,
        height: i,
        fontSize: Math.round(i * 0.36),
        background: n,
      },
      "aria-hidden": "true",
      children: t ? (0, C.jsx)("img", { src: t, alt: "", loading: "lazy" }) : e,
    });
  }
  var g4 = /\.(mp4|webm|mov|m4v)(\?|$)/i;
  function sa(e) {
    return g4.test(e || "");
  }
  function hl({ photos: e, alt: n, onOpen: i }) {
    let [r, t] = (0, Ii.useState)(0),
      s = (0, Ii.useRef)(null);
    if (!e.length) return null;
    let o = e.find((U) => !sa(U));
    return e.length === 1
      ? sa(e[0])
        ? (0, C.jsx)("div", {
            className: "bn-photo-slide bn-photo-video",
            children: [
              (0, C.jsx)("video", {
                src: e[0],
                controls: !1,
                muted: !0,
                loop: !0,
                playsInline: !0,
                preload: "metadata",
                poster: o,
                className: "bn-post-video",
              }),
              (0, C.jsx)("button", {
                type: "button",
                className: "bn-post-play",
                onClick: arxPlay,
                "aria-label": "تشغيل",
                children: "▶",
              }),
            ],
          })
        : (0, C.jsx)("button", {
            type: "button",
            className: "bn-photo-slide",
            onClick: i,
            "aria-label": n,
            children: (0, C.jsx)("img", {
              src: e[0],
              alt: n,
              loading: "lazy",
              decoding: "async",
            }),
          })
      : (0, C.jsxs)("div", {
          className: "bn-carousel",
          children: [
            (0, C.jsx)("div", {
              className: "bn-carousel-track",
              ref: s,
              onScroll: () => {
                let U = s.current;
                if (!U || !U.clientWidth) return;
                let a = Math.round(Math.abs(U.scrollLeft) / U.clientWidth);
                a !== r && t(Math.min(a, e.length - 1));
              },
              children: e.map((U, a) =>
                sa(U)
                  ? (0, C.jsx)(
                      "div",
                      {
                        className: "bn-carousel-slide bn-photo-video",
                        children: [
                          (0, C.jsx)("video", {
                            src: U,
                            controls: !1,
                            muted: !0,
                            loop: !0,
                            playsInline: !0,
                            preload: "metadata",
                            poster: o,
                            className: "bn-post-video",
                          }),
                          (0, C.jsx)("button", {
                            type: "button",
                            className: "bn-post-play",
                            onClick: arxPlay,
                            "aria-label": "تشغيل",
                            children: "▶",
                          }),
                        ],
                      },
                      U.slice(0, 24) + a,
                    )
                  : (0, C.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "bn-carousel-slide",
                        onClick: i,
                        "aria-label": n,
                        children: (0, C.jsx)("img", {
                          src: U,
                          alt: "",
                          loading: a === 0 ? "eager" : "lazy",
                          decoding: "async",
                        }),
                      },
                      U.slice(0, 24) + a,
                    ),
              ),
            }),
            (0, C.jsxs)("span", {
              className: "bn-carousel-count",
              children: [r + 1, "/", e.length],
            }),
            (0, C.jsx)("span", {
              className: "bn-carousel-dots",
              "aria-hidden": "true",
              children: e.map((U, a) =>
                (0, C.jsx)("i", { className: a === r ? "is-on" : "" }, a),
              ),
            }),
          ],
        });
  }
  var __fol = null;
  async function __folSet() {
    if (__fol) return __fol;
    try {
      __fol = new Set(await BU());
    } catch {
      __fol = new Set();
    }
    return __fol;
  }
  function oa({ post: e, bare: n = !1 }) {
    let i = (0, Ii.useContext)(qe),
      {
        t: r,
        tr: t,
        liked: s,
        toggleLike: o,
        saved: U,
        toggleSave: a,
        hidePost: c,
        unfollowUser: T,
        openChat: b,
        openPost: q,
      } = i,
      [F, Q] = (0, Ii.useState)(!1),
      [y, K] = (0, Ii.useState)(0),
      [d, u] = (0, Ii.useState)(!1),
      [p, A] = (0, Ii.useState)(!1),
      k =
        i.mode === "live"
          ? i.liveProfile
            ? e.authorId === i.liveProfile.id
            : !1
          : e.authorId === "me";
    (0, Ii.useEffect)(() => {
      if (i.mode !== "live" || k) return;
      let Y = !0;
      __folSet()
        .then((re) => {
          Y && A(re.has(e.authorId));
        })
        .catch(() => {});
      return () => {
        Y = !1;
      };
    }, [i.mode, e.authorId, k]);
    async function I() {
      if (i.mode !== "live") {
        (i.setFlash(r("signInToFollow")), i.go("signin"));
        return;
      }
      try {
        if (p) {
          (await Wi(e.authorId), A(!1), __fol && __fol.delete(e.authorId));
        } else {
          (await hr(e.authorId), A(!0), __fol && __fol.add(e.authorId));
        }
      } catch (Y) {
        i.setFlash(le(Y));
      }
    }
    let [R, h] = (0, Ii.useState)(e.id === "p1" ? 12 : 0),
      M = !!s[e.id],
      j = (i.authors && i.authors[e.authorId]) || vs[e.authorId] || vs.me,
      E = (
        e.photos && e.photos.length ? e.photos : e.photo ? [e.photo] : []
      ).filter(Boolean),
      V = (e.comments || []).map((Y) => ({
        id: Y.id,
        name: t(Y.name),
        text: t(Y.text),
        time: t(Y.time),
      })),
      Z = y || V.length,
      AC = (0, C.jsxs)("div", {
        className: "bn-actions",
        children: [
          (0, C.jsxs)("button", {
            type: "button",
            className: "bn-act" + (M ? " is-on" : ""),
            onClick: () => o(e.id),
            "aria-pressed": M,
            children: [
              (0, C.jsx)(f, { name: "heart", size: 19, filled: M }),
              (e.likes || 0) > 0 &&
                (0, C.jsx)("span", {
                  className: "bn-act-count",
                  children: Number(e.likes || 0).toLocaleString(arxLocale()),
                }),
              (0, C.jsx)("span", {
                className: "bn-act-label",
                children: zxCountText(r, "like", e.likes || 0),
              }),
            ],
          }),
          (0, C.jsxs)("button", {
            type: "button",
            className: "bn-act" + (F ? " is-on" : ""),
            onClick: () => Q(!0),
            "aria-expanded": F,
            children: [
              (0, C.jsx)(f, { name: "comment", size: 19 }),
              Z > 0 &&
                (0, C.jsx)("span", {
                  className: "bn-act-count",
                  children: Number(Z || 0).toLocaleString(arxLocale()),
                }),
              (0, C.jsx)("span", {
                className: "bn-act-label",
                children: zxCountText(r, "comment", Z),
              }),
            ],
          }),
          (0, C.jsxs)("button", {
            type: "button",
            className: "bn-act" + (d ? " is-on" : ""),
            onClick: () =>
              window.arxShareSheet({
                itemTitle: t(e.title),
                url: window.arxItemUrl("post", e.id),
                sendLabel: r("sendInChat"),
                onSend: function () {
                  (h((Y) => Y + 1), window.arxShare(e.id, "post"));
                },
              }),
            "aria-expanded": d,
            children: [
              (0, C.jsx)(f, { name: "share", size: 19 }),
              (e.shares || 0) > 0 &&
                (0, C.jsx)("span", {
                  className: "bn-act-count",
                  children: Number(e.shares || 0).toLocaleString(arxLocale()),
                }),
              (0, C.jsx)("span", {
                className: "bn-act-label",
                children: r("share"),
              }),
            ],
          }),
          (0, C.jsxs)("button", {
            type: "button",
            className: "bn-act bn-act-save" + (U[e.id] ? " is-on" : ""),
            onClick: () => a(e.id),
            "aria-pressed": !!U[e.id],
            "aria-label": U[e.id] ? r("unsave") : r("save"),
            children: [
              (0, C.jsx)(f, { name: "bookmark", size: 19, filled: !!U[e.id] }),
              (0, C.jsx)("span", {
                className: "bn-act-label",
                children: U[e.id] ? r("savedLabel") : r("save"),
              }),
            ],
          }),
        ],
      }),
      w = (0, C.jsxs)(C.Fragment, {
        children: [
          (0, C.jsxs)("header", {
            className: "bn-post-head",
            children: [
              (0, C.jsx)("span", {
                onClick: (Y) => {
                  (Y.stopPropagation(),
                    i.mode === "live" && /^[0-9a-f-]{36}$/.test(e.authorId)
                      ? i.openUser({ type: "live", id: e.authorId })
                      : i.openUser({ type: "demo", authorId: e.authorId }));
                },
                children: (0, C.jsx)(Zn, {
                  initials: t(j.initials),
                  tint: j.tint,
                  photo: j.photo,
                }),
              }),
              (0, C.jsxs)("div", {
                className: "bn-post-who",
                children: [
                  (0, C.jsxs)("div", {
                    className: "bn-name-row",
                    children: [
                      (0, C.jsx)("span", {
                        className: "bn-name bn-tap",
                        role: "button",
                        tabIndex: 0,
                        onClick: (Y) => {
                          (Y.stopPropagation(),
                            i.mode === "live" &&
                            /^[0-9a-f-]{36}$/.test(e.authorId)
                              ? i.openUser({ type: "live", id: e.authorId })
                              : i.openUser({
                                  type: "demo",
                                  authorId: e.authorId,
                                }));
                        },
                        children: t(j.name),
                      }),
                      j.verified &&
                        (0, C.jsx)("span", {
                          className: "bn-verified",
                          title: r("verified"),
                          children: (0, C.jsx)(dn, {}),
                        }),
                      !k &&
                        (0, C.jsx)("button", {
                          type: "button",
                          className: "bn-follow" + (p ? " is-following" : ""),
                          onClick: (Y) => {
                            (Y.stopPropagation(), I());
                          },
                          children: r(p ? "following" : "follow"),
                        }),
                      e.sample &&
                        (0, C.jsx)("span", {
                          className: "bn-sample",
                          children: r("sampleTag"),
                        }),
                    ],
                  }),
                  (0, C.jsxs)("div", {
                    className: "bn-post-sub",
                    children: [
                      (0, C.jsx)("span", {
                        children: j.role
                          ? t(
                              kn["role_" + j.role]
                                ? "role_" + j.role
                                : j.role,
                            )
                          : "",
                      }),
                      (0, C.jsx)("span", {
                        className: "bn-dot",
                        "aria-hidden": "true",
                        children: "\u00b7",
                      }),
                      (0, C.jsx)("span", { children: t(e.time) }),
                    ],
                  }),
                ],
              }),
              (0, C.jsx)(ia, {
                target: {
                  type: "listing",
                  id:
                    e.id.startsWith("sp-") || /^[a-z]\d+$/.test(e.id)
                      ? null
                      : e.id,
                  label: t(e.title),
                },
                actions: [
                  ...(k
                    ? [
                        {
                          key: "delete",
                          label:
                            i.lang === "ar" ? "حذف الإعلان" : "Delete post",
                          icon: "close",
                          onClick: () => {
                            window.arxConfirmSheet({
                              title:
                                i.lang === "ar"
                                  ? "حذف الإعلان؟"
                                  : "Delete this post?",
                              body:
                                i.lang === "ar"
                                  ? "هيتشال من الفيد ومن البروفايل، والفيديو من التخزين، ومش هينفع ترجعه."
                                  : "It leaves your feed and profile, the file is removed from storage, and it cannot be undone.",
                              confirmLabel: i.lang === "ar" ? "احذف" : "Delete",
                              onYes: async function () {
                                try {
                                  await J$(e.id);
                                  await arxDeleteMediaUrls(E);
                                  await i.reloadLive();
                                  i.setFlash(
                                    i.lang === "ar" ? "اتحذف." : "Deleted.",
                                  );
                                } catch (Y) {
                                  i.setFlash(le(Y));
                                }
                              },
                            });
                          },
                        },
                      ]
                    : []),
                  {
                    key: "save",
                    label: U[e.id] ? r("unsave") : r("save"),
                    icon: "bookmark",
                    onClick: () => a(e.id),
                  },
                  {
                    key: "copy",
                    label: r("copyLink"),
                    icon: "share",
                    onClick: () => {
                      let Y =
                        "Arx \u00b7 " +
                        t(e.title) +
                        "\n" +
                        window.arxItemUrl("post", e.id);
                      navigator.clipboard
                        .writeText(Y)
                        .then(() => i.setFlash(r("storyCopied")))
                        .catch(() => i.setFlash(Y));
                    },
                  },
                  {
                    key: "hide",
                    label: r("hidePost"),
                    icon: "close",
                    onClick: () => c(e.id),
                  },
                  ...(i.mode === "live" &&
                  /^[0-9a-f-]{36}$/i.test(e.authorId) &&
                  e.authorId !== (i.liveProfile ? i.liveProfile.id : "")
                    ? [
                        {
                          key: "unfollow",
                          label: r("unfollow"),
                          icon: "user",
                          onClick: () => void T(e.authorId),
                        },
                      ]
                    : []),
                ],
              }),
              (0, C.jsx)("button", {
                type: "button",
                className: "bn-icon-btn bn-post-more",
                "aria-label": r("openPost"),
                onClick: () => q(e.id),
                children: (0, C.jsx)(f, { name: "chevron", size: 18 }),
              }),
            ],
          }),
          (0, C.jsxs)("div", {
            className: "bn-photo",
            children: [
              E.length > 0 &&
                (0, C.jsx)("span", {
                  className: "bn-media-tag",
                  children: E.some(sa) ? r("clipLabel") : r("photo"),
                }),
              E.length
                ? (0, C.jsx)(hl, {
                    photos: E,
                    alt: t(e.title),
                    onOpen: () => q(e.id),
                  })
                : (0, C.jsx)("button", {
                    type: "button",
                    className: "bn-photo-slide",
                    onClick: () => q(e.id),
                    "aria-label": r("openPost"),
                    children: (0, C.jsxs)("span", {
                      className: "bn-photo-missing",
                      children: [
                        (0, C.jsx)("span", {
                          className: "bn-photo-missing-kind",
                          children: r(e.kind),
                        }),
                        (0, C.jsx)("span", {
                          className: "bn-photo-missing-note",
                          children: r("noPhotosYet"),
                        }),
                      ],
                    }),
                  }),
            ],
          }),
          AC,
          (0, C.jsxs)("div", {
            className: "bn-post-body",
            children: [
              (0, C.jsxs)("div", {
                className: "bn-price-row",
                children: [
                  e.deal &&
                    (0, C.jsx)("span", {
                      className: "bn-deal-badge is-" + e.deal,
                      children: e.deal === "rent" ? r("forRent") : r("forSale"),
                    }),
                  (0, C.jsx)("span", {
                    className: "bn-price",
                    children: t(e.price),
                  }),
                  (0, C.jsxs)("button", {
                    type: "button",
                    className: "bn-chatbtn",
                    onClick: () => b(e),
                    children: [
                      (0, C.jsx)(f, { name: "chat", size: 15 }),
                      (0, C.jsx)("span", { children: r("chatNow") }),
                    ],
                  }),
                ],
              }),
              (0, C.jsx)("button", {
                type: "button",
                className: "bn-title bn-hover",
                onClick: () => q(e.id),
                children: t(e.title),
              }),
              (0, C.jsxs)("div", {
                className: "bn-loc",
                children: [
                  (0, C.jsx)(f, { name: "pin", size: 14 }),
                  (0, C.jsx)("span", { children: t(e.location) }),
                  e.kmText
                    ? (0, C.jsx)("span", {
                        className: "bn-km",
                        children: t(e.kmText),
                      })
                    : null,
                ],
              }),
              e.deal === "rent" && e.rent?.deposit
                ? (0, C.jsx)("p", {
                    className: "bn-deposit",
                    children: t(T$(e)),
                  })
                : null,
              (0, C.jsx)("ul", {
                className: "bn-specs",
                children: e.specs.map((Y, re) =>
                  (0, C.jsx)("li", { children: t(Y) }, re),
                ),
              }),
              (0, C.jsxs)("div", {
                className: "bn-rating",
                children: [
                  (0, C.jsx)(f, { name: "spark", size: 13, filled: !0 }),
                  (0, C.jsx)("b", {
                    children: Number(e.rating).toLocaleString(arxLocale(), {
                      minimumFractionDigits: 1,
                      maximumFractionDigits: 1,
                    }),
                  }),
                  (0, C.jsxs)("span", {
                    children: ["(", zxCountText(r, "review", e.reviews || 0), ")"],
                  }),
                  (e.views || 0) > 0 &&
                    (0, C.jsx)("span", {
                      children: " \u00b7 " + zxCountText(r, "view", e.views || 0),
                    }),
                ],
              }),
            ],
          }),
        ],
      });
    return (0, C.jsxs)("article", {
      className: "bn-card bn-post",
      "aria-label": t(e.title),
      children: [
        !n && w,
        n && AC,
        d &&
          (0, C.jsxs)("div", {
            className: "bn-panel bn-share",
            children: [
              (0, C.jsx)("p", {
                className: "bn-share-title",
                children: r("shareTitle"),
              }),
              (0, C.jsxs)("div", {
                className: "bn-share-row",
                children: [
                  (0, C.jsx)(zr, {
                    text:
                      "Arx \u00b7 " +
                      t(e.title) +
                      "\n" +
                      window.arxItemUrl("post", e.id),
                    label: r("copyLink"),
                    compact: !0,
                  }),
                  (0, C.jsxs)("button", {
                    type: "button",
                    className: "bn-ghost-btn",
                    onClick: () => {
                      (h((Y) => Y + 1), b(e));
                    },
                    children: [
                      (0, C.jsx)(f, { name: "send", size: 15 }),
                      (0, C.jsx)("span", { children: r("sendInChat") }),
                    ],
                  }),
                ],
              }),
              (0, C.jsx)("p", {
                className: "bn-note",
                children: r("shareNote"),
              }),
            ],
          }),
        F &&
          (0, C.jsx)(Ls, {
            targetId: e.id,
            kind: "listing",
            seed: i.mode === "live" ? [] : V,
            signedIn: i.mode === "live",
            onSignIn: () => {
              (Q(!1), i.go("signin"));
            },
            onClose: () => Q(!1),
            onCountChange: K,
            t: r,
          }),
      ],
    });
  }
  var ae = ee(Ze());
  var D4 = {
      id: "p-gallery",
      kind: "apartment",
      deal: "sale",
      photo: mi,
      photos: [mi, vr, $i, Oi],
      authorId: "a2",
      title: {
        en: "Furnished 3-bedroom with a full photo tour, Fifth Settlement",
        ar: "\u0634\u0642\u0629 \u0645\u0641\u0631\u0648\u0634\u0629 \u0663 \u063a\u0631\u0641 \u0628\u062c\u0648\u0644\u0629 \u0635\u0648\u0631 \u0643\u0627\u0645\u0644\u0629\u060c \u0627\u0644\u062a\u062c\u0645\u0639 \u0627\u0644\u062e\u0627\u0645\u0633",
      },
      price: { en: "EGP 4,850,000", ar: "\u0664\u066c\u0668\u0665\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
      location: {
        en: "Fifth Settlement, New Cairo",
        ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
      },
      specs: [
        { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
        { en: "145 m\u00b2", ar: "\u0661\u0664\u0665 \u0645\u062a\u0631" },
        { en: "4 photos", ar: "\u0664 \u0635\u0648\u0631" },
      ],
      body: {
        en: "Swipe through the flat: reception, kitchen, two bedrooms and the garden view. Viewing every day from 4 to 8.",
        ar: "\u0627\u062a\u0646\u0642\u0644 \u0628\u064a\u0646 \u0635\u0648\u0631 \u0627\u0644\u0634\u0642\u0629: \u0627\u0644\u0631\u064a\u0633\u0628\u0634\u0646 \u0648\u0627\u0644\u0645\u0637\u0628\u062e \u0648\u063a\u0631\u0641\u062a\u064a\u0646 \u0648\u0627\u0644\u0641\u064a\u0648 \u0639\u0644\u0649 \u0627\u0644\u062c\u0646\u064a\u0646\u0629. \u0627\u0644\u0645\u0639\u0627\u064a\u0646\u0629 \u0643\u0644 \u064a\u0648\u0645 \u0645\u0646 \u0664 \u0644\u0640 \u0668.",
      },
      time: {
        en: "35 m",
        ar: "\u0642\u0628\u0644 \u0663\u0665 \u062f\u0642\u064a\u0642\u0629",
      },
      likes: 87,
      rating: 4.8,
      reviews: 12,
      comments: [
        {
          id: "gc1",
          name: {
            en: "Amr Sobhy",
            ar: "\u0639\u0645\u0631\u0648 \u0635\u0628\u062D\u064A",
          },
          text: {
            en: "Is the kitchen open or closed?",
            ar: "\u0627\u0644\u0645\u0637\u0628\u062E \u0623\u0645\u0631\u064A\u0643\u064A \u0648\u0644\u0627 \u0645\u0642\u0641\u0648\u0644\u061F",
          },
          time: {
            en: "20 m",
            ar: "\u0642\u0628\u0644 \u0662\u0660 \u062f\u0642\u064a\u0642\u0629",
          },
        },
      ],
    },
    Gi = [D4, ...R$, ...A$, ...$$, ...E$],
    gt = [
      {
        id: "s1",
        name: {
          en: "Ahmed Samir",
          ar: "\u0623\u062D\u0645\u062F \u0633\u0645\u064A\u0631",
        },
        photo: ki,
        tint: "#3f3f3f",
        caption: {
          en: "Two units left in this building, Fifth Settlement.",
          ar: "\u0641\u0627\u0636\u0644 \u0648\u062D\u062F\u062A\u064A\u0646 \u0641\u064A \u0627\u0644\u0639\u0645\u0627\u0631\u0629 \u062F\u064A\u060C \u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633.",
        },
        time: {
          en: "2 h",
          ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u062A\u064A\u0646",
        },
      },
      {
        id: "s1b",
        name: {
          en: "Ahmed Samir",
          ar: "\u0623\u062D\u0645\u062F \u0633\u0645\u064A\u0631",
        },
        photo: Sn,
        tint: "#3f3f3f",
        caption: {
          en: "Same building, the 145 m\u00b2 flat, garden view.",
          ar: "\u0646\u0641\u0633 \u0627\u0644\u0639\u0645\u0627\u0631\u0629\u060c \u0627\u0644\u0634\u0642\u0629 \u0661\u0664\u0665 \u0645\u062a\u0631\u060c \u0641\u064a\u0648 \u0639\u0644\u0649 \u0627\u0644\u062c\u0646\u064a\u0646\u0629.",
        },
        time: {
          en: "2 h",
          ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u062A\u064A\u0646",
        },
      },
      {
        id: "s1c",
        name: {
          en: "Ahmed Samir",
          ar: "\u0623\u062D\u0645\u062F \u0633\u0645\u064A\u0631",
        },
        photo: mi,
        tint: "#3f3f3f",
        caption: {
          en: "And the furnished one on the third floor, ready today.",
          ar: "\u0648\u0627\u0644\u0645\u0641\u0631\u0648\u0634\u0629 \u0641\u064A \u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u062A\u0627\u0644\u062A\u060C \u062C\u0627\u0647\u0632\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647.",
        },
        time: {
          en: "2 h",
          ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u062A\u064A\u0646",
        },
      },
      {
        id: "s2",
        name: {
          en: "Nour Real Estate",
          ar: "\u0646\u0648\u0631 \u0644\u0644\u0639\u0642\u0627\u0631\u0627\u062A",
        },
        photo: $i,
        tint: "#4a4a4a",
        caption: {
          en: "New furnished flat, Sheikh Zayed, viewing today.",
          ar: "\u0634\u0642\u0629 \u0645\u0641\u0631\u0648\u0634\u0629 \u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F\u060C \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647.",
        },
        time: {
          en: "3 h",
          ar: "\u0642\u0628\u0644 \u0663 \u0633\u0627\u0639\u0627\u062a",
        },
      },
      {
        id: "s2b",
        name: {
          en: "Nour Real Estate",
          ar: "\u0646\u0648\u0631 \u0644\u0644\u0639\u0642\u0627\u0631\u0627\u062A",
        },
        photo: ri,
        tint: "#4a4a4a",
        caption: {
          en: "And a studio in the same compound, 55 m\u00b2.",
          ar: "\u0648\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0641\u064a \u0646\u0641\u0633 \u0627\u0644\u0643\u0645\u0628\u0648\u0646\u062f\u060c \u0665\u0665 \u0645\u062a\u0631.",
        },
        time: {
          en: "3 h",
          ar: "\u0642\u0628\u0644 \u0663 \u0633\u0627\u0639\u0627\u062a",
        },
      },
      {
        id: "s3",
        name: {
          en: "El-Banna Contracting",
          ar: "\u0627\u0644\u0628\u0646\u0627 \u0644\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
        },
        photo: Xr,
        tint: "#4f4f4f",
        caption: {
          en: "Villa in Sheikh Zayed, structure done in 40 days.",
          ar: "\u0641\u064a\u0644\u0627 \u0641\u064a \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f\u060c \u062e\u0644\u0635\u0646\u0627 \u0627\u0644\u0647\u064a\u0643\u0644 \u0641\u064a \u0664\u0660 \u064a\u0648\u0645.",
        },
        time: {
          en: "5 h",
          ar: "\u0642\u0628\u0644 \u0665 \u0633\u0627\u0639\u0627\u062a",
        },
      },
      {
        id: "s4",
        name: {
          en: "Tarek Mansour",
          ar: "\u0637\u0627\u0631\u0642 \u0645\u0646\u0635\u0648\u0631",
        },
        photo: Qn,
        tint: "#5a5a5a",
        caption: {
          en: "Sea view from the terrace, Ain Sokhna.",
          ar: "\u0627\u0644\u0641\u064A\u0648 \u0645\u0646 \u0627\u0644\u062A\u0631\u0627\u0633\u060C \u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629.",
        },
        time: {
          en: "6 h",
          ar: "\u0642\u0628\u0644 \u0666 \u0633\u0627\u0639\u0627\u062a",
        },
      },
      {
        id: "s5",
        name: {
          en: "Hassan Abdel Rahman",
          ar: "\u062D\u0633\u0646 \u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646",
        },
        photo: Zr,
        tint: "#6a6a6a",
        caption: {
          en: "Finished 90 m\u00b2 of porcelain in three days.",
          ar: "\u062e\u0644\u0635\u0646\u0627 \u0669\u0660 \u0645\u062a\u0631 \u0628\u0648\u0631\u0633\u0644\u064a\u0646 \u0641\u064a \u0663 \u0623\u064a\u0627\u0645.",
        },
        time: {
          en: "7 h",
          ar: "\u0642\u0628\u0644 \u0667 \u0633\u0627\u0639\u0627\u062a",
        },
      },
      {
        id: "s6",
        name: {
          en: "Dina Kamel",
          ar: "\u062F\u064A\u0646\u0627 \u0643\u0627\u0645\u0644",
        },
        photo: Ar,
        tint: "#2a2a2a",
        caption: {
          en: "Handover day. Villa in Sheikh Zayed.",
          ar: "\u064A\u0648\u0645 \u0627\u0644\u062A\u0633\u0644\u064A\u0645. \u0641\u064A\u0644\u0627 \u0641\u064A \u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F.",
        },
        time: {
          en: "9 h",
          ar: "\u0642\u0628\u0644 \u0669 \u0633\u0627\u0639\u0627\u062a",
        },
      },
      {
        id: "s7",
        name: {
          en: "Mostafa El-Sayed",
          ar: "\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0633\u064A\u062F",
        },
        photo: Ti,
        tint: "#242424",
        caption: {
          en: "Plaster done, paint starts Monday, Maadi.",
          ar: "\u0627\u0644\u0645\u062D\u0627\u0631\u0629 \u062E\u0644\u0635\u062A\u060C \u0627\u0644\u062F\u0647\u0627\u0646 \u064A\u0628\u062F\u0623 \u0627\u0644\u0627\u062B\u0646\u064A\u0646\u060C \u0627\u0644\u0645\u0639\u0627\u062F\u064A.",
        },
        time: {
          en: "11 h",
          ar: "\u0642\u0628\u0644 \u0661\u0661 \u0633\u0627\u0639\u0629",
        },
      },
      {
        id: "s8",
        name: {
          en: "Hala Maged",
          ar: "\u0647\u0627\u0644\u0629 \u0645\u0627\u062C\u062F",
        },
        photo: Sn,
        tint: "#333333",
        caption: {
          en: "Pool and garden drawings approved today.",
          ar: "\u0631\u0633\u0648\u0645\u0627\u062A \u0627\u0644\u062D\u0645\u0627\u0645 \u0648\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0627\u062A\u0648\u0627\u0641\u0642\u062A \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647.",
        },
        time: {
          en: "14 h",
          ar: "\u0642\u0628\u0644 \u0661\u0664 \u0633\u0627\u0639\u0629",
        },
      },
    ],
    Bs = [
      {
        id: "ch1",
        postId: "p2",
        name: {
          en: "Nour Real Estate",
          ar: "\u0646\u0648\u0631 \u0644\u0644\u0639\u0642\u0627\u0631\u0627\u062A",
        },
        initials: { en: "NR", ar: "\u0646 \u0639" },
        tint: "#4a4a4a",
        verified: !0,
        unread: 2,
        stamp: { en: "10:12", ar: "10:12" },
        messages: [
          {
            id: "m1",
            from: "them",
            text: {
              en: "The Sheikh Zayed flat is still available. Want me to send more photos?",
              ar: "\u0627\u0644\u0634\u0642\u0629 \u0641\u064A \u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F \u0644\u0633\u0647 \u0645\u062A\u0627\u062D\u0629. \u062A\u062D\u0628 \u0646\u0628\u0639\u062A\u0644\u0643 \u0635\u0648\u0631 \u0625\u0636\u0627\u0641\u064A\u0629\u061F",
            },
            time: "09:48",
          },
          {
            id: "m2",
            from: "me",
            text: {
              en: "Yes please, and photos of the compound too.",
              ar: "\u0623\u064A\u0648\u0647 \u0644\u0648 \u0633\u0645\u062D\u062A\u064A\u060C \u0648\u0635\u0648\u0631 \u0644\u0644\u0643\u0645\u0628\u0648\u0646\u062F \u0643\u0645\u0627\u0646.",
            },
            time: "10:02",
          },
          {
            id: "m3",
            from: "them",
            text: {
              en: "Sure, sending them now. A viewing is free tomorrow from 11.",
              ar: "\u062a\u0645\u0627\u0645\u060c \u0647\u0628\u0639\u062a\u0647\u0645 \u062d\u0627\u0644\u064b\u0627. \u0627\u0644\u0645\u0639\u0627\u064a\u0646\u0629 \u0645\u062a\u0627\u062d\u0629 \u0628\u0643\u0631\u0629 \u0627\u0644\u0635\u0628\u062d \u0645\u0646 \u0661\u0661.",
            },
            time: "10:12",
          },
          {
            id: "m13",
            from: "me",
            text: {
              en: Ua($i, "This story, how much is it?"),
              ar: Ua(
                $i,
                "\u0627\u0644\u0633\u062A\u0648\u0631\u064A \u062F\u064A \u0628\u0643\u0627\u0645\u061F",
              ),
            },
            time: "10:14",
          },
        ],
      },
      {
        id: "ch2",
        postId: "sp-w1",
        name: {
          en: "Hassan Abdel Rahman",
          ar: "\u062D\u0633\u0646 \u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646",
        },
        initials: { en: "HA", ar: "\u062D \u0639" },
        tint: "#6a6a6a",
        verified: !0,
        unread: 0,
        stamp: { en: "Yesterday", ar: "\u0623\u0645\u0633" },
        messages: [
          {
            id: "m4",
            from: "me",
            text: {
              en: "I have a 120 m\u00b2 flat in October, I need tiling and skirting.",
              ar: "\u0639\u0646\u062f\u064a \u0634\u0642\u0629 \u0661\u0662\u0660 \u0645\u062a\u0631 \u0641\u064a \u0623\u0643\u062a\u0648\u0628\u0631\u060c \u0645\u062d\u062a\u0627\u062c \u0633\u064a\u0631\u0627\u0645\u064a\u0643 \u0648\u0648\u0632\u0631\u0627\u062a.",
            },
            time: "17:20",
          },
          {
            id: "m5",
            from: "them",
            text: {
              en: "Fine. 350 a metre including skirting. I can start next week.",
              ar: "\u062a\u0645\u0627\u0645. \u0663\u0665\u0660 \u0644\u0644\u0645\u062a\u0631 \u0634\u0627\u0645\u0644 \u0627\u0644\u0648\u0632\u0631\u0627\u062a. \u0623\u0642\u062f\u0631 \u0623\u0628\u062f\u0623 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0627\u0644\u062c\u0627\u064a.",
            },
            time: "17:34",
          },
        ],
      },
      {
        id: "ch3",
        postId: "p9",
        name: {
          en: "Ahmed Samir",
          ar: "\u0623\u062D\u0645\u062F \u0633\u0645\u064A\u0631",
        },
        initials: { en: "AS", ar: "\u0623 \u0633" },
        tint: "#3f3f3f",
        verified: !0,
        unread: 3,
        stamp: { en: "11:40", ar: "11:40" },
        messages: [
          {
            id: "m6",
            from: "me",
            text: {
              en: "Is the Maadi flat still free for viewing on Friday?",
              ar: "\u0634\u0642\u0629 \u0627\u0644\u0645\u0639\u0627\u062F\u064A \u0644\u0633\u0647 \u0645\u062A\u0627\u062D\u0629 \u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u064A\u0648\u0645 \u0627\u0644\u062C\u0645\u0639\u0629\u061F",
            },
            time: "11:02",
          },
          {
            id: "m7",
            from: "them",
            text: {
              en: "Yes. Morning or after 6?",
              ar: "\u0623\u064a\u0648\u0647. \u0627\u0644\u0635\u0628\u062d \u0648\u0644\u0627 \u0628\u0639\u062f \u0666\u061f",
            },
            time: "11:31",
          },
          {
            id: "m8",
            from: "them",
            text: {
              en: "I also have a red brick flat in Zamalek if you want to compare.",
              ar: "\u0639\u0646\u062F\u064A \u0643\u0645\u0627\u0646 \u0634\u0642\u0629 \u0637\u0648\u0628 \u0623\u062D\u0645\u0631 \u0641\u064A \u0627\u0644\u0632\u0645\u0627\u0644\u0643 \u0644\u0648 \u062A\u062D\u0628 \u062A\u0642\u0627\u0631\u0646.",
            },
            time: "11:40",
          },
        ],
      },
      {
        id: "ch4",
        postId: "sp-c1",
        name: {
          en: "El-Banna Contracting",
          ar: "\u0627\u0644\u0628\u0646\u0627 \u0644\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
        },
        initials: { en: "EB", ar: "\u0628 \u0645" },
        tint: "#4f4f4f",
        verified: !0,
        unread: 1,
        stamp: { en: "Yesterday", ar: "\u0623\u0645\u0633" },
        messages: [
          {
            id: "m9",
            from: "me",
            text: {
              en: "I need a quote for a 180 m\u00b2 finishing job in Sheikh Zayed.",
              ar: "\u0645\u062d\u062a\u0627\u062c \u0639\u0631\u0636 \u0633\u0639\u0631 \u0644\u062a\u0634\u0637\u064a\u0628 \u0661\u0668\u0660 \u0645\u062a\u0631 \u0641\u064a \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f.",
            },
            time: "19:10",
          },
          {
            id: "m10",
            from: "them",
            text: {
              en: "Send the drawings and I will price it. Red brick or concrete?",
              ar: "\u0627\u0628\u0639\u062A \u0627\u0644\u0631\u0633\u0648\u0645\u0627\u062A \u0648\u0623\u0646\u0627 \u0623\u0633\u0639\u0651\u0631. \u0637\u0648\u0628 \u0623\u062D\u0645\u0631 \u0648\u0644\u0627 \u062E\u0631\u0633\u0627\u0646\u0629\u061F",
            },
            time: "19:44",
          },
        ],
      },
      {
        id: "ch5",
        postId: "x14",
        name: {
          en: "Mona Helmy",
          ar: "\u0645\u0646\u0649 \u062D\u0644\u0645\u064A",
        },
        initials: { en: "MH", ar: "\u0645 \u062D" },
        tint: "#333333",
        verified: !0,
        unread: 2,
        stamp: { en: "Yesterday", ar: "\u0623\u0645\u0633" },
        messages: [
          {
            id: "m11",
            from: "them",
            text: {
              en: "The Zamalek flat is furnished and free from the first of next month.",
              ar: "\u0634\u0642\u0629 \u0627\u0644\u0632\u0645\u0627\u0644\u0643 \u0645\u0641\u0631\u0648\u0634\u0629 \u0648\u0641\u0627\u0636\u064A\u0629 \u0645\u0646 \u0623\u0648\u0644 \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u062C\u0627\u064A.",
            },
            time: "20:15",
          },
          {
            id: "m12",
            from: "them",
            text: {
              en: "Deposit is two months, do you want me to hold it?",
              ar: "\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646\u060C \u062A\u062D\u0628 \u0623\u062D\u062C\u0632\u0647\u0627 \u0644\u0643\u061F",
            },
            time: "20:20",
          },
        ],
      },
    ],
    Cs = {
      apartment: {
        en: "Hi! The flat is still available. Want more photos, or shall we set a viewing?",
        ar: "\u0623\u0647\u0644\u064B\u0627! \u0627\u0644\u0634\u0642\u0629 \u0644\u0633\u0647 \u0645\u062A\u0627\u062D\u0629. \u062A\u062D\u0628 \u0646\u0628\u0639\u062A\u0644\u0643 \u0635\u0648\u0631 \u0632\u064A\u0627\u062F\u0629\u060C \u0648\u0644\u0627 \u0646\u062D\u062F\u062F \u0645\u0639\u0627\u064A\u0646\u0629\u061F",
      },
      villa: {
        en: "Hello! The villa is free to view this week. When suits you?",
        ar: "\u0623\u0647\u0644\u064B\u0627! \u0627\u0644\u0641\u064A\u0644\u0627 \u0645\u062A\u0627\u062D\u0629 \u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u062F\u0647. \u064A\u0646\u0627\u0633\u0628\u0643 \u0627\u0645\u062A\u0649\u061F",
      },
      engineer: {
        en: "Hello. Send me the plot and the number of floors and I will come back with an offer.",
        ar: "\u0623\u0647\u0644\u064B\u0627. \u0627\u0628\u0639\u062A\u0644\u064A \u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0623\u0631\u0636 \u0648\u0639\u062F\u062F \u0627\u0644\u0623\u062F\u0648\u0627\u0631 \u0648\u0623\u0646\u0627 \u0623\u0631\u062F \u0639\u0644\u064A\u0643 \u0628\u0639\u0631\u0636.",
      },
      contractor: {
        en: "Hello. Send me the size and the finishing level and I will quote you today.",
        ar: "\u0623\u0647\u0644\u064B\u0627. \u0627\u0628\u0639\u062A\u0644\u064A \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0648\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062A\u0634\u0637\u064A\u0628 \u0648\u0623\u0646\u0627 \u0623\u0639\u0645\u0644\u0643 \u0639\u0631\u0636 \u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647.",
      },
      worker: {
        en: "Welcome. Tell me the area and the work, and I will give you a price.",
        ar: "\u0623\u0647\u0644\u064B\u0627. \u0642\u0648\u0644\u0644\u064A \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0648\u0646\u0648\u0639 \u0627\u0644\u0634\u063A\u0644\u060C \u0648\u0623\u0646\u0627 \u0623\u0642\u0648\u0644\u0643 \u0627\u0644\u0633\u0639\u0631.",
      },
    },
    x4 = /^\[\[story:([^\]]+)\]\]/;
  function Ua(e, n) {
    return "[[story:" + e + "]]" + n;
  }
  function Dt(e) {
    let n = x4.exec(e || "");
    return n ? { url: n[1], text: (e || "").slice(n[0].length) } : null;
  }
  var E1 = ee(Vn());
  var rn = ee(Ie()),
    xt = { deal: "all", ptype: "all", furnish: "all", building: "all" },
    J4 = [
      "apartment",
      "villa",
      "chalet",
      "studio",
      "duplex",
      "townhouse",
      "office",
      "shop",
    ];
  function _s(e, n) {
    return !(
      (e.kind !== "apartment" && e.kind !== "villa") ||
      (n.deal !== "all" && (e.deal || "sale") !== n.deal) ||
      (n.ptype !== "all" && q$(e) !== n.ptype) ||
      (n.furnish !== "all" && I$(e) !== n.furnish) ||
      (n.building !== "all" && b$(e) !== n.building)
    );
  }
  function Bi(e) {
    return (
      (e.deal !== "all" ? 1 : 0) +
      (e.ptype !== "all" ? 1 : 0) +
      (e.furnish !== "all" ? 1 : 0) +
      (e.building !== "all" ? 1 : 0)
    );
  }
  function aa({ value: e, onChange: n, count: i, onClose: r, t }) {
    let s = (o, U, a, c) =>
      (0, rn.jsxs)("section", {
        className: "bn-filter-group",
        children: [
          (0, rn.jsx)("h3", { children: o }),
          (0, rn.jsxs)("div", {
            className: "bn-filter-chips",
            children: [
              (0, rn.jsx)("button", {
                type: "button",
                className: "bn-pill" + (a === "all" ? " is-active" : ""),
                onClick: () => c("all"),
                children: t("all"),
              }),
              U.map((T) =>
                (0, rn.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "bn-pill" + (a === T.key ? " is-active" : ""),
                    onClick: () => c(T.key),
                    children: T.label,
                  },
                  T.key,
                ),
              ),
            ],
          }),
        ],
      });
    return (0, E1.createPortal)(
      (0, rn.jsx)("div", {
        className: "bn-modal-back",
        onClick: r,
        children: (0, rn.jsxs)("div", {
          className: "bn-sheet bn-filter-sheet",
          onClick: (o) => o.stopPropagation(),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": t("filters"),
          children: [
            (0, rn.jsxs)("header", {
              className: "bn-report-head",
              children: [
                (0, rn.jsx)("h2", { children: t("filters") }),
                (0, rn.jsx)("button", {
                  type: "button",
                  className: "bn-icon-btn",
                  onClick: r,
                  "aria-label": t("close"),
                  children: (0, rn.jsx)(f, { name: "close", size: 18 }),
                }),
              ],
            }),
            s(
              t("purpose"),
              [
                { key: "sale", label: t("forSale") },
                { key: "rent", label: t("forRent") },
              ],
              e.deal,
              (o) => n({ ...e, deal: o }),
            ),
            s(
              t("propertyType"),
              J4.map((o) => ({ key: o, label: t(o) })),
              e.ptype,
              (o) => n({ ...e, ptype: o }),
            ),
            // A flat is either furnished or it is not. There is no half.
            s(
              t("furnishing"),
              [
                { key: "furnished", label: t("furnished") },
                { key: "unfurnished", label: t("unfurnished") },
              ],
              e.furnish,
              (o) => n({ ...e, furnish: o }),
            ),
            // The state the building is actually in, not what it is made of.
            s(
              t("buildingType"),
              [
                { key: "under_construction", label: t("buildingUnder") },
                { key: "redbrick", label: t("redbrick") },
                { key: "concrete", label: t("concrete") },
                { key: "ready", label: t("buildingReady") },
              ],
              e.building,
              (o) => n({ ...e, building: o }),
            ),
            (0, rn.jsxs)("footer", {
              className: "bn-filter-foot",
              children: [
                (0, rn.jsx)("button", {
                  type: "button",
                  className: "bn-ghost-btn",
                  onClick: () => n(xt),
                  children: t("clearFilters"),
                }),
                (0, rn.jsxs)("button", {
                  type: "button",
                  className: "bn-primary-btn",
                  onClick: r,
                  children: [t("showResults"), " \u00b7 ", i],
                }),
              ],
            }),
          ],
        }),
      }),
      document.body,
    );
  }
  function Q1({ value: e, onChange: n, t: i }) {
    let r = [];
    return (
      e.deal !== "all" &&
        r.push({
          key: "deal",
          label: e.deal === "rent" ? i("forRent") : i("forSale"),
        }),
      e.ptype !== "all" && r.push({ key: "ptype", label: i(e.ptype) }),
      e.furnish !== "all" &&
        r.push({
          key: "furnish",
          label: e.furnish === "semi" ? i("furnished") : i(e.furnish),
        }),
      e.building !== "all" && r.push({ key: "building", label: i(e.building) }),
      r.length === 0
        ? null
        : (0, rn.jsxs)("div", {
            className: "bn-active-filters",
            children: [
              r.map((t) =>
                (0, rn.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "bn-active-chip",
                    onClick: () => n({ ...e, [t.key]: "all" }),
                    "aria-label": t.label + " \u00d7",
                    children: [
                      t.label,
                      (0, rn.jsx)(f, { name: "close", size: 12 }),
                    ],
                  },
                  t.key,
                ),
              ),
              (0, rn.jsx)("button", {
                type: "button",
                className: "bn-active-clear",
                onClick: () => n(xt),
                children: i("clearFilters"),
              }),
            ],
          })
    );
  }
  var vn = ee(Ze()),
    F1 = ee(Vn());
function _arxIni(name) {
  var v = String(name || "").trim();
  if (!v) return "A";
  var parts = v.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0].slice(0, 1) + " " + parts[1].slice(0, 1)).toUpperCase();
}
