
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
        n.schema !== 5 ||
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
  var Qf = ["feed", "explore", "reels", "chats", "profile"];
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
      __arxSetLang = (() => { try { window.arxLang = t; } catch (e) {} })(),
      [a, c] = (0, D.useState)("feed"),
      [T, b] = (0, D.useState)(n?.filter ?? "all"),
      [near, setNear] = (0, D.useState)(null),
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
      [evc, Eac] = (0, D.useState)({ share: {}, view: {} }),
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
        () =>
          ya.map((l) =>
            pa(
              l,
              ip[l.id] || 0,
              rp[l.id] || [],
              ((evc && evc.share) || {})[l.id] || 0,
              ((evc && evc.view) || {})[l.id] || 0,
            ),
          ),
        [ya, ip, rp, evc],
      ),
      Yt = (0, D.useMemo)(() => ({ ...vs, ...op }), [op]),
      WI = (0, D.useMemo)(() => k.map((l) => ({ ...l, sample: !0 })), [k]),
      Ha = (0, D.useMemo)(() => new Set(p.map((l) => l.id)), [p]),
      Qr = (ke === "live" ? [...HI, ...WI] : k).filter((l) => !up[l.id]);
    (0, D.useEffect)(() => {
      try {
        if (!history.state) history.replaceState({ arxScreen: o }, "");
        else if (history.state.arxScreen !== o)
          history.pushState({ arxScreen: o }, "");
      } catch (e) {}
    }, [o]);
    (0, D.useEffect)(() => {
      var el = bo && bo.current;
      if (!el) return;
      function _arxStuck() {
        var h = el.querySelector(".bn-top");
        if (h) h.classList.toggle("is-stuck", el.scrollTop > 4);
      }
      el.addEventListener("scroll", _arxStuck, { passive: true });
      _arxStuck();
      return function () {
        el.removeEventListener("scroll", _arxStuck);
      };
    }, []);
    (0, D.useEffect)(() => {
      function _arxPop(ev) {
        var st = ev.state;
        U(st && st.arxScreen ? st.arxScreen : "feed");
      }
      window.addEventListener("popstate", _arxPop);
      return function () {
        window.removeEventListener("popstate", _arxPop);
      };
    }, []);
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
        (window.arxLang = t),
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
        /* the search screen in geo-ui reads live rows from here, so a real
           listing is never invisible to search */
        try { window.ARX_LIVE = Re; } catch {}
        let [De, Ev, on, Pt, Nn, fp, db] = await Promise.all([
          L$(),
          listingEventCounts().catch(() => ({ share: {}, view: {} })),
          N$(),
          C$(),
          _$(),
          Tl(),
          arxStoryFeed().catch(() => []),
        ]);
        (QI(db),
          Ea(De),
          Eac(Ev || { share: {}, view: {} }),
          ha(Object.fromEntries(on.map((cn) => [cn, !0]))));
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
    (0, D.useEffect)(() => {
      if (o !== "chat") return;
      let l = window.setInterval(() => {
        if (document.hidden) return;
        try {
          en();
        } catch (err) {}
      }, 3000);
      return () => window.clearInterval(l);
    }, [o, en]);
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
            schema: 5,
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
              Ea((v) => ({
                ...v,
                [l]: Math.max(0, (v[l] || 0) + (g ? 1 : -1)),
              })),
              B$(l, g).catch((v) => mn(le(v))));
            return;
          }
          R((g) => ({ ...g, [l]: !g[l] }));
        },
        [ke, fa, Ha],
      ),
      DI = (0, D.useCallback)(
        (l) => {
          (Y(l),
            c(o),
            U("post"),
            window.arxApi &&
              window.arxApi.recordEvent &&
              window.arxApi.recordEvent(l, "view"),
            Eac((v) => ({
              share: v.share || {},
              view: {
                ...(v.view || {}),
                [l]: ((v.view || {})[l] || 0) + 1,
              },
            })));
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
                          text: {
                            en: "\u{1F399}\uFE0F",
                            ar: "\u{1F399}\uFE0F",
                          },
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
            (await Rl(j, "\u{1F399}\uFE0F " + g + "s", oe, "audio"),
              await en());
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
        Re = (l.photos && l.photos.length ? l.photos : [l.photo]).filter(
          Boolean,
        ),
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
          city: _arxSplitLoc(l.location).city,
          area: _arxSplitLoc(l.location).area,
          lat: l.map && l.map.lat ? l.map.lat : null,
          lng: l.map && l.map.lng ? l.map.lng : null,
          map_url: (l.map && l.map.url) || null,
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
      ib = (0, D.useCallback)(
        (l) => Ye((g) => g.filter((v) => v.id !== l)),
        [],
      ),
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
                en:
                  [oe.role ? ue(oe.role) : null, oe.city]
                    .filter(Boolean)
                    .join(" \u00b7 ") || "Member",
                ar:
                  [oe.role ? ue(oe.role) : null, oe.city]
                    .filter(Boolean)
                    .join(" \u00b7 ") || "\u0639\u0636\u0648",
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
        (await en(), U("feed"), Tn(kn.liveMode[t]));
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
        let b = [];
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
            name:
              l.ownerName && l.ownerName.ar
                ? l.ownerName
                : mine
                  ? {
                      en: xe.display_name || "You",
                      ar: xe.display_name || "أنت",
                    }
                  : { en: "Arx member", ar: "عضو أركس" },
            initials: mine ? { en: "A", ar: "أ" } : { en: "A", ar: "أ" },
            tint: "#3f3f3f",
            verified: !!(mine && xe.is_verified),
            caption: l.title,
            place: l.location,
            price: l.price,
            shares: l.shares || 0,
            views: l.views || 0,
          });
        });
        (typeof no !== "undefined" ? no : []).forEach((l) => {
          if (!l || !l.src || b.some((x) => x.id === l.id)) return;
          b.push({
            id: l.id,
            src: l.src,
            poster: l.poster || "",
            authorId: l.authorId,
            name: l.name,
            initials: l.initials,
            tint: l.tint,
            verified: !!l.verified,
            caption: l.caption,
            place: l.place,
            price: l.price,
            shares: 0,
            views: 0,
            likes: l.likes || 0,
            comments: l.comments || [],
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
        searchQuery: K,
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
      }).sort((l, g) => {
        /* Real listings before sample ones, always. A person searching should
           see what is actually for sale before the demo cards, whatever the
           distance or the chosen sort does inside each group. */
        let arxReal = function (x) {
          return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}/i.test(String((x && x.id) || ""));
        };
        let rl = arxReal(l), rg = arxReal(g);
        if (rl !== rg) return rl ? -1 : 1;
        if (!near || typeof near !== "object") return 0;
        let dd = (x) => {
          if (typeof x.lat !== "number" || typeof x.lng !== "number") return 1e12;
          let R = 6371,
            t1 = (x.lat * Math.PI) / 180,
            t2 = (near.lat * Math.PI) / 180,
            dp = ((near.lat - x.lat) * Math.PI) / 180,
            dl = ((near.lng - x.lng) * Math.PI) / 180,
            a2 =
              Math.sin(dp / 2) * Math.sin(dp / 2) +
              Math.cos(t1) * Math.cos(t2) * Math.sin(dl / 2) * Math.sin(dl / 2);
          return 2 * R * Math.asin(Math.min(1, Math.sqrt(a2)));
        };
        return dd(l) - dd(g);
      }).map((l) => {
        if (!near || typeof near !== "object") return l;
        if (typeof l.lat !== "number" || typeof l.lng !== "number") return l;
        let R = 6371,
          t1 = (l.lat * Math.PI) / 180,
          t2 = (near.lat * Math.PI) / 180,
          dp = ((near.lat - l.lat) * Math.PI) / 180,
          dl = ((near.lng - l.lng) * Math.PI) / 180,
          a2 =
            Math.sin(dp / 2) * Math.sin(dp / 2) +
            Math.cos(t1) * Math.cos(t2) * Math.sin(dl / 2) * Math.sin(dl / 2),
          km = 2 * R * Math.asin(Math.min(1, Math.sqrt(a2)));
        return {
          ...l,
          kmText:
            km < 1
              ? { en: Math.round(km * 1000) + " m away", ar: Math.round(km * 1000) + " متر" }
              : { en: km.toFixed(1) + " km away", ar: km.toFixed(1) + " كم" },
        };
      }),
      it = kr.reduce((l, g) => l + g.unread, 0),
      Kt =
        kr.find((l) => l.id === j) ??
        h.find((l) => l.id === j) ??
        kr[0] ??
        h[0],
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
      zxFeedMore = (0, D.useCallback)(function () {
        S(function (v) {
          return v < nt.length ? v + 6 : v;
        });
      }, [nt.length]);
    (0, D.useEffect)(
      function () {
        if (o !== "feed") return;
        var el = document.querySelector(".bn-scroll");
        if (!el) return;
        function onScroll() {
          if (el.scrollHeight - el.scrollTop - el.clientHeight < 420) zxFeedMore();
        }
        el.addEventListener("scroll", onScroll, { passive: true });
        return function () {
          el.removeEventListener("scroll", onScroll);
        };
      },
      [o, zxFeedMore],
    );
    let ga = pI[o],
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
                        ((window.arxOpenActivity = () => lo(!0)), null),
                        (0, W.jsx)("div", {
                          className: "bn-top-row",
                          children: (0, W.jsxs)("div", {
                            className: "bn-brand",
                            children: [
                              (0, W.jsx)(gs, {
                                size: 30,
                                className: "bn-mark",
                              }),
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
                                  d(l.target.value);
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
                              children: "\u00d7",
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
                                                children:
                                                  ue("entryPropertyLine"),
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
                                                  q.deal === l
                                                    ? "is-active"
                                                    : "",
                                                onClick: () => {
                                                  (F((g) => ({
                                                    ...g,
                                                    deal: l,
                                                  })),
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
                                          "bn-near-btn" +
                                          (near && typeof near === "object"
                                            ? " is-on"
                                            : ""),
                                        onClick: () => {
                                          if (near && typeof near === "object") {
                                            setNear(null);
                                            return;
                                          }
                                          if (!navigator.geolocation) {
                                            setNear("none");
                                            Tn(t === "en" ? "This browser cannot share a location. Use the place filter instead." : "المتصفح ده مش بيشارك الموقع. استخدم فلتر المكان بدل كده.");
                                            return;
                                          }
                                          setNear("loading");
                                          let settled = !1;
                                          let fail = () => {
                                            if (settled) return;
                                            settled = !0;
                                            setNear("denied");
                                            Tn(t === "en" ? "Location is off. The list stays as it is; pick a place from the filters instead." : "الموقع مقفول. القايمة زي ما هي؛ اختار مكان من الفلاتر بدل كده.");
                                          };
                                          window.setTimeout(fail, 9000);
                                          try {
                                            navigator.geolocation.getCurrentPosition(
                                              (p) => {
                                                if (settled) return;
                                                settled = !0;
                                                setNear({ lat: p.coords.latitude, lng: p.coords.longitude });
                                              },
                                              fail,
                                              { timeout: 8000, maximumAge: 60000 },
                                            );
                                          } catch (err) {
                                            fail();
                                          }
                                        },
                                        children: [
                                          (0, W.jsx)(f, { name: "pin", size: 15 }),
                                          (0, W.jsx)("span", {
                                            children:
                                              near === "loading"
                                                ? (t === "en" ? "Locating…" : "بحدد مكانك…")
                                                : (t === "en" ? "Near me" : "الأقرب إليّ"),
                                          }),
                                        ],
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
                                    children: ue(zxCountText(ue, "result", nt.length)),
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
                                            ? " \u00b7 " +
                                              (xe.display_name ||
                                                xe.handle ||
                                                "")
                                            : "") +
                                          (ap
                                            ? " \u00b7 " + ue("liveWorking")
                                            : "")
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
                            o === "user" &&
                              lp &&
                              (0, W.jsx)(Xq, { person: lp }),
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
                            o === "settings" &&
                              (0, W.jsx)(SettingsScreen, {}),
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
              ["feed", "explore", "reels", "chats", "profile", "directory"].indexOf(o) >= 0 &&
                (0, W.jsxs)("nav", {
                  className: "bn-tabs",
                  "aria-label": ue("home"),
                  children: [
                    (0, W.jsxs)("button", {
                      type: "button",
                      className: "bn-tab" + (o === "feed" ? " is-active" : ""),
                      "aria-label": ue("home"),
                      "aria-current": o === "feed" ? "page" : void 0,
                      onClick: () => {
                        (o === "feed" && Ro(), U("feed"));
                      },
                      children: [
                        (0, W.jsx)(f, {
                          name: "home",
                          size: 22,
                          filled: o === "feed",
                        }),
                        
                      ],
                    }),
                    (0, W.jsxs)("button", {
                      type: "button",
                      className:
                        "bn-tab" +
                        (o === "explore" || o === "directory"
                          ? " is-active"
                          : ""),
                      "aria-label": ue("explore"),
                      "aria-current":
                        o === "explore" || o === "directory" ? "page" : void 0,
                      onClick: () => {
                        (o === "explore" && Ro(), U("explore"));
                      },
                      children: [
                        (0, W.jsx)(f, { name: "search", size: 22 }),
                        
                      ],
                    }),
                    (0, W.jsxs)("button", {
                      type: "button",
                      className: "bn-tab" + (o === "reels" ? " is-active" : ""),
                      "aria-label": ue("reels"),
                      "aria-current": o === "reels" ? "page" : void 0,
                      onClick: () => U("reels"),
                      children: [
                        (0, W.jsx)(f, {
                          name: "reels",
                          size: 25,
                          strokeWidth: 1.7,
                        }),
                        
                      ],
                    }),
                    (0, W.jsx)("button", {
                      type: "button",
                      className:
                        "bn-fab" + (o === "create" ? " is-active" : ""),
                      onClick: () => Sa("create"),
                      "aria-label": ue("create"),
                      children: (0, W.jsx)(f, {
                        name: "plus",
                        size: 25,
                        strokeWidth: 1.8,
                      }),
                    }),
                    (0, W.jsxs)("button", {
                      type: "button",
                      className:
                        "bn-tab" +
                        (o === "chats" || o === "chat" ? " is-active" : ""),
                      "aria-label": ue("chats"),
                      "aria-current": o === "chats" ? "page" : void 0,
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
                        
                      ],
                    }),
                    (0, W.jsxs)("button", {
                      type: "button",
                      className:
                        "bn-tab" +
                        (o === "profile" || o === "signup" || o === "verify"
                          ? " is-active"
                          : ""),
                      "aria-label": ue("profile"),
                      "aria-current":
                        o === "profile" ? "page" : void 0,
                      onClick: () => {
                        (o === "profile" && Ro(), U("profile"));
                      },
                      children: [
                        (0, W.jsx)(f, { name: "user", size: 22 }),
                        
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
                                          v.id === l.id
                                            ? { ...v, unread: 0 }
                                            : v,
                                        ),
                                      ),
                                      mo((g) =>
                                        g.map((v) =>
                                          v.id === l.id
                                            ? { ...v, unread: 0 }
                                            : v,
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
          Wa !== null &&
            (0, W.jsx)(kl, { storyId: Wa, onClose: () => Ao(null) }),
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
                (ke === "live" ? await Rp() : (vl(null), Ip()),
                  qo(null),
                  Io(!1));
              },
            }),
        ],
      }),
    });
  }
  var TI = ee(Ie());