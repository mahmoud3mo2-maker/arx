
  var _i = ee(Ze()),
    iI = ee(Vn());
  var Ae = ee(Ie()),
    Xl = [
      { id: "cairo", label: "Cairo", css: "'Cairo', system-ui, sans-serif" },
      { id: "serif", label: "Serif", css: "Georgia, 'Times New Roman', serif" },
      { id: "sans", label: "Sans", css: "'Helvetica Neue', Arial, sans-serif" },
      {
        id: "mono",
        label: "Mono",
        css: "'Courier New', ui-monospace, monospace",
      },
      { id: "heavy", label: "Heavy", css: "Impact, 'Arial Black', sans-serif" },
    ],
    lf = [
      "#ffffff",
      "#000000",
      "#8a8a8a",
      "#c8c8c8",
      "#dcdcdc",
      "#6a6a6a",
      "#a8a8a8",
      "#e6e6e6",
    ],
    pf = [
      "\u{1F600}",
      "\u{1F60D}",
      "\u{1F525}",
      "\u2764\uFE0F",
      "\u{1F44D}",
      "\u{1F389}",
      "\u{1F3E0}",
      "\u{1F511}",
      "\u{1F4B0}",
      "\u{1F4CD}",
      "\u2B50",
      "\u2705",
      "\u{1F602}",
      "\u{1F64C}",
      "\u{1F4A5}",
      "\u2728",
    ];
  function rI(e) {
    return (Xl.find((n) => n.id === e) || Xl[0]).css;
  }
  function nI(e, n) {
    return {
      id: "s" + Math.random().toString(36).slice(2, 9),
      kind: e,
      text: n,
      x: 0.5,
      y: 0.5,
      scale: 1,
      rot: 0,
      font: e === "emoji" ? "sans" : "cairo",
      color: "var(--bn-on-media)",
      size: e === "emoji" ? 120 : 84,
    };
  }
  async function tI(e, n) {
    let i = await new Promise((T) => {
      let b = new Image();
      ((b.crossOrigin = "anonymous"),
        (b.onload = () => T(b)),
        (b.onerror = () => T(null)),
        (b.src = e));
    });
    if (!i) return null;
    let r = 1080,
      t = 1920,
      s = document.createElement("canvas");
    ((s.width = r), (s.height = t));
    let o = s.getContext("2d");
    if (!o) return null;
    let U = Math.max(r / i.width, t / i.height),
      a = i.width * U,
      c = i.height * U;
    if (
      (o.drawImage(i, (r - a) / 2, (t - c) / 2, a, c),
      document.fonts && document.fonts.ready)
    )
      try {
        await document.fonts.ready;
      } catch {}
    for (let T of n) {
      (o.save(),
        o.translate(T.x * r, T.y * t),
        o.rotate((T.rot * Math.PI) / 180));
      let b = T.size * T.scale;
      ((o.font = "700 " + b + "px " + rI(T.font)),
        (o.textAlign = "center"),
        (o.textBaseline = "middle"),
        (o.fillStyle = T.color),
        (o.shadowColor = "rgba(0,0,0,.45)"),
        (o.shadowBlur = b * 0.12));
      let q = T.text.split(`
`),
        F = b * 1.15;
      (q.forEach((Q, y) => {
        o.fillText(Q, 0, (y - (q.length - 1) / 2) * F);
      }),
        o.restore());
    }
    return new Promise((T) => s.toBlob((b) => T(b), "image/jpeg", 0.9));
  }
  function sI({ url: e, stickers: n, onChange: i, onClose: r }) {
    let t = (0, _i.useContext)(qe),
      { t: s } = t,
      [o, U] = (0, _i.useState)(null),
      [a, c] = (0, _i.useState)("none"),
      [T, b] = (0, _i.useState)(""),
      q = (0, _i.useRef)(null),
      F = (0, _i.useRef)(null),
      Q = n.find((I) => I.id === o) || null;
    function y(I, R) {
      i(n.map((h) => (h.id === I ? { ...h, ...R } : h)));
    }
    function K() {
      let I = T.trim();
      if (!I) return;
      let R = nI("text", I);
      (i([...n, R]), U(R.id), b(""), c("none"));
    }
    function d(I) {
      let R = nI("emoji", I);
      (i([...n, R]), U(R.id), c("none"));
    }
    function u(I) {
      (i(n.filter((R) => R.id !== I)), o === I && U(null));
    }
    function p(I, R) {
      (I.stopPropagation(), I.target.setPointerCapture(I.pointerId), U(R.id));
      let h = q.current;
      if (!h) return;
      let M = h.getBoundingClientRect(),
        j = F.current;
      if (!j || j.id !== R.id) {
        F.current = {
          id: R.id,
          startX: I.clientX,
          startY: I.clientY,
          x: R.x,
          y: R.y,
          pointers: new Map([[I.pointerId, { x: I.clientX, y: I.clientY }]]),
          dist: 0,
          angle: 0,
          scale: R.scale,
          rot: R.rot,
        };
        return;
      }
      if (
        (j.pointers.set(I.pointerId, { x: I.clientX, y: I.clientY }),
        j.pointers.size === 2)
      ) {
        let [E, V] = Array.from(j.pointers.values());
        ((j.dist = Math.hypot(E.x - V.x, E.y - V.y)),
          (j.angle = (Math.atan2(V.y - E.y, V.x - E.x) * 180) / Math.PI),
          (j.scale = R.scale),
          (j.rot = R.rot),
          (j.startX = (E.x + V.x) / 2),
          (j.startY = (E.y + V.y) / 2),
          (j.x = R.x),
          (j.y = R.y));
      }
    }
    function A(I, R) {
      let h = F.current,
        M = q.current;
      if (!h || h.id !== R.id || !M || !h.pointers.has(I.pointerId)) return;
      (I.stopPropagation(),
        h.pointers.set(I.pointerId, { x: I.clientX, y: I.clientY }));
      let j = M.getBoundingClientRect();
      if (h.pointers.size >= 2) {
        let [E, V] = Array.from(h.pointers.values()),
          Z = Math.hypot(E.x - V.x, E.y - V.y),
          w = (Math.atan2(V.y - E.y, V.x - E.x) * 180) / Math.PI,
          Y = h.dist > 0 ? Z / h.dist : 1,
          re = (E.x + V.x) / 2,
          de = (E.y + V.y) / 2;
        y(R.id, {
          scale: Math.min(4, Math.max(0.35, h.scale * Y)),
          rot: h.rot + (w - h.angle),
          x: Math.min(1, Math.max(0, h.x + (re - h.startX) / j.width)),
          y: Math.min(1, Math.max(0, h.y + (de - h.startY) / j.height)),
        });
        return;
      }
      y(R.id, {
        x: Math.min(1, Math.max(0, h.x + (I.clientX - h.startX) / j.width)),
        y: Math.min(1, Math.max(0, h.y + (I.clientY - h.startY) / j.height)),
      });
    }
    function k(I, R) {
      let h = F.current;
      if (!(!h || h.id !== R.id))
        if ((h.pointers.delete(I.pointerId), h.pointers.size === 0))
          F.current = null;
        else {
          let [M] = Array.from(h.pointers.values());
          ((h.startX = M.x), (h.startY = M.y));
          let j = n.find((E) => E.id === R.id);
          ((h.x = j ? j.x : R.x), (h.y = j ? j.y : R.y));
        }
    }
    return (0, iI.createPortal)(
      (0, Ae.jsxs)("div", {
        className: "bn-editor",
        role: "dialog",
        "aria-modal": "true",
        children: [
          (0, Ae.jsxs)("div", {
            className: "bn-editor-top",
            children: [
              (0, Ae.jsx)("button", {
                type: "button",
                className: "bn-editor-btn",
                onClick: r,
                "aria-label": s("storyDone"),
                children: (0, Ae.jsx)(f, { name: "check", size: 20 }),
              }),
              (0, Ae.jsx)("span", {
                className: "bn-editor-title",
                children: s("storyEditor"),
              }),
              (0, Ae.jsx)("button", {
                type: "button",
                className: "bn-editor-btn",
                onClick: () => c(a === "emoji" ? "none" : "emoji"),
                "aria-label": s("storyEmoji"),
                children: (0, Ae.jsx)(f, { name: "spark", size: 19 }),
              }),
              (0, Ae.jsx)("button", {
                type: "button",
                className: "bn-editor-btn",
                onClick: () => c(a === "text" ? "none" : "text"),
                "aria-label": s("storyText"),
                children: (0, Ae.jsx)("span", {
                  className: "bn-editor-aa",
                  children: "Aa",
                }),
              }),
            ],
          }),
          (0, Ae.jsxs)("div", {
            className: "bn-editor-stage",
            ref: q,
            onPointerDown: () => {
              (U(null), c("none"));
            },
            children: [
              (0, Ae.jsx)("img", { src: e, alt: "", draggable: !1 }),
              n.map((I) =>
                (0, Ae.jsxs)(
                  "span",
                  {
                    className:
                      "bn-sticker" + (o === I.id ? " is-selected" : ""),
                    style: {
                      left: I.x * 100 + "%",
                      top: I.y * 100 + "%",
                      transform:
                        "translate(-50%, -50%) rotate(" +
                        I.rot +
                        "deg) scale(1)",
                      color: I.color,
                      fontFamily: rI(I.font),
                      fontSize: I.size * I.scale * 0.34 + "px",
                      lineHeight: 1.1,
                    },
                    onPointerDown: (R) => p(R, I),
                    onPointerMove: (R) => A(R, I),
                    onPointerUp: (R) => k(R, I),
                    onPointerCancel: (R) => k(R, I),
                    children: [
                      I.text,
                      o === I.id &&
                        (0, Ae.jsx)("button", {
                          type: "button",
                          className: "bn-sticker-del",
                          onPointerDown: (R) => R.stopPropagation(),
                          onClick: (R) => {
                            (R.stopPropagation(), u(I.id));
                          },
                          "aria-label": s("storyDeleteSticker"),
                          children: (0, Ae.jsx)(f, { name: "close", size: 12 }),
                        }),
                    ],
                  },
                  I.id,
                ),
              ),
            ],
          }),
          a === "emoji" &&
            (0, Ae.jsx)("div", {
              className: "bn-editor-panel",
              children: (0, Ae.jsx)("div", {
                className: "bn-emoji-grid",
                children: pf.map((I) =>
                  (0, Ae.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "bn-emoji-cell",
                      onClick: () => d(I),
                      children: I,
                    },
                    I,
                  ),
                ),
              }),
            }),
          a === "text" &&
            !Q &&
            (0, Ae.jsx)("div", {
              className: "bn-editor-panel",
              children: (0, Ae.jsxs)("div", {
                className: "bn-editor-row",
                children: [
                  (0, Ae.jsx)("input", {
                    className: "bn-input",
                    value: T,
                    onChange: (I) => b(I.target.value),
                    placeholder: s("storyTextHint"),
                    "aria-label": s("storyTextHint"),
                    onKeyDown: (I) => {
                      I.key === "Enter" && (I.preventDefault(), K());
                    },
                  }),
                  (0, Ae.jsx)("button", {
                    type: "button",
                    className: "bn-primary-btn bn-editor-add",
                    onClick: K,
                    disabled: !T.trim(),
                    children: s("storyText"),
                  }),
                ],
              }),
            }),
          Q &&
            (0, Ae.jsxs)("div", {
              className: "bn-editor-panel",
              children: [
                Q.kind === "text" &&
                  (0, Ae.jsxs)(Ae.Fragment, {
                    children: [
                      (0, Ae.jsx)("input", {
                        className: "bn-input",
                        value: Q.text,
                        onChange: (I) => y(Q.id, { text: I.target.value }),
                        "aria-label": s("storyText"),
                      }),
                      (0, Ae.jsxs)("div", {
                        className: "bn-editor-row",
                        children: [
                          (0, Ae.jsx)("span", {
                            className: "bn-editor-label",
                            children: s("storyFont"),
                          }),
                          (0, Ae.jsx)("div", {
                            className: "bn-editor-chips",
                            children: Xl.map((I) =>
                              (0, Ae.jsx)(
                                "button",
                                {
                                  type: "button",
                                  className:
                                    "bn-editor-chip" +
                                    (Q.font === I.id ? " is-on" : ""),
                                  style: { fontFamily: I.css },
                                  onClick: () => y(Q.id, { font: I.id }),
                                  children: I.label,
                                },
                                I.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                (0, Ae.jsxs)("div", {
                  className: "bn-editor-row",
                  children: [
                    (0, Ae.jsx)("span", {
                      className: "bn-editor-label",
                      children: s("storyColor"),
                    }),
                    (0, Ae.jsx)("div", {
                      className: "bn-editor-swatches",
                      children: lf.map((I) =>
                        (0, Ae.jsx)(
                          "button",
                          {
                            type: "button",
                            className:
                              "bn-swatch" + (Q.color === I ? " is-on" : ""),
                            style: { background: I },
                            onClick: () => y(Q.id, { color: I }),
                            "aria-label": I,
                          },
                          I,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, Ae.jsxs)("div", {
                  className: "bn-editor-row",
                  children: [
                    (0, Ae.jsx)("span", {
                      className: "bn-editor-label",
                      children: s("storySize"),
                    }),
                    (0, Ae.jsx)("input", {
                      className: "bn-range",
                      type: "range",
                      min: 0.5,
                      max: 3,
                      step: 0.05,
                      value: Q.scale,
                      onChange: (I) =>
                        y(Q.id, { scale: Number(I.target.value) }),
                      "aria-label": s("storySize"),
                    }),
                  ],
                }),
              ],
            }),
        ],
      }),
      document.body,
    );
  }
  var X = ee(Ie()),
    df = 25 * 1024 * 1024,
    mf = 20;
  function Tf(e) {
    let n = [],
      i = {};
    for (let r of e) {
      if (!i[r.user_id]) {
        let t =
          (r.profile && (r.profile.display_name || r.profile.handle)) ||
          "Arx member";
        ((i[r.user_id] = {
          userId: r.user_id,
          name: t,
          photo:
            r.profile && r.profile.avatar_url ? Ni(r.profile.avatar_url) : "",
          tint: eo(r.user_id),
          items: [],
        }),
          n.push(r.user_id));
      }
      i[r.user_id].items.push(r);
    }
    return n.map((r) => i[r]);
  }
  function oI() {
    let e = ge.default.useContext(qe);
    if (!e) throw new Error("AppCtx missing");
    return e;
  }
  var __storyPick = null;
  function Ml({
    rows: e,
    meId: n,
    onChanged: i,
    extra: r,
    onReply: t,
    shareTargets: s = [],
    demo: o = !1,
  }) {
    let U = oI(),
      { t: a } = U,
      [axEd, setAxEd] = (0, ge.useState)(null),
      [c, T] = (0, ge.useState)(null),
      [b, q] = (0, ge.useState)(!1),
      [F, Q] = (0, ge.useState)(""),
      [y, K] = (0, ge.useState)(null),
      [d, u] = (0, ge.useState)({ done: 0, total: 0 }),
      [p, A] = (0, ge.useState)(null),
      [sv, setSv] = (0, ge.useState)(0),
      k = (0, ge.useRef)(null),
      __storyPick = () => k.current && k.current.click(),
      I = (0, ge.useMemo)(() => {
        let E = [];
        try {
          E = JSON.parse(localStorage.getItem("arx.mutedStories") || "[]");
        } catch {
          E = [];
        }
        let V = arxSeenLoad(),
          Z = Tf(e)
            .filter((w) => !E.includes(w.userId))
            .map((w) => {
              let Y = w.items.map((re) => re.id).filter(Boolean),
                te = Y.filter((re) => V[re]),
                Ze = Y.length ? Math.max(...Y.map((re) => V[re] || 0)) : 0,
                Kt = w.items.map((re) => Date.parse(re.created_at || 0) || 0);
              return {
                ...w,
                seenCount: te.length,
                totalCount: Y.length,
                seenAt: Ze,
                newest: Kt.length ? Math.max(...Kt) : 0,
              };
            });
        return (
          Z.sort((w, Y) => {
            let re = w.totalCount > 0 && w.seenCount >= w.totalCount,
              te = Y.totalCount > 0 && Y.seenCount >= Y.totalCount;
            return re !== te
              ? re
                ? 1
                : -1
              : re
                ? w.seenAt - Y.seenAt
                : Y.newest - w.newest;
          }),
          Z
        );
      }, [e, sv]);
    function R(E) {
      return new Promise((V) => {
        let Z = document.createElement("video"),
          w = URL.createObjectURL(E);
        ((Z.preload = "metadata"),
          (Z.onloadedmetadata = () => {
            let Y = Z.duration;
            (URL.revokeObjectURL(w), V(isFinite(Y) ? Y : 0));
          }),
          (Z.onerror = () => {
            (URL.revokeObjectURL(w), V(-1));
          }),
          (Z.src = w));
      });
    }
    async function h(E) {
      if (!E || !E.length) return;
      Q("");
      let V = [],
        Z = !1;
      for (let w of Array.from(E)) {
        let Y = w.type.startsWith("video")
          ? "video"
          : w.type.startsWith("image")
            ? "image"
            : null;
        if (!Y) {
          Z = !0;
          continue;
        }
        if (w.size > (Y === "video" ? 125829120 : df)) {
          Z = !0;
          continue;
        }
        if (Y === "video") {
          let re = await R(w);
          if (re < 0 || re > 60) {
            Q(a("storyPick60"));
            continue;
          }
        }
        V.push({
          id: "q" + V.length + "-" + Date.now(),
          file: w,
          kind: Y,
          url: URL.createObjectURL(w),
          state: "queued",
          stickers: [],
        });
      }
      (Z && Q(a("storySkipOne")),
        V.length && (K(V), u({ done: 0, total: V.length })));
    }
    function M() {
      (y && y.forEach((E) => URL.revokeObjectURL(E.url)),
        K(null),
        u({ done: 0, total: 0 }));
    }
    async function j() {
      if (!y || b) return;
      if (o) {
        Q(a("demoStoryPost"));
        return;
      }
      (q(!0), Q(""));
      let E = 0;
      for (let V = 0; V < y.length; V++) {
        let Z = y[V];
        K(
          (w) =>
            w &&
            w.map((Y) => (Y.id === Z.id ? { ...Y, state: "uploading" } : Y)),
        );
        try {
          let w = Z.file;
          if (Z.kind === "image" && Z.stickers.length) {
            let re = await tI(Z.url, Z.stickers);
            re && (w = new File([re], "story.jpg", { type: "image/jpeg" }));
          }
          let Y = await Lr(w, Z.kind === "video" ? "story-video" : "story");
          (await o1(Y, "", Z.kind, null),
            (E += 1),
            K(
              (re) =>
                re &&
                re.map((de) =>
                  de.id === Z.id ? { ...de, state: "posted" } : de,
                ),
            ));
        } catch (w) {
          (Q(le(w)),
            K(
              (Y) =>
                Y &&
                Y.map((re) =>
                  re.id === Z.id ? { ...re, state: "failed" } : re,
                ),
            ));
        }
        u({ done: V + 1, total: y.length });
      }
      (await i(), q(!1), E && (U.setFlash(a("storyDone")), M()));
    }
    return (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsxs)("div", {
          className: "bn-stories",
          "aria-label": a("stories"),
          children: [
            (0, X.jsxs)("button", {
              type: "button",
              className: "bn-story",
              onClick: () => k.current?.click(),
              disabled: b,
              children: [
                (0, X.jsxs)("span", {
                  className: "bn-story-ring is-add",
                  children: [
                    (0, X.jsx)("span", {
                      className: "bn-story-avatar",
                      children:
                        U && U.displayName
                          ? bi(U.displayName)
                          : (0, X.jsx)("svg", {
                              width: 19,
                              height: 19,
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: 1.7,
                              strokeLinecap: "round",
                              children: (0, X.jsx)("path", {
                                d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c0-3.3 3.1-6 7-6s7 2.7 7 6",
                              }),
                            }),
                    }),
                    (0, X.jsx)("span", {
                      className: "bn-story-plus",
                      children: b ? "\u2026" : "+",
                    }),
                  ],
                }),
                (0, X.jsx)("span", {
                  className: "bn-story-name",
                  children: a("addStory"),
                }),
              ],
            }),
            I.map((E, V) => {
              let W = E.totalCount > 0 && E.seenCount >= E.totalCount;
              return (0, X.jsxs)(
                "button",
                {
                  type: "button",
                  className: "bn-story" + (W ? " is-seen" : ""),
                  onClick: () => T(E.userId),
                  "data-seen": W ? "1" : "0",
                  "data-user": E.userId,
                  children: [
                    (0, X.jsx)("span", {
                      className: "bn-story-ring" + (W ? " is-seen" : ""),
                      children: E.photo
                        ? (0, X.jsx)("img", {
                            src: E.photo,
                            alt: "",
                            decoding: "async",
                          })
                        : E.userId === n &&
                            E.items &&
                            E.items[0] &&
                            (E.items[0].media_type || "image") === "image" &&
                            E.items[0].media_url
                          ? (0, X.jsx)("img", {
                              src: Ni(E.items[0].media_url),
                              alt: "",
                              decoding: "async",
                            })
                          : (0, X.jsx)("span", {
                              className: "bn-story-initials",
                              children: bi(E.name),
                            }),
                    }),
                    (0, X.jsx)("span", {
                      className: "bn-story-name",
                      children:
                        E.userId === n
                          ? a("yourStory")
                          : (E.name || "").split(" ")[0],
                    }),
                  ],
                },
                E.userId,
              );
            }),
            r,
            (0, X.jsx)("input", {
              ref: k,
              type: "file",
              accept: "image/*,video/*",
              multiple: !0,
              className: "bn-file",
              onChange: (E) => {
                (h(E.target.files), (E.currentTarget.value = ""));
              },
            }),
          ],
        }),
        axEd &&
          (0, X.jsx)(k1, {
            file: (
              y.find(function (it) {
                return it.id === axEd;
              }) || {}
            ).file,
            live: !o,
            story: !0,
            onCancel: function () {
              setAxEd(null);
            },
            onDone: function (res) {
              let id = axEd;
              setAxEd(null);
              K(function (list) {
                return (
                  list &&
                  list.map(function (it) {
                    if (it.id !== id) return it;
                    try {
                      URL.revokeObjectURL(it.url);
                    } catch (e) {}
                    return {
                      ...it,
                      file: res.file,
                      url: URL.createObjectURL(res.file),
                    };
                  })
                );
              });
            },
            t: a,
          }),
        F &&
          (0, X.jsx)("p", {
            className: "bn-rec-error",
            role: "alert",
            children: F,
          }),
        y &&
          (0, Uo.createPortal)(
            (0, X.jsx)("div", {
              className: "bn-modal-back",
              onClick: () => {
                b || M();
              },
              children: (0, X.jsxs)("div", {
                className: "bn-report bn-story-composer",
                onClick: (E) => E.stopPropagation(),
                role: "dialog",
                "aria-modal": "true",
                children: [
                  (0, X.jsxs)("header", {
                    className: "bn-report-head",
                    children: [
                      (0, X.jsx)("h2", { children: a("storyComposer") }),
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-icon-btn",
                        onClick: () => {
                          b || M();
                        },
                        "aria-label": a("close"),
                        children: (0, X.jsx)(f, { name: "close", size: 18 }),
                      }),
                    ],
                  }),
                  (0, X.jsxs)("p", {
                    className: "bn-report-target",
                    children: [
                      y.length,
                      " ",
                      a("storySelected"),
                      " \u00b7 ",
                      d.done,
                      " / ",
                      d.total,
                    ],
                  }),
                  (0, X.jsx)("ul", {
                    className: "bn-story-strip",
                    children: y.map((E) =>
                      (0, X.jsxs)(
                        "li",
                        {
                          className: "bn-story-thumb is-" + E.state,
                          children: [
                            (0, X.jsx)("button", {
                              type: "button",
                              className: "bn-story-thumb-open",
                              onClick: () => {
                                if (b) return;
                                E.kind === "image" ? A(E.id) : setAxEd(E.id);
                              },
                              "aria-label":
                                E.kind === "image"
                                  ? a("storyEdit")
                                  : a("videoEdit"),
                              children:
                                E.kind === "video"
                                  ? (0, X.jsx)("video", {
                                      src: E.url,
                                      muted: !0,
                                      playsInline: !0,
                                      preload: "metadata",
                                    })
                                  : (0, X.jsx)("img", { src: E.url, alt: "" }),
                            }),
                            (0, X.jsx)("span", {
                              className: "bn-story-thumb-order",
                              "aria-hidden": "true",
                              children: y.indexOf(E) + 1,
                            }),
                            E.kind === "image" &&
                              E.stickers.length > 0 &&
                              (0, X.jsxs)("span", {
                                className: "bn-story-thumb-edit",
                                "aria-hidden": "true",
                                children: [
                                  (0, X.jsx)(f, { name: "spark", size: 11 }),
                                  E.stickers.length,
                                ],
                              }),
                            (0, X.jsx)("button", {
                              type: "button",
                              className: "bn-story-thumb-x",
                              onClick: () => {
                                b ||
                                  K((V) => V && V.filter((Z) => Z.id !== E.id));
                              },
                              "aria-label": a("storyRemove"),
                              children: (0, X.jsx)(f, {
                                name: "close",
                                size: 11,
                              }),
                            }),
                            (0, X.jsx)("span", {
                              className: "bn-story-thumb-state",
                              children:
                                E.state === "uploading"
                                  ? "\u2026"
                                  : E.state === "posted"
                                    ? (0, X.jsx)(f, { name: "check", size: 13 })
                                    : E.state === "failed"
                                      ? "!"
                                      : "",
                            }),
                          ],
                        },
                        E.id,
                      ),
                    ),
                  }),
                  (0, X.jsxs)("div", {
                    className: "bn-report-actions",
                    children: [
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: M,
                        disabled: b,
                        children: a("cancel"),
                      }),
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-primary-btn",
                        onClick: () => void j(),
                        disabled: b,
                        children: b
                          ? a("storyPosting") + " " + d.done + "/" + d.total
                          : a("storyPostCount") + " " + y.length,
                      }),
                    ],
                  }),
                  F &&
                    (0, X.jsx)("p", {
                      className: "bn-warn-box",
                      role: "alert",
                      children: F,
                    }),
                  o &&
                    (0, X.jsx)("p", {
                      className: "bn-note",
                      children: a("demoStoryPost"),
                    }),
                  y.some((E) => E.kind === "video") &&
                    (0, X.jsx)("p", {
                      className: "bn-note",
                      children: a("storyVideoNoEdit"),
                    }),
                ],
              }),
            }),
            document.body,
          ),
        p &&
          y &&
          (() => {
            let E = y.find((V) => V.id === p);
            return E
              ? (0, X.jsx)(sI, {
                  url: E.url,
                  stickers: E.stickers,
                  onChange: (V) =>
                    K(
                      (Z) =>
                        Z &&
                        Z.map((w) => (w.id === p ? { ...w, stickers: V } : w)),
                    ),
                  onClose: () => A(null),
                })
              : null;
          })(),
        c !== null &&
          (() => {
            let E = I.find((Z) => Z.userId === c);
            return E
              ? (0, Uo.createPortal)(
                  (0, X.jsx)($f, {
                    group: E,
                    meId: n,
                    onReply: t,
                    shareTargets: s,
                    onSeen: (Z) => {
                      (arxSeenMark([Z]), setSv((w) => w + 1));
                    },
                    onClose: () => {
                      (T(null), setSv((Z) => Z + 1));
                    },
                    onDelete: async (Z, url) => {
                      (await U1(Z), await arxDeleteMediaUrls([url]), await i());
                    },
                  }),
                  document.body,
                )
              : null;
          })(),
      ],
    });
  }
  function $f({
    group: e,
    meId: n,
    onClose: i,
    onDelete: r,
    onReply: t,
    shareTargets: s = [],
    onSeen: sv,
  }) {
    let o = oI(),
      { t: U } = o,
      [a, c] = (0, ge.useState)(0),
      [T, b] = (0, ge.useState)(0),
      [q, F] = (0, ge.useState)(""),
      [Q, y] = (0, ge.useState)(!1),
      [K, d] = (0, ge.useState)(!1);
    function u(H) {
      try {
        let ie = localStorage.getItem("arx.mutedStories") || "[]",
          me = JSON.parse(ie);
        localStorage.setItem(
          "arx.mutedStories",
          JSON.stringify([...new Set([...me, e.userId])]),
        );
      } catch {}
      (j(!1),
        A(U(H ? "storyHidden" : "storyMuted")),
        window.setTimeout(() => A(""), 2200),
        H && i());
    }
    let [p, A] = (0, ge.useState)(""),
      [k, I] = (0, ge.useState)(!1),
      [R, h] = (0, ge.useState)(!1),
      [M, j] = (0, ge.useState)(!1),
      [E, V] = (0, ge.useState)(!1),
      [Z, w] = (0, ge.useState)(!1),
      Y = (0, ge.useRef)(null),
      re = e.items[Math.min(a, e.items.length - 1)],
      de = e.userId === n,
      [Ed, setEd] = (0, ge.useState)(null),
      [capFix, setCapFix] = (0, ge.useState)({}),
      [idFix, setIdFix] = (0, ge.useState)({}),
      fe = (re.media_type || "image") === "video",
      S = Ni(re.media_url);
    ((0, ge.useEffect)(() => {
      sv && re && re.id && sv(re.id);
    }, [re && re.id]),
      (0, ge.useEffect)(() => {
        if ((b(0), R)) return;
        let H = window.setInterval(() => {
          b((ie) =>
            ie >= 100
              ? (window.clearInterval(H),
                a < e.items.length - 1 ? c(a + 1) : i(),
                0)
              : ie + 1.2,
          );
        }, 60);
        return () => window.clearInterval(H);
      }, [a, e.items.length, i, R]),
      (0, ge.useEffect)(() => {
        let H = Y.current;
        H && ((H.muted = k), R ? H.pause() : H.play().catch(() => {}));
      }, [k, R, a]),
      (0, ge.useEffect)(() => {
        let H = () => {
          Y.current?.pause();
        };
        return (
          document.addEventListener("visibilitychange", H),
          window.addEventListener("blur", H),
          () => {
            (document.removeEventListener("visibilitychange", H),
              window.removeEventListener("blur", H));
          }
        );
      }, []));
    async function N() {
      let H = q.trim();
      if (!(!H || !t)) {
        y(!0);
        try {
          (await t(e.userId, H, S),
            F(""),
            A(U("storyReplySent")),
            window.setTimeout(() => A(""), 1800));
        } catch {
          (A(U("replyFailed")), window.setTimeout(() => A(""), 2600));
        } finally {
          y(!1);
        }
      }
    }
    async function ce() {
      if (!(!t || Z)) {
        w(!0);
        try {
          (await t(e.userId, "\u2764\uFE0F"),
            A(U("storyLiked")),
            window.setTimeout(() => A(""), 1800));
        } catch {
          (w(!1), A(U("likeFailed")), window.setTimeout(() => A(""), 2600));
        }
      }
    }
    async function J() {
      try {
        (await navigator.clipboard.writeText(S), A(U("storyCopied")));
      } catch {
        A(S);
      }
      (V(!1), window.setTimeout(() => A(""), 2200));
    }
    async function B(H) {
      if (t)
        try {
          (await t(H, U("storyShared"), S),
            V(!1),
            A(U("storyShared")),
            window.setTimeout(() => A(""), 1800));
        } catch {
          (A(U("replyFailed")), window.setTimeout(() => A(""), 2600));
        }
    }
    return (0, X.jsxs)("div", {
      className: "bn-story-view",
      role: "dialog",
      "aria-modal": "true",
      children: [
        (0, X.jsx)("div", {
          className: "bn-story-bars" + (R ? " is-paused" : ""),
          children: e.items.map((H, ie) =>
            (0, X.jsx)(
              "span",
              {
                className: "bn-story-bar",
                children: (0, X.jsx)("span", {
                  style: {
                    transform:
                      "scaleX(" +
                      (ie < a ? 1 : ie === a ? Math.min(1, T / 100) : 0) +
                      ")",
                  },
                }),
              },
              H.id,
            ),
          ),
        }),
        (0, X.jsxs)("div", {
          className: "bn-story-top",
          children: [
            (0, X.jsx)("span", {
              className: "bn-tap",
              role: "button",
              tabIndex: 0,
              onClick: () => {
                (i(), o.openUser({ type: "live", id: e.userId }));
              },
              children: (0, X.jsx)("span", {
                className: "bn-avatar",
                style: {
                  width: 34,
                  height: 34,
                  fontSize: 13,
                  background: e.tint,
                },
                children: e.photo
                  ? (0, X.jsx)("img", { src: e.photo, alt: "" })
                  : bi(e.name),
              }),
            }),
            (0, X.jsxs)("span", {
              className: "bn-story-who bn-tap",
              role: "button",
              tabIndex: 0,
              onClick: () => {
                (i(), o.openUser({ type: "live", id: e.userId }));
              },
              children: [
                (0, X.jsx)("b", { children: e.name }),
                (0, X.jsx)("span", { children: Ci(re.created_at).en }),
              ],
            }),
            (0, X.jsx)("button", {
              type: "button",
              className: "bn-story-icon",
              onClick: () => I((H) => !H),
              "aria-label": U(k ? "storyUnmute" : "storyMute"),
              children: (0, X.jsx)(f, {
                name: k ? "mute" : "volume",
                size: 17,
              }),
            }),
            (0, X.jsx)("button", {
              type: "button",
              className: "bn-story-icon",
              onClick: () => h((H) => !H),
              "aria-label": U(R ? "storyPlay" : "storyPause"),
              children: (0, X.jsx)(f, { name: R ? "play" : "pause", size: 16 }),
            }),
            (0, X.jsx)("button", {
              type: "button",
              className: "bn-story-icon",
              onClick: () => j(!0),
              "aria-label": U("storyMore"),
              children: (0, X.jsx)(f, { name: "more", size: 18 }),
            }),
            (0, X.jsx)("button", {
              type: "button",
              className: "bn-story-icon",
              onClick: i,
              "aria-label": U("close"),
              children: (0, X.jsx)(f, { name: "close", size: 17 }),
            }),
          ],
        }),
        (0, X.jsxs)("div", {
          className: "bn-story-media",
          children: [
            fe
              ? (0, X.jsx)("video", {
                  ref: Y,
                  className: "bn-story-img",
                  src: S,
                  autoPlay: !0,
                  muted: k,
                  playsInline: !0,
                  loop: !0,
                })
              : (0, X.jsx)("img", {
                  className: "bn-story-img",
                  src: S,
                  alt: "",
                }),
            k && fe
              ? (0, X.jsxs)("button", {
                  type: "button",
                  className: "bn-sound-pill",
                  onClick: function (H) {
                    (H.stopPropagation(), I(!1));
                  },
                  children: [
                    (0, X.jsx)(f, { name: "volume", size: 15 }),
                    (0, X.jsx)("span", { children: U("storyUnmute") }),
                  ],
                })
              : null,
            (0, X.jsx)("button", {
              type: "button",
              className: "bn-story-nav is-prev",
              onClick: () => (a > 0 ? c(a - 1) : i()),
              "aria-label": U("back"),
            }),
            (0, X.jsx)("button", {
              type: "button",
              className: "bn-story-nav is-next",
              onClick: () => (a < e.items.length - 1 ? c(a + 1) : i()),
              "aria-label": U("continue"),
            }),
            R &&
              (0, X.jsx)("span", {
                className: "bn-story-paused",
                "aria-hidden": "true",
                children: (0, X.jsx)(f, { name: "play", size: 38 }),
              }),
            !!(capFix[re.id] ?? re.caption) &&
              (0, X.jsx)("p", {
                className: "bn-story-caption is-over",
                children: capFix[re.id] ?? re.caption,
              }),
          ],
        }),
        t &&
          !de &&
          (0, X.jsxs)("div", {
            className: "bn-story-reply",
            children: [
              (0, X.jsx)("textarea", {
                className: "bn-input",
                rows: 1,
                value: q,
                onChange: (H) => F(H.target.value),
                onKeyDown: (H) => {
                  H.key === "Enter" && !H.shiftKey && (H.preventDefault(), N());
                },
                placeholder: U("storyReplyHint"),
                "aria-label": U("storyReplyHint"),
                enterKeyHint: "send",
              }),
              (0, X.jsx)("button", {
                type: "button",
                className: "bn-story-heart" + (Z ? " is-on" : ""),
                onClick: () => void ce(),
                "aria-pressed": Z,
                "aria-label": U("storyLike"),
                children: (0, X.jsx)(f, { name: "heart", size: 22, filled: Z }),
              }),
              (0, X.jsx)("button", {
                type: "button",
                className: "bn-story-plane",
                onClick: () => V(!0),
                "aria-label": U("storyShare"),
                children: (0, X.jsx)(f, { name: "send", size: 20 }),
              }),
            ],
          }),
        p && (0, X.jsx)("span", { className: "bn-story-sent", children: p }),
        K &&
          (0, X.jsx)(Li, {
            target: { type: "profile", id: e.userId, label: e.name },
            onClose: () => d(!1),
          }),
        M &&
          (0, Uo.createPortal)(
            (0, X.jsx)("div", {
              className: "bn-modal-back is-over-story",
              onClick: () => j(!1),
              children: (0, X.jsxs)("div", {
                className: "bn-sheet bn-glass",
                onClick: (H) => H.stopPropagation(),
                role: "dialog",
                "aria-modal": "true",
                children: [
                  (0, X.jsxs)("header", {
                    className: "bn-report-head",
                    children: [
                      (0, X.jsx)("h2", { children: U("storyMore") }),
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-icon-btn",
                        onClick: () => j(!1),
                        "aria-label": U("close"),
                        children: (0, X.jsx)(f, { name: "close", size: 18 }),
                      }),
                    ],
                  }),
                  (0, X.jsxs)("div", {
                    className: "bn-report-actions is-col",
                    children: [
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => void J(),
                        children: U("copyLink"),
                      }),
                      !de &&
                        (0, X.jsxs)(X.Fragment, {
                          children: [
                            (0, X.jsx)("button", {
                              type: "button",
                              className: "bn-ghost-btn",
                              onClick: () => {
                                (j(!1), d(!0));
                              },
                              children: U("report"),
                            }),
                            (0, X.jsx)("button", {
                              type: "button",
                              className: "bn-ghost-btn",
                              onClick: () => u(!0),
                              children: U("hideStories"),
                            }),
                            (0, X.jsx)("button", {
                              type: "button",
                              className: "bn-ghost-btn",
                              onClick: () => u(!1),
                              children: U("muteUser"),
                            }),
                          ],
                        }),
                      de &&
                        (0, X.jsxs)(X.Fragment, {
                          children: [
                            (0, X.jsx)("button", {
                              type: "button",
                              className: "bn-ghost-btn",
                              onClick: () => {
                                (j(!1),
                                  setEd(capFix[re.id] ?? re.caption ?? ""));
                              },
                              children: U("storyEdit"),
                            }),
                            (0, X.jsx)("button", {
                              type: "button",
                              className: "bn-ghost-btn is-danger",
                              onClick: () => {
                                (r(
                                  idFix[re.id] ?? re.id,
                                  re.media_url || re.url || re.photo || re.src,
                                ),
                                  i());
                              },
                              children: U("delete"),
                            }),
                          ],
                        }),
                      !de &&
                        (0, X.jsx)("button", {
                          type: "button",
                          className: "bn-ghost-btn",
                          onClick: () => j(!1),
                          children: U("close"),
                        }),
                    ],
                  }),
                ],
              }),
            }),
            document.body,
          ),
        Ed !== null &&
          (0, Uo.createPortal)(
            (0, X.jsx)("div", {
              className: "bn-modal-back",
              onClick: () => setEd(null),
              children: (0, X.jsxs)("div", {
                className: "bn-sheet",
                onClick: (H) => H.stopPropagation(),
                role: "dialog",
                "aria-modal": "true",
                children: [
                  (0, X.jsxs)("header", {
                    className: "bn-report-head",
                    children: [
                      (0, X.jsx)("h2", { children: U("storyEdit") }),
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-icon-btn",
                        onClick: () => setEd(null),
                        "aria-label": U("close"),
                        children: (0, X.jsx)(f, { name: "close", size: 18 }),
                      }),
                    ],
                  }),
                  (0, X.jsx)("textarea", {
                    className: "bn-input bn-textarea",
                    rows: 3,
                    value: Ed,
                    onChange: (H) => setEd(H.target.value),
                    placeholder: U("storyCaptionHint"),
                  }),
                  (0, X.jsxs)("div", {
                    className: "bn-profile-form-actions",
                    children: [
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-primary-btn",
                        onClick: async () => {
                          const H = Ed;
                          setEd(null);
                          try {
                            const W = await arxStorySetCaption(
                              idFix[re.id] ?? re.id,
                              H,
                            );
                            (W && setIdFix((o) => ({ ...o, [re.id]: W.id })),
                              setCapFix((o) => ({ ...o, [re.id]: H.trim() })),
                              A(U("storySaved")),
                              window.setTimeout(() => A(""), 1800));
                          } catch {
                            (A(U("saveFailed")),
                              window.setTimeout(() => A(""), 2600));
                          }
                        },
                        children: U("save"),
                      }),
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => setEd(null),
                        children: U("cancel"),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            document.body,
          ),
        E &&
          (0, Uo.createPortal)(
            (0, X.jsx)("div", {
              className: "bn-modal-back",
              onClick: () => V(!1),
              children: (0, X.jsxs)("div", {
                className: "bn-sheet",
                onClick: (H) => H.stopPropagation(),
                role: "dialog",
                "aria-modal": "true",
                children: [
                  (0, X.jsxs)("header", {
                    className: "bn-report-head",
                    children: [
                      (0, X.jsx)("h2", { children: U("storyPickPerson") }),
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-icon-btn",
                        onClick: () => V(!1),
                        "aria-label": U("close"),
                        children: (0, X.jsx)(f, { name: "close", size: 18 }),
                      }),
                    ],
                  }),
                  s.length === 0 &&
                    (0, X.jsx)("p", {
                      className: "bn-note",
                      children: U("storyNoPeople"),
                    }),
                  (0, X.jsxs)("div", {
                    className: "bn-report-actions is-col",
                    children: [
                      s.map((H) =>
                        (0, X.jsx)(
                          "button",
                          {
                            type: "button",
                            className: "bn-ghost-btn",
                            onClick: () => void B(H.id),
                            children: H.name,
                          },
                          H.id,
                        ),
                      ),
                      (0, X.jsx)("button", {
                        type: "button",
                        className: "bn-ghost-btn",
                        onClick: () => void J(),
                        children: U("copyLink"),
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
  var Xn = ee(Ze());
  var ye = ee(Ie());
  function UI({ onBack: e }) {
    let n = (0, Xn.useContext)(qe),
      { t: i, onLiveAuth: r } = n,
      [t, s] = (0, Xn.useState)("in"),
      [o, U] = (0, Xn.useState)(""),
      [a, c] = (0, Xn.useState)(""),
      [T, b] = (0, Xn.useState)(""),
      [q, F] = (0, Xn.useState)(!1),
      [Q, y] = (0, Xn.useState)(""),
      [K, d] = (0, Xn.useState)(!1),
      [u, p] = (0, Xn.useState)(null);
    (0, Xn.useEffect)(() => {
      let I = !0;
      return (
        T1()
          .then((R) => {
            I && p(R.google);
          })
          .catch(() => {
            I && p(!1);
          }),
        () => {
          I = !1;
        }
      );
    }, []);
    async function A() {
      if (!q) {
        if ((y(""), !a.trim() || T.length < 6)) {
          y(i("liveNeedFields"));
          return;
        }
        F(!0);
        try {
          t === "in"
            ? (await O$(a.trim(), T), await r())
            : (await j$(a.trim(), T, o.trim() || a.split("@")[0]))
                  .needsConfirmation
              ? d(!0)
              : await r();
        } catch (I) {
          y(le(I));
        }
        F(!1);
      }
    }
    async function k() {
      (F(!0), y(""));
      try {
        (await H$(a.trim()), y(i("liveResent")));
      } catch (I) {
        y(le(I));
      }
      F(!1);
    }
    return K
      ? (0, ye.jsxs)("div", {
          className: "bn-screen bn-signup",
          children: [
            (0, ye.jsxs)("div", {
              className: "bn-screen-head",
              children: [
                (0, ye.jsx)("button", {
                  type: "button",
                  className: "bn-icon-btn bn-flip",
                  onClick: e,
                  "aria-label": i("back"),
                  children: (0, ye.jsx)(f, { name: "back", size: 20 }),
                }),
                (0, ye.jsx)("h1", {
                  className: "bn-screen-title",
                  children: i("liveCheckEmail"),
                }),
              ],
            }),
            (0, ye.jsx)("p", {
              className: "bn-auth-note",
              children: i("liveCheckEmailBody"),
            }),
            (0, ye.jsx)("p", { className: "bn-note", children: a }),
            Q && (0, ye.jsx)("p", { className: "bn-error", children: Q }),
            (0, ye.jsx)("button", {
              type: "button",
              className: "bn-ghost-btn",
              onClick: k,
              disabled: q,
              children: i("liveResend"),
            }),
            (0, ye.jsx)("button", {
              type: "button",
              className: "bn-primary-btn",
              onClick: () => {
                (d(!1), s("in"));
              },
              children: i("liveHaveAccount"),
            }),
          ],
        })
      : (0, ye.jsxs)("div", {
          className: "bn-screen bn-signup",
          children: [
            (0, ye.jsxs)("div", {
              className: "bn-screen-head",
              children: [
                (0, ye.jsx)("button", {
                  type: "button",
                  className: "bn-icon-btn bn-flip",
                  onClick: e,
                  "aria-label": i("back"),
                  children: (0, ye.jsx)(f, { name: "back", size: 20 }),
                }),
                (0, ye.jsx)("h1", {
                  className: "bn-screen-title",
                  children: i(t === "in" ? "liveSignIn" : "liveSignUp"),
                }),
              ],
            }),
            (0, ye.jsx)("p", {
              className: "bn-auth-note",
              children: i("liveAuthNote"),
            }),
            (0, ye.jsxs)("button", {
              type: "button",
              className: "bn-google-btn" + (u === !1 ? " is-off" : ""),
              disabled: u === !1 || q,
              onClick: () => {
                window.location.href = l1(
                  window.location.origin + window.location.pathname,
                );
              },
              children: [
                (0, ye.jsx)("span", {
                  className: "bn-google-g",
                  children: "G",
                }),
                (0, ye.jsx)("span", { children: i("liveGoogle") }),
              ],
            }),
            u === !1 &&
              (0, ye.jsx)("p", {
                className: "bn-note bn-center",
                children: i("liveGoogleOff"),
              }),
            t === "up" &&
              (0, ye.jsxs)("label", {
                className: "bn-field",
                children: [
                  (0, ye.jsx)("span", {
                    className: "bn-field-label",
                    children: i("nameLabel"),
                  }),
                  (0, ye.jsx)("input", {
                    className: "bn-input",
                    value: o,
                    onChange: (I) => U(I.target.value),
                    placeholder: "\u0627\u0633\u0645\u0643",
                  }),
                ],
              }),
            (0, ye.jsxs)("label", {
              className: "bn-field",
              children: [
                (0, ye.jsx)("span", {
                  className: "bn-field-label",
                  children: i("emailLabel"),
                }),
                (0, ye.jsx)("input", {
                  className: "bn-input",
                  value: a,
                  onChange: (I) => c(I.target.value),
                  placeholder: "name@email.com",
                  inputMode: "email",
                  autoCapitalize: "none",
                  autoComplete: "email",
                }),
              ],
            }),
            (0, ye.jsxs)("label", {
              className: "bn-field",
              children: [
                (0, ye.jsx)("span", {
                  className: "bn-field-label",
                  children: i("livePassword"),
                }),
                (0, ye.jsx)("input", {
                  className: "bn-input",
                  value: T,
                  onChange: (I) => b(I.target.value),
                  type: "password",
                  placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022",
                  autoComplete:
                    t === "in" ? "current-password" : "new-password",
                }),
              ],
            }),
            Q && (0, ye.jsx)("p", { className: "bn-error", children: Q }),
            (0, ye.jsx)("button", {
              type: "button",
              className: "bn-primary-btn bn-shimmer",
              onClick: A,
              disabled: q,
              children: i(
                q ? "liveWorking" : t === "in" ? "liveSignIn" : "liveSignUp",
              ),
            }),
            (0, ye.jsx)("button", {
              type: "button",
              className: "bn-ghost-btn",
              onClick: () => {
                (s(t === "in" ? "up" : "in"), y(""));
              },
              children: i(t === "in" ? "liveNeedAccount" : "liveHaveAccount"),
            }),
            (0, ye.jsx)("p", {
              className: "bn-note bn-center",
              children: i("liveDemoNote"),
            }),
          ],
        });
  }
  function aI(e, n) {
    return n % 9 === 4
      ? "rejected"
      : e
        ? n % 7 === 3
          ? "pending"
          : "verified"
        : "pending";
  }
  var qf = {
      id: "me",
      name: {
        en: "Mostafa Adel",
        ar: "\u0645\u0635\u0637\u0641\u0649 \u0639\u0627\u062F\u0644",
      },
      role: {
        en: "Account owner \u00b7 Cairo",
        ar: "\u0635\u0627\u062D\u0628 \u0627\u0644\u062D\u0633\u0627\u0628 \u00b7 \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
      },
      initials: { en: "MA", ar: "\u0645 \u0639" },
      tint: "#3f3f3f",
      status: "verified",
    },
    If = Object.keys(Mi)
      .filter((e) => e !== "me")
      .map((e, n) => {
        let i = Mi[e];
        return {
          id: "u-" + i.id,
          name: i.name,
          role: i.role,
          initials: i.initials,
          tint: i.tint,
          photo: i.photo,
          status: aI(i.verified, n),
        };
      }),
    bf = St.map((e, n) => ({
      id: "u-" + e.id,
      name: e.name,
      role: e.title,
      initials: e.initials,
      tint: e.tint,
      photo: e.photo,
      status: aI(e.verified, n + 3),
    })),
    Nl = [qf, ...If, ...bf],
    Ll = [
      {
        id: "r1",
        postId: Gi[3]?.id ?? Gi[0].id,
        reason: {
          en: "Price looks wrong for the area",
          ar: "\u0627\u0644\u0633\u0639\u0631 \u0645\u0634 \u0645\u0646\u0637\u0642\u064A \u0644\u0644\u0645\u0646\u0637\u0642\u0629 \u062F\u064A",
        },
        by: {
          en: "Nour Real Estate",
          ar: "\u0646\u0648\u0631 \u0644\u0644\u0639\u0642\u0627\u0631\u0627\u062A",
        },
        time: {
          en: "2 h",
          ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u062A\u064A\u0646",
        },
      },
      {
        id: "r2",
        postId: Gi[5]?.id ?? Gi[1].id,
        reason: {
          en: "Same photos used in another listing",
          ar: "\u0646\u0641\u0633 \u0627\u0644\u0635\u0648\u0631 \u0645\u0633\u062A\u062E\u062F\u0645\u0629 \u0641\u064A \u0625\u0639\u0644\u0627\u0646 \u062A\u0627\u0646\u064A",
        },
        by: {
          en: "Dina Kamel",
          ar: "\u062F\u064A\u0646\u0627 \u0643\u0627\u0645\u0644",
        },
        time: {
          en: "5 h",
          ar: "\u0642\u0628\u0644 5 \u0633\u0627\u0639\u0627\u062A",
        },
      },
    ];