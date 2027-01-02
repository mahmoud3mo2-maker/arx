
  var Vn = gi((gf, i$) => {
    "use strict";
    function n$() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n$);
        } catch (e) {
          console.error(e);
        }
    }
    (n$(), (i$.exports = e$()));
  });
  var t$ = gi((sl) => {
    "use strict";
    var r$ = Vn();
    ((sl.createRoot = r$.createRoot), (sl.hydrateRoot = r$.hydrateRoot));
    var Df;
  });
  var a$ = gi((ZU) => {
    "use strict";
    var YA = Ze(),
      KA = Symbol.for("react.element"),
      PA = Symbol.for("react.fragment"),
      zA = Object.prototype.hasOwnProperty,
      ZA =
        YA.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
      vA = { key: !0, ref: !0, __self: !0, __source: !0 };
    function U$(e, n, i) {
      var r,
        t = {},
        s = null,
        o = null;
      (i !== void 0 && (s = "" + i),
        n.key !== void 0 && (s = "" + n.key),
        n.ref !== void 0 && (o = n.ref));
      for (r in n) zA.call(n, r) && !vA.hasOwnProperty(r) && (t[r] = n[r]);
      if (e && e.defaultProps)
        for (r in ((n = e.defaultProps), n)) t[r] === void 0 && (t[r] = n[r]);
      return {
        $$typeof: KA,
        type: e,
        key: s,
        ref: o,
        props: t,
        _owner: ZA.current,
      };
    }
    ZU.Fragment = PA;
    ZU.jsx = U$;
    ZU.jsxs = U$;
  });
  var Ie = gi((Kf, c$) => {
    "use strict";
    c$.exports = a$();
  });
  var mI = ee(t$());
  var D = ee(Ze());
  var s$ = ee(Ze()),
    qe = (0, s$.createContext)(null);
  var o$ = "./assets/arx-mark.svg?v=5281450f38";
  var z = ee(Ie()),
    XA = {
      search: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("circle", { cx: "11", cy: "11", r: "6.5" }),
          (0, z.jsx)("path", { d: "M16 16l4.5 4.5" }),
        ],
      }),
      sun: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("circle", { cx: "12", cy: "12", r: "4.2" }),
          (0, z.jsx)("path", {
            d: "M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6",
          }),
        ],
      }),
      moon: (0, z.jsx)("path", {
        d: "M20 14.4A8.4 8.4 0 019.6 4a8.6 8.6 0 1010.4 10.4z",
      }),
      home: (0, z.jsx)(z.Fragment, {
        children: (0, z.jsx)("path", {
          d: "M4 10.6L12 4l8 6.6V20a1 1 0 01-1 1h-4.5v-6h-5v6H5a1 1 0 01-1-1z",
        }),
      }),
      compass: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("circle", { cx: "12", cy: "12", r: "8.4" }),
          (0, z.jsx)("path", { d: "M15.2 8.8l-1.9 4.5-4.5 1.9 1.9-4.5z" }),
        ],
      }),
      plus: (0, z.jsx)("path", { d: "M12 5v14M5 12h14" }),
      chat: (0, z.jsx)("path", {
        d: "M6.6 4.9h10.8a2.7 2.7 0 0 1 2.7 2.7v6.2a2.7 2.7 0 0 1-2.7 2.7h-5.3l-3.5 2.9v-2.9H6.6a2.7 2.7 0 0 1-2.7-2.7V7.6a2.7 2.7 0 0 1 2.7-2.7z",
      }),
      user: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("circle", { cx: "12", cy: "8.4", r: "3.6" }),
          (0, z.jsx)("path", {
            d: "M4.8 20c.7-3.5 3.7-5.6 7.2-5.6s6.5 2.1 7.2 5.6",
          }),
        ],
      }),
      heart: (0, z.jsx)("path", {
        d: "M12 20s-7.5-4.4-7.5-9.4A4.1 4.1 0 0112 7.9a4.1 4.1 0 017.5 2.7c0 5-7.5 9.4-7.5 9.4z",
      }),
      comment: (0, z.jsx)("path", {
        d: "M20.5 12a8.5 8.5 0 01-12.2 7.6L4 20.5l1.1-3.6A8.5 8.5 0 1120.5 12z",
      }),
      share: (0, z.jsx)(z.Fragment, {
        children: (0, z.jsx)("path", {
          d: "M14 4l6 5.4-6 5.4V11.6c-4.6 0-7.6 1.6-9 5.4.4-5.4 3.4-8.4 9-8.8z",
        }),
      }),
      send: (0, z.jsx)("path", { d: "M4.2 11.6l15.6-6.2-6.2 15.6-2.2-6.6z" }),
      back: (0, z.jsx)("path", { d: "M19 12H5.6M11 5.6L4.6 12l6.4 6.4" }),
      pin: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("path", {
            d: "M12 21s6.4-5.6 6.4-10.2A6.4 6.4 0 005.6 10.8C5.6 15.4 12 21 12 21z",
          }),
          (0, z.jsx)("circle", { cx: "12", cy: "10.6", r: "2.3" }),
        ],
      }),
      check: (0, z.jsx)("path", { d: "M5 12.6l4.4 4.4L19 6.6" }),
      close: (0, z.jsx)("path", { d: "M6 6l12 12M18 6L6 18" }),
      camera: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("path", { d: "M4 8.6h3.2l1.4-2h6.8l1.4 2H20v10.8H4z" }),
          (0, z.jsx)("circle", { cx: "12", cy: "13.6", r: "3.2" }),
        ],
      }),
      bolt: (0, z.jsx)("path", {
        d: "M13.4 3.4L6 13.2h4.6L10 20.6l7.6-10h-4.8z",
      }),
      grid: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("rect", {
            x: "4",
            y: "4",
            width: "6.6",
            height: "6.6",
            rx: "1.6",
          }),
          (0, z.jsx)("rect", {
            x: "13.4",
            y: "4",
            width: "6.6",
            height: "6.6",
            rx: "1.6",
          }),
          (0, z.jsx)("rect", {
            x: "4",
            y: "13.4",
            width: "6.6",
            height: "6.6",
            rx: "1.6",
          }),
          (0, z.jsx)("rect", {
            x: "13.4",
            y: "13.4",
            width: "6.6",
            height: "6.6",
            rx: "1.6",
          }),
        ],
      }),
      chevron: (0, z.jsx)("path", { d: "M9 5.5l6.5 6.5L9 18.5" }),
      trash: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("path", {
            d: "M5 7.4h14M9.4 7.4V5.2h5.2v2.2M7 7.4l.9 12h8.2l.9-12",
          }),
          (0, z.jsx)("path", { d: "M10.4 10.6v6M13.6 10.6v6" }),
        ],
      }),
      clock: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("circle", { cx: "12", cy: "12", r: "8.4" }),
          (0, z.jsx)("path", { d: "M12 7.4V12l3.2 2" }),
        ],
      }),
      shield: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("path", {
            d: "M12 3.6l7 2.6v5.4c0 4.2-2.9 7.4-7 8.8-4.1-1.4-7-4.6-7-8.8V6.2z",
          }),
          (0, z.jsx)("path", { d: "M9 12l2.2 2.2L15.4 10" }),
        ],
      }),
      spark: (0, z.jsx)("path", {
        d: "M12 3.6l1.9 5.1 5.1 1.9-5.1 1.9L12 17.6l-1.9-5.1L5 10.6l5.1-1.9z",
      }),
      phone: (0, z.jsx)("path", {
        d: "M7.4 4.6h2.6l1.3 3.3-1.9 1.4a10.6 10.6 0 005.3 5.3l1.4-1.9 3.3 1.3v2.6a2 2 0 01-2.2 2A15.4 15.4 0 015.4 6.8a2 2 0 012-2.2z",
      }),
      bell: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("path", {
            d: "M6.6 9.6a5.4 5.4 0 0 1 10.8 0c0 3.6.7 5 1.5 6H5.1c.8-1 1.5-2.4 1.5-6z",
          }),
          (0, z.jsx)("path", { d: "M9.9 18.6a2.2 2.2 0 0 0 4.2 0" }),
        ],
      }),
      bell: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("path", {
            d: "M6.8 9.8a5.2 5.2 0 0 1 10.4 0c0 3.4.6 4.7 1.4 5.6H5.4c.8-.9 1.4-2.2 1.4-5.6z",
          }),
          (0, z.jsx)("path", { d: "M10 18.4a2.1 2.1 0 0 0 4 0" }),
        ],
      }),
      "phone-down": (0, z.jsx)("g", {
        children: (0, z.jsx)("path", {
          d: "M6.6 3.2l2.2 3.4-1.9 1.9a12 12 0 0 0 5.6 5.6l1.9-1.9 3.4 2.2-1 2.6a2 2 0 0 1-2.2 1.2A16.6 16.6 0 0 1 2.8 7.4a2 2 0 0 1 1.2-2.2z",
          transform: "rotate(135 12 12)",
        }),
      }),
      mic: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("rect", {
            x: "9.2",
            y: "3.4",
            width: "5.6",
            height: "10.2",
            rx: "2.8",
          }),
          (0, z.jsx)("path", {
            d: "M5.8 11.4a6.2 6.2 0 0012.4 0M12 17.6V20.4",
          }),
        ],
      }),
      reels: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("rect", {
            x: "3.4",
            y: "3.4",
            width: "17.2",
            height: "17.2",
            rx: "4.8",
          }),
          (0, z.jsx)("path", { d: "M10.4 8.4l5.6 3.6-5.6 3.6z" }),
        ],
      }),
      play: (0, z.jsx)("path", { d: "M8 5.4l11 6.6-11 6.6z" }),
      pause: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("rect", {
            x: "7.2",
            y: "5",
            width: "3.4",
            height: "14",
            rx: "1.2",
          }),
          (0, z.jsx)("rect", {
            x: "13.4",
            y: "5",
            width: "3.4",
            height: "14",
            rx: "1.2",
          }),
        ],
      }),
      volume: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("path", { d: "M4.4 9.4h3.4l4-3.2v11.6l-4-3.2H4.4z" }),
          (0, z.jsx)("path", {
            d: "M15.2 8.8a4.6 4.6 0 010 6.4M17.6 6.4a8 8 0 010 11.2",
          }),
        ],
      }),
      mute: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("path", { d: "M4.4 9.4h3.4l4-3.2v11.6l-4-3.2H4.4z" }),
          (0, z.jsx)("path", { d: "M15.4 9.6l4.6 4.8M20 9.6l-4.6 4.8" }),
        ],
      }),
      bookmark: (0, z.jsx)("path", {
        d: "M6.6 4.4h10.8v15.4L12 15.6l-5.4 4.2z",
      }),
      music: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("circle", { cx: "7.2", cy: "17.2", r: "2.6" }),
          (0, z.jsx)("circle", { cx: "17", cy: "15.2", r: "2.6" }),
          (0, z.jsx)("path", { d: "M9.8 17.2V7.4l9.8-2v9.8" }),
        ],
      }),
      more: (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsx)("circle", { cx: "5.6", cy: "12", r: "1.5" }),
          (0, z.jsx)("circle", { cx: "12", cy: "12", r: "1.5" }),
          (0, z.jsx)("circle", { cx: "18.4", cy: "12", r: "1.5" }),
        ],
      }),
    };
  // One icon scale for the whole app. Every call site used to pick its own size,
  // so the same glyph came out 15 here and 26 there. Scaling in the one component
  // they all go through keeps the set consistent and steps it down to the size
  // the reference site uses next to type.
  var ARX_ICON_SCALE = 0.82;
  function f({
    name: e,
    size: n = 22,
    filled: i = !1,
    className: r,
    strokeWidth: t = 1.7,
  }) {
    n = Math.max(12, Math.round(n * ARX_ICON_SCALE));
    return (0, z.jsx)("svg", {
      className: r,
      width: n,
      height: n,
      viewBox: "0 0 24 24",
      fill: i ? "currentColor" : "none",
      stroke: "currentColor",
      strokeWidth: t,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
      children: XA[e],
    });
  }
  function dn({ size: e = 15 }) {
    return (0, z.jsxs)("svg", {
      className: "bn-verified",
      width: e,
      height: e,
      viewBox: "0 0 20 20",
      "aria-hidden": "true",
      focusable: "false",
      children: [
        (0, z.jsx)("path", {
          fill: "currentColor",
          d: "M10 1.6l2.1 1.6 2.6-.2.9 2.5 2.2 1.4-.9 2.5.9 2.5-2.2 1.4-.9 2.5-2.6-.2L10 18.4l-2.1-1.6-2.6.2-.9-2.5L2.2 13l.9-2.5-.9-2.5 2.2-1.4.9-2.5 2.6.2z",
        }),
        (0, z.jsx)("path", {
          d: "M6.4 10.2l2.4 2.4 4.6-4.8",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
      ],
    });
  }
  function gs({ size: e = 26, className: n }) {
    return (0, z.jsx)("img", {
      className: "arx-mark" + (n ? " " + n : ""),
      src: o$,
      alt: "",
      "aria-hidden": "true",
      style: { height: e, width: "auto" },
    });
  }
  var u$ = "./assets/arx-mark.svg?v=5281450f38";
  var Ii = ee(Ze());
  var vU = ee(Ze());
  var l$ = ee(Ie());
  function zr({ text: e, label: n, className: i = "bn-ghost-btn" }) {
    let r = (0, vU.useContext)(qe),
      [t, s] = (0, vU.useState)(!1);
    async function o() {
      try {
        try {
          await navigator.clipboard.writeText(e);
        } catch (U) {
          let a = document.createElement("textarea");
          ((a.value = e),
            a.setAttribute("readonly", ""),
            (a.style.position = "fixed"),
            (a.style.opacity = "0"),
            document.body.appendChild(a),
            a.select());
          let c = document.execCommand("copy");
          if ((document.body.removeChild(a), !c)) throw U;
        }
        (s(!0),
          r.setFlash(r.t("copied")),
          window.setTimeout(() => s(!1), 1800));
      } catch {
        r.setFlash(r.t("copyFailed"));
      }
    }
    return (0, l$.jsx)("button", {
      type: "button",
      className: i,
      onClick: () => void o(),
      children: t ? r.t("copied") : n,
    });
  }
  var ki = "./assets/apt-newcairo-M74ZUYGB.jpg";
  var mi = "./assets/apt-furnished-TZHE3KW3.jpg";
  var ji = "./assets/tower-cairo-BFCTTZDT.jpg";
  var Ti = "./assets/site-interior-YSUIJJSG.jpg";
  var Zr = "./assets/tiler-MUVOQW5B.jpg";
  var Ds = "./assets/engineer-42TWAGJZ.jpg";
  var Qn = "./assets/chalet-BG5IS7A7.jpg";
  var Ar = "./assets/villa-XBZRACNE.jpg";
  var vr = "./assets/p-apt2-RDDVVETI.jpg";
  var $i = "./assets/p-bed-ITDQ7U7B.jpg";
  var ri = "./assets/p-studio-CXFY4FQN.jpg";
  var Xr = "./assets/p-site2-SACFZEE7.jpg";
  var Sn = "./assets/p-villa2-FWUCRQX5.jpg";
  var Oi = "./assets/p-villa3-ZHXRX64P.jpg";
  var yr = "./assets/p-villa4-MFNQ7TCR.jpg";
  var Xi = "./assets/p-villa5-2FDKRQIB.jpg";
  var fr = "./assets/p-villa6-FWKRU4UF.jpg";
  var p$ = "./assets/brick-1-5VRL6ZLX.jpg";
  var d$ = "./assets/brick-2-6LF4UZGC.jpg";
  var m$ = "./assets/brick-3-PPKKTUZC.jpg";
  var xs = "./assets/h1-FXPYFY4J.jpg";
  var Js = "./assets/h2-BQSC6APA.jpg";
  var Gt = "./assets/h3-WTAUVZAG.jpg";
  var ws = "./assets/h4-7PDOCQRC.jpg";
  var Vt = "./assets/h5-AKXH55VI.jpg";
  var Ys = "./assets/h6-NRNPG3GY.jpg";
  var Ks = "./assets/h7-M2L7NNCD.jpg";
  var Ps = "./assets/h10-5NOYA2SC.jpg";
  var zs = "./assets/h11-AEAYEFUF.jpg";
  var Zs = "./assets/h12-TJPYLEMU.jpg";
  var Mi = {
      a1: {
        id: "a1",
        name: {
          en: "Ahmed Samir",
          ar: "\u0623\u062D\u0645\u062F \u0633\u0645\u064A\u0631",
        },
        role: {
          en: "Broker \u00b7 New Cairo",
          ar: "\u0648\u0633\u064a\u0637 \u0639\u0642\u0627\u0631\u064a \u00b7 \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        verified: !0,
        initials: { en: "AS", ar: "\u0623 \u0633" },
        tint: "#3f3f3f",
        photo: xs,
      },
      a2: {
        id: "a2",
        name: {
          en: "Nour Real Estate",
          ar: "\u0646\u0648\u0631 \u0644\u0644\u0639\u0642\u0627\u0631\u0627\u062A",
        },
        role: {
          en: "Broker \u00b7 Sheikh Zayed",
          ar: "\u0648\u0633\u064a\u0637 \u0639\u0642\u0627\u0631\u064a \u00b7 \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f",
        },
        verified: !0,
        initials: { en: "NR", ar: "\u0646 \u0639" },
        tint: "#4a4a4a",
        photo: Ps,
      },
      a3: {
        id: "a3",
        name: {
          en: "Tarek Mansour",
          ar: "\u0637\u0627\u0631\u0642 \u0645\u0646\u0635\u0648\u0631",
        },
        role: {
          en: "Broker \u00b7 Ain Sokhna",
          ar: "\u0648\u0633\u064a\u0637 \u0639\u0642\u0627\u0631\u064a \u00b7 \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629",
        },
        verified: !0,
        initials: { en: "TM", ar: "\u0637 \u0645" },
        tint: "#5a5a5a",
        photo: Vt,
      },
      a4: {
        id: "a4",
        name: {
          en: "Dina Kamel",
          ar: "\u062F\u064A\u0646\u0627 \u0643\u0627\u0645\u0644",
        },
        role: {
          en: "Broker \u00b7 New Cairo",
          ar: "\u0648\u0633\u064a\u0637 \u0639\u0642\u0627\u0631\u064a \u00b7 \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        verified: !0,
        initials: { en: "DK", ar: "\u062F \u0643" },
        tint: "#2a2a2a",
        photo: ws,
      },
      a5: {
        id: "a5",
        name: {
          en: "Hassan El-Sherif",
          ar: "\u062D\u0633\u0646 \u0627\u0644\u0634\u0631\u064A\u0641",
        },
        role: {
          en: "Broker \u00b7 Maadi",
          ar: "\u0648\u0633\u064a\u0637 \u0639\u0642\u0627\u0631\u064a \u00b7 \u0627\u0644\u0645\u0639\u0627\u062f\u064a",
        },
        verified: !0,
        initials: { en: "HS", ar: "\u062D \u0634" },
        tint: "#6a6a6a",
        photo: Gt,
      },
      a6: {
        id: "a6",
        name: {
          en: "Mona Helmy",
          ar: "\u0645\u0646\u0649 \u062D\u0644\u0645\u064A",
        },
        role: {
          en: "Broker \u00b7 6th of October",
          ar: "\u0648\u0633\u064a\u0637 \u0639\u0642\u0627\u0631\u064a \u00b7 \u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
        },
        verified: !0,
        initials: { en: "MH", ar: "\u0645 \u062D" },
        tint: "#333333",
        photo: Ys,
      },
      a7: {
        id: "a7",
        name: {
          en: "El-Banna Contracting",
          ar: "\u0627\u0644\u0628\u0646\u0627 \u0644\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A",
        },
        role: {
          en: "Contractor \u00b7 Sheikh Zayed",
          ar: "\u0645\u0642\u0627\u0648\u0644 \u00b7 \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f",
        },
        verified: !0,
        initials: { en: "EB", ar: "\u0628 \u0645" },
        tint: "#4f4f4f",
        photo: zs,
      },
      a8: {
        id: "a8",
        name: {
          en: "Mostafa El-Sayed",
          ar: "\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0633\u064A\u062F",
        },
        role: {
          en: "Contractor \u00b7 Maadi",
          ar: "\u0645\u0642\u0627\u0648\u0644 \u00b7 \u0627\u0644\u0645\u0639\u0627\u062f\u064a",
        },
        verified: !0,
        initials: { en: "MS", ar: "\u0645 \u0633" },
        tint: "#242424",
        photo: Zs,
      },
      a9: {
        id: "a9",
        name: {
          en: "Salma Fathy",
          ar: "\u0633\u0644\u0645\u0649 \u0641\u062A\u062D\u064A",
        },
        role: {
          en: "Structural engineer \u00b7 New Capital",
          ar: "\u0645\u0647\u0646\u062f\u0633\u0629 \u0625\u0646\u0634\u0627\u0626\u064a\u0629 \u00b7 \u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062f\u0627\u0631\u064a\u0629",
        },
        verified: !0,
        initials: { en: "SF", ar: "\u0633 \u0641" },
        tint: "#242424",
        photo: Js,
      },
      a10: {
        id: "a10",
        name: {
          en: "Hassan Abdel Rahman",
          ar: "\u062D\u0633\u0646 \u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646",
        },
        role: {
          en: "Tiler \u00b7 6th of October",
          ar: "\u0645\u0628\u0644\u0637 \u00b7 \u0666 \u0623\u0643\u062a\u0648\u0628\u0631",
        },
        verified: !0,
        initials: { en: "HA", ar: "\u062D \u0639" },
        tint: "#6a6a6a",
        photo: Ks,
      },
      me: {
        id: "me",
        name: {
          en: "Mostafa Adel",
          ar: "\u0645\u0635\u0637\u0641\u0649 \u0639\u0627\u062F\u0644",
        },
        role: {
          en: "Broker \u00b7 Cairo",
          ar: "\u0648\u0633\u064a\u0637 \u0639\u0642\u0627\u0631\u064a \u00b7 \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        verified: !0,
        initials: { en: "MA", ar: "\u0645 \u0639" },
        tint: "#3f3f3f",
      },
    },
    ol = {
      name: {
        en: "Mostafa Adel",
        ar: "\u0645\u0635\u0637\u0641\u0649 \u0639\u0627\u062F\u0644",
      },
      initials: { en: "MA", ar: "\u0645 \u0639" },
      location: {
        en: "Cairo",
        ar: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629",
      },
    };
  function T$(e) {
    let n = (e.rent?.deposit || 0).toLocaleString(arxLocale()),
      i =
        e.rent?.period === "year"
          ? { en: "year", ar: "\u0633\u0646\u0629" }
          : { en: "month", ar: "\u0634\u0647\u0631" };
    return {
      en: "Deposit EGP " + n + " \u00b7 " + i.en + "ly rent",
      ar:
        "\u062A\u0623\u0645\u064A\u0646 " +
        n +
        " \u062c.\u0645 \u00b7 \u0625\u064a\u062c\u0627\u0631 " +
        (i.ar === "\u0633\u0646\u0629"
          ? "\u0633\u0646\u0648\u064A"
          : "\u0634\u0647\u0631\u064A"),
    };
  }
  var E4 = [
      {
        id: "x1",
        ptype: "chalet",
        deal: "sale",
        photo: Qn,
        authorId: "a3",
        furnish: "furnished",
        building: "concrete",
        likes: 71,
        rating: 4.6,
        reviews: 9,
        time: {
          en: "2 h",
          ar: "\u0642\u0628\u0644 \u0633\u0627\u0639\u062A\u064A\u0646",
        },
        title: {
          en: "Chalet, 90 m\u00b2, Ain Sokhna, furnished, sea view",
          ar: "\u0634\u0627\u0644\u064a\u0647 \u0669\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629\u060c \u0645\u0641\u0631\u0648\u0634\u060c \u0641\u064a\u0648 \u0628\u062d\u0631",
        },
        price: { en: "EGP 2,900,000", ar: "\u0662\u066c\u0669\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "90 m\u00b2", ar: "\u0669\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Second row from the beach, furnished and rented out every summer. Pool and security in the village.",
          ar: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062A\u0627\u0646\u064A \u0645\u0646 \u0627\u0644\u0628\u062D\u0631\u060C \u0645\u0641\u0631\u0648\u0634 \u0648\u0628\u064A\u062A\u0623\u062C\u0631 \u0643\u0644 \u0635\u064A\u0641. \u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629 \u0648\u0623\u0645\u0646 \u0641\u064A \u0627\u0644\u0642\u0631\u064A\u0629.",
        },
      },
      {
        id: "x2",
        ptype: "chalet",
        deal: "rent",
        photo: Qn,
        authorId: "a3",
        furnish: "furnished",
        building: "concrete",
        likes: 44,
        rating: 4.5,
        reviews: 6,
        time: {
          en: "4 h",
          ar: "\u0642\u0628\u0644 \u0664 \u0633\u0627\u0639\u0627\u062a",
        },
        rent: { period: "month", deposit: 7e4 },
        title: {
          en: "Chalet for rent, 85 m\u00b2, Ain Sokhna, monthly",
          ar: "\u0634\u0627\u0644\u064a\u0647 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0668\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629\u060c \u0634\u0647\u0631\u064a",
        },
        price: {
          en: "EGP 35,000 / month",
          ar: "\u0663\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "85 m\u00b2", ar: "\u0668\u0665 \u0645\u062a\u0631" },
          { en: "Sea view", ar: "\u0641\u064A\u0648 \u0628\u062D\u0631" },
        ],
        body: {
          en: "Monthly from June to September, weekly in winter. Furnished with ACs in both rooms.",
          ar: "\u0634\u0647\u0631\u064A \u0645\u0646 \u064A\u0648\u0646\u064A\u0648 \u0644\u0633\u0628\u062A\u0645\u0628\u0631\u060C \u0648\u0623\u0633\u0628\u0648\u0639\u064A \u0641\u064A \u0627\u0644\u0634\u062A\u0627. \u0645\u0641\u0631\u0648\u0634 \u0628\u062A\u0643\u064A\u064A\u0641 \u0641\u064A \u0627\u0644\u063A\u0631\u0641\u062A\u064A\u0646.",
        },
      },
      {
        id: "x3",
        ptype: "studio",
        deal: "sale",
        photo: ri,
        authorId: "a5",
        furnish: "furnished",
        building: "redbrick",
        likes: 26,
        rating: 4.2,
        reviews: 4,
        time: {
          en: "6 h",
          ar: "\u0642\u0628\u0644 \u0666 \u0633\u0627\u0639\u0627\u062a",
        },
        title: {
          en: "Studio, 60 m\u00b2, Maadi, red brick building",
          ar: "\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0666\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a\u060c \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631",
        },
        price: { en: "EGP 1,450,000", ar: "\u0661\u066c\u0664\u0665\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Maadi, Cairo",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "Studio", ar: "\u0627\u0633\u062A\u0648\u062F\u064A\u0648" },
          { en: "60 m\u00b2", ar: "\u0666\u0660 \u0645\u062a\u0631" },
          {
            en: "Furnished",
            ar: "\u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Ground floor with its own entrance in an old red brick building, high ceilings, gas and water meters separate.",
          ar: "\u0623\u0631\u0636\u064A \u0628\u0645\u062F\u062E\u0644 \u062E\u0627\u0635 \u0641\u064A \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062D\u0645\u0631 \u0642\u062F\u064A\u0645\u0629\u060C \u0633\u0642\u0641 \u0639\u0627\u0644\u064A\u060C \u0648\u0639\u062F\u0627\u062F\u0627\u062A \u063A\u0627\u0632 \u0648\u0645\u064A\u0627\u0647 \u0644\u0648\u062D\u062F\u0647\u0627.",
        },
      },
      {
        id: "x4",
        ptype: "studio",
        deal: "rent",
        photo: ri,
        authorId: "a2",
        furnish: "furnished",
        building: "redbrick",
        likes: 31,
        rating: 4.3,
        reviews: 5,
        time: {
          en: "7 h",
          ar: "\u0642\u0628\u0644 \u0667 \u0633\u0627\u0639\u0627\u062a",
        },
        rent: { period: "month", deposit: 16e3 },
        title: {
          en: "Furnished studio, 50 m\u00b2, Mohandessin",
          ar: "\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0645\u0641\u0631\u0648\u0634 \u0665\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0647\u0646\u062f\u0633\u064a\u0646",
        },
        price: {
          en: "EGP 8,000 / month",
          ar: "\u0668\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Mohandessin, Giza",
          ar: "\u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646\u060C \u0627\u0644\u062C\u064A\u0632\u0629",
        },
        specs: [
          { en: "Studio", ar: "\u0627\u0633\u062A\u0648\u062F\u064A\u0648" },
          { en: "50 m\u00b2", ar: "\u0665\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Two minutes from Gameat el Dowal, furnished with a bed, kitchen and washing machine. Bills separate.",
          ar: "\u062F\u0642\u064A\u0642\u062A\u064A\u0646 \u0645\u0646 \u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u062F\u0648\u0644\u060C \u0645\u0641\u0631\u0648\u0634 \u0628\u0633\u0631\u064A\u0631 \u0648\u0645\u0637\u0628\u062E \u0648\u063A\u0633\u0627\u0644\u0629. \u0627\u0644\u0641\u0648\u0627\u062A\u064A\u0631 \u0644\u0648\u062D\u062F\u0647\u0627.",
        },
      },
      {
        id: "x5",
        ptype: "duplex",
        deal: "sale",
        photo: Sn,
        authorId: "a4",
        furnish: "furnished",
        building: "concrete",
        likes: 58,
        rating: 4.7,
        reviews: 8,
        time: {
          en: "9 h",
          ar: "\u0642\u0628\u0644 \u0669 \u0633\u0627\u0639\u0627\u062a",
        },
        title: {
          en: "Duplex, 240 m\u00b2, Sheikh Zayed, with a roof terrace",
          ar: "\u062f\u0648\u0628\u0644\u0643\u0633 \u0662\u0664\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f\u060c \u0631\u0648\u0641 \u062e\u0627\u0635",
        },
        price: { en: "EGP 6,700,000", ar: "\u0666\u066c\u0667\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Sheikh Zayed, Giza",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F\u060C \u0627\u0644\u062C\u064A\u0632\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "240 m\u00b2", ar: "\u0662\u0664\u0660 \u0645\u062a\u0631" },
          { en: "Roof", ar: "\u0631\u0648\u0641" },
        ],
        body: {
          en: "Duplex with a private roof and a maid room, semi-finished kitchen, compound with a pool.",
          ar: "\u062F\u0648\u0628\u0644\u0643\u0633 \u0631\u0648\u0641 \u062E\u0627\u0635 \u0648\u0623\u0648\u0636\u0629 \u062E\u062F\u0627\u0645\u0629\u060C \u0645\u0637\u0628\u062E \u0646\u0635\u0641 \u0645\u062A\u0634\u0637\u0628\u060C \u0648\u0643\u0645\u0628\u0648\u0646\u062F \u0641\u064A\u0647 \u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629.",
        },
      },
      {
        id: "x6",
        ptype: "duplex",
        deal: "rent",
        photo: Oi,
        authorId: "a1",
        furnish: "unfurnished",
        building: "concrete",
        likes: 34,
        rating: 4.4,
        reviews: 5,
        time: {
          en: "10 h",
          ar: "\u0642\u0628\u0644 \u0661\u0660 \u0633\u0627\u0639\u0627\u062a",
        },
        rent: { period: "month", deposit: 56e3 },
        title: {
          en: "Duplex for rent, 210 m\u00b2, New Cairo, unfurnished",
          ar: "\u062f\u0648\u0628\u0644\u0643\u0633 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0662\u0661\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629\u060c \u063a\u064a\u0631 \u0645\u0641\u0631\u0648\u0634",
        },
        price: {
          en: "EGP 28,000 / month",
          ar: "\u0662\u0668\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Fifth Settlement, New Cairo",
          ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "210 m\u00b2", ar: "\u0662\u0661\u0660 \u0645\u062a\u0631" },
          { en: "Garden", ar: "\u062C\u0646\u064A\u0646\u0629" },
        ],
        body: {
          en: "Ground and first floor with a small garden, empty and ready, family only, two months deposit.",
          ar: "\u0623\u0631\u0636\u064A \u0648\u0623\u0648\u0644 \u0628\u062C\u0646\u064A\u0646\u0629 \u0635\u063A\u064A\u0631\u0629\u060C \u0641\u0627\u0636\u064A \u0648\u062C\u0627\u0647\u0632\u060C \u0644\u0623\u0633\u0631\u0629 \u0628\u0633\u060C \u0648\u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646.",
        },
      },
      {
        id: "x7",
        ptype: "townhouse",
        deal: "sale",
        photo: yr,
        authorId: "a9",
        furnish: "unfurnished",
        building: "concrete",
        likes: 62,
        rating: 4.6,
        reviews: 7,
        time: {
          en: "12 h",
          ar: "\u0642\u0628\u0644 \u0661\u0662 \u0633\u0627\u0639\u0629",
        },
        title: {
          en: "Townhouse, 220 m\u00b2, New Capital, first use",
          ar: "\u062a\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0662\u0662\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062f\u0627\u0631\u064a\u0629\u060c \u0623\u0648\u0644 \u0633\u0643\u0646",
        },
        price: { en: "EGP 5,400,000", ar: "\u0665\u066c\u0664\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "New Capital, Residential District",
          ar: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629\u060C \u0627\u0644\u062D\u064A \u0627\u0644\u0633\u0643\u0646\u064A",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "220 m\u00b2", ar: "\u0662\u0662\u0660 \u0645\u062a\u0631" },
          { en: "First use", ar: "\u0623\u0648\u0644 \u0633\u0643\u0646" },
        ],
        body: {
          en: "Corner townhouse with a garden, core and shell done, delivery in six months with a payment plan.",
          ar: "\u062a\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0646\u0627\u0635\u064a\u0629 \u0628\u062c\u0646\u064a\u0646\u0629\u060c \u0627\u0644\u0647\u064a\u0643\u0644 \u0648\u0627\u0644\u062a\u0634\u0637\u064a\u0628 \u0627\u0644\u0623\u0633\u0627\u0633\u064a \u062e\u0644\u0635\u0648\u0627\u060c \u0627\u0644\u062a\u0633\u0644\u064a\u0645 \u0641\u064a \u0666 \u0634\u0647\u0648\u0631 \u0628\u062a\u0642\u0633\u064a\u0637.",
        },
      },
      {
        id: "x8",
        ptype: "townhouse",
        deal: "rent",
        photo: Xi,
        authorId: "a6",
        furnish: "furnished",
        building: "concrete",
        likes: 29,
        rating: 4.3,
        reviews: 4,
        time: {
          en: "14 h",
          ar: "\u0642\u0628\u0644 \u0661\u0664 \u0633\u0627\u0639\u0629",
        },
        rent: { period: "month", deposit: 64e3 },
        title: {
          en: "Townhouse for rent, 200 m\u00b2, Rehab City",
          ar: "\u062a\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0662\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0631\u062d\u0627\u0628",
        },
        price: {
          en: "EGP 32,000 / month",
          ar: "\u0663\u0662\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Rehab City, New Cairo",
          ar: "\u0627\u0644\u0631\u062D\u0627\u0628\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "200 m\u00b2", ar: "\u0662\u0660\u0660 \u0645\u062a\u0631" },
          {
            en: "Furnished",
            ar: "\u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Near the second phase market, furnished, small garden, one year contract and two months deposit.",
          ar: "\u0642\u0631\u064A\u0628 \u0645\u0646 \u0633\u0648\u0642 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062A\u0627\u0646\u064A\u0629\u060C \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u060C \u062C\u0646\u064A\u0646\u0629 \u0635\u063A\u064A\u0631\u0629\u060C \u0639\u0642\u062F \u0633\u0646\u0629 \u0648\u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646.",
        },
      },
      {
        id: "x9",
        ptype: "office",
        deal: "sale",
        photo: ji,
        authorId: "a1",
        furnish: "unfurnished",
        building: "redbrick",
        likes: 22,
        rating: 4.1,
        reviews: 3,
        time: {
          en: "16 h",
          ar: "\u0642\u0628\u0644 \u0661\u0666 \u0633\u0627\u0639\u0629",
        },
        title: {
          en: "Office, 150 m\u00b2, Downtown Cairo, red brick building",
          ar: "\u0645\u0643\u062a\u0628 \u0661\u0665\u0660 \u0645\u062a\u0631\u060c \u0648\u0633\u0637 \u0627\u0644\u0628\u0644\u062f\u060c \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631",
        },
        price: { en: "EGP 3,100,000", ar: "\u0663\u066c\u0661\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Downtown, Cairo",
          ar: "\u0648\u0633\u0637 \u0627\u0644\u0628\u0644\u062F\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "Office", ar: "\u0645\u0643\u062A\u0628" },
          { en: "150 m\u00b2", ar: "\u0661\u0665\u0660 \u0645\u062a\u0631" },
          { en: "Lift", ar: "\u0623\u0633\u0627\u0646\u0633\u064A\u0631" },
        ],
        body: {
          en: "Third floor in a 1930s red brick building, three rooms and a reception, licensed for commercial use.",
          ar: "\u0627\u0644\u062f\u0648\u0631 \u0627\u0644\u062a\u0627\u0644\u062a \u0641\u064a \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631 \u0645\u0646 \u0627\u0644\u062a\u0644\u0627\u062a\u064a\u0646\u0627\u062a\u060c \u0663 \u0623\u0648\u0636 \u0648\u0631\u064a\u0633\u0628\u0634\u0646\u060c \u0645\u0631\u062e\u0635 \u062a\u062c\u0627\u0631\u064a.",
        },
      },
      {
        id: "x10",
        ptype: "office",
        deal: "rent",
        photo: ji,
        authorId: "a9",
        furnish: "furnished",
        building: "concrete",
        likes: 25,
        rating: 4.5,
        reviews: 4,
        time: {
          en: "18 h",
          ar: "\u0642\u0628\u0644 \u0661\u0668 \u0633\u0627\u0639\u0629",
        },
        rent: { period: "month", deposit: 9e4 },
        title: {
          en: "Furnished office, 120 m\u00b2, New Capital Downtown",
          ar: "\u0645\u0643\u062a\u0628 \u0645\u0641\u0631\u0648\u0634 \u0661\u0662\u0660 \u0645\u062a\u0631\u060c \u062f\u0627\u0648\u0646 \u062a\u0627\u0648\u0646 \u0627\u0644\u0639\u0627\u0635\u0645\u0629",
        },
        price: {
          en: "EGP 45,000 / month",
          ar: "\u0664\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "New Capital, Downtown",
          ar: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629\u060C \u0627\u0644\u062F\u0627\u0648\u0646 \u062A\u0627\u0648\u0646",
        },
        specs: [
          { en: "Office", ar: "\u0645\u0643\u062A\u0628" },
          { en: "120 m\u00b2", ar: "\u0661\u0662\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Fully fitted with desks and a meeting room, fibre internet, two parking spots in the basement.",
          ar: "\u0645\u062C\u0647\u0632 \u0628\u0645\u0643\u0627\u062A\u0628 \u0648\u0623\u0648\u0636\u0629 \u0627\u062C\u062A\u0645\u0627\u0639\u0627\u062A\u060C \u0625\u0646\u062A\u0631\u0646\u062A \u0641\u0627\u064A\u0628\u0631\u060C \u0648\u0628\u0627\u0631\u0643\u064A\u0646\u062C \u0627\u062A\u0646\u064A\u0646 \u0641\u064A \u0627\u0644\u0628\u062F\u0631\u0648\u0645.",
        },
      },
      {
        id: "x11",
        ptype: "shop",
        deal: "rent",
        photo: Ti,
        authorId: "a5",
        furnish: "unfurnished",
        building: "redbrick",
        likes: 18,
        rating: 4,
        reviews: 2,
        time: {
          en: "20 h",
          ar: "\u0642\u0628\u0644 \u0662\u0660 \u0633\u0627\u0639\u0629",
        },
        rent: { period: "month", deposit: 54e3 },
        title: {
          en: "Shop, 45 m\u00b2, Maadi, on the main street",
          ar: "\u0645\u062d\u0644 \u0664\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a\u060c \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0631\u0639 \u0627\u0644\u0631\u0626\u064a\u0633\u064a",
        },
        price: {
          en: "EGP 18,000 / month",
          ar: "\u0661\u0668\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Maadi, Cairo",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "Shop", ar: "\u0645\u062D\u0644" },
          { en: "45 m\u00b2", ar: "\u0664\u0665 \u0645\u062a\u0631" },
          {
            en: "Street front",
            ar: "\u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0631\u0639",
          },
        ],
        body: {
          en: "Ground floor shop with a glass front and a toilet, three-phase power, suits a pharmacy or a cafe.",
          ar: "\u0645\u062d\u0644 \u0623\u0631\u0636\u064a \u0628\u0648\u0627\u062c\u0647\u0629 \u0632\u062c\u0627\u062c \u0648\u062d\u0645\u0627\u0645\u060c \u0643\u0647\u0631\u0628\u0627\u0621 \u0663 \u0641\u0627\u0632\u060c \u064a\u0646\u0641\u0639 \u0635\u064a\u062f\u0644\u064a\u0629 \u0623\u0648 \u0643\u0627\u0641\u064a\u0647.",
        },
      },
      {
        id: "x12",
        ptype: "shop",
        deal: "sale",
        photo: Ti,
        authorId: "a6",
        furnish: "unfurnished",
        building: "concrete",
        likes: 15,
        rating: 4,
        reviews: 2,
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        title: {
          en: "Shop, 70 m\u00b2, 6th of October, commercial mall",
          ar: "\u0645\u062d\u0644 \u0667\u0660 \u0645\u062a\u0631\u060c \u0666 \u0623\u0643\u062a\u0648\u0628\u0631\u060c \u0645\u0648\u0644 \u062a\u062c\u0627\u0631\u064a",
        },
        price: { en: "EGP 2,200,000", ar: "\u0662\u066c\u0662\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "6th of October, Giza",
          ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631\u060c \u0627\u0644\u062c\u064a\u0632\u0629",
        },
        specs: [
          { en: "Shop", ar: "\u0645\u062D\u0644" },
          { en: "70 m\u00b2", ar: "\u0667\u0660 \u0645\u062a\u0631" },
          { en: "Mall", ar: "\u0645\u0648\u0644" },
        ],
        body: {
          en: "Inside a working mall with a food court, rented now to a phone shop, the contract transfers.",
          ar: "\u062C\u0648\u0647 \u0645\u0648\u0644 \u0634\u063A\u0627\u0644 \u0648\u0641\u064A\u0647 \u0641\u0648\u062F \u0643\u0648\u0631\u062A\u060C \u0645\u062A\u0623\u062C\u0631 \u062D\u0627\u0644\u064A\u064B\u0627 \u0644\u0645\u062D\u0644 \u0645\u0648\u0628\u0627\u064A\u0644\u0627\u062A\u060C \u0648\u0627\u0644\u0639\u0642\u062F \u0628\u064A\u062A\u0646\u0642\u0644.",
        },
      },
      {
        id: "x13",
        ptype: "apartment",
        deal: "sale",
        photo: ki,
        authorId: "a1",
        furnish: "furnished",
        building: "redbrick",
        likes: 49,
        rating: 4.5,
        reviews: 6,
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        title: {
          en: "3-bedroom flat, 150 m\u00b2, Heliopolis, red brick",
          ar: "\u0634\u0642\u0629 \u0663 \u063a\u0631\u0641\u060c \u0661\u0665\u0660 \u0645\u062a\u0631\u060c \u0645\u0635\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629\u060c \u0637\u0648\u0628 \u0623\u062d\u0645\u0631",
        },
        price: { en: "EGP 3,300,000", ar: "\u0663\u066c\u0663\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Heliopolis, Cairo",
          ar: "\u0645\u0635\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "150 m\u00b2", ar: "\u0661\u0665\u0660 \u0645\u062a\u0631" },
          {
            en: "Red brick",
            ar: "\u0637\u0648\u0628 \u0623\u062D\u0645\u0631",
          },
        ],
        body: {
          en: "Second floor in a classic Heliopolis red brick building, parquet floors, wide reception, lift added.",
          ar: "\u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u062A\u0627\u0646\u064A \u0641\u064A \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062D\u0645\u0631 \u0643\u0644\u0627\u0633\u064A\u0643 \u0641\u064A \u0645\u0635\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629\u060C \u0623\u0631\u0636\u064A\u0627\u062A \u0628\u0627\u0631\u0643\u064A\u0647\u060C \u0631\u064A\u0633\u064A\u0628\u0634\u0646 \u0648\u0627\u0633\u0639\u060C \u0648\u0641\u064A\u0647 \u0623\u0633\u0627\u0646\u0633\u064A\u0631.",
        },
      },
      {
        id: "x14",
        ptype: "apartment",
        deal: "rent",
        photo: mi,
        authorId: "a1",
        furnish: "furnished",
        building: "redbrick",
        likes: 40,
        rating: 4.4,
        reviews: 5,
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        rent: { period: "month", deposit: 4e4 },
        title: {
          en: "Furnished flat, 110 m\u00b2, Zamalek, red brick",
          ar: "\u0634\u0642\u0629 \u0645\u0641\u0631\u0648\u0634\u0629 \u0661\u0661\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0632\u0645\u0627\u0644\u0643\u060c \u0637\u0648\u0628 \u0623\u062d\u0645\u0631",
        },
        price: {
          en: "EGP 20,000 / month",
          ar: "\u0662\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Zamalek, Cairo",
          ar: "\u0627\u0644\u0632\u0645\u0627\u0644\u0643\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "110 m\u00b2", ar: "\u0661\u0661\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Quiet side street, furnished with a full kitchen, balcony, doorman in the building, two months deposit.",
          ar: "\u0634\u0627\u0631\u0639 \u062C\u0627\u0646\u0628\u064A \u0647\u0627\u062F\u064A\u060C \u0645\u0641\u0631\u0648\u0634 \u0628\u0645\u0637\u0628\u062E \u0643\u0627\u0645\u0644\u060C \u0628\u0644\u0643\u0648\u0646\u0629\u060C \u0648\u0641\u064A\u0647 \u0628\u0648\u0627\u0628 \u0641\u064A \u0627\u0644\u0639\u0645\u0627\u0631\u0629\u060C \u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646.",
        },
      },
      {
        id: "x15",
        ptype: "villa",
        deal: "rent",
        photo: Ar,
        authorId: "a8",
        furnish: "unfurnished",
        building: "redbrick",
        likes: 36,
        rating: 4.4,
        reviews: 4,
        time: { en: "1 d", ar: "\u0642\u0628\u0644 \u064A\u0648\u0645" },
        rent: { period: "month", deposit: 13e4 },
        title: {
          en: "Villa for rent, 350 m\u00b2, Maadi, red brick",
          ar: "\u0641\u064a\u0644\u0627 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0663\u0665\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a\u060c \u0637\u0648\u0628 \u0623\u062d\u0645\u0631",
        },
        price: {
          en: "EGP 65,000 / month",
          ar: "\u0666\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Maadi, Cairo",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "350 m\u00b2", ar: "\u0663\u0665\u0660 \u0645\u062a\u0631" },
          { en: "Garden", ar: "\u062C\u0646\u064A\u0646\u0629" },
        ],
        body: {
          en: "Old Maadi red brick villa with a big garden and a separate annex, empty now, yearly contract.",
          ar: "\u0641\u064A\u0644\u0627 \u0637\u0648\u0628 \u0623\u062D\u0645\u0631 \u0642\u062F\u064A\u0645\u0629 \u0641\u064A \u0627\u0644\u0645\u0639\u0627\u062F\u064A \u0628\u062C\u0646\u064A\u0646\u0629 \u0643\u0628\u064A\u0631\u0629 \u0648\u0645\u0644\u062D\u0642 \u0645\u0646\u0641\u0635\u0644\u060C \u0641\u0627\u0636\u064A\u0629 \u062D\u0627\u0644\u064A\u064B\u0627\u060C \u0628\u0639\u0642\u062F \u0633\u0646\u0648\u064A.",
        },
      },
      {
        id: "x16",
        ptype: "villa",
        deal: "sale",
        photo: fr,
        authorId: "a7",
        furnish: "furnished",
        building: "concrete",
        likes: 52,
        rating: 4.6,
        reviews: 6,
        time: {
          en: "2 d",
          ar: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646",
        },
        title: {
          en: "Furnished villa, 320 m\u00b2, New Cairo, with a pool",
          ar: "\u0641\u064a\u0644\u0627 \u0645\u0641\u0631\u0648\u0634\u0629 \u0663\u0662\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629\u060c \u0628\u062d\u0645\u0627\u0645 \u0633\u0628\u0627\u062d\u0629",
        },
        price: { en: "EGP 12,000,000", ar: "\u0661\u0662\u066c\u0660\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Fifth Settlement, New Cairo",
          ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "320 m\u00b2", ar: "\u0663\u0662\u0660 \u0645\u062a\u0631" },
          {
            en: "Pool",
            ar: "\u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629",
          },
        ],
        body: {
          en: "Sold furnished, pool and garden, four bedrooms and a driver room, ready to move.",
          ar: "\u0628\u062a\u062a\u0628\u0627\u0639 \u0645\u0641\u0631\u0648\u0634\u0629\u060c \u0628\u062d\u0645\u0627\u0645 \u0633\u0628\u0627\u062d\u0629 \u0648\u062c\u0646\u064a\u0646\u0629\u060c \u0664 \u063a\u0631\u0641 \u0648\u0623\u0648\u0636\u0629 \u0633\u0648\u0627\u0642\u060c \u062c\u0627\u0647\u0632\u0629 \u0644\u0644\u0633\u0643\u0646.",
        },
      },
      {
        id: "x17",
        ptype: "chalet",
        deal: "sale",
        photo: Qn,
        authorId: "a3",
        furnish: "furnished",
        building: "concrete",
        likes: 38,
        rating: 4.4,
        reviews: 4,
        time: {
          en: "2 d",
          ar: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646",
        },
        title: {
          en: "Chalet, 110 m\u00b2, Ain Sokhna, pool view",
          ar: "\u0634\u0627\u0644\u064a\u0647 \u0661\u0661\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629\u060c \u0641\u064a\u0648 \u062d\u0645\u0627\u0645 \u0627\u0644\u0633\u0628\u0627\u062d\u0629",
        },
        price: { en: "EGP 3,600,000", ar: "\u0663\u066c\u0666\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "110 m\u00b2", ar: "\u0661\u0661\u0660 \u0645\u062a\u0631" },
          {
            en: "Pool view",
            ar: "\u0641\u064A\u0648 \u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629",
          },
        ],
        body: {
          en: "Ground chalet with a terrace on the pool, furnished, in a village with a beach club.",
          ar: "\u0634\u0627\u0644\u064A\u0647 \u0623\u0631\u0636\u064A \u0628\u062A\u0631\u0627\u0633 \u0639\u0644\u0649 \u062D\u0645\u0627\u0645 \u0627\u0644\u0633\u0628\u0627\u062D\u0629\u060C \u0645\u0641\u0631\u0648\u0634\u060C \u0641\u064A \u0642\u0631\u064A\u0629 \u0641\u064A\u0647\u0627 \u0628\u064A\u062A\u0634 \u0643\u0644\u0648\u0628.",
        },
      },
      {
        id: "x18",
        ptype: "chalet",
        deal: "rent",
        photo: Qn,
        authorId: "a3",
        furnish: "furnished",
        building: "concrete",
        likes: 21,
        rating: 4.2,
        reviews: 3,
        time: {
          en: "2 d",
          ar: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646",
        },
        rent: { period: "month", deposit: 56e3 },
        title: {
          en: "Chalet for rent, 100 m\u00b2, Ain Sokhna, summer",
          ar: "\u0634\u0627\u0644\u064a\u0647 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0661\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629\u060c \u0635\u064a\u0641",
        },
        price: {
          en: "EGP 28,000 / month",
          ar: "\u0662\u0668\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "100 m\u00b2", ar: "\u0661\u0660\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Summer months only, air conditioned, walking distance to the beach and the market.",
          ar: "\u0634\u0647\u0648\u0631 \u0627\u0644\u0635\u064A\u0641 \u0628\u0633\u060C \u0645\u0643\u064A\u0641\u060C \u0648\u0639\u0644\u0649 \u0645\u0633\u0627\u0641\u0629 \u0645\u0634\u064A \u0645\u0646 \u0627\u0644\u0634\u0637 \u0648\u0627\u0644\u0633\u0648\u0642.",
        },
      },
      {
        id: "x19",
        ptype: "studio",
        deal: "sale",
        photo: ri,
        authorId: "a6",
        furnish: "unfurnished",
        building: "redbrick",
        likes: 17,
        rating: 4.1,
        reviews: 2,
        time: {
          en: "2 d",
          ar: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646",
        },
        title: {
          en: "Studio, 48 m\u00b2, Nasr City, red brick",
          ar: "\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0664\u0668 \u0645\u062a\u0631\u060c \u0645\u062f\u064a\u0646\u0629 \u0646\u0635\u0631\u060c \u0637\u0648\u0628 \u0623\u062d\u0645\u0631",
        },
        price: { en: "EGP 1,100,000", ar: "\u0661\u066c\u0661\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Nasr City, Cairo",
          ar: "\u0645\u062F\u064A\u0646\u0629 \u0646\u0635\u0631\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "Studio", ar: "\u0627\u0633\u062A\u0648\u062F\u064A\u0648" },
          { en: "48 m\u00b2", ar: "\u0664\u0668 \u0645\u062a\u0631" },
          {
            en: "Red brick",
            ar: "\u0637\u0648\u0628 \u0623\u062D\u0645\u0631",
          },
        ],
        body: {
          en: "Empty studio on the fourth floor with a lift, good for a student or a small office.",
          ar: "\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0641\u0627\u0636\u064A \u0641\u064A \u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u0631\u0627\u0628\u0639 \u0628\u0623\u0633\u0627\u0646\u0633\u064A\u0631\u060C \u0645\u0646\u0627\u0633\u0628 \u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0645\u0643\u062A\u0628 \u0635\u063A\u064A\u0631.",
        },
      },
      {
        id: "x20",
        ptype: "studio",
        deal: "rent",
        photo: ri,
        authorId: "a1",
        furnish: "furnished",
        building: "redbrick",
        likes: 19,
        rating: 4.2,
        reviews: 3,
        time: {
          en: "3 d",
          ar: "\u0642\u0628\u0644 \u0663 \u0623\u064a\u0627\u0645",
        },
        rent: { period: "month", deposit: 15e3 },
        title: {
          en: "Studio for rent, 45 m\u00b2, Downtown, furnished",
          ar: "\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0664\u0665 \u0645\u062a\u0631\u060c \u0648\u0633\u0637 \u0627\u0644\u0628\u0644\u062f\u060c \u0645\u0641\u0631\u0648\u0634",
        },
        price: {
          en: "EGP 7,500 / month",
          ar: "\u0667\u066c\u0665\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Downtown, Cairo",
          ar: "\u0648\u0633\u0637 \u0627\u0644\u0628\u0644\u062F\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "Studio", ar: "\u0627\u0633\u062A\u0648\u062F\u064A\u0648" },
          { en: "45 m\u00b2", ar: "\u0664\u0665 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Furnished studio near Talaat Harb, water and electricity included, three months minimum.",
          ar: "\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0645\u0641\u0631\u0648\u0634 \u062c\u0646\u0628 \u0637\u0644\u0639\u062a \u062d\u0631\u0628\u060c \u0627\u0644\u0645\u064a\u0647 \u0648\u0627\u0644\u0643\u0647\u0631\u0628\u0627 \u062f\u0627\u062e\u0644\u064a\u0646\u060c \u0648\u0623\u0642\u0644 \u0645\u062f\u0629 \u0663 \u0634\u0647\u0648\u0631.",
        },
      },
      {
        id: "x21",
        ptype: "duplex",
        deal: "rent",
        photo: Sn,
        authorId: "a4",
        furnish: "furnished",
        building: "concrete",
        likes: 23,
        rating: 4.3,
        reviews: 3,
        time: {
          en: "3 d",
          ar: "\u0642\u0628\u0644 \u0663 \u0623\u064a\u0627\u0645",
        },
        rent: { period: "month", deposit: 7e4 },
        title: {
          en: "Duplex for rent, 230 m\u00b2, Sheikh Zayed, furnished",
          ar: "\u062f\u0648\u0628\u0644\u0643\u0633 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0662\u0663\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f\u060c \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634",
        },
        price: {
          en: "EGP 35,000 / month",
          ar: "\u0663\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Sheikh Zayed, Giza",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F\u060C \u0627\u0644\u062C\u064A\u0632\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "230 m\u00b2", ar: "\u0662\u0663\u0660 \u0645\u062a\u0631" },
          {
            en: "Furnished",
            ar: "\u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Duplex in a quiet compound, furnished with kitchen appliances, two parking spots.",
          ar: "\u062F\u0648\u0628\u0644\u0643\u0633 \u0641\u064A \u0643\u0645\u0628\u0648\u0646\u062F \u0647\u0627\u062F\u064A\u060C \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634 \u0628\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u0637\u0628\u062E\u060C \u0648\u0628\u0627\u0631\u0643\u064A\u0646\u062C \u0627\u062A\u0646\u064A\u0646.",
        },
      },
      {
        id: "x22",
        ptype: "townhouse",
        deal: "rent",
        photo: yr,
        authorId: "a9",
        furnish: "unfurnished",
        building: "concrete",
        likes: 20,
        rating: 4.2,
        reviews: 2,
        time: {
          en: "3 d",
          ar: "\u0642\u0628\u0644 \u0663 \u0623\u064a\u0627\u0645",
        },
        rent: { period: "month", deposit: 8e4 },
        title: {
          en: "Townhouse for rent, 240 m\u00b2, New Capital",
          ar: "\u062a\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0662\u0664\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062f\u0627\u0631\u064a\u0629",
        },
        price: {
          en: "EGP 40,000 / month",
          ar: "\u0664\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "New Capital, Residential District",
          ar: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629\u060C \u0627\u0644\u062D\u064A \u0627\u0644\u0633\u0643\u0646\u064A",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "240 m\u00b2", ar: "\u0662\u0664\u0660 \u0645\u062a\u0631" },
          { en: "Garden", ar: "\u062C\u0646\u064A\u0646\u0629" },
        ],
        body: {
          en: "Corner townhouse, empty and ready, close to the international schools and the Green River.",
          ar: "\u062A\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0646\u0627\u0635\u064A\u0629\u060C \u0641\u0627\u0636\u064A \u0648\u062C\u0627\u0647\u0632\u060C \u0642\u0631\u064A\u0628 \u0645\u0646 \u0627\u0644\u0645\u062F\u0627\u0631\u0633 \u0627\u0644\u062F\u0648\u0644\u064A\u0629 \u0648\u0627\u0644\u0646\u0647\u0631 \u0627\u0644\u0623\u062E\u0636\u0631.",
        },
      },
      {
        id: "x23",
        ptype: "office",
        deal: "sale",
        photo: ji,
        authorId: "a2",
        furnish: "unfurnished",
        building: "concrete",
        likes: 16,
        rating: 4,
        reviews: 2,
        time: {
          en: "3 d",
          ar: "\u0642\u0628\u0644 \u0663 \u0623\u064a\u0627\u0645",
        },
        title: {
          en: "Office, 200 m\u00b2, New Cairo, business park",
          ar: "\u0645\u0643\u062a\u0628 \u0662\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629\u060c \u0628\u064a\u0632\u0646\u0633 \u0628\u0627\u0631\u0643",
        },
        price: { en: "EGP 4,200,000", ar: "\u0664\u066c\u0662\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Fifth Settlement, New Cairo",
          ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "Office", ar: "\u0645\u0643\u062A\u0628" },
          { en: "200 m\u00b2", ar: "\u0662\u0660\u0660 \u0645\u062a\u0631" },
          { en: "Parking", ar: "\u0628\u0627\u0631\u0643\u064A\u0646\u062C" },
        ],
        body: {
          en: "Whole floor in a business park, two lifts, generator and parking for six cars.",
          ar: "\u062f\u0648\u0631 \u0643\u0627\u0645\u0644 \u0641\u064a \u0628\u064a\u0632\u0646\u0633 \u0628\u0627\u0631\u0643\u060c \u0623\u0633\u0627\u0646\u0633\u064a\u0631\u064a\u0646\u060c \u0645\u0648\u0644\u062f \u0643\u0647\u0631\u0628\u0627\u0621\u060c \u0648\u0628\u0627\u0631\u0643\u064a\u0646\u062c \u0666 \u0639\u0631\u0628\u064a\u0627\u062a.",
        },
      },
      {
        id: "x24",
        ptype: "shop",
        deal: "sale",
        photo: Ti,
        authorId: "a5",
        furnish: "unfurnished",
        building: "redbrick",
        likes: 14,
        rating: 4,
        reviews: 2,
        time: {
          en: "3 d",
          ar: "\u0642\u0628\u0644 \u0663 \u0623\u064a\u0627\u0645",
        },
        title: {
          en: "Shop, 55 m\u00b2, Maadi, red brick building",
          ar: "\u0645\u062d\u0644 \u0665\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a\u060c \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062d\u0645\u0631",
        },
        price: { en: "EGP 1,900,000", ar: "\u0661\u066c\u0669\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Maadi, Cairo",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "Shop", ar: "\u0645\u062D\u0644" },
          { en: "55 m\u00b2", ar: "\u0665\u0665 \u0645\u062a\u0631" },
          {
            en: "Street front",
            ar: "\u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0631\u0639",
          },
        ],
        body: {
          en: "Shop on a busy corner in a red brick building, currently a grocery, the licence transfers.",
          ar: "\u0645\u062D\u0644 \u0639\u0644\u0649 \u0646\u0627\u0635\u064A\u0629 \u0634\u063A\u0627\u0644\u0629 \u0641\u064A \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062D\u0645\u0631\u060C \u062D\u0627\u0644\u064A\u064B\u0627 \u0628\u0642\u0627\u0644\u0629\u060C \u0648\u0627\u0644\u0631\u062E\u0635\u0629 \u0628\u062A\u062A\u0646\u0642\u0644.",
        },
      },
      {
        id: "x25",
        ptype: "villa",
        deal: "rent",
        photo: Sn,
        authorId: "a7",
        furnish: "furnished",
        building: "concrete",
        likes: 47,
        rating: 4.6,
        reviews: 5,
        time: {
          en: "4 h",
          ar: "\u0642\u0628\u0644 \u0664 \u0633\u0627\u0639\u0627\u062a",
        },
        rent: { period: "month", deposit: 16e4 },
        title: {
          en: "Furnished villa for rent, 380 m\u00b2, Sheikh Zayed",
          ar: "\u0641\u064a\u0644\u0627 \u0645\u0641\u0631\u0648\u0634\u0629 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0663\u0668\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f",
        },
        price: {
          en: "EGP 80,000 / month",
          ar: "\u0668\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Sheikh Zayed, Giza",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F\u060C \u0627\u0644\u062C\u064A\u0632\u0629",
        },
        specs: [
          { en: "5 bedrooms", ar: "\u0665 \u063a\u0631\u0641" },
          { en: "380 m\u00b2", ar: "\u0663\u0668\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634\u0629" },
        ],
        body: {
          en: "Fully furnished villa with a pool, ready for a family moving in from abroad. Two months deposit, yearly contract.",
          ar: "\u0641\u064A\u0644\u0627 \u0645\u0641\u0631\u0648\u0634\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0628\u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629\u060C \u062C\u0627\u0647\u0632\u0629 \u0644\u0623\u0633\u0631\u0629 \u062C\u0627\u064A\u0629 \u0645\u0646 \u0628\u0631\u0647. \u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646 \u0648\u0639\u0642\u062F \u0633\u0646\u0648\u064A.",
        },
      },
      {
        id: "x26",
        ptype: "villa",
        deal: "sale",
        photo: Oi,
        authorId: "a4",
        furnish: "furnished",
        building: "concrete",
        likes: 44,
        rating: 4.5,
        reviews: 5,
        time: {
          en: "5 h",
          ar: "\u0642\u0628\u0644 \u0665 \u0633\u0627\u0639\u0627\u062a",
        },
        title: {
          en: "Semi-furnished villa, 340 m\u00b2, New Cairo",
          ar: "\u0641\u064a\u0644\u0627 \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u0629 \u0663\u0664\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        price: { en: "EGP 9,800,000", ar: "\u0669\u066c\u0668\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Fifth Settlement, New Cairo",
          ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "340 m\u00b2", ar: "\u0663\u0664\u0660 \u0645\u062a\u0631" },
          {
            en: "Furnished",
            ar: "\u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u0629",
          },
        ],
        body: {
          en: "Sold furnished: kitchen, wardrobes and ACs stay. Garden and a roof terrace.",
          ar: "\u0628\u062A\u062A\u0628\u0627\u0639 \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u0629: \u0627\u0644\u0645\u0637\u0628\u062E \u0648\u0627\u0644\u062F\u0648\u0627\u0644\u064A\u0628 \u0648\u0627\u0644\u062A\u0643\u064A\u064A\u0641\u0627\u062A \u0628\u064A\u0641\u0636\u0644\u0648\u0627. \u062C\u0646\u064A\u0646\u0629 \u0648\u0631\u0648\u0641.",
        },
      },
      {
        id: "x27",
        ptype: "chalet",
        deal: "rent",
        photo: Qn,
        authorId: "a3",
        furnish: "unfurnished",
        building: "concrete",
        likes: 16,
        rating: 4,
        reviews: 2,
        time: {
          en: "5 h",
          ar: "\u0642\u0628\u0644 \u0665 \u0633\u0627\u0639\u0627\u062a",
        },
        rent: { period: "month", deposit: 3e4 },
        title: {
          en: "Chalet for rent, 95 m\u00b2, Ain Sokhna, unfurnished",
          ar: "\u0634\u0627\u0644\u064a\u0647 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0669\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629\u060c \u063a\u064a\u0631 \u0645\u0641\u0631\u0648\u0634",
        },
        price: {
          en: "EGP 15,000 / month",
          ar: "\u0661\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "95 m\u00b2", ar: "\u0669\u0665 \u0645\u062a\u0631" },
          {
            en: "Unfurnished",
            ar: "\u063A\u064A\u0631 \u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Empty chalet, bring your own furniture, yearly contract at a lower price than the furnished ones.",
          ar: "\u0634\u0627\u0644\u064A\u0647 \u0641\u0627\u0636\u064A\u060C \u0647\u0627\u062A \u0641\u0631\u0634\u0643\u060C \u0639\u0642\u062F \u0633\u0646\u0648\u064A \u0628\u0633\u0639\u0631 \u0623\u0642\u0644 \u0645\u0646 \u0627\u0644\u0645\u0641\u0631\u0648\u0634.",
        },
      },
      {
        id: "x28",
        ptype: "chalet",
        deal: "sale",
        photo: Qn,
        authorId: "a3",
        furnish: "furnished",
        building: "concrete",
        likes: 24,
        rating: 4.3,
        reviews: 3,
        time: {
          en: "6 h",
          ar: "\u0642\u0628\u0644 \u0666 \u0633\u0627\u0639\u0627\u062a",
        },
        title: {
          en: "Chalet, 105 m\u00b2, Ain Sokhna, furnished",
          ar: "\u0634\u0627\u0644\u064a\u0647 \u0661\u0660\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629\u060c \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634",
        },
        price: { en: "EGP 3,150,000", ar: "\u0663\u066c\u0661\u0665\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "105 m\u00b2", ar: "\u0661\u0660\u0665 \u0645\u062a\u0631" },
          {
            en: "Furnished",
            ar: "\u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Kitchen and bedrooms furnished, reception empty, terrace on the pool. Village has a beach and a market.",
          ar: "\u0627\u0644\u0645\u0637\u0628\u062E \u0648\u0627\u0644\u063A\u0631\u0641 \u0645\u0641\u0631\u0648\u0634\u0629\u060C \u0627\u0644\u0631\u064A\u0633\u0628\u0634\u0646 \u0641\u0627\u0636\u064A\u060C \u0648\u062A\u0631\u0627\u0633 \u0639\u0644\u0649 \u062D\u0645\u0627\u0645 \u0627\u0644\u0633\u0628\u0627\u062D\u0629. \u0627\u0644\u0642\u0631\u064A\u0629 \u0641\u064A\u0647\u0627 \u0634\u0637 \u0648\u0633\u0648\u0642.",
        },
      },
      {
        id: "x29",
        ptype: "duplex",
        deal: "sale",
        photo: Xi,
        authorId: "a1",
        furnish: "furnished",
        building: "concrete",
        likes: 30,
        rating: 4.4,
        reviews: 3,
        time: {
          en: "7 h",
          ar: "\u0642\u0628\u0644 \u0667 \u0633\u0627\u0639\u0627\u062a",
        },
        title: {
          en: "Furnished duplex, 260 m\u00b2, New Cairo",
          ar: "\u062f\u0648\u0628\u0644\u0643\u0633 \u0645\u0641\u0631\u0648\u0634 \u0662\u0666\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        price: { en: "EGP 7,900,000", ar: "\u0667\u066c\u0669\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Fifth Settlement, New Cairo",
          ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "260 m\u00b2", ar: "\u0662\u0666\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Sold with the furniture, garden and roof, three bathrooms. Ready to move with a suitcase.",
          ar: "\u0628\u062a\u062a\u0628\u0627\u0639 \u0628\u0627\u0644\u0641\u0631\u0634\u060c \u062c\u0646\u064a\u0646\u0629 \u0648\u0631\u0648\u0641\u060c \u0648\u0663 \u062d\u0645\u0627\u0645\u0627\u062a. \u062a\u062a\u0633\u0643\u0646 \u0628\u0634\u0646\u0637\u0629 \u0648\u0627\u062d\u062f\u0629.",
        },
      },
      {
        id: "x30",
        ptype: "townhouse",
        deal: "sale",
        photo: fr,
        authorId: "a6",
        furnish: "furnished",
        building: "concrete",
        likes: 27,
        rating: 4.3,
        reviews: 3,
        time: {
          en: "8 h",
          ar: "\u0642\u0628\u0644 \u0668 \u0633\u0627\u0639\u0627\u062a",
        },
        title: {
          en: "Furnished townhouse, 230 m\u00b2, Rehab City",
          ar: "\u062a\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0645\u0641\u0631\u0648\u0634 \u0662\u0663\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0631\u062d\u0627\u0628",
        },
        price: { en: "EGP 6,200,000", ar: "\u0666\u066c\u0662\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Rehab City, New Cairo",
          ar: "\u0627\u0644\u0631\u062D\u0627\u0628\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "230 m\u00b2", ar: "\u0662\u0663\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Furnished townhouse with a small garden, near the club, sold with the kitchen and the ACs.",
          ar: "\u062A\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0645\u0641\u0631\u0648\u0634 \u0628\u062C\u0646\u064A\u0646\u0629 \u0635\u063A\u064A\u0631\u0629\u060C \u0642\u0631\u064A\u0628 \u0645\u0646 \u0627\u0644\u0646\u0627\u062F\u064A\u060C \u0648\u0628\u064A\u062A\u0628\u0627\u0639 \u0628\u0627\u0644\u0645\u0637\u0628\u062E \u0648\u0627\u0644\u062A\u0643\u064A\u064A\u0641\u0627\u062A.",
        },
      },
      {
        id: "x31",
        ptype: "office",
        deal: "rent",
        photo: ji,
        authorId: "a2",
        furnish: "unfurnished",
        building: "redbrick",
        likes: 12,
        rating: 3.9,
        reviews: 2,
        time: {
          en: "9 h",
          ar: "\u0642\u0628\u0644 \u0669 \u0633\u0627\u0639\u0627\u062a",
        },
        rent: { period: "month", deposit: 4e4 },
        title: {
          en: "Office for rent, 90 m\u00b2, Downtown, empty",
          ar: "\u0645\u0643\u062a\u0628 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0669\u0660 \u0645\u062a\u0631\u060c \u0648\u0633\u0637 \u0627\u0644\u0628\u0644\u062f\u060c \u0641\u0627\u0636\u064a",
        },
        price: {
          en: "EGP 20,000 / month",
          ar: "\u0662\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Downtown, Cairo",
          ar: "\u0648\u0633\u0637 \u0627\u0644\u0628\u0644\u062F\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "Office", ar: "\u0645\u0643\u062A\u0628" },
          { en: "90 m\u00b2", ar: "\u0669\u0660 \u0645\u062a\u0631" },
          {
            en: "Unfurnished",
            ar: "\u063A\u064A\u0631 \u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Empty floor in a red brick building with a lift, two rooms and a reception, suited to a small firm.",
          ar: "\u062F\u0648\u0631 \u0641\u0627\u0636\u064A \u0641\u064A \u0639\u0645\u0627\u0631\u0629 \u0637\u0648\u0628 \u0623\u062D\u0645\u0631 \u0628\u0623\u0633\u0627\u0646\u0633\u064A\u0631\u060C \u0623\u0648\u0636\u062A\u064A\u0646 \u0648\u0631\u064A\u0633\u0628\u0634\u0646\u060C \u0645\u0646\u0627\u0633\u0628 \u0644\u0634\u0631\u0643\u0629 \u0635\u063A\u064A\u0631\u0629.",
        },
      },
      {
        id: "x32",
        ptype: "shop",
        deal: "rent",
        photo: Ti,
        authorId: "a5",
        furnish: "furnished",
        building: "concrete",
        likes: 11,
        rating: 3.9,
        reviews: 2,
        time: {
          en: "10 h",
          ar: "\u0642\u0628\u0644 \u0661\u0660 \u0633\u0627\u0639\u0627\u062a",
        },
        rent: { period: "month", deposit: 45e3 },
        title: {
          en: "Shop for rent, 50 m\u00b2, Mohandessin, fitted out",
          ar: "\u0645\u062d\u0644 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0665\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0647\u0646\u062f\u0633\u064a\u0646\u060c \u0645\u062c\u0647\u0632",
        },
        price: {
          en: "EGP 15,000 / month",
          ar: "\u0661\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Mohandessin, Giza",
          ar: "\u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646\u060C \u0627\u0644\u062C\u064A\u0632\u0629",
        },
        specs: [
          { en: "Shop", ar: "\u0645\u062D\u0644" },
          { en: "50 m\u00b2", ar: "\u0665\u0660 \u0645\u062a\u0631" },
          { en: "Fitted out", ar: "\u0645\u062C\u0647\u0632" },
        ],
        body: {
          en: "Fitted with shelving and a counter, was a coffee shop, the equipment can stay or go.",
          ar: "\u0645\u062C\u0647\u0632 \u0628\u0631\u0641\u0648\u0641 \u0648\u0643\u0627\u0648\u0646\u062A\u0631\u060C \u0643\u0627\u0646 \u0643\u0627\u0641\u064A\u0647\u060C \u0648\u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u062A\u0641\u0636\u0644 \u0623\u0648 \u062A\u062A\u0634\u0627\u0644 \u062D\u0633\u0628 \u0627\u0644\u0627\u062A\u0641\u0627\u0642.",
        },
      },
      {
        id: "x33",
        ptype: "villa",
        deal: "rent",
        photo: yr,
        authorId: "a4",
        furnish: "furnished",
        building: "concrete",
        likes: 26,
        rating: 4.3,
        reviews: 3,
        time: {
          en: "11 h",
          ar: "\u0642\u0628\u0644 \u0661\u0661 \u0633\u0627\u0639\u0629",
        },
        rent: { period: "month", deposit: 9e4 },
        title: {
          en: "Semi-furnished villa for rent, 300 m\u00b2, New Cairo",
          ar: "\u0641\u064a\u0644\u0627 \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u0629 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0663\u0660\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        price: {
          en: "EGP 45,000 / month",
          ar: "\u0664\u0665\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Fifth Settlement, New Cairo",
          ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "4 bedrooms", ar: "\u0664 \u063a\u0631\u0641" },
          { en: "300 m\u00b2", ar: "\u0663\u0660\u0660 \u0645\u062a\u0631" },
          {
            en: "Furnished",
            ar: "\u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634\u0629",
          },
        ],
        body: {
          en: "Kitchen and wardrobes stay, the rest is empty. Compound with security, yearly contract.",
          ar: "\u0627\u0644\u0645\u0637\u0628\u062E \u0648\u0627\u0644\u062F\u0648\u0627\u0644\u064A\u0628 \u0628\u064A\u0641\u0636\u0644\u0648\u0627 \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u0641\u0627\u0636\u064A. \u0643\u0645\u0628\u0648\u0646\u062F \u0628\u0623\u0645\u0646\u060C \u0648\u0639\u0642\u062F \u0633\u0646\u0648\u064A.",
        },
      },
      {
        id: "x34",
        ptype: "chalet",
        deal: "sale",
        photo: Qn,
        authorId: "a3",
        furnish: "unfurnished",
        building: "concrete",
        likes: 13,
        rating: 3.9,
        reviews: 2,
        time: {
          en: "12 h",
          ar: "\u0642\u0628\u0644 \u0661\u0662 \u0633\u0627\u0639\u0629",
        },
        title: {
          en: "Chalet, 85 m\u00b2, Ain Sokhna, empty shell finished",
          ar: "\u0634\u0627\u0644\u064a\u0647 \u0668\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629\u060c \u0645\u062a\u0634\u0637\u0628 \u0641\u0627\u0636\u064a",
        },
        price: { en: "EGP 2,100,000", ar: "\u0662\u066c\u0661\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "85 m\u00b2", ar: "\u0668\u0665 \u0645\u062a\u0631" },
          {
            en: "Unfurnished",
            ar: "\u063A\u064A\u0631 \u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Finished but empty, paint and tiles done, ready for your own furniture. Village has a pool.",
          ar: "\u0645\u062A\u0634\u0637\u0628 \u0648\u0641\u0627\u0636\u064A\u060C \u0627\u0644\u062F\u0647\u0627\u0646 \u0648\u0627\u0644\u0633\u064A\u0631\u0627\u0645\u064A\u0643 \u062E\u0644\u0635\u0648\u0627\u060C \u062C\u0627\u0647\u0632 \u0644\u0641\u0631\u0634\u0643. \u0627\u0644\u0642\u0631\u064A\u0629 \u0641\u064A\u0647\u0627 \u062D\u0645\u0627\u0645 \u0633\u0628\u0627\u062D\u0629.",
        },
      },
      {
        id: "x35",
        ptype: "chalet",
        deal: "rent",
        photo: Qn,
        authorId: "a3",
        furnish: "furnished",
        building: "concrete",
        likes: 15,
        rating: 4,
        reviews: 2,
        time: {
          en: "13 h",
          ar: "\u0642\u0628\u0644 \u0661\u0663 \u0633\u0627\u0639\u0629",
        },
        rent: { period: "month", deposit: 38e3 },
        title: {
          en: "Chalet for rent, 90 m\u00b2, Ain Sokhna, furnished",
          ar: "\u0634\u0627\u0644\u064a\u0647 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0669\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629\u060c \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634",
        },
        price: {
          en: "EGP 19,000 / month",
          ar: "\u0661\u0669\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Ain Sokhna, Suez",
          ar: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629\u060C \u0627\u0644\u0633\u0648\u064A\u0633",
        },
        specs: [
          { en: "2 bedrooms", ar: "\u063A\u0631\u0641\u062A\u0627\u0646" },
          { en: "90 m\u00b2", ar: "\u0669\u0660 \u0645\u062a\u0631" },
          {
            en: "Furnished",
            ar: "\u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Beds and kitchen included, bring your own sofa. Monthly in summer, weekly in winter.",
          ar: "\u0627\u0644\u0633\u0631\u0627\u064A\u0631 \u0648\u0627\u0644\u0645\u0637\u0628\u062E \u0645\u0648\u062C\u0648\u062F\u064A\u0646\u060C \u0647\u0627\u062A \u0627\u0644\u0643\u0646\u0628 \u0628\u062A\u0627\u0639\u0643. \u0634\u0647\u0631\u064A \u0641\u064A \u0627\u0644\u0635\u064A\u0641 \u0648\u0623\u0633\u0628\u0648\u0639\u064A \u0641\u064A \u0627\u0644\u0634\u062A\u0627.",
        },
      },
      {
        id: "x36",
        ptype: "duplex",
        deal: "sale",
        photo: Sn,
        authorId: "a1",
        furnish: "unfurnished",
        building: "concrete",
        likes: 21,
        rating: 4.2,
        reviews: 2,
        time: {
          en: "14 h",
          ar: "\u0642\u0628\u0644 \u0661\u0664 \u0633\u0627\u0639\u0629",
        },
        title: {
          en: "Duplex, 250 m\u00b2, 6th of October, empty",
          ar: "\u062f\u0648\u0628\u0644\u0643\u0633 \u0662\u0665\u0660 \u0645\u062a\u0631\u060c \u0666 \u0623\u0643\u062a\u0648\u0628\u0631\u060c \u0641\u0627\u0636\u064a",
        },
        price: { en: "EGP 5,900,000", ar: "\u0665\u066c\u0669\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "6th of October, Giza",
          ar: "\u0666 \u0623\u0643\u062a\u0648\u0628\u0631\u060c \u0627\u0644\u062c\u064a\u0632\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "250 m\u00b2", ar: "\u0662\u0665\u0660 \u0645\u062a\u0631" },
          {
            en: "Unfurnished",
            ar: "\u063A\u064A\u0631 \u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Empty duplex with a garden, finished floors and kitchen, first owner, delivery now.",
          ar: "\u062F\u0648\u0628\u0644\u0643\u0633 \u0641\u0627\u0636\u064A \u0628\u062C\u0646\u064A\u0646\u0629\u060C \u0623\u0631\u0636\u064A\u0627\u062A \u0648\u0645\u0637\u0628\u062E \u0645\u062A\u0634\u0637\u0628\u064A\u0646\u060C \u0623\u0648\u0644 \u0645\u0627\u0644\u0643\u060C \u0648\u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u0641\u0648\u0631\u064A.",
        },
      },
      {
        id: "x37",
        ptype: "duplex",
        deal: "rent",
        photo: Oi,
        authorId: "a2",
        furnish: "furnished",
        building: "concrete",
        likes: 18,
        rating: 4.2,
        reviews: 2,
        time: {
          en: "15 h",
          ar: "\u0642\u0628\u0644 \u0661\u0665 \u0633\u0627\u0639\u0629",
        },
        rent: { period: "month", deposit: 76e3 },
        title: {
          en: "Furnished duplex for rent, 220 m\u00b2, Maadi",
          ar: "\u062f\u0648\u0628\u0644\u0643\u0633 \u0645\u0641\u0631\u0648\u0634 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0662\u0662\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0645\u0639\u0627\u062f\u064a",
        },
        price: {
          en: "EGP 38,000 / month",
          ar: "\u0663\u0668\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Maadi, Cairo",
          ar: "\u0627\u0644\u0645\u0639\u0627\u062F\u064A\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "220 m\u00b2", ar: "\u0662\u0662\u0660 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Furnished duplex with a garden, suits a family for a year, two months deposit.",
          ar: "\u062F\u0648\u0628\u0644\u0643\u0633 \u0645\u0641\u0631\u0648\u0634 \u0628\u062C\u0646\u064A\u0646\u0629\u060C \u0645\u0646\u0627\u0633\u0628 \u0644\u0623\u0633\u0631\u0629 \u0644\u0645\u062F\u0629 \u0633\u0646\u0629\u060C \u0648\u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646.",
        },
      },
      {
        id: "x38",
        ptype: "townhouse",
        deal: "sale",
        photo: Xi,
        authorId: "a9",
        furnish: "furnished",
        building: "concrete",
        likes: 19,
        rating: 4.1,
        reviews: 2,
        time: {
          en: "16 h",
          ar: "\u0642\u0628\u0644 \u0661\u0666 \u0633\u0627\u0639\u0629",
        },
        title: {
          en: "Townhouse, 210 m\u00b2, Sheikh Zayed, furnished",
          ar: "\u062a\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0662\u0661\u0660 \u0645\u062a\u0631\u060c \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f\u060c \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634",
        },
        price: { en: "EGP 5,100,000", ar: "\u0665\u066c\u0661\u0660\u0660\u066c\u0660\u0660\u0660 \u062c.\u0645" },
        location: {
          en: "Sheikh Zayed, Giza",
          ar: "\u0627\u0644\u0634\u064A\u062E \u0632\u0627\u064A\u062F\u060C \u0627\u0644\u062C\u064A\u0632\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "210 m\u00b2", ar: "\u0662\u0661\u0660 \u0645\u062a\u0631" },
          {
            en: "Furnished",
            ar: "\u0645\u0641\u0631\u0648\u0634",
          },
        ],
        body: {
          en: "Sold furnished with the kitchen and ACs, small garden, ready to move.",
          ar: "\u0628\u064A\u062A\u0628\u0627\u0639 \u0646\u0635\u0641 \u0645\u0641\u0631\u0648\u0634 \u0628\u0627\u0644\u0645\u0637\u0628\u062E \u0648\u0627\u0644\u062A\u0643\u064A\u064A\u0641\u0627\u062A\u060C \u062C\u0646\u064A\u0646\u0629 \u0635\u063A\u064A\u0631\u0629\u060C \u0648\u062C\u0627\u0647\u0632 \u0644\u0644\u0633\u0643\u0646.",
        },
      },
      {
        id: "x39",
        ptype: "townhouse",
        deal: "rent",
        photo: fr,
        authorId: "a6",
        furnish: "furnished",
        building: "concrete",
        likes: 22,
        rating: 4.2,
        reviews: 2,
        time: {
          en: "17 h",
          ar: "\u0642\u0628\u0644 \u0661\u0667 \u0633\u0627\u0639\u0629",
        },
        rent: { period: "month", deposit: 84e3 },
        title: {
          en: "Furnished townhouse for rent, 225 m\u00b2, New Cairo",
          ar: "\u062a\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0645\u0641\u0631\u0648\u0634 \u0644\u0644\u0625\u064a\u062c\u0627\u0631 \u0662\u0662\u0665 \u0645\u062a\u0631\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",
        },
        price: {
          en: "EGP 42,000 / month",
          ar: "\u0664\u0662\u066c\u0660\u0660\u0660 \u062c.\u0645 / \u0634\u0647\u0631",
        },
        location: {
          en: "Fifth Settlement, New Cairo",
          ar: "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
        },
        specs: [
          { en: "3 bedrooms", ar: "\u0663 \u063a\u0631\u0641" },
          { en: "225 m\u00b2", ar: "\u0662\u0662\u0665 \u0645\u062a\u0631" },
          { en: "Furnished", ar: "\u0645\u0641\u0631\u0648\u0634" },
        ],
        body: {
          en: "Furnished townhouse in a compound, garden and roof, one year and two months deposit.",
          ar: "\u062A\u0627\u0648\u0646 \u0647\u0627\u0648\u0633 \u0645\u0641\u0631\u0648\u0634 \u0641\u064A \u0643\u0645\u0628\u0648\u0646\u062F\u060C \u062C\u0646\u064A\u0646\u0629 \u0648\u0631\u0648\u0641\u060C \u0633\u0646\u0629 \u0643\u0627\u0645\u0644\u0629 \u0648\u062A\u0623\u0645\u064A\u0646 \u0634\u0647\u0631\u064A\u0646.",
        },
      },
    ],
    $$ = E4.map((e) => ({
      id: e.id,
      kind:
        e.ptype === "villa" ||
        e.ptype === "chalet" ||
        e.ptype === "duplex" ||
        e.ptype === "townhouse"
          ? "villa"
          : "apartment",
      deal: e.deal,
      ptype: e.ptype,
      furnish: e.furnish,
      building: e.building,
      rent: e.rent,
      photo: e.photo,
      authorId: e.authorId,
      title: e.title,
      price: e.price,
      location: e.location,
      specs: e.specs,
      body: e.body,
      time: e.time,
      likes: e.likes,
      rating: e.rating,
      reviews: e.reviews,
      sample: !0,
      comments: [],
    }));