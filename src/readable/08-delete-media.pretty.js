//! 08-delete-media.js bytes=59912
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
    color: "#ffffff",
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
                  className: "bn-sticker" + (o === I.id ? " is-selected" : ""),
                  style: {
                    left: I.x * 100 + "%",
                    top: I.y * 100 + "%",
                    transform:
                      "translate(-50%, -50%) rotate(" + I.rot + "deg) scale(1)",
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
                    onChange: (I) => y(Q.id, { scale: Number(I.target.value) }),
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
          w && w.map((Y) => (Y.id === Z.id ? { ...Y, state: "uploading" } : Y)),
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
              Y.map((re) => (re.id === Z.id ? { ...re, state: "failed" } : re)),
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
                children: a("yourStory"),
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
                      : (0, X.jsx)("span", {
                          className: "bn-story-initials",
                          children: bi(E.name),
                        }),
                  }),
                  (0, X.jsx)("span", {
                    className: "bn-story-name",
                    children: (E.name || "").split(" ")[0],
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
                    " \xB7 ",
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
            children: (0, X.jsx)(f, { name: k ? "mute" : "volume", size: 17 }),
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
            : (0, X.jsx)("img", { className: "bn-story-img", src: S, alt: "" }),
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
                              (j(!1), setEd(capFix[re.id] ?? re.caption ?? ""));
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
              (0, ye.jsx)("span", { className: "bn-google-g", children: "G" }),
              (0, ye.jsx)("span", { children: i("liveGoogle") }),
            ],
          }),
          u === !1 &&
            (0, ye.jsx)("p", {
              className: "bn-note bn-center",
              children: i("liveGoogleOff"),
            }),
          t === "up" &&
            (0, ye.jsxs)("p", {
              className: "bn-warn-box",
              role: "note",
              children: [
                (0, ye.jsx)(f, { name: "shield", size: 15 }),
                (0, ye.jsx)("span", { children: i("signupProtoWarn") }),
              ],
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
                  placeholder: "Mostafa Adel",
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
                autoComplete: t === "in" ? "current-password" : "new-password",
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
      en: "Account owner \xB7 Cairo",
      ar: "\u0635\u0627\u062D\u0628 \u0627\u0644\u062D\u0633\u0627\u0628 \xB7 \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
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
var ao = "arx.store";
var Rf = {
    name: "localstorage",
    read: () => localStorage.getItem(ao),
    write: (e) => localStorage.setItem(ao, e),
    clear: () => localStorage.removeItem(ao),
  },
  co = ao + ":",
  Af = {
    name: "window-name",
    read: () =>
      window.name && window.name.indexOf(co) === 0
        ? window.name.slice(co.length)
        : null,
    write: (e) => {
      window.name = co + e;
    },
    clear: () => {
      window.name = "";
    },
  },
  Bl = null,
  yf = {
    name: "memory",
    read: () => Bl,
    write: (e) => {
      Bl = e;
    },
    clear: () => {
      Bl = null;
    },
  };
function ff() {
  try {
    let e = ao + ".probe";
    return (localStorage.setItem(e, "1"), localStorage.removeItem(e), !0);
  } catch {
    return !1;
  }
}
function hf() {
  if (ff()) return Rf;
  try {
    let e = window.name;
    window.name = co + "probe";
    let n = window.name === co + "probe";
    if (((window.name = e), n)) return Af;
  } catch {}
  return yf;
}
var Cl = hf();
function cI() {
  try {
    let e = Cl.read();
    if (!e) return null;
    let n = JSON.parse(e);
    return !n ||
      n.schema !== 2 ||
      !Array.isArray(n.posts) ||
      !Array.isArray(n.chats)
      ? null
      : n;
  } catch {
    return null;
  }
}
function uI(e) {
  try {
    return (Cl.write(JSON.stringify(e)), !0);
  } catch {
    return !1;
  }
}
function lI() {
  try {
    Cl.clear();
  } catch {}
}
var W = ee(Ie());
var Qf = [
  "feed",
  "directory",
  "reels",
  "chats",
  "profile",
  "explore",
  "create",
];
function Ff(e) {
  return e
    ? e.posts.map((n) =>
        n.id.startsWith("mine-") && !Mr.includes(n.photo)
          ? { ...n, photo: Mr[0] }
          : n,
      )
    : Gi;
}
var pI = {
  feed: 0,
  explore: 1,
  directory: 1,
  reels: 1,
  chats: 1,
  profile: 1,
  create: 2,
  chat: 2,
  post: 2,
  signup: 2,
  verify: 3,
  admin: 2,
  signin: 2,
};
function kf() {
  let e = "/";
  try {
    let U = globalThis,
      a = U?.window ?? {};
    e =
      a?.instinctFile?.initialRoute ||
      a?.location?.hash ||
      a?.location?.pathname ||
      U?.location?.pathname ||
      "/";
  } catch {
    e = "/";
  }
  let [n, i] = String(e).replace(/^#/, "").split("?"),
    r = new URLSearchParams(i || ""),
    t = n.replace(/^\/+/, "").split("/")[0];
  return {
    view: [
      "feed",
      "explore",
      "directory",
      "reels",
      "create",
      "chats",
      "chat",
      "profile",
      "post",
      "signup",
      "verify",
    ].includes(t)
      ? t
      : "feed",
    lang: r.get("lang") === "ar" ? "ar" : "en",
    theme: r.get("theme") === "light" ? "light" : "dark",
  };
}
function uo() {
  let e = new Date();
  return (
    String(e.getHours()).padStart(2, "0") +
    ":" +
    String(e.getMinutes()).padStart(2, "0")
  );
}
function dI() {
  let e = (0, D.useMemo)(kf, []),
    n = (0, D.useMemo)(cI, []),
    [i, r] = (0, D.useState)(n?.theme ?? e.theme),
    [t, s] = (0, D.useState)(n?.lang ?? "ar"),
    [o, U] = (0, D.useState)(n && Qf.includes(n.view) ? n.view : e.view),
    [a, c] = (0, D.useState)("feed"),
    [T, b] = (0, D.useState)(n?.filter ?? "all"),
    [q, F] = (0, D.useState)(xt),
    [Q, y] = (0, D.useState)(!1),
    [K, d] = (0, D.useState)(""),
    u = (0, D.useRef)(null),
    [p, A] = (0, D.useState)(Ff(n)),
    k = (0, D.useMemo)(() => [...p, ...Kq], [p]),
    [I, R] = (0, D.useState)(n?.liked ?? {}),
    [h, M] = (0, D.useState)(n?.chats ?? Bs),
    [j, E] = (0, D.useState)(n?.activeChat ?? Bs[0]?.id ?? null),
    V = (0, D.useRef)(j),
    Z = (0, D.useRef)(!1),
    [w, Y] = (0, D.useState)(n?.postId ?? null),
    [re, de] = (0, D.useState)(""),
    [fe, S] = (0, D.useState)(4),
    [N, ce] = (0, D.useState)(n?.verified ?? !0),
    [J, B] = (0, D.useState)(n?.profilePhoto ?? null),
    [H, ie] = (0, D.useState)(n?.displayName ?? null),
    [me, P] = (0, D.useState)(n?.accountHandle ?? null),
    [O, We] = (0, D.useState)(n?.twoFA ?? !0),
    [Fe, Ce] = (0, D.useState)(n?.users ?? Nl),
    [Dn, Jt] = (0, D.useState)(n?.removed ?? {}),
    [te, Ye] = (0, D.useState)(n?.reports ?? Ll),
    [Mn] = (0, D.useState)(n?.adminPass ?? "1234"),
    [Aa, _l] = (0, D.useState)(!1),
    [ke, et] = (0, D.useState)("demo"),
    [$I, qI] = (0, D.useState)([]),
    [II, lo] = (0, D.useState)(!1),
    ep = (0, D.useMemo)(() => {
      let l = /#story=([^&]+)/.exec(location.hash || "");
      return l ? decodeURIComponent(l[1]) : "";
    }, []),
    [xe, po] = (0, D.useState)(null),
    [ya, np] = (0, D.useState)([]),
    [fa, ha] = (0, D.useState)({}),
    [ip, Ea] = (0, D.useState)({}),
    [rp, tp] = (0, D.useState)({}),
    [sp, mo] = (0, D.useState)([]),
    [op, Up] = (0, D.useState)({}),
    [ap, To] = (0, D.useState)(!1),
    [Qa, mn] = (0, D.useState)(""),
    [bI, RI] = (0, D.useState)([]),
    [AI, yI] = (0, D.useState)([]),
    [fI, hI] = (0, D.useState)([]),
    [EI, QI] = (0, D.useState)([]),
    [Fa, cp] = (0, D.useState)({}),
    [ka, ja] = (0, D.useState)(() => {
      try {
        return JSON.parse(localStorage.getItem("arx.saved") || "{}") || {};
      } catch {
        return {};
      }
    }),
    [up, FI] = (0, D.useState)({}),
    [lp, kI] = (0, D.useState)(null),
    [pp, dp] = (0, D.useState)(null),
    [wt, Oa] = (0, D.useState)(null),
    mp = (0, D.useMemo)(() => {
      let l = new Set(),
        g = [];
      for (let v of gt) l.has(v.name.en) || (l.add(v.name.en), g.push(v));
      return g;
    }, []),
    [jI, Tp] = (0, D.useState)(null),
    [$o, qo] = (0, D.useState)(null),
    [OI, Io] = (0, D.useState)(!1),
    HI = (0, D.useMemo)(
      () => ya.map((l) => pa(l, ip[l.id] || 0, rp[l.id] || [])),
      [ya, ip, rp],
    ),
    Yt = (0, D.useMemo)(() => ({ ...vs, ...op }), [op]),
    WI = (0, D.useMemo)(() => k.map((l) => ({ ...l, sample: !0 })), [k]),
    Ha = (0, D.useMemo)(() => new Set(p.map((l) => l.id)), [p]),
    Qr = (ke === "live" ? [...HI, ...WI] : k).filter((l) => !up[l.id]);
  ((0, D.useEffect)(() => {
    if (ke !== "demo") return;
    let l = Bq();
    (qo(l), l && Io(!0));
  }, [ke]),
    (0, D.useEffect)(() => {
      V.current = j;
    }, [j]),
    (0, D.useEffect)(() => {
      let l = i === "light" ? "#ffffff" : "#000000",
        g = document.documentElement;
      (g.setAttribute("data-theme", i),
        (g.style.backgroundColor = l),
        (g.style.colorScheme = i),
        document.body && (document.body.style.backgroundColor = l));
      let v = document.getElementById("theme-color");
      v && v.setAttribute("content", l);
      let oe = document.getElementById("app-manifest");
      oe &&
        oe.setAttribute(
          "href",
          i === "light"
            ? "./manifest-light.webmanifest"
            : "./manifest.webmanifest",
        );
    }, [i]),
    (0, D.useEffect)(() => {
      ((document.documentElement.lang = t),
        (document.documentElement.dir = t === "ar" ? "rtl" : "ltr"));
    }, [t]),
    (0, D.useEffect)(() => {
      if (ke !== "demo" || Z.current) return;
      let l = setTimeout(() => {
        ((Z.current = !0),
          M((g) =>
            g.map((v) =>
              v.id === "ch3" && V.current !== "ch3"
                ? {
                    ...v,
                    unread: v.unread + 1,
                    stamp: { en: "now", ar: "\u0627\u0644\u0622\u0646" },
                    messages: [
                      ...v.messages,
                      {
                        id: "m-ping-" + Date.now(),
                        from: "them",
                        text: {
                          en: "One more photo of the red brick flat, the entrance this time.",
                          ar: "\u0635\u0648\u0631\u0629 \u0643\u0645\u0627\u0646 \u0644\u0644\u0634\u0642\u0629 \u0627\u0644\u0637\u0648\u0628 \u0627\u0644\u0623\u062D\u0645\u0631\u060C \u0627\u0644\u0645\u0631\u0629 \u062F\u064A \u0627\u0644\u0645\u062F\u062E\u0644.",
                        },
                        time: uo(),
                      },
                    ],
                  }
                : v,
            ),
          ));
      }, 18e3);
      return () => clearTimeout(l);
    }, [ke]));
  let en = (0, D.useCallback)(async () => {
    (To(!0),
      mn(""),
      $1()
        .then((l) =>
          ja((g) => ({ ...g, ...Object.fromEntries(l.map((v) => [v, !0])) })),
        )
        .catch(() => {}));
    try {
      let l = await dl();
      if (!l) {
        (et("demo"), po(null), To(!1));
        return;
      }
      let g = l.user.id,
        v = await W$();
      po(v);
      let oe = await G$().catch(() => null);
      (qo(oe), oe && Io(!0));
      let Re = await $l();
      np(Re);
      let [De, on, Pt, Nn, fp, db] = await Promise.all([
        L$(),
        N$(),
        C$(),
        _$(),
        Tl(),
        arxStoryFeed().catch(() => []),
      ]);
      (QI(db), Ea(De), ha(Object.fromEntries(on.map((cn) => [cn, !0]))));
      let Da = {};
      for (let cn of Pt)
        (Da[cn.listing_id] = Da[cn.listing_id] || []).push(J1(cn));
      tp(Da);
      let hp = {};
      for (let cn of fp) hp[cn.id] = cn;
      let xa = {};
      for (let cn of fp) xa[cn.id] = la(cn);
      (v && (xa[v.id] = la(v)), Up(xa));
      let Ep = [];
      for (let cn of Nn) {
        let mb = await n1(cn.id),
          Tb = cn.participant_a === g ? cn.participant_b : cn.participant_a;
        Ep.push(w1(cn, mb, g, hp[Tb] || null));
      }
      (mo(Ep), et("live"));
    } catch (l) {
      if (ul && ul(l)) {
        (await pl().catch(() => {}), et("demo"), po(null), mn(""), To(!1));
        return;
      }
      (mn(le(l)), et("demo"));
    }
    To(!1);
  }, []);
  (0, D.useEffect)(() => {
    (en(), (window.arxRefreshChats = en));
  }, [en]);
  let [GI, VI] = (0, D.useState)(!1),
    [Wa, SI] = (0, D.useState)(null),
    bo = (0, D.useRef)(null),
    Ro = (0, D.useCallback)(() => {
      let l = bo.current;
      l
        ? l.scrollTo({ top: 0, behavior: "smooth" })
        : window.scrollTo({ top: 0, behavior: "smooth" });
    }, []),
    Ga = (0, D.useRef)(null),
    $p = (0, D.useRef)(pI[e.view]),
    Va = (0, D.useRef)(null),
    qp = (0, D.useRef)(!1),
    Ao = (0, D.useCallback)((l) => {
      SI(l);
      let g = Va.current;
      if (g)
        try {
          g.scrollIntoView({ block: "start", behavior: "auto" });
        } catch {}
    }, []),
    ue = (0, D.useCallback)((l) => (kn[l] ? kn[l][t] : String(l)), [t]),
    Fr = (0, D.useCallback)((l) => (l ? l[t] : ""), [t]);
  ((0, D.useEffect)(() => {
    try {
      document.documentElement.setAttribute("data-bn-theme", i);
    } catch {}
  }, [i]),
    (0, D.useEffect)(() => {
      let l = !0;
      return (
        p1()
          .then(async (g) => {
            if (l) {
              if (g.error) {
                mn(g.error);
                return;
              }
              if (g.ok) {
                et("live");
                try {
                  await en();
                } catch (v) {
                  mn(le(v));
                }
              }
            }
          })
          .catch(() => {}),
        () => {
          l = !1;
        }
      );
    }, []),
    (0, D.useEffect)(() => {
      let l = window.setTimeout(() => VI(!1), 3060);
      return () => window.clearTimeout(l);
    }, []),
    (0, D.useEffect)(() => {
      let l = window.setTimeout(() => {
        uI({
          schema: 2,
          savedAt: Date.now(),
          lang: t,
          theme: i,
          view: o,
          filter: T,
          posts: p,
          liked: I,
          chats: h,
          activeChat: j,
          postId: w,
          verified: N,
          profilePhoto: J,
          displayName: H,
          accountHandle: me,
          twoFA: O,
          users: Fe,
          removed: Dn,
          reports: te,
          adminPass: Mn,
        });
      }, 220);
      return () => window.clearTimeout(l);
    }, [t, i, o, T, p, I, h, j, w, N, J, H, me, O, Fe, Dn, te, Mn]),
    (0, D.useEffect)(() => {
      bo.current && (bo.current.scrollTop = 0);
      try {
        window.scrollTo(0, 0);
      } catch {}
      if (!qp.current) {
        qp.current = !0;
        return;
      }
      let l = Va.current;
      if (l)
        try {
          l.scrollIntoView({ block: "start", behavior: "auto" });
        } catch {}
    }, [o, j, w]));
  let Tn = (0, D.useCallback)((l) => {
      (de(l),
        Ga.current && window.clearTimeout(Ga.current),
        (Ga.current = window.setTimeout(() => de(""), 3200)));
    }, []),
    Ip = (0, D.useCallback)(() => {
      (lI(),
        A(Gi),
        R({}),
        setExtraComments({}),
        setOpenComments({}),
        M(Bs),
        E(Bs[0]?.id ?? null),
        Y(null),
        ce(!0),
        B(null),
        ie(null),
        P(null),
        We(!0),
        Ce(Nl),
        Jt({}),
        Ye(Ll),
        b("all"),
        d(""),
        S(4),
        c("feed"),
        U("feed"),
        Tn(kn.resetDone[t]));
    }, [t, Tn]),
    Sa = (0, D.useCallback)(
      (l) => {
        (c(o), U(l));
      },
      [o],
    ),
    gI = (0, D.useCallback)(
      (l) => {
        if (ke === "live" && !Ha.has(l)) {
          let g = !fa[l];
          (ha((v) => ({ ...v, [l]: g })),
            Ea((v) => ({ ...v, [l]: Math.max(0, (v[l] || 0) + (g ? 1 : -1)) })),
            B$(l, g).catch((v) => mn(le(v))));
          return;
        }
        R((g) => ({ ...g, [l]: !g[l] }));
      },
      [ke, fa, Ha],
    ),
    DI = (0, D.useCallback)(
      (l) => {
        (Y(l), c(o), U("post"));
      },
      [o],
    ),
    yo = (0, D.useCallback)(
      (l) => {
        (kI(l), c(o), U("user"));
      },
      [o],
    ),
    xI = (0, D.useCallback)(
      async (l) => {
        let g = l ? await Lq(l) : null;
        (ke === "live" ? await V$(g) : vl(g), qo(g));
      },
      [ke],
    ),
    JI = (0, D.useCallback)(async (l) => Zl(l, $o), [$o]),
    wI = (0, D.useCallback)(
      async (l, g, v) => {
        let oe = await Xs(l);
        (await i1(oe, v ? Ua(v, g) : g), await en());
      },
      [en],
    ),
    bp = (0, D.useCallback)(
      (l) => {
        let g = Object.values(Yt).find((v) => v.name.en === l.en);
        yo(g ? { type: "demo", authorId: g.id } : { type: "demo", name: l });
      },
      [Yt, yo],
    ),
    YI = (0, D.useCallback)(
      (l) => {
        if (ke === "live" && !Ha.has(l.id)) {
          e1(l.id, l.authorId)
            .then(async (v) => {
              (await en(), await Si(v), E(v), c("feed"), U("chat"));
            })
            .catch((v) => mn(le(v)));
          return;
        }
        let g = h.find((v) => v.postId === l.id);
        if (g) E(g.id);
        else {
          let v = Yt[l.authorId] ?? Mi.me,
            oe = {
              id: "ch-" + l.id,
              postId: l.id,
              name: v.name,
              initials: v.initials,
              tint: v.tint,
              verified: v.verified,
              unread: 0,
              stamp: kn.justNow,
              messages: [
                {
                  id: "m-" + l.id,
                  from: "them",
                  text: Cs[l.kind] ?? Cs.apartment,
                  time: uo(),
                },
              ],
            };
          (M((Re) => [oe, ...Re]), E(oe.id));
        }
        (c("feed"), U("chat"));
      },
      [h, p, Yt, ke, en],
    ),
    Si = (0, D.useCallback)(async (l) => {
      try {
        let g = await a1(l);
        cp((v) => ({ ...v, [l]: g }));
      } catch {}
    }, []),
    KI = (0, D.useCallback)(
      (l, g, v) => {
        let oe = (Fa[l] || []).some(
          (De) =>
            De.message_id === g &&
            De.emoji === v &&
            De.user_id === (xe ? xe.id : ""),
        );
        (cp((De) => {
          let on = De[l] || [],
            Pt = oe
              ? on.filter(
                  (Nn) =>
                    !(
                      Nn.message_id === g &&
                      Nn.emoji === v &&
                      Nn.user_id === (xe ? xe.id : "")
                    ),
                )
              : [
                  ...on,
                  {
                    id: "tmp-" + Date.now(),
                    message_id: g,
                    user_id: xe ? xe.id : "",
                    emoji: v,
                  },
                ];
          return { ...De, [l]: Pt };
        }),
          (oe ? u1(g, v) : c1(g, v))
            .then(() => Si(l))
            .catch((De) => mn(le(De))));
      },
      [Fa, xe, Si],
    ),
    PI = (0, D.useCallback)(
      async (l) => {
        let g = !ka[l],
          v = (oe) => {
            try {
              localStorage.setItem("arx.saved", JSON.stringify(oe));
            } catch {}
          };
        if (
          (ja((oe) => {
            let Re = { ...oe, [l]: g };
            return (v(Re), Re);
          }),
          ke !== "live" || !/^[0-9a-f-]{36}$/i.test(l))
        ) {
          Tn(ue(g ? "savedDeviceOnly" : "unsavedMsg"));
          return;
        }
        try {
          (g ? await q1(l) : await I1(l),
            Tn(ue(g ? "savedToProfile" : "unsavedMsg")));
        } catch (oe) {
          (ja((Re) => {
            let De = { ...Re, [l]: !g };
            return (v(De), De);
          }),
            Tn(le(oe)));
        }
      },
      [ka, ke, ue],
    ),
    zI = (0, D.useCallback)(
      (l) => {
        (FI((g) => ({ ...g, [l]: !0 })), Tn(ue("hiddenOnDevice")));
      },
      [ue],
    ),
    ZI = (0, D.useCallback)(
      async (l) => {
        if (ke !== "live") {
          Tn(ue("unfollowed"));
          return;
        }
        try {
          (await Wi(l), Tn(ue("unfollowed")), await en());
        } catch (g) {
          Tn(le(g));
        }
      },
      [ke, ue, en],
    ),
    vI = (0, D.useCallback)(
      (l) => {
        (E(l), Si(l), c("feed"), U("chat"));
      },
      [Si],
    ),
    [XI, MI] = (0, D.useState)(""),
    NI = (0, D.useCallback)(
      (l, g) => {
        if ((MI(g || ""), l.type === "live")) {
          Xs(l.id)
            .then((on) => {
              (E(on), Si(on), c("user"), U("chat"));
            })
            .catch((on) => mn(le(on)));
          return;
        }
        let v = l.name ?? {
            en: "Arx member",
            ar: "\u0639\u0636\u0648 \u0623\u0631\u0643\u0633",
          },
          oe = h.find((on) => on.name.en === v.en);
        if (oe) {
          (E(oe.id), c("user"), U("chat"));
          return;
        }
        let Re = p.find(
            (on) =>
              (l.authorId && on.authorId === l.authorId) ||
              (l.proId && on.authorId === l.proId),
          ),
          De = {
            id: "ch-person-" + Date.now(),
            postId: Re ? Re.id : "",
            name: v,
            initials: l.initials ?? { en: "A", ar: "\u0623" },
            tint: l.tint ?? "#3f3f3f",
            verified: !!l.verified,
            unread: 0,
            stamp: kn.justNow,
            messages: [
              {
                id: "m-" + Date.now(),
                from: "them",
                text: Re
                  ? (Cs[Re.kind] ?? Cs.apartment)
                  : {
                      en: "Hello, how can I help?",
                      ar: "\u0623\u0647\u0644\u0627\u064B\u060C \u0623\u0642\u062F\u0631 \u0623\u0633\u0627\u0639\u062F\u0643 \u0625\u0632\u0627\u064A\u061F",
                    },
                time: uo(),
              },
            ],
          };
        (M((on) => [De, ...on]), E(De.id), c("user"), U("chat"));
      },
      [h, p, Si],
    ),
    LI = (0, D.useCallback)(
      (l, g) => {
        if (!j) return;
        if (ke !== "live") {
          let oe = URL.createObjectURL(l);
          M((Re) =>
            Re.map((De) =>
              De.id === j
                ? {
                    ...De,
                    unread: 0,
                    stamp: kn.justNow,
                    messages: [
                      ...De.messages,
                      {
                        id: "m-" + Date.now(),
                        from: "me",
                        text: { en: "\u{1F399}\uFE0F", ar: "\u{1F399}\uFE0F" },
                        time: uo(),
                        audio: oe,
                      },
                    ],
                  }
                : De,
            ),
          );
          return;
        }
        (async () => {
          let oe = await d1(l);
          (await Rl(j, "\u{1F399}\uFE0F " + g + "s", oe, "audio"), await en());
        })().catch((oe) => mn(le(oe)));
      },
      [j, ke, en],
    ),
    BI = (0, D.useCallback)(
      (l, g) => {
        if (!j) return;
        if (ke === "live") {
          (async () => {
            let Re = null;
            (g && (Re = await Lr(g, "chat")),
              await Rl(j, l.trim() || "\u{1F4F7}", Re),
              await en(),
              await Si(j));
          })().catch((Re) => mn(le(Re)));
          return;
        }
        let v = uo();
        M((oe) =>
          oe.map((Re) =>
            Re.id === j
              ? {
                  ...Re,
                  unread: 0,
                  stamp: kn.justNow,
                  messages: [
                    ...Re.messages,
                    {
                      id: "m-" + Date.now(),
                      from: "me",
                      text: { en: l, ar: l },
                      time: v,
                    },
                  ],
                }
              : Re,
          ),
        );
      },
      [j, ke, en],
    );
  function CI(l, g, v) {
    let oe = (g || "").trim() || "\u0623\u0646\u062A",
      Re = (l.photos && l.photos.length ? l.photos : [l.photo]).filter(Boolean),
      De = Re.find((Nn) => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(Nn));
    if (!De) return;
    let on = Re.find(
        (Nn) => Nn !== De && !/\.(mp4|webm|mov|m4v)(\?|$)/i.test(Nn),
      ),
      Pt = {
        id: "my-reel-" + Date.now(),
        src: De,
        poster: on,
        authorId: v,
        name: { en: oe, ar: oe },
        initials: { en: oe.slice(0, 2), ar: oe.slice(0, 2) },
        tint: "#3f3f3f",
        verified: !1,
        caption: { en: l.title, ar: l.title },
        place: {
          en: l.location || "Cairo",
          ar: l.location || "\u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        price: { en: "EGP " + l.price, ar: l.price + " \u062C.\u0645" },
        likes: 0,
        comments: [],
      };
    qI((Nn) => [Pt, ...Nn]);
  }
  function _I(l) {
    if (ke === "live") {
      mn("");
      let v = Number(String(l.price).replace(/[^0-9.]/g, "")) || 0,
        oe = (l.photos && l.photos.length ? l.photos : [l.photo]).filter(
          (Re) => Re && /^https?:\/\//i.test(Re),
        );
      D$({
        title: l.title,
        description:
          (l.description || "") +
          (l.details ? "\n\n[[arx:" + JSON.stringify(l.details) + "]]" : ""),
        price: v,
        currency: "EGP",
        city: l.location || "Cairo",
        area: l.location || "",
        bedrooms:
          Number(String(l.bedrooms || "").replace(/[^0-9]/g, "")) || null,
        size_sqm:
          Number(String(l.sizeSqm || "").replace(/[^0-9.]/g, "")) || null,
        category: l.kind,
        photos: oe,
      })
        .then(async () => {
          (CI(l, (xe && xe.display_name) || H, xe ? xe.id : "me"),
            await en(),
            b("all"),
            d(""),
            S(6),
            U("feed"),
            Tn(ue("posted")));
        })
        .catch((Re) => mn(le(Re)));
      return;
    }
    let g = {
      id: "mine-" + Date.now(),
      kind: l.kind,
      photo: l.photos[0] ?? l.photo,
      photos: l.photos,
      authorId: "me",
      title: { en: l.title, ar: l.title },
      price: { en: "EGP " + l.price, ar: l.price + " \u062C.\u0645" },
      location: {
        en: l.location || "Cairo",
        ar: l.location || "\u0627\u0644\u0642\u0627\u0647\u0631\u0629",
      },
      specs: [
        { en: "New", ar: "\u062C\u062F\u064A\u062F" },
        { en: "Your post", ar: "\u0625\u0639\u0644\u0627\u0646\u0643" },
      ],
      body: { en: l.description, ar: l.description },
      time: kn.justNow,
      likes: 0,
      rating: 5,
      reviews: 0,
      comments: [],
    };
    (A((v) => [g, ...v]), b("all"), d(""), S(5), U("feed"), Tn(ue("posted")));
  }
  let eb = (0, D.useCallback)((l) => Jt((g) => ({ ...g, [l]: !g[l] })), []),
    nb = (0, D.useCallback)(
      (l, g) =>
        Ce((v) => v.map((oe) => (oe.id === l ? { ...oe, status: g } : oe))),
      [],
    ),
    ib = (0, D.useCallback)((l) => Ye((g) => g.filter((v) => v.id !== l)), []),
    rb = (0, D.useCallback)(
      (l) => {
        let g = l.trim() === Mn;
        return (g && _l(!0), g);
      },
      [Mn],
    ),
    tb = (0, D.useCallback)(async () => {
      try {
        let [l, g, v] = await Promise.all([Tl(), $l(!0), t1()]);
        (yI(
          l.map((oe) => ({
            id: oe.id,
            name: {
              en: oe.display_name || oe.handle || "Arx member",
              ar:
                oe.display_name ||
                oe.handle ||
                "\u0639\u0636\u0648 \u0623\u0631\u0643\u0633",
            },
            role: {
              en: [oe.role, oe.city].filter(Boolean).join(" \xB7 ") || "Member",
              ar:
                [oe.role, oe.city].filter(Boolean).join(" \xB7 ") ||
                "\u0639\u0636\u0648",
            },
            initials: {
              en: bi(oe.display_name || oe.handle || "A"),
              ar: bi(oe.display_name || oe.handle || "A"),
            },
            tint: eo(oe.id),
            photo: oe.avatar_url ? Vi(oe.avatar_url) : void 0,
            status: oe.is_verified ? "verified" : "pending",
          })),
        ),
          RI(g),
          hI(v));
      } catch (l) {
        mn(le(l));
      }
    }, []),
    sb = (0, D.useCallback)(async () => {
      (await en(), U("profile"), Tn(kn.liveMode[t]));
    }, [en, t, Tn]),
    Rp = (0, D.useCallback)(async () => {
      try {
        await pl();
      } catch {}
      (et("demo"),
        po(null),
        np([]),
        ha({}),
        Ea({}),
        tp({}),
        mo([]),
        Up({}),
        U("profile"));
    }, []);
  (0, D.useEffect)(() => {
    if (ke !== "live") return;
    let l = window.setInterval(() => {
      document.visibilityState === "visible" && en();
    }, 45e3);
    return () => window.clearInterval(l);
  }, [ke, en]);
  (0, D.useEffect)(() => {
    try {
      window.arxOpenPostId = DI;
      window.arxPostsIndex = Qr;
    } catch (e) {}
    try {
      if (window.__arxDeepLink) return;
      var m = /[?&]post=([^&#]+)/.exec(location.search);
      if (!m) return;
      var dlId = decodeURIComponent(m[1]);
      if (!Qr || !Qr.length) return;
      if (
        Qr.some(function (l) {
          return l.id === dlId;
        })
      ) {
        window.__arxDeepLink = 1;
        DI(dlId);
      }
    } catch (e) {}
  }, [Qr]);
  let ob = (0, D.useCallback)(async (l) => {
      try {
        if (l.type.startsWith("video/")) {
          let v = await Lr(l, "video");
          if (v) return v;
        }
        let g = await CU("listing-photos", l, "listings");
        return _U(g);
      } catch (g) {
        return (mn(le(g)), null);
      }
    }, []),
    Ub = (0, D.useCallback)(async (l, g) => {
      let v = await CU("kyc-documents", g, "kyc");
      await r1(l, v);
    }, []),
    kr = ke === "live" ? sp : h,
    rls = (() => {
      let b = $I.slice();
      (Qr || []).forEach((l) => {
        let ps = (l.photos && l.photos.length ? l.photos : [l.photo]) || [];
        let v = ps.find((u) => u && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(u));
        if (!v || b.some((x) => x.id === l.id)) return;
        let mine = !!(xe && l.authorId === xe.id);
        b.push({
          id: l.id,
          src: v,
          poster:
            ps.find((u) => u && !/\.(mp4|webm|mov|m4v)(\?|$)/i.test(u)) || "",
          authorId: l.authorId,
          name: mine
            ? { en: xe.display_name || "You", ar: xe.display_name || "أنت" }
            : { en: "Arx member", ar: "عضو أركس" },
          initials: mine ? { en: "A", ar: "أ" } : { en: "A", ar: "أ" },
          tint: "#3f3f3f",
          verified: !!(mine && xe.is_verified),
          caption: l.title,
          place: l.location,
          price: l.price,
        });
      });
      return b;
    })(),
    ab = {
      lang: t,
      theme: i,
      setTheme: r,
      setLang: s,
      t: ue,
      tr: Fr,
      myReels: rls,
      posts: Qr,
      liked: ke === "live" ? fa : I,
      toggleLike: gI,
      openChat: YI,
      openPost: DI,
      openUser: yo,
      openChatWithPerson: NI,
      openChatById: vI,
      go: Sa,
      flash: re,
      setFlash: Tn,
      openStoryPeek: (l, g) => Oa({ url: l, name: g }),
      saved: ka,
      toggleSave: PI,
      hiddenPosts: up,
      hidePost: zI,
      unfollowUser: ZI,
      pinEnabled: !!$o,
      enablePin: xI,
      checkPin: JI,
      myPosts:
        ke === "live"
          ? Qr.filter((l) => l.authorId === (xe ? xe.id : ""))
          : p.filter((l) => l.id.startsWith("mine-") && !Dn[l.id]),
      chatCount: kr.length,
      verified: N,
      setVerified: ce,
      profilePhoto: J,
      setProfilePhoto: B,
      resetDemo: Ip,
      displayName: H,
      accountHandle: me,
      twoFA: O,
      setTwoFA: We,
      setAccount: (l, g) => {
        (ie(l), P(g));
      },
      users: Fe,
      setUserStatus: nb,
      removed: Dn,
      toggleRemovePost: eb,
      reports: te,
      dismissReport: ib,
      adminUnlocked: Aa,
      unlockAdmin: rb,
      lockAdmin: () => _l(!1),
      mode: ke,
      liveEmail: (xe && (xe.handle || xe.display_name)) || null,
      liveProfile: xe,
      liveBusy: ap,
      liveError: Qa,
      isAdmin: !!(xe && xe.account_role === "admin"),
      onLiveAuth: sb,
      signOutLive: Rp,
      authors: Yt,
      liveRows: ya,
      uploadPhotoFile: ob,
      submitKyc: Ub,
      reloadLive: en,
      loadAdminLive: tb,
      liveAdminListings: bI,
      liveAdminUsers: AI,
      liveAdminKyc: fI,
    },
    jf = (0, D.useMemo)(() => Qr.filter((l) => _s(l, q)), [Qr, q]),
    nt = Qr.filter((l) => {
      if (Dn[l.id]) return !1;
      let g = T === "all" || l.kind === T;
      if (Bi(q) > 0 && !_s(l, q)) return !1;
      let v = K.trim().toLowerCase();
      return g
        ? v
          ? [l.title.en, l.title.ar, l.location.en, l.location.ar]
              .join(" ")
              .toLowerCase()
              .includes(v)
          : !0
        : !1;
    }),
    it = kr.reduce((l, g) => l + g.unread, 0),
    Kt =
      kr.find((l) => l.id === j) ?? h.find((l) => l.id === j) ?? kr[0] ?? h[0],
    Ap = Qr.find((l) => l.id === w) ?? Qr[0],
    cb =
      o !== "chat" &&
      o !== "signup" &&
      o !== "verify" &&
      o !== "admin" &&
      o !== "signin" &&
      o !== "reels",
    ub = (0, D.useMemo)(() => {
      let l = [],
        g = no.filter((Re) => !qq(Re.id)),
        v = nt.slice(0, fe),
        oe = 0;
      return (
        v.forEach((Re, De) => {
          (l.push({ kind: "post", post: Re }),
            (De + 1) % 3 === 0 &&
              oe < g.length &&
              l.push({ kind: "reel", reel: g[oe++] }));
        }),
        l.length &&
          oe < g.length &&
          v.length < 3 &&
          l.push({ kind: "reel", reel: g[oe++] }),
        l
      );
    }, [nt, fe]),
    ga = pI[o],
    yp = ga >= $p.current;
  (0, D.useEffect)(() => {
    $p.current = ga;
  }, [ga]);
  let lb = (yp ? 1 : -1) * (t === "ar" ? -1 : 1),
    pb = o + ":" + (w ?? "") + ":" + (j ?? "");
  return (0, W.jsx)(qe.Provider, {
    value: ab,
    children: (0, W.jsxs)("div", {
      className: "bn-root",
      "data-theme": i,
      dir: t === "ar" ? "rtl" : "ltr",
      lang: t,
      children: [
        (0, W.jsxs)("div", {
          className: "bn-shell",
          ref: Va,
          children: [
            GI &&
              (0, W.jsxs)("div", {
                className: "bn-splash",
                "aria-hidden": "true",
                children: [
                  (0, W.jsx)("video", {
                    className: "bn-splash-video",
                    src: "./assets/splash-full-1080.mp4",
                    autoPlay: !0,
                    muted: !0,
                    playsInline: !0,
                    preload: "auto",
                    "aria-hidden": "true",
                  }),
                  (0, W.jsx)("span", { className: "bn-splash-shine" }),
                  (0, W.jsxs)("div", {
                    className: "bn-splash-stack",
                    children: [
                      (0, W.jsx)("span", { className: "bn-splash-glow" }),
                      (0, W.jsxs)("div", {
                        className: "bn-splash-lockup",
                        children: [
                          (0, W.jsx)("img", {
                            className: "bn-splash-mark",
                            src: u$,
                            alt: "",
                          }),
                          (0, W.jsxs)("span", {
                            className: "bn-splash-wordmark",
                            children: [
                              "Ar",
                              (0, W.jsx)("b", { children: "x" }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, W.jsx)("span", {
                    className: "bn-splash-tagline",
                    children: ue("splashTagline"),
                  }),
                ],
              }),
            (0, W.jsxs)("div", {
              className: "bn-scroll",
              ref: bo,
              children: [
                cb &&
                  (0, W.jsxs)("header", {
                    className: "bn-top",
                    children: [
                      (0, W.jsx)("div", {
                        className: "bn-top-row",
                        children: (0, W.jsxs)("div", {
                          className: "bn-brand",
                          children: [
                            (0, W.jsxs)("button", {
                              type: "button",
                              className: "bn-header-icon",
                              onClick: () => lo(!0),
                              "aria-label": ue("notifications"),
                              children: [
                                (0, W.jsx)(f, { name: "bell", size: 18 }),
                                it > 0 &&
                                  (0, W.jsx)("span", {
                                    className: "bn-header-dot",
                                    "aria-hidden": "true",
                                  }),
                              ],
                            }),
                            (0, W.jsx)(gs, { size: 30, className: "bn-mark" }),
                            (0, W.jsx)("span", {
                              className: "bn-wordmark",
                              children:
                                t === "ar"
                                  ? Fr(kn.appName)
                                  : (0, W.jsxs)(W.Fragment, {
                                      children: [
                                        "Ar",
                                        (0, W.jsx)("span", {
                                          className: "bn-wordmark-x",
                                          children: "x",
                                        }),
                                      ],
                                    }),
                            }),
                          ],
                        }),
                      }),
                      (o === "feed" || o === "explore") &&
                        (0, W.jsxs)("div", {
                          className: "bn-search",
                          onClick: () => u.current?.focus(),
                          children: [
                            (0, W.jsx)("button", {
                              type: "button",
                              className: "bn-search-icon",
                              onClick: (l) => {
                                (l.stopPropagation(), u.current?.focus());
                              },
                              "aria-label": ue("search"),
                              children: (0, W.jsx)(f, {
                                name: "search",
                                size: 18,
                              }),
                            }),
                            (0, W.jsx)("input", {
                              ref: u,
                              className: "bn-search-input",
                              value: K,
                              onChange: (l) => {
                                (d(l.target.value), U("feed"));
                              },
                              placeholder: ue("search"),
                              "aria-label": ue("search"),
                            }),
                            K &&
                              (0, W.jsx)("button", {
                                type: "button",
                                className: "bn-search-clear",
                                onClick: () => d(""),
                                "aria-label": ue("clear"),
                                children: (0, W.jsx)(f, {
                                  name: "close",
                                  size: 15,
                                }),
                              }),
                            (0, W.jsx)("button", {
                              type: "button",
                              className: "bn-search-filter",
                              onClick: (l) => {
                                (l.stopPropagation(), U("explore"));
                              },
                              "aria-label": ue("filters"),
                              children: (0, W.jsx)(f, {
                                name: "grid",
                                size: 17,
                              }),
                            }),
                          ],
                        }),
                    ],
                  }),
                (0, W.jsxs)("main", {
                  className: "bn-main",
                  children: [
                    Qa &&
                      (0, W.jsxs)("div", {
                        className: "bn-error bn-error-banner",
                        role: "alert",
                        children: [
                          (0, W.jsx)("span", { children: Qa }),
                          (0, W.jsx)("button", {
                            type: "button",
                            className: "bn-error-x",
                            onClick: () => mn(""),
                            "aria-label": "Dismiss",
                            children: "\xD7",
                          }),
                        ],
                      }),
                    (0, W.jsxs)(
                      "div",
                      {
                        className: "bn-view " + (yp ? "is-fwd" : "is-back"),
                        style: { "--bn-x": lb * 18 + "px" },
                        children: [
                          re &&
                            (0, W.jsx)("p", {
                              className: "bn-flash",
                              role: "status",
                              children: re,
                            }),
                          o === "feed" &&
                            (0, W.jsxs)("div", {
                              className: "bn-feed",
                              children: [
                                (0, W.jsxs)("div", {
                                  className: "bn-entry",
                                  children: [
                                    (0, W.jsxs)("button", {
                                      type: "button",
                                      className: "bn-entry-card",
                                      onClick: () => {
                                        (Tp({ section: "listings" }),
                                          U("directory"));
                                      },
                                      children: [
                                        (0, W.jsx)("span", {
                                          className: "bn-entry-icon",
                                          children: (0, W.jsx)(f, {
                                            name: "home",
                                            size: 20,
                                          }),
                                        }),
                                        (0, W.jsxs)("span", {
                                          className: "bn-entry-body",
                                          children: [
                                            (0, W.jsx)("span", {
                                              className: "bn-entry-name",
                                              children: ue("entryProperty"),
                                            }),
                                            (0, W.jsx)("span", {
                                              className: "bn-entry-line",
                                              children: ue("entryPropertyLine"),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, W.jsxs)("button", {
                                      type: "button",
                                      className: "bn-entry-card",
                                      onClick: () => {
                                        (Tp({
                                          section: "trades",
                                          trade: "electrician",
                                        }),
                                          U("directory"));
                                      },
                                      children: [
                                        (0, W.jsx)("span", {
                                          className: "bn-entry-icon is-trade",
                                          children: (0, W.jsx)(f, {
                                            name: "grid",
                                            size: 20,
                                          }),
                                        }),
                                        (0, W.jsxs)("span", {
                                          className: "bn-entry-body",
                                          children: [
                                            (0, W.jsx)("span", {
                                              className: "bn-entry-name",
                                              children: ue("entryTrades"),
                                            }),
                                            (0, W.jsx)("span", {
                                              className: "bn-entry-line",
                                              children: ue("entryTradesLine"),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, W.jsxs)("div", {
                                  className: "bn-deal-row",
                                  children: [
                                    (0, W.jsx)("div", {
                                      className: "bn-deal",
                                      role: "tablist",
                                      "aria-label":
                                        ue("forSale") + " / " + ue("forRent"),
                                      children: ["all", "sale", "rent"].map(
                                        (l) =>
                                          (0, W.jsx)(
                                            "button",
                                            {
                                              type: "button",
                                              role: "tab",
                                              "aria-selected": q.deal === l,
                                              className:
                                                q.deal === l ? "is-active" : "",
                                              onClick: () => {
                                                (F((g) => ({ ...g, deal: l })),
                                                  S(6));
                                              },
                                              children: ue(
                                                l === "all"
                                                  ? "all"
                                                  : l === "sale"
                                                    ? "forSale"
                                                    : "forRent",
                                              ),
                                            },
                                            l,
                                          ),
                                      ),
                                    }),
                                    (0, W.jsxs)("button", {
                                      type: "button",
                                      className:
                                        "bn-filter-btn" +
                                        (Bi(q) > 0 ? " is-on" : ""),
                                      onClick: () => y(!0),
                                      "aria-haspopup": "dialog",
                                      children: [
                                        (0, W.jsx)(f, {
                                          name: "grid",
                                          size: 15,
                                        }),
                                        (0, W.jsx)("span", {
                                          children: ue("filters"),
                                        }),
                                        Bi(q) > 0 &&
                                          (0, W.jsx)("span", {
                                            className: "bn-filter-n",
                                            children: Bi(q),
                                          }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, W.jsxs)("span", {
                                  className: "bn-filter-count",
                                  children: [
                                    nt.length,
                                    " ",
                                    ue(
                                      nt.length >= 3 && nt.length <= 10
                                        ? "resultsPl"
                                        : "results",
                                    ),
                                  ],
                                }),
                                ke === "live" &&
                                  xe &&
                                  (0, W.jsx)(Ml, {
                                    rows: EI,
                                    meId: xe.id,
                                    onChanged: en,
                                    onReply: wI,
                                    shareTargets: sp
                                      .filter((l) => !!l.otherId)
                                      .map((l) => ({
                                        id: l.otherId,
                                        name: Fr(l.name),
                                      })),
                                  }),
                                ke !== "live" &&
                                  (0, W.jsx)(Ml, {
                                    rows: [],
                                    meId: "",
                                    onChanged: () => {},
                                    demo: !0,
                                    extra: (0, W.jsx)(W.Fragment, {
                                      children: mp.map((l) =>
                                        (0, W.jsxs)(
                                          "button",
                                          {
                                            type: "button",
                                            className: "bn-story",
                                            onClick: () => Ao(l.id),
                                            children: [
                                              (0, W.jsx)("span", {
                                                className: "bn-story-ring",
                                                style: {
                                                  background:
                                                    "linear-gradient(140deg," +
                                                    l.tint +
                                                    ",var(--bn-brand))",
                                                },
                                                children: (0, W.jsx)("img", {
                                                  src: l.photo,
                                                  alt: "",
                                                  decoding: "async",
                                                }),
                                              }),
                                              (0, W.jsx)("span", {
                                                className:
                                                  "bn-story-name bn-tap",
                                                role: "button",
                                                tabIndex: 0,
                                                onClick: (g) => {
                                                  (g.stopPropagation(),
                                                    bp(l.name));
                                                },
                                                children: Fr(l.name).split(
                                                  " ",
                                                )[0],
                                              }),
                                            ],
                                          },
                                          l.id,
                                        ),
                                      ),
                                    }),
                                  }),
                                (0, W.jsx)("p", {
                                  className:
                                    "bn-banner" +
                                    (ke === "live" ? " is-live" : ""),
                                  children:
                                    ke === "live"
                                      ? ue("liveMode") +
                                        (xe
                                          ? " \xB7 " +
                                            (xe.display_name || xe.handle || "")
                                          : "") +
                                        (ap ? " \xB7 " + ue("liveWorking") : "")
                                      : ue("demoBanner"),
                                }),
                                ke === "live" &&
                                  (0, W.jsx)("p", {
                                    className: "bn-sample-note",
                                    children: ue("sampleNote"),
                                  }),
                                nt.length === 0 &&
                                  (0, W.jsx)("p", {
                                    className: "bn-empty",
                                    children: ue(
                                      ke === "live" && T === "all"
                                        ? "liveEmpty"
                                        : "noFilter",
                                    ),
                                  }),
                                ub.map((l) =>
                                  l.kind === "post"
                                    ? (0, W.jsx)(
                                        oa,
                                        { post: l.post },
                                        l.post.id,
                                      )
                                    : (0, W.jsx)(
                                        Iq,
                                        {
                                          reel: l.reel,
                                          onOpen: () => dp(l.reel),
                                        },
                                        "reel-" + l.reel.id,
                                      ),
                                ),
                                nt.length > fe &&
                                  (0, W.jsx)("button", {
                                    type: "button",
                                    className: "bn-more",
                                    onClick: () => S((l) => l + 4),
                                    children: ue("showMore"),
                                  }),
                              ],
                            }),
                          o === "explore" && (0, W.jsx)(O1, {}),
                          o === "reels" && (0, W.jsx)(Rq, {}),
                          o === "directory" && (0, W.jsx)(H1, { intent: jI }),
                          o === "create" &&
                            (0, W.jsx)(W1, {
                              onCreate: _I,
                              onCancel: () => U("feed"),
                            }),
                          o === "chats" &&
                            (0, W.jsx)(G1, {
                              chats: kr,
                              onOpen: (l) => {
                                (E(l),
                                  M((g) =>
                                    g.map((v) =>
                                      v.id === l ? { ...v, unread: 0 } : v,
                                    ),
                                  ),
                                  mo((g) =>
                                    g.map((v) =>
                                      v.id === l ? { ...v, unread: 0 } : v,
                                    ),
                                  ),
                                  ke === "live" && Si(l),
                                  c("chats"),
                                  U("chat"));
                              },
                            }),
                          o === "chat" &&
                            !Kt &&
                            (0, W.jsxs)("div", {
                              className: "bn-screen",
                              children: [
                                (0, W.jsx)("h1", {
                                  className: "bn-screen-title",
                                  children: ue("chats"),
                                }),
                                (0, W.jsx)("p", {
                                  className: "bn-empty",
                                  children: ue("noChats"),
                                }),
                                (0, W.jsx)("button", {
                                  type: "button",
                                  className: "bn-primary-btn",
                                  onClick: () => Sa("feed"),
                                  children: ue("home"),
                                }),
                              ],
                            }),
                          o === "chat" &&
                            Kt &&
                            (0, W.jsx)(V1, {
                              chat: Kt,
                              onSend: BI,
                              onSendVoice: LI,
                              reactions: Fa[Kt.id] || [],
                              meId: xe ? xe.id : "",
                              onReact: (l, g) => KI(Kt.id, l, g),
                              initialDraft: XI,
                              onBack: () => U(a === "chat" ? "chats" : a),
                            }),
                          o === "profile" && (0, W.jsx)(K1, {}),
                          o === "user" && lp && (0, W.jsx)(Xq, { person: lp }),
                          o === "signup" &&
                            (0, W.jsx)(_q, {
                              onBack: () => U("profile"),
                              onDone: (l, g, v, oe) => {
                                (ie(l),
                                  P(g),
                                  v && B(v),
                                  oe && ce(!0),
                                  U("profile"),
                                  Tn(oe ? ue("verifiedDone") : ""));
                              },
                            }),
                          o === "admin" && (0, W.jsx)(eI, {}),
                          o === "signin" &&
                            (0, W.jsx)(UI, { onBack: () => U("profile") }),
                          o === "verify" &&
                            (0, W.jsx)(P1, {
                              onDone: (l) => {
                                (ce(!0),
                                  l && B(l),
                                  U("profile"),
                                  Tn(ue("verifiedDone")));
                              },
                              onBack: () =>
                                U(ke === "live" ? "profile" : "signup"),
                            }),
                          o === "post" &&
                            Ap &&
                            (0, W.jsx)(z1, {
                              post: Ap,
                              onBack: () => U(a === "post" ? "feed" : a),
                            }),
                        ],
                      },
                      pb,
                    ),
                  ],
                }),
              ],
            }),
            o !== "signup" &&
              (0, W.jsxs)("nav", {
                className: "bn-tabs",
                "aria-label": ue("home"),
                children: [
                  (0, W.jsxs)("button", {
                    type: "button",
                    className: "bn-tab" + (o === "feed" ? " is-active" : ""),
                    onClick: () => {
                      (o === "feed" && Ro(), U("feed"));
                    },
                    children: [
                      (0, W.jsx)(f, {
                        name: "home",
                        size: 22,
                        filled: o === "feed",
                      }),
                      (0, W.jsx)("span", { children: ue("home") }),
                    ],
                  }),
                  (0, W.jsxs)("button", {
                    type: "button",
                    className:
                      "bn-tab" + (o === "directory" ? " is-active" : ""),
                    onClick: () => {
                      (o === "directory" && Ro(), U("directory"));
                    },
                    children: [
                      (0, W.jsx)(f, { name: "grid", size: 21 }),
                      (0, W.jsx)("span", { children: ue("directory") }),
                    ],
                  }),
                  (0, W.jsxs)("button", {
                    type: "button",
                    className: "bn-tab" + (o === "reels" ? " is-active" : ""),
                    onClick: () => U("reels"),
                    children: [
                      (0, W.jsx)(f, {
                        name: "reels",
                        size: 21,
                        filled: o === "reels",
                      }),
                      (0, W.jsx)("span", { children: ue("reels") }),
                    ],
                  }),
                  (0, W.jsx)("button", {
                    type: "button",
                    className: "bn-fab" + (o === "create" ? " is-active" : ""),
                    onClick: () => Sa("create"),
                    "aria-label": ue("create"),
                    children: (0, W.jsx)(f, {
                      name: "plus",
                      size: 26,
                      strokeWidth: 2.1,
                    }),
                  }),
                  (0, W.jsxs)("button", {
                    type: "button",
                    className:
                      "bn-tab" +
                      (o === "chats" || o === "chat" ? " is-active" : ""),
                    onClick: () => {
                      (o === "chats" && Ro(),
                        U("chats"),
                        window.arxRefreshChats && window.arxRefreshChats());
                    },
                    children: [
                      (0, W.jsxs)("span", {
                        className: "bn-tab-badge-wrap",
                        children: [
                          (0, W.jsx)(f, {
                            name: "chat",
                            size: 22,
                            filled: o === "chats" || o === "chat",
                          }),
                          it > 0 &&
                            (0, W.jsx)(
                              "span",
                              {
                                className:
                                  "bn-badge bn-badge-pop" +
                                  (it > 9 ? " is-wide" : ""),
                                children: it > 99 ? "99+" : it,
                              },
                              it,
                            ),
                        ],
                      }),
                      (0, W.jsx)("span", { children: ue("chats") }),
                    ],
                  }),
                  (0, W.jsxs)("button", {
                    type: "button",
                    className:
                      "bn-tab" +
                      (o === "profile" || o === "signup" || o === "verify"
                        ? " is-active"
                        : ""),
                    onClick: () => {
                      (o === "profile" && Ro(), U("profile"));
                    },
                    children: [
                      (0, W.jsx)(f, { name: "user", size: 22 }),
                      (0, W.jsx)("span", { children: ue("profile") }),
                    ],
                  }),
                ],
              }),
          ],
        }),
        II &&
          (0, W.jsx)("div", {
            className: "bn-modal-back",
            onClick: () => lo(!1),
            children: (0, W.jsxs)("div", {
              className: "bn-sheet bn-glass",
              onClick: (l) => l.stopPropagation(),
              role: "dialog",
              "aria-modal": "true",
              "aria-label": ue("notifications"),
              children: [
                (0, W.jsxs)("header", {
                  className: "bn-report-head",
                  children: [
                    (0, W.jsx)("h2", { children: ue("notifications") }),
                    (0, W.jsx)("button", {
                      type: "button",
                      className: "bn-icon-btn",
                      onClick: () => lo(!1),
                      "aria-label": ue("close"),
                      children: (0, W.jsx)(f, { name: "close", size: 18 }),
                    }),
                  ],
                }),
                kr.filter((l) => l.unread > 0).length === 0
                  ? (0, W.jsx)("p", {
                      className: "bn-empty",
                      children: ue("noNotifications"),
                    })
                  : (0, W.jsx)("ul", {
                      className: "bn-notif-list",
                      children: kr
                        .filter((l) => l.unread > 0)
                        .map((l) =>
                          (0, W.jsx)(
                            "li",
                            {
                              children: (0, W.jsxs)("button", {
                                type: "button",
                                className: "bn-notif-row",
                                onClick: () => {
                                  (lo(!1),
                                    E(l.id),
                                    M((g) =>
                                      g.map((v) =>
                                        v.id === l.id ? { ...v, unread: 0 } : v,
                                      ),
                                    ),
                                    mo((g) =>
                                      g.map((v) =>
                                        v.id === l.id ? { ...v, unread: 0 } : v,
                                      ),
                                    ),
                                    c("feed"),
                                    U("chat"));
                                },
                                children: [
                                  (0, W.jsx)("span", {
                                    className: "bn-notif-avatar",
                                    children: Fr(l.initials),
                                  }),
                                  (0, W.jsxs)("span", {
                                    className: "bn-notif-body",
                                    children: [
                                      (0, W.jsx)("span", {
                                        className: "bn-notif-name",
                                        children: Fr(l.name),
                                      }),
                                      (0, W.jsxs)("span", {
                                        className: "bn-notif-line",
                                        children: [
                                          l.unread,
                                          " ",
                                          ue("unreadMessages"),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, W.jsx)("span", {
                                    className: "bn-notif-badge",
                                    children: l.unread,
                                  }),
                                ],
                              }),
                            },
                            l.id,
                          ),
                        ),
                    }),
              ],
            }),
          }),
        Wa === null &&
          ep &&
          (0, W.jsx)(kl, {
            storyId: ep,
            onClose: () => {
              (history.replaceState(null, "", location.pathname), Ao(null));
            },
          }),
        Wa !== null && (0, W.jsx)(kl, { storyId: Wa, onClose: () => Ao(null) }),
        pp && (0, W.jsx)(bq, { reel: pp, onClose: () => dp(null) }),
        wt &&
          (0, W.jsxs)("div", {
            className: "bn-story-peek",
            role: "dialog",
            "aria-modal": "true",
            onClick: () => Oa(null),
            children: [
              (0, W.jsxs)("div", {
                className: "bn-story-peek-top",
                children: [
                  (0, W.jsx)("span", { children: wt.name }),
                  (0, W.jsx)("button", {
                    type: "button",
                    className: "bn-story-icon",
                    onClick: () => Oa(null),
                    "aria-label": ue("close"),
                    children: (0, W.jsx)(f, { name: "close", size: 17 }),
                  }),
                ],
              }),
              /\.(mp4|webm|mov)(\?|$)/i.test(wt.url)
                ? (0, W.jsx)("video", {
                    className: "bn-story-peek-media",
                    src: wt.url,
                    autoPlay: !0,
                    controls: !0,
                    playsInline: !0,
                  })
                : (0, W.jsx)("img", {
                    className: "bn-story-peek-media",
                    src: wt.url,
                    alt: "",
                  }),
            ],
          }),
        Q &&
          (0, W.jsx)(aa, {
            value: q,
            onChange: (l) => {
              (F(l), S(6));
            },
            count: nt.length,
            onClose: () => y(!1),
            t: (l) => ue(l),
          }),
        OI &&
          (0, W.jsx)(g1, {
            mode: ke,
            onUnlock: async (l) => {
              let g = await Zl(l, $o);
              return (g && Io(!1), g);
            },
            onForgot: async () => {
              (ke === "live" ? await Rp() : (vl(null), Ip()), qo(null), Io(!1));
            },
          }),
      ],
    }),
  });
}
var TI = ee(Ie());
