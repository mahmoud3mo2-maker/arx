
  var Le = ee(Ze()),
    vq = ee(Vn());
  var Ri = ee(Ze()),
    zq = ee(Vn());
  var $e = ee(Ie());
  function Pq({ value: e, size: n = 16 }) {
    return (0, $e.jsx)("span", {
      className: "bn-stars",
      "aria-hidden": "true",
      children: [1, 2, 3, 4, 5].map((i) =>
        (0, $e.jsx)(
          "span",
          {
            className: "bn-star-i" + (i <= Math.round(e) ? " is-on" : ""),
            style: { fontSize: n },
            children: "\u2605",
          },
          i,
        ),
      ),
    });
  }
  function sf(e) {
    let n = new Date(e).getTime(),
      i = Math.max(1, Math.round((Date.now() - n) / 6e4));
    if (i < 60) return i + "m";
    let r = Math.round(i / 60);
    if (r < 24) return r + "h";
    let t = Math.round(r / 24);
    return t < 30 ? t + "d" : new Date(e).toLocaleDateString();
  }
  function of({ profileId: e, name: n, existing: i, onClose: r, onSaved: t }) {
    let s = (0, Ri.useContext)(qe),
      { t: o } = s,
      [U, a] = (0, Ri.useState)(i ? i.rating : 0),
      [c, T] = (0, Ri.useState)(0),
      [b, q] = (0, Ri.useState)(i?.comment ?? ""),
      [F, Q] = (0, Ri.useState)("idle"),
      [y, K] = (0, Ri.useState)("");
    async function d() {
      if (!U) {
        K(o("reviewPickStars"));
        return;
      }
      (Q("sending"), K(""));
      try {
        if (s.mode !== "live") {
          (t({ rating: U, comment: b }), Q("done"));
          return;
        }
        (await X$(e, U, b), t(), Q("done"));
      } catch (u) {
        (Q("idle"), K(le(u)));
      }
    }
    return (0, zq.createPortal)(
      (0, $e.jsx)("div", {
        className: "bn-modal-back",
        onClick: r,
        children: (0, $e.jsx)("div", {
          className: "bn-report",
          onClick: (u) => u.stopPropagation(),
          role: "dialog",
          "aria-modal": "true",
          children:
            F === "done"
              ? (0, $e.jsxs)("div", {
                  className: "bn-report-done",
                  children: [
                    (0, $e.jsx)("span", {
                      className: "bn-report-tick",
                      children: (0, $e.jsx)(f, { name: "check", size: 22 }),
                    }),
                    (0, $e.jsx)("h2", { children: o("reviewThanks") }),
                    (0, $e.jsx)("p", { children: o("reviewThanksBody") }),
                    (0, $e.jsx)("button", {
                      type: "button",
                      className: "bn-primary-btn",
                      onClick: r,
                      children: o("close"),
                    }),
                  ],
                })
              : (0, $e.jsxs)($e.Fragment, {
                  children: [
                    (0, $e.jsxs)("header", {
                      className: "bn-report-head",
                      children: [
                        (0, $e.jsx)("h2", {
                          children: o(i ? "editReview" : "addReview"),
                        }),
                        (0, $e.jsx)("button", {
                          type: "button",
                          className: "bn-icon-btn",
                          onClick: r,
                          "aria-label": o("close"),
                          children: (0, $e.jsx)(f, { name: "close", size: 18 }),
                        }),
                      ],
                    }),
                    (0, $e.jsx)("p", {
                      className: "bn-report-target",
                      children: n,
                    }),
                    (0, $e.jsxs)("div", {
                      className: "bn-rate-row",
                      onMouseLeave: () => T(0),
                      children: [
                        [1, 2, 3, 4, 5].map((u) =>
                          (0, $e.jsx)(
                            "button",
                            {
                              type: "button",
                              className:
                                "bn-rate-star" +
                                (u <= (c || U) ? " is-on" : ""),
                              onMouseEnter: () => T(u),
                              onClick: () => {
                                (a(u), K(""));
                              },
                              "aria-label": u + " stars",
                              "aria-pressed": U === u,
                              children: "\u2605",
                            },
                            u,
                          ),
                        ),
                        (0, $e.jsx)("span", {
                          className: "bn-rate-label",
                          children:
                            c || U ? (c || U) + "/5" : o("reviewTapStars"),
                        }),
                      ],
                    }),
                    (0, $e.jsx)("textarea", {
                      className: "bn-input bn-textarea",
                      rows: 4,
                      value: b,
                      onChange: (u) => q(u.target.value),
                      placeholder: o("reviewCommentHint"),
                    }),
                    y &&
                      (0, $e.jsx)("p", {
                        className: "bn-warn-box",
                        role: "alert",
                        children: y,
                      }),
                    (0, $e.jsxs)("div", {
                      className: "bn-report-actions",
                      children: [
                        (0, $e.jsx)("button", {
                          type: "button",
                          className: "bn-ghost-btn",
                          onClick: r,
                          children: o("cancel"),
                        }),
                        (0, $e.jsx)("button", {
                          type: "button",
                          className: "bn-primary-btn",
                          onClick: d,
                          disabled: F === "sending",
                          children: o(
                            F === "sending"
                              ? "liveWorking"
                              : i
                                ? "save"
                                : "reviewSubmit",
                          ),
                        }),
                      ],
                    }),
                    s.mode !== "live" &&
                      (0, $e.jsx)("p", {
                        className: "bn-sample-note",
                        children: o("reviewDemoNote"),
                      }),
                  ],
                }),
        }),
      }),
      document.body,
    );
  }
  function Zq({
    profileId: e,
    name: n,
    isLive: i,
    rows: r,
    avg: t,
    count: s,
    open: o,
    onOpenChange: U,
    onSaved: a,
  }) {
    let c = (0, Ri.useContext)(qe),
      { t: T } = c,
      b = (0, Ri.useMemo)(
        () =>
          r.find(
            (q) => q.reviewer_id === (c.liveProfile ? c.liveProfile.id : ""),
          ) ?? null,
        [r, c.liveProfile],
      );
    return (0, $e.jsxs)("div", {
      className: "bn-section bn-reviews",
      children: [
        (0, $e.jsxs)("div", {
          className: "bn-reviews-head",
          children: [
            (0, $e.jsx)("h2", {
              className: "bn-section-title",
              children: T("reviews"),
            }),
            (0, $e.jsx)("button", {
              type: "button",
              className: "bn-mini-btn is-primary",
              onClick: () => U(!0),
              children: T(b ? "editReview" : "addReview"),
            }),
          ],
        }),
        (0, $e.jsxs)("div", {
          className: "bn-reviews-summary",
          children: [
            (0, $e.jsx)("span", {
              className: "bn-reviews-avg",
              children: s ? t.toFixed(1) : "\u2014",
            }),
            (0, $e.jsxs)("span", {
              className: "bn-reviews-meta",
              children: [
                (0, $e.jsx)(Pq, { value: t }),
                (0, $e.jsx)("span", {
                  className: "bn-note",
                  children: s
                    ? s === 1
                      ? T("reviewCountOne")
                      : T("reviewCount").replace("{n}", String(s))
                    : T("reviewEmpty"),
                }),
              ],
            }),
          ],
        }),
        s > 0 &&
          (0, $e.jsx)("ul", {
            className: "bn-review-list",
            children: r.map((q) =>
              (0, $e.jsxs)(
                "li",
                {
                  className: "bn-review",
                  children: [
                    (0, $e.jsxs)("div", {
                      className: "bn-review-top",
                      children: [
                        (0, $e.jsx)("span", {
                          className: "bn-review-name",
                          children: q.reviewer_name || "Arx member",
                        }),
                        (0, $e.jsx)("span", {
                          className: "bn-review-when",
                          children: sf(q.updated_at || q.created_at),
                        }),
                      ],
                    }),
                    (0, $e.jsx)(Pq, { value: q.rating, size: 13 }),
                    q.comment &&
                      (0, $e.jsx)("p", {
                        className: "bn-review-text",
                        children: q.comment,
                      }),
                  ],
                },
                q.id,
              ),
            ),
          }),
        o &&
          (0, $e.jsx)(of, {
            profileId: e,
            name: n,
            existing: b,
            onClose: () => U(!1),
            onSaved: a,
          }),
      ],
    });
  }
  var pe = ee(Ie());
  function Xq({ person: e }) {
    let n = (0, Le.useContext)(qe),
      { t: i, tr: r, go: t, openPost: s } = n,
      o = e.type === "live" ? e.id : "",
      U = e.type === "live",
      [a, c] = (0, Le.useState)(null),
      [T, b] = (0, Le.useState)([]),
      [q, F] = (0, Le.useState)(!1),
      [Q, y] = (0, Le.useState)(!0),
      [K, d] = (0, Le.useState)(!1),
      [u, p] = (0, Le.useState)(!1),
      [A, k] = (0, Le.useState)(!1),
      [I, R] = (0, Le.useState)([]),
      [h, M] = (0, Le.useState)(null),
      [j, E] = (0, Le.useState)("");
    (0, Le.useEffect)(() => {
      if (!U) return;
      let H = !0;
      return (
        (async () => {
          try {
            let [ie, me, P] = await Promise.all([
              ml(o),
              S$(o).catch(() => []),
              BU().catch(() => []),
            ]);
            if (!H) return;
            (c(ie), b(me), F(P.includes(o)), y(P.length > 0 || !0));
          } catch (ie) {
            H && E(le(ie));
          }
        })(),
        () => {
          H = !1;
        }
      );
    }, [o, U]);
    let V = (0, Le.useMemo)(() => {
        if (U) return null;
        let H = e.type === "demo" ? e : null,
          ie = H && H.authorId ? Mi[H.authorId] : void 0,
          me = H && H.proId ? St.find((O) => O.id === H.proId) : void 0,
          P =
            H && !ie && !me && H.name
              ? gt.find((O) => O.name.en === H.name.en)
              : void 0;
        return {
          author: ie,
          pro: me,
          story: P,
          name: H?.name ??
            ie?.name ??
            me?.name ??
            P?.name ?? {
              en: "Arx member",
              ar: "\u0639\u0636\u0648 \u0623\u0631\u0643\u0633",
            },
          photo: H?.photo ?? ie?.photo ?? me?.photo ?? P?.photo ?? "",
          initials: H?.initials ??
            ie?.initials ??
            me?.initials ?? { en: "A", ar: "\u0623" },
          tint: H?.tint ?? ie?.tint ?? me?.tint ?? P?.tint ?? "#3f3f3f",
          verified: H?.verified ?? ie?.verified ?? me?.verified ?? !1,
          role: H?.role ??
            ie?.role ??
            me?.title ?? {
              en: "Arx member",
              ar: "\u0639\u0636\u0648 \u0623\u0631\u0643\u0633",
            },
          specialty: H?.specialty ?? me?.title ?? void 0,
          bio: H?.bio ?? me?.bio ?? void 0,
          rating: H?.rating ?? me?.rating ?? 0,
          jobs: H?.jobs ?? me?.jobs ?? 0,
          location: H?.location ?? me?.location ?? void 0,
          rate: H?.rate ?? me?.rate ?? void 0,
        };
      }, [U, e]),
      Z = (0, Le.useMemo)(() => {
        if (U) return [];
        let H = e.type === "demo" ? e : null;
        return H
          ? Gi.filter(
              (ie) =>
                (H.authorId && ie.authorId === H.authorId) ||
                (H.proId && ie.authorId === H.proId),
            )
          : [];
      }, [U, e]),
      w = (0, Le.useMemo)(
        () => (U ? T.map((H) => pa(H, 0, [])) : Z),
        [U, T, Z],
      ),
      Y = Le.default.useCallback(async () => {
        if (U)
          try {
            R(await v$(o));
          } catch {}
      }, [U, o]);
    Le.default.useEffect(() => {
      Y();
    }, [Y]);
    let re = (0, Le.useMemo)(
        () =>
          U
            ? I
            : h
              ? [
                  {
                    id: "local",
                    profile_id: "demo",
                    reviewer_id: "me",
                    rating: h.rating,
                    comment: h.comment,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    reviewer_name: n.displayName || "You",
                  },
                ]
              : [],
        [U, I, h, n.displayName],
      ),
      de = re.length,
      fe = de ? re.reduce((H, ie) => H + ie.rating, 0) / de : 0,
      S = U ? (a && (a.display_name || a.handle)) || "Arx member" : r(V.name),
      N = U ? (a && a.avatar_url ? Ni(a.avatar_url) : "") : V.photo || "",
      ce = U && a && a.cover_url ? Ni(a.cover_url) : "";
    async function J() {
      if (!U) {
        F((ie) => !ie);
        return;
      }
      if (K) return;
      d(!0);
      let H = !q;
      F(H);
      try {
        H ? await hr(o) : await Wi(o);
        let ie = await ml(o);
        ie && c(ie);
      } catch (ie) {
        F(!H);
        let me = le(ie);
        E(/404|not found|does not exist/i.test(me) ? i("followSoon") : me);
      }
      d(!1);
    }
    async function B() {
      if (!U) {
        n.openChatWithPerson(e);
        return;
      }
      if (!K) {
        d(!0);
        try {
          let H = await Xs(o);
          n.openChatById(H);
        } catch (H) {
          E(le(H));
        }
        d(!1);
      }
    }
    return (0, pe.jsxs)("div", {
      className: "bn-screen",
      children: [
        (0, pe.jsx)("div", {
          className: "bn-profile-cover",
          style: ce ? { backgroundImage: "url(" + ce + ")" } : void 0,
          children: (0, pe.jsx)("button", {
            type: "button",
            className: "bn-icon-btn bn-flip bn-cover-back",
            onClick: () => t("feed"),
            "aria-label": i("back"),
            children: (0, pe.jsx)(f, { name: "back", size: 20 }),
          }),
        }),
        (0, pe.jsxs)("div", {
          className: "bn-profile-head",
          children: [
            (0, pe.jsx)("span", {
              className: "bn-profile-avatar",
              children: N
                ? (0, pe.jsx)("img", { src: N, alt: "" })
                : (0, pe.jsx)("span", {
                    className: "bn-profile-initials",
                    children: bi(S),
                  }),
            }),
            !(U && n.liveProfile && n.liveProfile.id === o) &&
              (0, pe.jsx)("span", {
                className: "bn-profile-more",
                children: (0, pe.jsx)(ia, {
                  target: { type: "profile", id: U ? o : null, label: S },
                }),
              }),
            (0, pe.jsxs)("h1", {
              className: "bn-profile-name",
              children: [
                S,
                " ",
                U
                  ? a && a.is_verified
                  : V.verified
                    ? (0, pe.jsx)(dn, { size: 17 })
                    : null,
              ],
            }),
            (0, pe.jsx)("p", {
              className: "bn-meta",
              children: U
                ? (a && a.role ? r(a.role) : "") +
                  (a && a.city ? " \xB7 " + a.city : "")
                : r(V.role) + (V.location ? " \xB7 " + r(V.location) : ""),
            }),
            (U ? a && a.specialty : V.specialty)
              ? (0, pe.jsx)("p", {
                  className: "bn-profile-specialty",
                  children: U ? a && a.specialty : r(V.specialty),
                })
              : null,
            (() => {
              let H = U ? a && a.bio : V.bio ? r(V.bio) : "";
              return !H || !/[\p{L}\p{N}]/u.test(H)
                ? null
                : (0, pe.jsx)("p", {
                    className: "bn-profile-bio",
                    children: H,
                  });
            })(),
            (0, pe.jsxs)("div", {
              className: "bn-profile-meta-row",
              children: [
                (0, pe.jsxs)("button", {
                  type: "button",
                  className: "bn-stars bn-stars-btn",
                  "aria-label": i("addReview"),
                  onClick: () => k(!0),
                  children: [
                    [1, 2, 3, 4, 5].map((H) =>
                      (0, pe.jsx)(
                        "span",
                        {
                          className:
                            "bn-star-i" + (H <= Math.round(fe) ? " is-on" : ""),
                          children: "\u2605",
                        },
                        H,
                      ),
                    ),
                    (0, pe.jsx)("span", {
                      className: "bn-rating-num",
                      children: de
                        ? fe.toFixed(1) +
                          " \xB7 " +
                          (de === 1
                            ? i("reviewCountOne")
                            : i("reviewCount").replace("{n}", String(de)))
                        : i("noRating"),
                    }),
                  ],
                }),
                U && a && a.phone
                  ? (0, pe.jsx)("a", {
                      className: "bn-phone-link",
                      href: "tel:" + a.phone.replace(/\s+/g, ""),
                      children: a.phone,
                    })
                  : null,
                !U && V.rate
                  ? (0, pe.jsx)("span", {
                      className: "bn-phone-link",
                      children: r(V.rate),
                    })
                  : null,
              ],
            }),
            (0, pe.jsxs)("div", {
              className: "bn-stats",
              children: [
                (0, pe.jsxs)("div", {
                  className: "bn-stat",
                  children: [(0, pe.jsx)("span", { children: i("followers") })],
                }),
                (0, pe.jsxs)("div", {
                  className: "bn-stat",
                  children: [
                    (0, pe.jsx)("b", {
                      children: U ? (a && a.completed_jobs) || 0 : V.jobs,
                    }),
                    (0, pe.jsx)("span", { children: i("jobs") }),
                  ],
                }),
                (0, pe.jsxs)("div", {
                  className: "bn-stat",
                  children: [
                    (0, pe.jsx)("b", { children: w.length }),
                    (0, pe.jsx)("span", { children: i("listings") }),
                  ],
                }),
              ],
            }),
            !(U && n.liveProfile && n.liveProfile.id === o) &&
              (0, pe.jsxs)("div", {
                className: "bn-profile-actions",
                children: [
                  (0, pe.jsx)("button", {
                    type: "button",
                    className: "bn-primary-btn" + (q ? " is-following" : ""),
                    onClick: J,
                    disabled: K,
                    children: i(q ? "following" : "follow"),
                  }),
                  (0, pe.jsx)("button", {
                    type: "button",
                    className: "bn-mini-btn",
                    onClick: B,
                    disabled: K,
                    children: i("message"),
                  }),
                  (0, pe.jsx)("button", {
                    type: "button",
                    className: "bn-mini-btn",
                    onClick: () => p(!0),
                    children: i("call"),
                  }),
                ],
              }),
            U &&
              n.liveProfile &&
              n.liveProfile.id === o &&
              (0, pe.jsx)("p", {
                className: "bn-sample-note",
                children: i("thisIsYou"),
              }),
            j && (0, pe.jsx)("p", { className: "bn-warn-box", children: j }),
          ],
        }),
        (0, pe.jsx)(Zq, {
          profileId: U ? o : "demo:" + V.name.en,
          name: S,
          isLive: U,
          rows: re,
          avg: fe,
          count: de,
          open: A,
          onOpenChange: k,
          onSaved: (H) => {
            U ? Y() : H && M(H);
          },
        }),
        w.filter((H) => H.photo).length > 0 &&
          (0, pe.jsxs)("div", {
            className: "bn-section",
            children: [
              (0, pe.jsx)("h2", {
                className: "bn-section-title",
                children: i("myPhotos"),
              }),
              (0, pe.jsx)("div", {
                className: "bn-photo-grid",
                children: w
                  .filter((H) => H.photo)
                  .slice(0, 9)
                  .map((H) =>
                    (0, pe.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "bn-photo-cell",
                        onClick: () => s(H.id),
                        "aria-label": r(H.title),
                        children: (0, pe.jsx)("img", {
                          src: H.photo,
                          alt: "",
                          loading: "lazy",
                          decoding: "async",
                        }),
                      },
                      H.id,
                    ),
                  ),
              }),
            ],
          }),
        (() => {
          let _v = w.filter(
              (H) => H.photo && /\\.(mp4|webm|mov|m4v)(\\?|$)/i.test(H.photo),
            ),
            _p = w.filter(
              (H) => !H.photo || !/\\.(mp4|webm|mov|m4v)(\\?|$)/i.test(H.photo),
            );
          return (0, pe.jsxs)(pe.Fragment, {
            children: [
              _v.length > 0 &&
                (0, pe.jsxs)("div", {
                  className: "bn-section",
                  children: [
                    (0, pe.jsx)("h2", {
                      className: "bn-section-title",
                      children: i("reels"),
                    }),
                    (0, pe.jsx)("div", {
                      className: "bn-reel-strip",
                      children: _v
                        .slice(0, 10)
                        .map((H) =>
                          (0, pe.jsxs)(
                            "button",
                            {
                              type: "button",
                              className: "bn-reel-thumb",
                              onClick: () => s(H.id),
                              "aria-label": r(H.title),
                              children: [
                                (0, pe.jsx)("video", {
                                  src: H.photo,
                                  muted: !0,
                                  playsInline: !0,
                                  preload: "metadata",
                                }),
                                (0, pe.jsx)("span", {
                                  className: "bn-reel-badge",
                                  children: (0, pe.jsx)(f, {
                                    name: "play",
                                    size: 13,
                                  }),
                                }),
                              ],
                            },
                            H.id,
                          ),
                        ),
                    }),
                  ],
                }),
              _p.length > 0 &&
                (0, pe.jsxs)("div", {
                  className: "bn-section",
                  children: [
                    (0, pe.jsx)("h2", {
                      className: "bn-section-title",
                      children: i("listings"),
                    }),
                    (0, pe.jsx)("ul", {
                      className: "bn-seller-list",
                      children: _p.map((H) =>
                        (0, pe.jsx)(
                          "li",
                          {
                            children: (0, pe.jsxs)("button", {
                              type: "button",
                              className: "bn-seller-row",
                              onClick: () => s(H.id),
                              children: [
                                H.photo
                                  ? (0, pe.jsx)("img", {
                                      className: "bn-seller-thumb",
                                      src: H.photo,
                                      alt: "",
                                      loading: "lazy",
                                      decoding: "async",
                                    })
                                  : (0, pe.jsx)("span", {
                                      className: "bn-seller-thumb is-empty",
                                    }),
                                (0, pe.jsxs)("span", {
                                  className: "bn-seller-body",
                                  children: [
                                    (0, pe.jsx)("b", { children: r(H.title) }),
                                    (0, pe.jsx)("span", {
                                      className: "bn-seller-price",
                                      children: r(H.price),
                                    }),
                                    (0, pe.jsx)("span", {
                                      className: "bn-seller-loc",
                                      children: r(H.location),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          H.id,
                        ),
                      ),
                    }),
                  ],
                }),
            ],
          });
        })(),
        u &&
          (0, vq.createPortal)(
            (0, pe.jsxs)("div", {
              className: "bn-call",
              role: "dialog",
              "aria-modal": "true",
              children: [
                (0, pe.jsxs)("div", {
                  className: "bn-call-who",
                  children: [
                    (0, pe.jsx)("span", {
                      className: "bn-profile-avatar is-big",
                      children: N
                        ? (0, pe.jsx)("img", { src: N, alt: "" })
                        : (0, pe.jsx)("span", {
                            className: "bn-profile-initials",
                            children: bi(S),
                          }),
                    }),
                    (0, pe.jsx)("div", {
                      className: "bn-call-name",
                      children: S,
                    }),
                    (0, pe.jsx)("div", {
                      className: "bn-call-state",
                      children: i("calling"),
                    }),
                  ],
                }),
                (0, pe.jsx)("p", {
                  className: "bn-call-note",
                  children: i("callSample"),
                }),
                (0, pe.jsx)("div", {
                  className: "bn-call-actions",
                  children: (0, pe.jsx)("button", {
                    type: "button",
                    className: "bn-call-btn",
                    onClick: () => p(!1),
                    children: i("endCall"),
                  }),
                }),
              ],
            }),
            document.body,
          ),
      ],
    });
  }
  function Mq(e) {
    let n = new Uint8Array(e),
      i = "";
    for (let r = 0; r < n.length; r++) i += String.fromCharCode(n[r]);
    return btoa(i);
  }
  function Uf(e) {
    let n = atob(e),
      i = new Uint8Array(n.length);
    for (let r = 0; r < n.length; r++) i[r] = n.charCodeAt(r);
    return i;
  }
  async function Nq(e, n, i) {
    let r = new TextEncoder(),
      t = await crypto.subtle.importKey("raw", r.encode(e), "PBKDF2", !1, [
        "deriveBits",
      ]),
      s = await crypto.subtle.deriveBits(
        { name: "PBKDF2", salt: n, iterations: i, hash: "SHA-256" },
        t,
        32 * 8,
      );
    return Mq(s);
  }
  async function Lq(e) {
    let n = crypto.getRandomValues(new Uint8Array(16)),
      i = await Nq(e, n, 12e4);
    return "pbkdf2$120000$" + Mq(n.buffer) + "$" + i;
  }
  function af(e) {
    if (!e) return null;
    let n = e.split("$");
    if (n.length !== 4 || n[0] !== "pbkdf2") return null;
    let i = Number(n[1]);
    return !i || !n[2] || !n[3] ? null : { iter: i, salt: n[2], hash: n[3] };
  }
  async function Zl(e, n) {
    let i = af(n);
    if (!i) return !1;
    let r = await Nq(e, Uf(i.salt), i.iter);
    if (r.length !== i.hash.length) return !1;
    let t = 0;
    for (let s = 0; s < r.length; s++)
      t |= r.charCodeAt(s) ^ i.hash.charCodeAt(s);
    return t === 0;
  }
  var zl = "arx.pin.record";
  function Bq() {
    try {
      return localStorage.getItem(zl);
    } catch {
      return null;
    }
  }
  function vl(e) {
    try {
      e ? localStorage.setItem(zl, e) : localStorage.removeItem(zl);
    } catch {}
  }
  var gn = ee(Ze());
  var ne = ee(Ie()),
    cf = [
      { key: "google", label: "withGoogle", icon: "grid" },
      { key: "email", label: "withEmail", icon: "send" },
      { key: "phone", label: "withPhone", icon: "chat" },
    ],
    Ra = [
      { label: "idStep", icon: "shield" },
      { label: "selfieStep", icon: "camera" },
      { label: "photoStep", icon: "user" },
    ],
    Cq = 8,
    uf = Cq + 1;
  function _q({ onDone: e, onBack: n }) {
    let i = (0, gn.useContext)(qe),
      { t: r, tr: t, profilePhoto: s } = i,
      [o, U] = (0, gn.useState)(0),
      [a, c] = (0, gn.useState)("google"),
      [T, b] = (0, gn.useState)(""),
      [q, F] = (0, gn.useState)(""),
      [Q, y] = (0, gn.useState)([null, null, null]),
      [K, d] = (0, gn.useState)([null, null, null]),
      [u, p] = (0, gn.useState)(null),
      A = (0, gn.useRef)(null),
      k = (0, gn.useRef)(0),
      I = (0, gn.useRef)(null),
      R =
        q.trim() ||
        (a === "google"
          ? "Google"
          : r(a === "email" ? "emailLabel" : "phoneLabel"));
    function h(Z) {
      if (!Z) return;
      let w = k.current,
        Y = [...Q];
      ((Y[w] = Z.name), y(Y));
      let re = [...K];
      try {
        re[w] = URL.createObjectURL(Z);
      } catch {
        re[w] = null;
      }
      (d(re), w === 2 && (I.current = Z));
    }
    async function M() {
      let Z = I.current;
      if (!Z) return;
      let w = await ua(Z);
      w && p(w);
    }
    function j() {
      if (o === 0) {
        n();
        return;
      }
      U((Z) => Math.max(0, Z - 1));
    }
    let E = Math.round((o / Cq) * 100),
      V = o - 5;
    return (0, ne.jsxs)("div", {
      className: "bn-screen bn-onboard",
      children: [
        (0, ne.jsxs)("div", {
          className: "ob-top",
          children: [
            (0, ne.jsx)("button", {
              type: "button",
              className: "bn-icon-btn bn-flip",
              onClick: j,
              "aria-label": r("back"),
              children: (0, ne.jsx)(f, { name: "back", size: 20 }),
            }),
            (0, ne.jsx)("span", {
              className: "ob-progress",
              "aria-hidden": "true",
              children: (0, ne.jsx)("span", {
                className: "ob-progress-fill",
                style: { transform: "scaleX(" + Math.min(1, E / 100) + ")" },
              }),
            }),
            (0, ne.jsxs)("span", {
              className: "ob-count",
              children: [o + 1, "/", uf],
            }),
          ],
        }),
        (0, ne.jsxs)(
          "div",
          {
            className: "ob-stage",
            children: [
              o === 0 &&
                (0, ne.jsxs)("div", {
                  className: "ob-hero",
                  children: [
                    (0, ne.jsx)(gs, { size: 92, className: "ob-mark" }),
                    (0, ne.jsx)("h1", {
                      className: "ob-word",
                      children: t(kn.appName),
                    }),
                    (0, ne.jsx)("p", {
                      className: "ob-lead",
                      children: r("obWelcomeTitle"),
                    }),
                    (0, ne.jsx)("p", {
                      className: "ob-body-text",
                      children: r("obWelcomeBody"),
                    }),
                    (0, ne.jsx)("div", { className: "ob-spacer" }),
                    (0, ne.jsx)("button", {
                      type: "button",
                      className: "bn-primary-btn bn-shimmer",
                      onClick: () => U(1),
                      children: r("obStart"),
                    }),
                    (0, ne.jsx)("p", {
                      className: "ob-fine",
                      children: r("demoBanner"),
                    }),
                  ],
                }),
              o === 1 &&
                (0, ne.jsxs)("div", {
                  className: "ob-page",
                  children: [
                    (0, ne.jsx)("h2", {
                      className: "ob-title",
                      children: r("obMethodTitle"),
                    }),
                    (0, ne.jsx)("p", {
                      className: "ob-note",
                      children: r("obMethodNote"),
                    }),
                    (0, ne.jsx)("div", {
                      className: "ob-methods",
                      children: cf.map((Z) =>
                        (0, ne.jsxs)(
                          "button",
                          {
                            type: "button",
                            className:
                              "ob-method" + (a === Z.key ? " is-on" : ""),
                            onClick: () => {
                              (c(Z.key), U(2));
                            },
                            children: [
                              (0, ne.jsx)("span", {
                                className: "ob-method-icon",
                                children: (0, ne.jsx)(f, {
                                  name: Z.icon,
                                  size: 19,
                                }),
                              }),
                              (0, ne.jsx)("span", {
                                className: "ob-method-label",
                                children: r(Z.label),
                              }),
                              (0, ne.jsx)(f, {
                                name: "chevron",
                                size: 15,
                                className: "bn-flip",
                              }),
                            ],
                          },
                          Z.key,
                        ),
                      ),
                    }),
                  ],
                }),
              o === 2 &&
                (0, ne.jsxs)("div", {
                  className: "ob-page",
                  children: [
                    (0, ne.jsx)("h2", {
                      className: "ob-title",
                      children: r("obNameTitle"),
                    }),
                    (0, ne.jsx)("p", {
                      className: "ob-note",
                      children: r("obNameNote"),
                    }),
                    (0, ne.jsx)("input", {
                      className: "ob-input",
                      value: T,
                      onChange: (Z) => b(Z.target.value),
                      placeholder: "\u0627\u0633\u0645\u0643",
                      "aria-label": r("nameLabel"),
                      autoFocus: !0,
                    }),
                    (0, ne.jsx)("div", { className: "ob-spacer" }),
                    (0, ne.jsx)("button", {
                      type: "button",
                      className: "bn-primary-btn bn-shimmer",
                      disabled: T.trim().length < 2,
                      onClick: () => U(3),
                      children: r("continue"),
                    }),
                  ],
                }),
              o === 3 &&
                (0, ne.jsxs)("div", {
                  className: "ob-page",
                  children: [
                    (0, ne.jsx)("h2", {
                      className: "ob-title",
                      children: r("obContactTitle"),
                    }),
                    (0, ne.jsx)("p", {
                      className: "ob-note",
                      children: r("obContactNote"),
                    }),
                    (0, ne.jsx)("input", {
                      className: "ob-input",
                      value: q,
                      onChange: (Z) => F(Z.target.value),
                      placeholder:
                        a === "phone" ? "+20 10 2345 6789" : "name@email.com",
                      inputMode: a === "phone" ? "tel" : "email",
                      "aria-label": r(
                        a === "phone" ? "phoneLabel" : "emailLabel",
                      ),
                      autoFocus: !0,
                    }),
                    (0, ne.jsx)("div", { className: "ob-spacer" }),
                    (0, ne.jsx)("button", {
                      type: "button",
                      className: "bn-primary-btn bn-shimmer",
                      onClick: () => U(4),
                      children: r("continue"),
                    }),
                  ],
                }),
              o === 4 &&
                (0, ne.jsxs)("div", {
                  className: "ob-page",
                  children: [
                    (0, ne.jsx)("span", {
                      className: "ob-badge-hero",
                      children: (0, ne.jsx)(dn, { size: 40 }),
                    }),
                    (0, ne.jsx)("h2", {
                      className: "ob-title",
                      children: r("obVerifyTitle"),
                    }),
                    (0, ne.jsx)("p", {
                      className: "ob-note",
                      children: r("obVerifyBody"),
                    }),
                    (0, ne.jsx)("ul", {
                      className: "ob-checks",
                      children: Ra.map((Z, w) =>
                        (0, ne.jsxs)(
                          "li",
                          {
                            className: "ob-check",
                            children: [
                              (0, ne.jsx)("span", {
                                className: "ob-check-icon",
                                children: (0, ne.jsx)(f, {
                                  name: Z.icon,
                                  size: 17,
                                }),
                              }),
                              (0, ne.jsx)("span", {
                                className: "ob-check-text",
                                children: r(Z.label),
                              }),
                              (0, ne.jsx)("span", {
                                className: "ob-check-num",
                                children: w + 1,
                              }),
                            ],
                          },
                          Z.label,
                        ),
                      ),
                    }),
                    (0, ne.jsx)("div", { className: "ob-spacer" }),
                    (0, ne.jsx)("button", {
                      type: "button",
                      className: "bn-primary-btn bn-shimmer",
                      onClick: () => {
                        ((k.current = 0), U(5));
                      },
                      children: r("obVerifyStart"),
                    }),
                    (0, ne.jsx)("button", {
                      type: "button",
                      className: "ob-skip",
                      onClick: () => e(T.trim() || "Arx member", R, null, !1),
                      children: r("obSkip"),
                    }),
                  ],
                }),
              o >= 5 &&
                o <= 7 &&
                (0, ne.jsxs)("div", {
                  className: "ob-page",
                  children: [
                    (0, ne.jsx)("h2", {
                      className: "ob-title",
                      children: r(Ra[V].label),
                    }),
                    (0, ne.jsx)("p", {
                      className: "ob-note",
                      children: r("obSimulated"),
                    }),
                    (0, ne.jsxs)("button", {
                      type: "button",
                      className: "ob-drop" + (K[V] ? " is-set" : ""),
                      onClick: () => {
                        ((k.current = V), A.current?.click());
                      },
                      children: [
                        K[V]
                          ? (0, ne.jsx)("img", {
                              className: "ob-drop-img",
                              src: K[V],
                              alt: "",
                            })
                          : (0, ne.jsx)("span", {
                              className: "ob-drop-icon",
                              children: (0, ne.jsx)(f, {
                                name: Ra[V].icon,
                                size: 28,
                              }),
                            }),
                        (0, ne.jsx)("span", {
                          className: "ob-drop-label",
                          children: K[V]
                            ? Q[V]
                            : r(V === 1 ? "takePhoto" : "uploadPhoto"),
                        }),
                      ],
                    }),
                    (0, ne.jsx)("div", {
                      className: "ob-dots",
                      "aria-hidden": "true",
                      children: Ra.map((Z, w) =>
                        (0, ne.jsx)(
                          "span",
                          {
                            className:
                              "ob-dot" +
                              (w === V ? " is-on" : "") +
                              (Q[w] ? " is-done" : ""),
                          },
                          Z.label,
                        ),
                      ),
                    }),
                    (0, ne.jsx)("div", { className: "ob-spacer" }),
                    (0, ne.jsx)("button", {
                      type: "button",
                      className: "bn-primary-btn bn-shimmer",
                      disabled: !Q[V],
                      onClick: () => {
                        V < 2 ? ((k.current = V + 1), U(o + 1)) : (U(8), M());
                      },
                      children: V < 2 ? r("continue") : r("finish"),
                    }),
                  ],
                }),
              o === 8 &&
                (0, ne.jsxs)("div", {
                  className: "ob-page ob-done",
                  children: [
                    (0, ne.jsx)("span", {
                      className: "ob-done-ring",
                      children: u
                        ? (0, ne.jsx)("img", {
                            className: "ob-done-photo",
                            src: u,
                            alt: "",
                          })
                        : (0, ne.jsx)(gs, { size: 54 }),
                    }),
                    (0, ne.jsx)("h2", {
                      className: "ob-title",
                      children: r("obDoneTitle"),
                    }),
                    (0, ne.jsx)("p", {
                      className: "ob-note",
                      children: r("obDoneBody"),
                    }),
                    (0, ne.jsxs)("p", {
                      className: "ob-done-name",
                      children: [T.trim(), " ", (0, ne.jsx)(dn, { size: 16 })],
                    }),
                    (0, ne.jsx)("div", { className: "ob-spacer" }),
                    (0, ne.jsx)("button", {
                      type: "button",
                      className: "bn-primary-btn bn-shimmer",
                      onClick: () => e(T.trim() || "Arx member", R, u, !0),
                      children: r("obEnter"),
                    }),
                  ],
                }),
            ],
          },
          o,
        ),
        (0, ne.jsx)("input", {
          ref: A,
          type: "file",
          accept: "image/*",
          className: "bn-file",
          "aria-label": r("photoStep"),
          onChange: (Z) => {
            (h(Z.target.files?.[0]), (Z.currentTarget.value = ""));
          },
        }),
      ],
    });
  }
  var Ai = ee(Ze());
  var x = ee(Ie());
  function eI() {
    let e = (0, Ai.useContext)(qe),
      {
        t: n,
        tr: i,
        posts: r,
        removed: t,
        toggleRemovePost: s,
        users: o,
        setUserStatus: U,
        reports: a,
        dismissReport: c,
        adminUnlocked: T,
        unlockAdmin: b,
        lockAdmin: q,
        go: F,
        mode: Q,
        isAdmin: y,
        liveProfile: K,
        liveAdminListings: d,
        liveAdminUsers: u,
        liveAdminKyc: p,
        loadAdminLive: A,
        reloadLive: k,
        setFlash: I,
      } = e,
      R = Q === "live",
      [h, M] = (0, Ai.useState)("overview"),
      [j, E] = (0, Ai.useState)(""),
      [V, Z] = (0, Ai.useState)(!1),
      [w, Y] = (0, Ai.useState)(!1),
      [re, de] = (0, Ai.useState)({}),
      [fe, S] = (0, Ai.useState)("");
    (0, Ai.useEffect)(() => {
      R && y && A();
    }, [R, y, A]);
    async function N(P) {
      (Y(!0), S(""));
      try {
        (await P(), await A(), await k());
      } catch (O) {
        S(le(O));
      }
      Y(!1);
    }
    if (R && !y)
      return (0, x.jsxs)("div", {
        className: "bn-screen bn-admin",
        children: [
          (0, x.jsxs)("div", {
            className: "bn-screen-head",
            children: [
              (0, x.jsx)("button", {
                type: "button",
                className: "bn-icon-btn bn-flip",
                onClick: () => F("profile"),
                "aria-label": n("back"),
                children: (0, x.jsx)(f, { name: "back", size: 20 }),
              }),
              (0, x.jsx)("h1", {
                className: "bn-screen-title",
                children: n("admin"),
              }),
            ],
          }),
          (0, x.jsxs)("div", {
            className: "ad-gate",
            children: [
              (0, x.jsx)("span", {
                className: "ad-gate-icon",
                children: (0, x.jsx)(f, { name: "shield", size: 30 }),
              }),
              (0, x.jsx)("h2", {
                className: "ad-gate-title",
                children: n("liveNotAdmin"),
              }),
              (0, x.jsx)("p", {
                className: "ob-note",
                children: n("liveNotAdminBody"),
              }),
              (0, x.jsx)("p", {
                className: "ob-fine",
                children: (K && (K.display_name || K.handle)) || "",
              }),
            ],
          }),
        ],
      });
    if (!R && !T)
      return (0, x.jsxs)("div", {
        className: "bn-screen bn-admin",
        children: [
          (0, x.jsxs)("div", {
            className: "bn-screen-head",
            children: [
              (0, x.jsx)("button", {
                type: "button",
                className: "bn-icon-btn bn-flip",
                onClick: () => F("profile"),
                "aria-label": n("back"),
                children: (0, x.jsx)(f, { name: "back", size: 20 }),
              }),
              (0, x.jsx)("h1", {
                className: "bn-screen-title",
                children: n("admin"),
              }),
            ],
          }),
          (0, x.jsxs)("div", {
            className: "ad-gate",
            children: [
              (0, x.jsx)("span", {
                className: "ad-gate-icon",
                children: (0, x.jsx)(f, { name: "shield", size: 30 }),
              }),
              (0, x.jsx)("h2", {
                className: "ad-gate-title",
                children: n("adminPassTitle"),
              }),
              (0, x.jsx)("input", {
                className: "ob-input ad-pass",
                type: "password",
                value: j,
                onChange: (P) => {
                  (E(P.target.value), Z(!1));
                },
                onKeyDown: (P) => {
                  P.key === "Enter" && (b(j) || Z(!0));
                },
                "aria-label": n("adminPassTitle"),
                inputMode: "numeric",
                autoFocus: !0,
              }),
              V &&
                (0, x.jsx)("p", {
                  className: "ad-error",
                  children: n("adminWrong"),
                }),
              (0, x.jsx)("button", {
                type: "button",
                className: "bn-primary-btn",
                onClick: () => {
                  b(j) || Z(!0);
                },
                children: n("adminEnter"),
              }),
              (0, x.jsx)("p", {
                className: "ob-fine",
                children: n("adminPassHint"),
              }),
            ],
          }),
        ],
      });
    let ce = d,
      J = R ? u.length : o.length,
      B = R
        ? u.filter((P) => P.status === "verified").length
        : o.filter((P) => P.status === "verified").length,
      H = R
        ? ce.filter((P) => !P.is_hidden).length
        : r.filter((P) => !t[P.id]).length,
      ie = R ? p.filter((P) => P.status === "pending").length : 0,
      me = R
        ? ["overview", "users", "listings", "reports", "kyc"]
        : ["overview", "users", "listings", "reports"];
    return (0, x.jsxs)("div", {
      className: "bn-screen bn-admin",
      children: [
        (0, x.jsxs)("div", {
          className: "bn-screen-head",
          children: [
            (0, x.jsx)("button", {
              type: "button",
              className: "bn-icon-btn bn-flip",
              onClick: () => F("profile"),
              "aria-label": n("back"),
              children: (0, x.jsx)(f, { name: "back", size: 20 }),
            }),
            (0, x.jsx)("h1", {
              className: "bn-screen-title",
              children: n("admin"),
            }),
            (0, x.jsx)("button", {
              type: "button",
              className: "ad-lock",
              onClick: () => {
                R ? F("profile") : q();
              },
              children: n(R ? "close" : "adminLock"),
            }),
          ],
        }),
        (0, x.jsx)("div", {
          className: "ad-tabs",
          role: "tablist",
          children: me.map((P) =>
            (0, x.jsx)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": h === P,
                className: "bn-pill" + (h === P ? " is-active" : ""),
                onClick: () => M(P),
                children: n("admin" + P.charAt(0).toUpperCase() + P.slice(1)),
              },
              P,
            ),
          ),
        }),
        fe && (0, x.jsx)("p", { className: "bn-error", children: fe }),
        h === "overview" &&
          (0, x.jsxs)("div", {
            className: "ad-overview",
            children: [
              (0, x.jsxs)("div", {
                className: "ad-stats",
                children: [
                  (0, x.jsxs)("div", {
                    className: "ad-stat",
                    children: [
                      (0, x.jsx)("b", { children: J }),
                      (0, x.jsx)("span", { children: n("statUsers") }),
                    ],
                  }),
                  (0, x.jsxs)("div", {
                    className: "ad-stat",
                    children: [
                      (0, x.jsx)("b", { children: B }),
                      (0, x.jsx)("span", { children: n("statVerified") }),
                    ],
                  }),
                  (0, x.jsxs)("div", {
                    className: "ad-stat",
                    children: [
                      (0, x.jsx)("b", { children: H }),
                      (0, x.jsx)("span", { children: n("statListings") }),
                    ],
                  }),
                  (0, x.jsxs)("div", {
                    className: "ad-stat",
                    children: [
                      (0, x.jsx)("b", { children: R ? ie : a.length }),
                      (0, x.jsx)("span", {
                        children: n(R ? "adminKyc" : "statReports"),
                      }),
                    ],
                  }),
                ],
              }),
              R &&
                (0, x.jsx)("p", {
                  className: "bn-note",
                  children: n("liveAdminNote"),
                }),
              (0, x.jsxs)("div", {
                className: "ad-card",
                children: [
                  (0, x.jsx)("p", {
                    className: "ad-card-title",
                    children: n("adminUsers"),
                  }),
                  (0, x.jsxs)("p", {
                    className: "ad-card-line",
                    children: [B, " / ", J, " ", n("verifiedPro")],
                  }),
                  (0, x.jsx)("button", {
                    type: "button",
                    className: "bn-mini-btn",
                    onClick: () => M("users"),
                    children: n("viewAll"),
                  }),
                ],
              }),
              (0, x.jsxs)("div", {
                className: "ad-card",
                children: [
                  (0, x.jsx)("p", {
                    className: "ad-card-title",
                    children: n("adminListings"),
                  }),
                  (0, x.jsxs)("p", {
                    className: "ad-card-line",
                    children: [
                      R ? ce.length - H : r.length - H,
                      " ",
                      n("stRemoved"),
                    ],
                  }),
                  (0, x.jsx)("button", {
                    type: "button",
                    className: "bn-mini-btn",
                    onClick: () => M("listings"),
                    children: n("viewAll"),
                  }),
                ],
              }),
              !R &&
                (0, x.jsx)("p", {
                  className: "bn-note",
                  children: n("adminAbout"),
                }),
            ],
          }),
        h === "users" &&
          (0, x.jsx)("ul", {
            className: "ad-list",
            children: (R ? u : o).map((P) =>
              (0, x.jsxs)(
                "li",
                {
                  className: "ad-row",
                  children: [
                    (0, x.jsx)("span", {
                      className: "ad-avatar",
                      style: { background: P.tint },
                      children: P.photo
                        ? (0, x.jsx)("img", { src: P.photo, alt: "" })
                        : i(P.initials),
                    }),
                    (0, x.jsxs)("span", {
                      className: "ad-row-body",
                      children: [
                        (0, x.jsx)("span", {
                          className: "ad-row-name",
                          children: i(P.name),
                        }),
                        (0, x.jsx)("span", {
                          className: "ad-row-meta",
                          children: i(P.role),
                        }),
                      ],
                    }),
                    (0, x.jsx)("span", {
                      className:
                        "ad-chip" +
                        (P.status === "verified"
                          ? " is-ok"
                          : P.status === "pending"
                            ? " is-warn"
                            : " is-bad"),
                      children: n(
                        P.status === "verified"
                          ? "verifiedPro"
                          : P.status === "pending"
                            ? "stPending"
                            : "stRejected",
                      ),
                    }),
                    !R &&
                      (0, x.jsxs)("span", {
                        className: "ad-actions",
                        children: [
                          (0, x.jsx)("button", {
                            type: "button",
                            className: "bn-mini-btn",
                            onClick: () => U(P.id, "verified"),
                            children: n("adminApprove"),
                          }),
                          (0, x.jsx)("button", {
                            type: "button",
                            className: "bn-mini-btn is-quiet",
                            onClick: () => U(P.id, "rejected"),
                            children: n("adminReject"),
                          }),
                        ],
                      }),
                    R &&
                      P.status !== "verified" &&
                      (0, x.jsx)("span", {
                        className: "ad-actions",
                        children: (0, x.jsx)("span", {
                          className: "bn-note",
                          children: n("adminKyc"),
                        }),
                      }),
                  ],
                },
                P.id,
              ),
            ),
          }),
        h === "listings" &&
          (0, x.jsx)("ul", {
            className: "ad-list",
            children: R
              ? ce.map((P) =>
                  (0, x.jsxs)(
                    "li",
                    {
                      className: "ad-row" + (P.is_hidden ? " is-off" : ""),
                      children: [
                        P.photos && P.photos[0]
                          ? (0, x.jsx)("img", {
                              className: "ad-thumb",
                              src: Vi(P.photos[0]),
                              alt: "",
                            })
                          : (0, x.jsx)("span", { className: "ad-thumb" }),
                        (0, x.jsxs)("span", {
                          className: "ad-row-body",
                          children: [
                            (0, x.jsxs)("span", {
                              className: "ad-row-name",
                              children: [
                                P.currency || "EGP",
                                " ",
                                Number(P.price || 0).toLocaleString("en-US"),
                              ],
                            }),
                            (0, x.jsx)("span", {
                              className: "ad-row-meta",
                              children: P.title,
                            }),
                            (0, x.jsx)("span", {
                              className: "ad-row-tags",
                              children:
                                P.is_hidden &&
                                (0, x.jsx)("span", {
                                  className: "ad-chip is-bad",
                                  children: n("stRemoved"),
                                }),
                            }),
                          ],
                        }),
                        (0, x.jsxs)("span", {
                          className: "ad-actions",
                          children: [
                            (0, x.jsx)("button", {
                              type: "button",
                              className: "bn-mini-btn is-quiet",
                              disabled: w,
                              onClick: () => N(() => x$(P.id, !P.is_hidden)),
                              children: P.is_hidden
                                ? n("adminRestore")
                                : n("adminRemove"),
                            }),
                            (0, x.jsx)("button", {
                              type: "button",
                              className: "bn-mini-btn is-quiet",
                              disabled: w,
                              onClick: () => N(() => J$(P.id)),
                              children: n("adminDelete"),
                            }),
                          ],
                        }),
                      ],
                    },
                    P.id,
                  ),
                )
              : r.map((P) =>
                  (0, x.jsxs)(
                    "li",
                    {
                      className: "ad-row" + (t[P.id] ? " is-off" : ""),
                      children: [
                        (0, x.jsx)("img", {
                          className: "ad-thumb",
                          src: P.photo,
                          alt: "",
                        }),
                        (0, x.jsxs)("span", {
                          className: "ad-row-body",
                          children: [
                            (0, x.jsx)("span", {
                              className: "ad-row-name",
                              children: i(P.price),
                            }),
                            (0, x.jsx)("span", {
                              className: "ad-row-meta",
                              children: i(P.title),
                            }),
                            (0, x.jsx)("span", {
                              className: "ad-row-tags",
                              children:
                                t[P.id] &&
                                (0, x.jsx)("span", {
                                  className: "ad-chip is-bad",
                                  children: n("stRemoved"),
                                }),
                            }),
                          ],
                        }),
                        (0, x.jsx)("span", {
                          className: "ad-actions",
                          children: (0, x.jsx)("button", {
                            type: "button",
                            className: "bn-mini-btn is-quiet",
                            onClick: () => s(P.id),
                            children: t[P.id]
                              ? n("adminRestore")
                              : n("adminRemove"),
                          }),
                        }),
                      ],
                    },
                    P.id,
                  ),
                ),
          }),
        h === "kyc" &&
          R &&
          (0, x.jsxs)("div", {
            className: "ad-overview",
            children: [
              p.length === 0 &&
                (0, x.jsx)("p", {
                  className: "bn-empty",
                  children: n("adminNoReports"),
                }),
              (0, x.jsx)("ul", {
                className: "ad-list",
                children: p.map((P) =>
                  (0, x.jsxs)(
                    "li",
                    {
                      className: "ad-row",
                      children: [
                        (0, x.jsx)("span", {
                          className: "ad-report-icon",
                          children: (0, x.jsx)(f, { name: "shield", size: 17 }),
                        }),
                        (0, x.jsxs)("span", {
                          className: "ad-row-body",
                          children: [
                            (0, x.jsx)("span", {
                              className: "ad-row-name",
                              children:
                                (P.profile &&
                                  (P.profile.display_name ||
                                    P.profile.handle)) ||
                                P.user_id,
                            }),
                            (0, x.jsxs)("span", {
                              className: "ad-row-meta",
                              children: [
                                P.doc_type,
                                " \xB7 ",
                                Ci(P.submitted_at || new Date().toISOString())
                                  .en,
                              ],
                            }),
                            (0, x.jsxs)("span", {
                              className: "ad-row-tags",
                              children: [
                                (0, x.jsx)("span", {
                                  className:
                                    "ad-chip" +
                                    (P.status === "approved"
                                      ? " is-ok"
                                      : P.status === "rejected"
                                        ? " is-bad"
                                        : " is-warn"),
                                  children: P.status,
                                }),
                                P.reviewer_note &&
                                  (0, x.jsx)("span", {
                                    className: "ad-row-meta",
                                    children: P.reviewer_note,
                                  }),
                              ],
                            }),
                            (0, x.jsx)("input", {
                              className: "bn-input ad-note",
                              placeholder: n("adminNote"),
                              value: re[P.id] || "",
                              onChange: (O) =>
                                de((We) => ({ ...We, [P.id]: O.target.value })),
                            }),
                          ],
                        }),
                        (0, x.jsxs)("span", {
                          className: "ad-actions",
                          children: [
                            (0, x.jsx)("button", {
                              type: "button",
                              className: "bn-mini-btn",
                              disabled: w,
                              onClick: () =>
                                N(() => bl(P.id, "approved", re[P.id] || "")),
                              children: n("adminApprove"),
                            }),
                            (0, x.jsx)("button", {
                              type: "button",
                              className: "bn-mini-btn is-quiet",
                              disabled: w,
                              onClick: () =>
                                N(() => bl(P.id, "rejected", re[P.id] || "")),
                              children: n("adminReject"),
                            }),
                            (0, x.jsx)("button", {
                              type: "button",
                              className: "bn-mini-btn is-quiet",
                              disabled: w,
                              onClick: async () => {
                                (Y(!0), S(""));
                                try {
                                  let O = await M$(P.storage_path);
                                  O && window.open(O, "_blank");
                                } catch (O) {
                                  S(le(O));
                                }
                                Y(!1);
                              },
                              children: n("openPost"),
                            }),
                          ],
                        }),
                      ],
                    },
                    P.id,
                  ),
                ),
              }),
            ],
          }),
        h === "reports" && R && (0, x.jsx)(y1, {}),
        h === "reports" &&
          !R &&
          (0, x.jsxs)("div", {
            className: "ad-overview",
            children: [
              a.length === 0 &&
                (0, x.jsx)("p", {
                  className: "bn-empty",
                  children: n("adminNoReports"),
                }),
              (0, x.jsx)("ul", {
                className: "ad-list",
                children: a.map((P) => {
                  let O = r.find((We) => We.id === P.postId);
                  return (0, x.jsxs)(
                    "li",
                    {
                      className: "ad-row",
                      children: [
                        (0, x.jsx)("span", {
                          className: "ad-report-icon",
                          children: (0, x.jsx)(f, { name: "shield", size: 17 }),
                        }),
                        (0, x.jsxs)("span", {
                          className: "ad-row-body",
                          children: [
                            (0, x.jsx)("span", {
                              className: "ad-row-name",
                              children: i(P.reason),
                            }),
                            (0, x.jsxs)("span", {
                              className: "ad-row-meta",
                              children: [
                                O ? i(O.title) : P.postId,
                                " \xB7 ",
                                i(P.by),
                                " \xB7 ",
                                i(P.time),
                              ],
                            }),
                          ],
                        }),
                        (0, x.jsxs)("span", {
                          className: "ad-actions",
                          children: [
                            (0, x.jsx)("button", {
                              type: "button",
                              className: "bn-mini-btn",
                              onClick: () => c(P.id),
                              children: n("adminDismiss"),
                            }),
                            (0, x.jsx)("button", {
                              type: "button",
                              className: "bn-mini-btn is-quiet",
                              onClick: () => {
                                (O && s(O.id), c(P.id));
                              },
                              children: n("adminRemove"),
                            }),
                          ],
                        }),
                      ],
                    },
                    P.id,
                  );
                }),
              }),
            ],
          }),
      ],
    });
  }
  var ge = ee(Ze()),
    Uo = ee(Vn());