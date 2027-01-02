
  var Ve = ee(Ie()),
    El = [
      {
        key: "540",
        height: 540,
        bitrate: 12e5,
        label: { en: "540p", ar: "540p" },
      },
      {
        key: "720",
        height: 720,
        bitrate: 25e5,
        label: { en: "720p", ar: "720p" },
      },
      {
        key: "1080",
        height: 1080,
        bitrate: 45e5,
        label: { en: "1080p", ar: "1080p" },
      },
    ];
  function w4() {
    let e = [
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm",
    ];
    for (let n of e)
      if (typeof MediaRecorder < "u" && MediaRecorder.isTypeSupported(n))
        return n;
    return "";
  }
  function k1({
    file: e,
    live: n,
    upload: i,
    onCancel: r,
    onDone: t,
    t: s,
    story: st,
  }) {
    let [vurl, U] = (0, vn.useState)("");
    let [dur, c] = (0, vn.useState)(0);
    let [trim0, p0] = (0, vn.useState)(0);
    let [trim1, p1] = (0, vn.useState)(0);
    let [cur, b] = (0, vn.useState)(0);
    let [zoom, pz] = (0, vn.useState)(1);
    let [panx, px] = (0, vn.useState)(0);
    let [pany, py] = (0, vn.useState)(0);
    let [br, pbr] = (0, vn.useState)(1);
    let [co, pco] = (0, vn.useState)(1);
    let [sa, psa] = (0, vn.useState)(1);
    let [wa, pwa] = (0, vn.useState)(0);
    let [res, pres] = (0, vn.useState)("720");
    let [srcH, psrcH] = (0, vn.useState)(0);
    let [busy, d] = (0, vn.useState)(false);
    let [prog, p] = (0, vn.useState)(0);
    let [err, k] = (0, vn.useState)("");
    let [cover, F] = (0, vn.useState)("");
    let [play, pp] = (0, vn.useState)(false);
    let vref = (0, vn.useRef)(null),
      cref = (0, vn.useRef)(null),
      raf = (0, vn.useRef)(0),
      stop = (0, vn.useRef)(false),
      drag = (0, vn.useRef)(null);
    let pts = (0, vn.useRef)({}),
      pinch = (0, vn.useRef)(null);
    function pdist() {
      let a2 = Object.keys(pts.current).map(function (k) {
        return pts.current[k];
      });
      if (a2.length < 2) return 0;
      return Math.hypot(a2[0].x - a2[1].x, a2[0].y - a2[1].y);
    }
    function clamp(v, a, z) {
      return Math.max(a, Math.min(z, v));
    }
    function pickMime() {
      let c = [
        "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
        "video/mp4",
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm",
      ];
      for (let m of c) {
        try {
          if (MediaRecorder.isTypeSupported(m)) return m;
        } catch (e) {}
      }
      return "";
    }
    function paint(g, cv, v) {
      let vw = v.videoWidth || 720,
        vh = v.videoHeight || 1280;
      let bw = Math.min(vw, (vh * 9) / 16),
        bh = (bw * 16) / 9;
      let cw = Math.max(2, bw / zoom),
        ch = Math.max(2, bh / zoom);
      let sx = clamp(((vw - cw) / 2) * (1 + panx), 0, vw - cw);
      let sy = clamp(((vh - ch) / 2) * (1 + pany), 0, vh - ch);
      g.save();
      g.filter =
        "brightness(" +
        br +
        ") contrast(" +
        co +
        ") saturate(" +
        sa +
        ") sepia(" +
        wa * 0.5 +
        ")";
      try {
        g.drawImage(v, sx, sy, cw, ch, 0, 0, cv.width, cv.height);
      } catch (e) {}
      g.restore();
    }
    function dr() {
      let v = vref.current,
        cv = cref.current;
      if (!v || !cv) return;
      let g = cv.getContext("2d");
      if (g) paint(g, cv, v);
    }
    function seek(v, time) {
      return new Promise(function (res) {
        let done = false;
        let f2 = function () {
          if (done) return;
          done = true;
          v.removeEventListener("seeked", f2);
          res();
        };
        v.addEventListener("seeked", f2);
        try {
          v.currentTime = time;
        } catch (e) {
          f2();
        }
        setTimeout(f2, 900);
      });
    }
    function snap() {
      let cv = cref.current;
      if (!cv) return;
      try {
        F(cv.toDataURL("image/jpeg", 0.85));
      } catch (e) {}
    }
    (0, vn.useEffect)(
      function () {
        let u = URL.createObjectURL(e);
        U(u);
        return function () {
          URL.revokeObjectURL(u);
        };
      },
      [e],
    );
    (0, vn.useEffect)(
      function () {
        dr();
      },
      [zoom, panx, pany, br, co, sa, wa, cur],
    );
    async function ready(ev) {
      let v = ev.currentTarget,
        d2 = v.duration || 0,
        h = v.videoHeight || 0;
      c(d2);
      p1(st && d2 > 20 ? 20 : d2);
      b(0);
      psrcH(h);
      let opts = [480, 720, 1080],
        pick = 480;
      for (let o of opts) {
        if (o <= h * 1.02) pick = o;
      }
      pres(String(Math.min(1080, pick)));
      await seek(v, Math.min(0.1, d2 / 10));
      dr();
      snap();
    }
    async function togglePlay() {
      let v = vref.current;
      if (!v) return;
      if (!v.paused) {
        v.pause();
        pp(false);
        return;
      }
      if (v.currentTime < trim0 || v.currentTime > trim1 - 0.05)
        await seek(v, trim0);
      pp(true);
      try {
        await v.play();
      } catch (e) {
        pp(false);
        return;
      }
      let tick = function () {
        let vv = vref.current;
        if (!vv || vv.paused) {
          pp(false);
          return;
        }
        dr();
        b(vv.currentTime);
        if (vv.currentTime >= trim1 - 0.03) {
          vv.pause();
          pp(false);
          return;
        }
        raf.current = requestAnimationFrame(tick);
      };
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(tick);
    }
    async function jump(time) {
      let v = vref.current;
      if (!v) return;
      v.pause();
      pp(false);
      b(time);
      await seek(v, clamp(time, 0, Math.max(0, dur - 0.02)));
      dr();
    }
    function pan(ev) {
      if (ev && ev.pointerId != null) {
        pts.current[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
        if (Object.keys(pts.current).length >= 2) {
          let dd = pdist();
          if (!pinch.current) pinch.current = { d: dd || 1, z: zoom };
          else if (dd > 0)
            pz(clamp((pinch.current.z * dd) / pinch.current.d, 1, 3));
          return;
        }
      }
      let d2 = drag.current;
      if (!d2 || !cref.current) return;
      let rc = cref.current.getBoundingClientRect();
      if (!rc.width || !rc.height) return;
      px(clamp(d2.px - ((ev.clientX - d2.x) / rc.width) * 2, -1, 1));
      py(clamp(d2.py - ((ev.clientY - d2.y) / rc.height) * 2, -1, 1));
    }
    async function run() {
      if (busy) return;
      d(true);
      k("");
      p(0);
      stop.current = false;
      let v = vref.current;
      try {
        if ((e.size || 0) > 47185920) throw new je(s("videoTooBig"), 413);
        let H = Number(res) || 720,
          W = Math.round((H * 9) / 16 / 2) * 2;
        let cv = document.createElement("canvas");
        cv.width = W;
        cv.height = H;
        let g = cv.getContext("2d");
        if (!g) throw new je(s("videoFailed"), 500);
        let stream = cv.captureStream(30);
        let ac = null;
        try {
          let AC = window.AudioContext || window.webkitAudioContext;
          ac = new AC();
          let src = v.__axsrc || (v.__axsrc = ac.createMediaElementSource(v));
          let dst = ac.createMediaStreamDestination();
          src.connect(dst);
          dst.stream.getAudioTracks().forEach(function (tr) {
            stream.addTrack(tr);
          });
          await ac.resume().catch(function () {});
        } catch (e2) {
          ac = null;
        }
        v.pause();
        pp(false);
        v.muted = false;
        await seek(v, trim0);
        paint(g, cv, v);
        let mime = "",
          rec = null;
        let cands = [
          "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
          "video/mp4;codecs=avc1.42E01E",
          "video/mp4",
          "video/webm;codecs=vp9,opus",
          "video/webm;codecs=vp8,opus",
          "video/webm",
        ];
        for (let cm of cands) {
          try {
            rec = new MediaRecorder(stream, {
              mimeType: cm,
              videoBitsPerSecond:
                H >= 1080 ? 2100000 : H >= 720 ? 1200000 : 850000,
            });
          } catch (e6) {
            rec = null;
            continue;
          }
          let real = rec.mimeType || cm;
          if (/mp4/i.test(cm) && /mp4a/i.test(cm) && !/mp4a/i.test(real)) {
            try {
              rec.stop();
            } catch (e7) {}
            rec = null;
            continue;
          }
          mime = real;
          break;
        }
        if (!rec || !mime) throw new je(s("videoFailed"), 500);
        let ext = mime.indexOf("mp4") >= 0 ? "mp4" : "webm";
        let chunks = [];
        rec.ondataavailable = function (ev) {
          if (ev.data && ev.data.size) chunks.push(ev.data);
        };
        let finished = new Promise(function (res2) {
          rec.onstop = function () {
            res2(
              new Blob(chunks, { type: (mime || "video/webm").split(";")[0] }),
            );
          };
        });
        rec.start(250);
        let span = Math.max(0.2, trim1 - trim0);
        let started = await v
          .play()
          .then(function () {
            return true;
          })
          .catch(function () {
            return false;
          });
        if (!started) {
          v.muted = true;
          started = await v
            .play()
            .then(function () {
              return true;
            })
            .catch(function () {
              return false;
            });
        }
        if (!started) {
          try {
            rec.stop();
          } catch (e8) {}
          throw new je(s("videoFailed"), 500);
        }
        await new Promise(function (res2) {
          let guard = setTimeout(res2, Math.round(span * 1000) + 5000);
          let tick = function () {
            let vv = vref.current;
            if (stop.current || !vv) {
              clearTimeout(guard);
              res2();
              return;
            }
            paint(g, cv, vv);
            p(
              Math.max(
                0,
                Math.min(0.5, (0.5 * (vv.currentTime - trim0)) / span),
              ),
            );
            if (vv.currentTime >= trim1 - 0.03 || vv.ended) {
              clearTimeout(guard);
              res2();
              return;
            }
            raf.current = requestAnimationFrame(tick);
          };
          cancelAnimationFrame(raf.current);
          raf.current = requestAnimationFrame(tick);
        });
        cancelAnimationFrame(raf.current);
        v.pause();
        try {
          rec.stop();
        } catch (e3) {}
        let blob = await finished;
        if (ac) {
          try {
            ac.close();
          } catch (e4) {}
        }
        if (stop.current) {
          d(false);
          p(0);
          b(trim0);
          await seek(v, trim0);
          return;
        }
        if (!blob || !blob.size) throw new je(s("videoFailed"), 500);
        let out = new File([blob], "clip." + ext, { type: mime.split(";")[0] });
        if (out.size > 47185920) throw new je(s("videoTooBig"), 413);
        if (st && out.size > 26214400) throw new je(s("storyExportBig"), 413);
        if (st) {
          p(1);
          t({ file: out });
          return;
        }
        if (n) {
          let url = await AxUpload(out, "clip", function (f2) {
            p(0.5 + f2 * 0.45);
          });
          if (!url) throw new je(s("videoFailed"), 500);
          let cov = "";
          if (cover) {
            let cb = await (await fetch(cover)).blob();
            cov = await AxUpload(
              new File([cb], "cover.jpg", { type: "image/jpeg" }),
              "cover",
              function (f2) {
                p(0.95 + f2 * 0.05);
              },
            );
          }
          p(1);
          t({ videoUrl: url, coverUrl: cov, poster: cover });
        } else {
          p(1);
          t({
            videoUrl: URL.createObjectURL(out),
            coverUrl: cover,
            poster: cover,
          });
        }
      } catch (e5) {
        k(e5 && e5.message ? e5.message : s("videoFailed"));
      } finally {
        d(false);
      }
    }
    let sizes = [480, 720, 1080];
    function row(label, val, min, max, step, set, id) {
      return (0, Ve.jsxs)("label", {
        className: "bn-ed-row",
        children: [
          (0, Ve.jsx)("span", { className: "bn-ed-label", children: label }),
          (0, Ve.jsx)("input", {
            type: "range",
            className: "bn-range",
            min: min,
            max: max,
            step: step,
            value: val,
            disabled: busy,
            onChange: function (ev) {
              set(Number(ev.target.value));
            },
            "aria-label": label,
          }),
        ],
      });
    }
    return (0, F1.createPortal)(
      (0, Ve.jsx)("div", {
        className: "bn-modal-back",
        onClick: function () {
          busy || r();
        },
        children: (0, Ve.jsxs)("div", {
          className: "bn-sheet bn-video-prep",
          onClick: function (ev) {
            ev.stopPropagation();
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": s("videoEdit"),
          children: [
            (0, Ve.jsxs)("header", {
              className: "bn-report-head",
              children: [
                (0, Ve.jsx)("h2", { children: s("videoEdit") }),
                (0, Ve.jsx)("button", {
                  type: "button",
                  className: "bn-icon-btn",
                  onClick: r,
                  "aria-label": s("close"),
                  disabled: busy,
                  children: (0, Ve.jsx)(f, { name: "close", size: 18 }),
                }),
              ],
            }),
            st && dur > 20
              ? (0, Ve.jsx)("p", {
                  className: "bn-note",
                  children: s("storyTrimNote"),
                })
              : null,
            (0, Ve.jsxs)("div", {
              className: "bn-ed-stage",
              children: [
                (0, Ve.jsx)("video", {
                  ref: vref,
                  src: vurl,
                  playsInline: !0,
                  muted: !0,
                  preload: "auto",
                  style: { display: "none" },
                  onLoadedMetadata: ready,
                }),
                (0, Ve.jsx)("canvas", {
                  ref: cref,
                  className: "bn-ed-canvas",
                  width: 360,
                  height: 640,
                  onPointerDown: function (ev) {
                    pts.current[ev.pointerId] = {
                      x: ev.clientX,
                      y: ev.clientY,
                    };
                    drag.current = {
                      x: ev.clientX,
                      y: ev.clientY,
                      px: panx,
                      py: pany,
                    };
                    try {
                      ev.currentTarget.setPointerCapture(ev.pointerId);
                    } catch (e) {}
                  },
                  onPointerMove: pan,
                  onPointerUp: function (ev) {
                    try {
                      delete pts.current[ev.pointerId];
                    } catch (e) {}
                    if (Object.keys(pts.current).length < 2)
                      pinch.current = null;
                    drag.current = null;
                  },
                  onPointerCancel: function (ev) {
                    try {
                      delete pts.current[ev.pointerId];
                    } catch (e) {}
                    if (Object.keys(pts.current).length < 2)
                      pinch.current = null;
                    drag.current = null;
                  },
                }),
                (0, Ve.jsx)("button", {
                  type: "button",
                  className: "bn-ed-play",
                  onClick: function () {
                    togglePlay();
                  },
                  "aria-label": play ? "pause" : "play",
                  children: (0, Ve.jsx)(f, {
                    name: play ? "pause" : "play",
                    size: 20,
                  }),
                }),
              ],
            }),
            (0, Ve.jsxs)("section", {
              className: "bn-filter-group",
              children: [
                (0, Ve.jsx)("h3", { children: s("edTrim") }),
                row(
                  s("edStart") + " " + trim0.toFixed(1) + "s",
                  trim0,
                  0,
                  Math.max(0.1, trim1 - 0.3),
                  0.1,
                  function (v) {
                    p0(v);
                    jump(v);
                  },
                ),
                row(
                  s("edEnd") + " " + trim1.toFixed(1) + "s",
                  trim1,
                  Math.min(0.3, trim0 + 0.3),
                  st ? Math.min(Math.max(0.4, dur), 20) : Math.max(0.4, dur),
                  0.1,
                  function (v) {
                    p1(v);
                    jump(v);
                  },
                ),
                (0, Ve.jsx)("input", {
                  type: "range",
                  className: "bn-prep-range",
                  min: 0,
                  max: Math.max(0.1, dur),
                  step: 0.05,
                  value: cur,
                  disabled: busy,
                  onChange: function (ev) {
                    jump(Number(ev.target.value));
                  },
                  "aria-label": s("edTrim"),
                }),
              ],
            }),
            (0, Ve.jsxs)("section", {
              className: "bn-filter-group",
              children: [
                (0, Ve.jsx)("h3", { children: s("edZoom") }),
                (0, Ve.jsxs)("div", {
                  className: "bn-ed-row",
                  children: [
                    (0, Ve.jsx)("span", {
                      className: "bn-ed-label",
                      children: s("edZoom") + " " + zoom.toFixed(1) + "x",
                    }),
                    (0, Ve.jsx)("button", {
                      type: "button",
                      className: "bn-mini-btn bn-ed-zbtn",
                      disabled: busy,
                      onClick: function () {
                        pz(function (z) {
                          return Math.max(
                            1,
                            Math.round((z - 0.25) * 100) / 100,
                          );
                        });
                      },
                      "aria-label": s("edZoom") + " -",
                      children: "\u2212",
                    }),
                    (0, Ve.jsx)("input", {
                      type: "range",
                      className: "bn-range",
                      min: 1,
                      max: 3,
                      step: 0.05,
                      value: zoom,
                      disabled: busy,
                      onChange: function (ev) {
                        pz(Number(ev.target.value));
                      },
                      "aria-label": s("edZoom"),
                    }),
                    (0, Ve.jsx)("button", {
                      type: "button",
                      className: "bn-mini-btn bn-ed-zbtn",
                      disabled: busy,
                      onClick: function () {
                        pz(function (z) {
                          return Math.min(
                            3,
                            Math.round((z + 0.25) * 100) / 100,
                          );
                        });
                      },
                      "aria-label": s("edZoom") + " +",
                      children: "+",
                    }),
                  ],
                }),
                row(s("edPanX"), panx, -1, 1, 0.02, px),
                row(s("edPanY"), pany, -1, 1, 0.02, py),
              ],
            }),
            (0, Ve.jsxs)("section", {
              className: "bn-filter-group",
              children: [
                (0, Ve.jsx)("h3", { children: s("edColour") }),
                row(s("edBright"), br, 0.5, 1.5, 0.02, pbr),
                row(s("edContrast"), co, 0.5, 1.5, 0.02, pco),
                row(s("edSat"), sa, 0, 2, 0.02, psa),
                row(s("edWarm"), wa, 0, 1, 0.02, pwa),
                (0, Ve.jsx)("button", {
                  type: "button",
                  className: "bn-mini-btn",
                  disabled: busy,
                  onClick: function () {
                    pbr(1);
                    pco(1);
                    psa(1);
                    pwa(0);
                  },
                  children: s("edReset"),
                }),
              ],
            }),
            (0, Ve.jsxs)("section", {
              className: "bn-filter-group",
              children: [
                (0, Ve.jsx)("h3", { children: s("edSize") }),
                (0, Ve.jsx)("div", {
                  className: "bn-filter-chips",
                  children: sizes.map(function (h2) {
                    let up = srcH > 0 && h2 > srcH * 1.02;
                    return (0, Ve.jsxs)(
                      "button",
                      {
                        type: "button",
                        className:
                          "bn-pill" + (res === String(h2) ? " is-active" : ""),
                        disabled: busy,
                        onClick: function () {
                          pres(String(h2));
                        },
                        children: [
                          h2 +
                            " \u00b7 " +
                            Math.round((h2 * 9) / 16 / 2) * 2 +
                            "\u00d7" +
                            h2 +
                            (up ? " \u2191 " + s("edUpscaled") : ""),
                        ],
                      },
                      h2,
                    );
                  }),
                }),
              ],
            }),
            st
              ? null
              : (0, Ve.jsxs)("section", {
                  className: "bn-filter-group",
                  children: [
                    (0, Ve.jsx)("h3", { children: s("edCover") }),
                    (0, Ve.jsxs)("div", {
                      className: "bn-prep-cover",
                      children: [
                        cover
                          ? (0, Ve.jsx)("img", { src: cover, alt: "" })
                          : (0, Ve.jsx)("span", {
                              className: "bn-note",
                              children: s("videoCoverHint"),
                            }),
                        (0, Ve.jsx)("button", {
                          type: "button",
                          className: "bn-mini-btn",
                          disabled: busy,
                          onClick: snap,
                          children: s("edCoverTake"),
                        }),
                      ],
                    }),
                  ],
                }),
            busy
              ? (0, Ve.jsxs)("div", {
                  className: "bn-prep-progress",
                  role: "status",
                  children: [
                    (0, Ve.jsx)("span", {
                      style: { transform: "scaleX(" + Math.min(1, prog) + ")" },
                    }),
                    (0, Ve.jsxs)("b", {
                      children: [
                        s("edEditing"),
                        " ",
                        Math.round(prog * 100),
                        "%",
                      ],
                    }),
                  ],
                })
              : null,
            err
              ? (0, Ve.jsx)("p", { className: "bn-error", children: err })
              : null,
            (0, Ve.jsxs)("footer", {
              className: "bn-filter-foot",
              children: [
                busy
                  ? (0, Ve.jsx)("button", {
                      type: "button",
                      className: "bn-ghost-btn",
                      onClick: function () {
                        stop.current = true;
                      },
                      children: s("edCancelEdit"),
                    })
                  : (0, Ve.jsx)("button", {
                      type: "button",
                      className: "bn-ghost-btn",
                      onClick: r,
                      children: s("cancel"),
                    }),
                (0, Ve.jsx)("button", {
                  type: "button",
                  className: "bn-primary-btn",
                  onClick: function () {
                    run();
                  },
                  disabled: busy,
                  children: st ? s("edApply") : s("videoPublish"),
                }),
              ],
            }),
          ],
        }),
      }),
      document.body,
    );
  }
  var si = ee(Ze()),
    j1 = ee(Vn());
  var Se = ee(Ie());
  function Ql({
    name: e,
    initials: n,
    tint: i,
    mode: r,
    answered: t = !1,
    onClose: s,
    t: o,
  }) {
    let [U, a] = (0, si.useState)(t ? "active" : "ringing"),
      [c, T] = (0, si.useState)(0),
      [b, q] = (0, si.useState)(!1),
      [F, Q] = (0, si.useState)(!1),
      [y, K] = (0, si.useState)(!1),
      d = (0, si.useRef)(null);
    ((0, si.useEffect)(() => {
      if (U !== "ringing") return;
      let k = !1,
        I = window.AudioContext || window.webkitAudioContext;
      if (!I) {
        K(!0);
        return;
      }
      let R = new I(),
        h = R.createGain();
      ((h.gain.value = 1e-4), h.connect(R.destination));
      let M = () => {
          k = !0;
          try {
            h.gain.cancelScheduledValues(R.currentTime);
          } catch {}
          try {
            R.close();
          } catch {}
        },
        j = (E, V, Z) => {
          let w = R.createOscillator();
          ((w.type = "sine"),
            (w.frequency.value = V),
            w.connect(h),
            w.start(E),
            w.stop(E + Z));
        };
      return (
        R.resume()
          .then(() => {
            if (k) return;
            if (R.state !== "running") {
              K(!0);
              return;
            }
            h.gain.setValueAtTime(0.09, R.currentTime);
            let E = () => {
              if (k) return;
              let V = R.currentTime;
              (j(V, 440, 0.32),
                j(V + 0.42, 480, 0.32),
                window.setTimeout(() => {
                  k || E();
                }, 2200));
            };
            E();
          })
          .catch(() => K(!0)),
        (d.current = { ctx: R, stop: M }),
        () => {
          (M(), (d.current = null));
        }
      );
    }, [U]),
      (0, si.useEffect)(() => {
        if (r === "outgoing" && U === "ringing") {
          let k = window.setTimeout(() => a("active"), 2600);
          return () => window.clearTimeout(k);
        }
      }, [r, U]),
      (0, si.useEffect)(() => {
        if (U !== "active") return;
        let k = window.setInterval(() => T((I) => I + 1), 1e3);
        return () => window.clearInterval(k);
      }, [U]));
    let u = String(Math.floor(c / 60)).padStart(2, "0"),
      p = String(c % 60).padStart(2, "0"),
      A =
        U === "active"
          ? `${u}:${p}`
          : o(r === "incoming" ? "incomingCall" : "calling");
    return (0, j1.createPortal)(
      (0, Se.jsxs)("div", {
        className: "bn-call-screen",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        children: [
          (0, Se.jsx)("div", {
            className: "bn-call-glow",
            "aria-hidden": "true",
          }),
          (0, Se.jsxs)("div", {
            className: "bn-call-who",
            children: [
              (0, Se.jsx)("span", {
                className: "bn-call-avatar",
                style: { background: i },
                "aria-hidden": "true",
                children: n,
              }),
              (0, Se.jsx)("div", { className: "bn-call-name", children: e }),
              (0, Se.jsx)("div", { className: "bn-call-state", children: A }),
            ],
          }),
          y &&
            U === "ringing" &&
            (0, Se.jsx)("p", {
              className: "bn-call-note",
              children: o("callSilent"),
            }),
          U === "active" &&
            (0, Se.jsxs)("div", {
              className: "bn-call-tools",
              children: [
                (0, Se.jsxs)("button", {
                  type: "button",
                  className: "bn-call-tool" + (b ? " is-on" : ""),
                  onClick: () => q((k) => !k),
                  "aria-pressed": b,
                  children: [
                    (0, Se.jsx)(f, { name: "mic", size: 20 }),
                    (0, Se.jsx)("span", { children: o("mute") }),
                  ],
                }),
                (0, Se.jsxs)("button", {
                  type: "button",
                  className: "bn-call-tool" + (F ? " is-on" : ""),
                  onClick: () => Q((k) => !k),
                  "aria-pressed": F,
                  children: [
                    (0, Se.jsx)(f, { name: "volume", size: 20 }),
                    (0, Se.jsx)("span", { children: o("speaker") }),
                  ],
                }),
              ],
            }),
          (0, Se.jsx)("div", {
            className: "bn-call-actions",
            children:
              U === "ringing" && r === "incoming"
                ? (0, Se.jsxs)(Se.Fragment, {
                    children: [
                      (0, Se.jsxs)("button", {
                        type: "button",
                        className: "bn-call-round is-decline",
                        onClick: () => s("declined"),
                        "aria-label": o("decline"),
                        children: [
                          (0, Se.jsx)(f, { name: "phone-down", size: 26 }),
                          (0, Se.jsx)("span", { children: o("decline") }),
                        ],
                      }),
                      (0, Se.jsxs)("button", {
                        type: "button",
                        className: "bn-call-round is-accept",
                        onClick: () => a("active"),
                        "aria-label": o("accept"),
                        children: [
                          (0, Se.jsx)(f, { name: "phone", size: 26 }),
                          (0, Se.jsx)("span", { children: o("accept") }),
                        ],
                      }),
                    ],
                  })
                : (0, Se.jsxs)("button", {
                    type: "button",
                    className: "bn-call-round is-decline",
                    onClick: () => s(U === "active" ? "ended" : "missed"),
                    "aria-label": o("endCall"),
                    children: [
                      (0, Se.jsx)(f, { name: "phone-down", size: 26 }),
                      (0, Se.jsx)("span", { children: o("endCall") }),
                    ],
                  }),
          }),
        ],
      }),
      document.body,
    );
  }
  var m = ee(Ie());
  function O1() {
    let e = (0, ae.useContext)(qe),
      { t: n, openPost: t, searchQuery: q0 } = e,
      [rows, setRows] = (0, ae.useState)([]),
      [busy, setBusy] = (0, ae.useState)(!0),
      [sort, setSort] = (0, ae.useState)("newest"),
      [_fMin, _setFMin] = (0, ae.useState)(""),
      [_fMax, _setFMax] = (0, ae.useState)(""),
      [_fCity, _setFCity] = (0, ae.useState)(""),
      [_fOpen, _setFOpen] = (0, ae.useState)(!1),
      s = q0 || "";
    (0, ae.useEffect)(() => {
      let dead = !1;
      let api = window.arxApi;
      let q = String(s || "").trim();
      if (!api || !api.se) {
        setBusy(!1);
        return;
      }
      let timer = window.setTimeout(async () => {
        setBusy(!0);
        try {
          let order =
            sort === "cheap"
              ? "price.asc"
              : sort === "pricey"
                ? "price.desc"
                : sort === "big"
                  ? "size_sqm.desc.nullslast"
                  : "created_at.desc";
          let url =
            "/rest/v1/listings?select=id,title,price,area,city,photos&is_hidden=eq.false&order=" +
            order +
            "&limit=" +
            (q ? 30 : 8);
          if (q) {
            let enc = encodeURIComponent("*" + q + "*");
            url +=
              "&or=(title.ilike." +
              enc +
              ",area.ilike." +
              enc +
              ",city.ilike." +
              enc +
              ")";
          }
          let _min = String(_fMin || "").trim(),
            _max = String(_fMax || "").trim(),
            _city = String(_fCity || "").trim();
          if (_min && !isNaN(Number(_min))) url += "&price=gte." + Number(_min);
          if (_max && !isNaN(Number(_max))) url += "&price=lte." + Number(_max);
          if (_city)
            url += "&city=ilike." + encodeURIComponent("*" + _city + "*");
          let r = await api.se(url);
          if (dead) return;
          setRows(Array.isArray(r) ? r : []);
        } catch (err) {
          if (!dead) setRows([]);
        }
        if (!dead) setBusy(!1);
      }, q ? 250 : 0);
      return () => {
        dead = !0;
        window.clearTimeout(timer);
      };
    }, [s, sort, _fMin, _fMax, _fCity]);
    let items = rows.map(function (r) {
      let ps = Array.isArray(r.photos) ? r.photos : [];
      let isVid = function (u) {
        return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(String(u || ""));
      };
      let photo = ps.filter(function (u) {
        return u && !isVid(u);
      })[0];
      let vid = ps.filter(isVid)[0];
      return {
        id: r.id,
        photo: photo || "",
        video: photo ? "" : vid || "",
        price:
          Number(r.price || 0) >= 1000000
            ? (Number(r.price || 0) / 1000000).toLocaleString(arxLocale(), {
                maximumFractionDigits: 2,
              }) + (arxIsEn() ? "M" : " \u0645\u0644\u064a\u0648\u0646")
            : Number(r.price || 0).toLocaleString(arxLocale()) + (arxIsEn() ? " EGP" : " \u062c.\u0645"),
        title: r.title || "",
        place: _arxPlace([r.area, r.city].filter(Boolean).join("\u060C ")),
      };
    });
    let q = String(s || "").trim();
    if (!q)
      return (0, m.jsxs)("div", {
        className: "bn-screen",
        children: [
          (0, m.jsx)("div", {
            className: "bn-pills bn-pills-scroll",
            role: "tablist",
            "aria-label": n("sortListings"),
            children: [
              ["newest", "exploreNewest"],
              ["cheap", "exploreCheapest"],
              ["pricey", "explorePriciest"],
              ["big", "exploreBiggest"],
            ].map(function (it) {
              return (0, m.jsx)(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": sort === it[0],
                  className: "bn-pill" + (sort === it[0] ? " is-active" : ""),
                  onClick: function () {
                    setSort(it[0]);
                  },
                  children: n(it[1]),
                },
                it[0],
              );
            }),
          }),
          (0, m.jsxs)("div", {
            className: "bn-search-filters",
            children: [
              (0, m.jsxs)("button", {
                type: "button",
                className:
                  "bn-filter-btn" + (_fOpen ? " is-open" : ""),
                onClick: function () {
                  _setFOpen(!_fOpen);
                },
                "aria-expanded": _fOpen,
                children: [
                  n("filters"),
                  (function () {
                    let _c =
                      (String(_fMin || "").trim() ? 1 : 0) +
                      (String(_fMax || "").trim() ? 1 : 0) +
                      (String(_fCity || "").trim() ? 1 : 0);
                    return _c > 0
                      ? (0, m.jsx)("span", {
                          className: "bn-filter-n",
                          children: Number(_c).toLocaleString(arxLocale()),
                        })
                      : null;
                  })(),
                ],
              }),
              (String(_fMin || "").trim() ||
                String(_fMax || "").trim() ||
                String(_fCity || "").trim()) &&
                (0, m.jsx)("button", {
                  type: "button",
                  className: "bn-mini-btn",
                  onClick: function () {
                    (_setFMin(""), _setFMax(""), _setFCity(""));
                  },
                  children: n("clearFilters"),
                }),
            ],
          }),
          _fOpen &&
            (0, m.jsxs)("div", {
              className: "bn-filter-panel",
              children: [
                (0, m.jsxs)("label", {
                  className: "bn-filter-field",
                  children: [
                    (0, m.jsx)("span", { children: n("priceMin") }),
                    (0, m.jsx)("input", {
                      type: "number",
                      inputMode: "numeric",
                      className: "bn-input",
                      value: _fMin,
                      placeholder: "0",
                      onChange: function (ev) {
                        _setFMin(ev.target.value);
                      },
                    }),
                  ],
                }),
                (0, m.jsxs)("label", {
                  className: "bn-filter-field",
                  children: [
                    (0, m.jsx)("span", { children: n("priceMax") }),
                    (0, m.jsx)("input", {
                      type: "number",
                      inputMode: "numeric",
                      className: "bn-input",
                      value: _fMax,
                      placeholder: "—",
                      onChange: function (ev) {
                        _setFMax(ev.target.value);
                      },
                    }),
                  ],
                }),
                (0, m.jsxs)("label", {
                  className: "bn-filter-field",
                  children: [
                    (0, m.jsx)("span", { children: n("cityField") }),
                    (0, m.jsx)("input", {
                      type: "text",
                      className: "bn-input",
                      value: _fCity,
                      onChange: function (ev) {
                        _setFCity(ev.target.value);
                      },
                    }),
                  ],
                }),
              ],
            }),
          !busy &&
            items.length === 0 &&
            (0, m.jsx)("p", {
              className: "bn-empty",
              children: n("exploreEmpty"),
            }),
          (0, m.jsx)("div", {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "10px",
              padding: "0 0 16px",
            },
            children: items.map((a) =>
              (0, m.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => t(a.id),
                  style: {
                    position: "relative",
                    border: 0,
                    padding: 0,
                    margin: 0,
                    display: "block",
                    width: "100%",
                    textAlign: "start",
                    background: "transparent",
                    cursor: "pointer",
                  },
                  children: [
                    /* the photo is its own square; the title sits under it as
                       plain text, the same way the search results draw it */
                    (0, m.jsxs)("div", {
                      style: {
                        position: "relative",
                        display: "block",
                        aspectRatio: "1 / 1",
                        overflow: "hidden",
                        background: "var(--bn-sunken)",
                      },
                      children: [
                    a.photo
                      ? (0, m.jsx)("img", {
                          src: a.photo,
                          alt: "",
                          loading: "lazy",
                          style: {
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          },
                        })
                      : a.video
                        ? (0, m.jsx)("video", {
                            src: a.video,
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
                        : (0, m.jsxs)("span", {
                            style: {
                              position: "absolute",
                              inset: 0,
                              display: "grid",
                              placeItems: "center",
                              background:
                                "linear-gradient(150deg, rgba(var(--bn-brand-rgb),.30) 0%, rgba(var(--bn-brand-rgb),.08) 55%, var(--bn-sunken) 100%)",
                              color: "var(--bn-ink-2)",
                            },
                            children: [
                              (0, m.jsx)("span", {
                                style: {
                                  position: "absolute",
                                  insetInlineStart: "7px",
                                  top: "7px",
                                  maxWidth: "calc(100% - 14px)",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                  fontSize: "9.5px",
                                  fontWeight: "600",
                                  color: "var(--bn-ink-2)",
                                },
                                children: a.place,
                              }),
                              (0, m.jsx)("span", {
                                style: {
                                  fontSize: "10px",
                                  fontWeight: "600",
                                  letterSpacing: ".2px",
                                  paddingTop: "10px",
                                  color: "var(--bn-ink-3)",
                                },
                                children: n("noPhoto"),
                              }),
                            ],
                          }),
                    (0, m.jsx)("span", {
                      style: {
                        position: "absolute",
                        insetInlineStart: "5px",
                        bottom: "5px",
                        maxWidth: "calc(100% - 10px)",
                        padding: "2px 6px",
                        borderRadius: "999px",
                        background: "rgba(0,0,0,.62)",
                        fontSize: "9.5px",
                        fontWeight: "600",
                        lineHeight: "1.3",
                        color: "#fff",
                        whiteSpace: "nowrap",
                        display: "block",
                        boxSizing: "border-box",
                      },
                      children: a.price,
                    }),
                      ],
                    }),
                    /* the listing's own title, under the photo. It comes after
                       the price in the DOM so the price stays the tile's first
                       span for the layer that rewrites it. */
                    a.title &&
                      (0, m.jsx)("span", {
                        style: {
                          display: "block",
                          marginTop: "6px",
                          fontSize: "11.5px",
                          fontWeight: "600",
                          lineHeight: "1.4",
                          color: "var(--bn-ink)",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        },
                        children: a.title,
                      }),
                  ],
                },
                a.id,
              ),
            ),
          }),
        ],
      });
  }
  function H1({ intent: e }) {
    let n = (0, ae.useContext)(qe),
      { t: i, tr: r, openChat: t, posts: s, openPost: o, go: g } = n,
      [U, a] = (0, ae.useState)(e ? e.section : "choice");
    (0, ae.useEffect)(() => {
      e && (a(e.section), e.trade && Q(e.trade));
    }, [e]);
    let [c, T] = (0, ae.useState)(xt),
      [b, q] = (0, ae.useState)(!1),
      [F, Q] = (0, ae.useState)(e && e.trade ? e.trade : "electrician"),
      y = (0, ae.useMemo)(() => s.filter((p) => _s(p, c)), [s, c]),
      K = al.filter((p) => p.trade === F),
      d = Ul[F] || { en: F, ar: F };
    function u(p) {
      n.openChatWithPerson({
        type: "demo",
        proId: p.id,
        name: p.name,
        initials: p.initials,
        tint: p.tint,
        verified: p.verified,
      });
    }
    return (0, m.jsxs)("div", {
      className: "bn-screen",
      children: [
        (0, m.jsxs)("div", {
          className: "bn-top-row",
          children: [
            (0, m.jsx)("button", {
              type: "button",
              className: "bn-icon-btn bn-flip",
              onClick: () => g("explore"),
              "aria-label": i("back"),
              children: (0, m.jsx)(f, { name: "back", size: 18 }),
            }),
          ],
        }),
        (0, m.jsx)("h1", {
          className: "bn-screen-title",
          children: i("directory"),
        }),
        U === "choice" &&
          (0, m.jsxs)("div", {
            className: "bn-choice",
            children: [
              (0, m.jsx)("p", {
                className: "bn-choice-title",
                children: i("dirChooseTitle"),
              }),
              (0, m.jsxs)("button", {
                type: "button",
                className: "bn-choice-card",
                onClick: () => a("listings"),
                children: [
                  (0, m.jsx)("span", {
                    className: "bn-choice-icon",
                    children: (0, m.jsx)(f, { name: "home", size: 22 }),
                  }),
                  (0, m.jsxs)("span", {
                    className: "bn-choice-body",
                    children: [
                      (0, m.jsx)("span", {
                        className: "bn-choice-name",
                        children: i("entryProperty"),
                      }),
                      (0, m.jsx)("span", {
                        className: "bn-choice-line",
                        children: i("dirPropertyLine"),
                      }),
                    ],
                  }),
                  (0, m.jsx)(f, { name: "chevron", size: 18 }),
                ],
              }),
              (0, m.jsxs)("button", {
                type: "button",
                className: "bn-choice-card",
                onClick: () => a("trades"),
                children: [
                  (0, m.jsx)("span", {
                    className: "bn-choice-icon is-trade",
                    children: (0, m.jsx)(f, { name: "grid", size: 22 }),
                  }),
                  (0, m.jsxs)("span", {
                    className: "bn-choice-body",
                    children: [
                      (0, m.jsx)("span", {
                        className: "bn-choice-name",
                        children: i("entryTrades"),
                      }),
                      (0, m.jsx)("span", {
                        className: "bn-choice-line",
                        children: i("dirTradesLine"),
                      }),
                    ],
                  }),
                  (0, m.jsx)(f, { name: "chevron", size: 18 }),
                ],
              }),
            ],
          }),
        U !== "choice" &&
          (0, m.jsxs)("div", {
            className: "bn-dir-switch",
            children: [
              (0, m.jsx)("button", {
                type: "button",
                className: "bn-dir-back",
                onClick: () => a("choice"),
                "aria-label": i("back"),
                children: (0, m.jsx)(f, { name: "chevron", size: 16 }),
              }),
              (0, m.jsxs)("div", {
                className: "bn-deal bn-dir-seg",
                role: "tablist",
                "aria-label": i("directory"),
                children: [
                  (0, m.jsx)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": U === "listings",
                    className: U === "listings" ? "is-active" : "",
                    onClick: () => a("listings"),
                    children: i("listings"),
                  }),
                  (0, m.jsx)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": U === "trades",
                    className: U === "trades" ? "is-active" : "",
                    onClick: () => a("trades"),
                    children: i("trades"),
                  }),
                ],
              }),
            ],
          }),
        U === "choice"
          ? null
          : U === "listings"
            ? (0, m.jsxs)(m.Fragment, {
                children: [
                  (0, m.jsx)("div", {
                    className: "bn-deal",
                    role: "tablist",
                    "aria-label": i("forSale") + " / " + i("forRent"),
                    children: ["all", "sale", "rent"].map((p) =>
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          role: "tab",
                          "aria-selected": c.deal === p,
                          className: c.deal === p ? "is-active" : "",
                          onClick: () => T((A) => ({ ...A, deal: p })),
                          children: i(
                            p === "all"
                              ? "all"
                              : p === "sale"
                                ? "forSale"
                                : "forRent",
                          ),
                        },
                        p,
                      ),
                    ),
                  }),
                  (0, m.jsxs)("div", {
                    className: "bn-filter-row",
                    children: [
                      (0, m.jsxs)("button", {
                        type: "button",
                        className:
                          "bn-filter-btn" + (Bi(c) > 0 ? " is-on" : ""),
                        onClick: () => q(!0),
                        "aria-haspopup": "dialog",
                        children: [
                          (0, m.jsx)(f, { name: "grid", size: 15 }),
                          (0, m.jsx)("span", { children: i("filters") }),
                          Bi(c) > 0 &&
                            (0, m.jsx)("span", {
                              className: "bn-filter-n",
                              children: Bi(c),
                            }),
                        ],
                      }),
                      (0, m.jsxs)("span", {
                        className: "bn-filter-count",
                        children: [
                          y.length,
                          " ",
                          i(
                            y.length >= 3 && y.length <= 10
                              ? "resultsPl"
                              : "results",
                          ),
                        ],
                      }),
                    ],
                  }),
                  (0, m.jsx)(Q1, { value: c, onChange: T, t: (p) => i(p) }),
                  y.length === 0 &&
                    (0, m.jsx)("p", {
                      className: "bn-empty",
                      children: i("filtersEmpty"),
                    }),
                  (0, m.jsx)("ul", {
                    className: "bn-result-list",
                    children: y.map((p) =>
                      (0, m.jsx)(
                        "li",
                        {
                          children: (0, m.jsxs)("button", {
                            type: "button",
                            className: "bn-result",
                            onClick: () => o(p.id),
                            children: [
                              (0, m.jsx)("img", {
                                className: "bn-result-photo",
                                src: p.photo,
                                alt: "",
                                loading: "lazy",
                              }),
                              (0, m.jsxs)("span", {
                                className: "bn-result-body",
                                children: [
                                  (0, m.jsxs)("span", {
                                    className: "bn-result-price",
                                    children: [
                                      p.deal &&
                                        (0, m.jsx)("span", {
                                          className:
                                            "bn-deal-badge is-" + p.deal,
                                          children:
                                            p.deal === "rent"
                                              ? i("forRent")
                                              : i("forSale"),
                                        }),
                                      r(p.price),
                                    ],
                                  }),
                                  (0, m.jsx)("span", {
                                    className: "bn-result-title",
                                    children: r(p.title),
                                  }),
                                  (0, m.jsxs)("span", {
                                    className: "bn-result-loc",
                                    children: [
                                      (0, m.jsx)(f, { name: "pin", size: 12 }),
                                      r(p.location),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        },
                        p.id,
                      ),
                    ),
                  }),
                ],
              })
            : (0, m.jsxs)(m.Fragment, {
                children: [
                  (0, m.jsx)("div", {
                    className: "bn-trades",
                    role: "tablist",
                    "aria-label": i("trades"),
                    children: h$.map((p) =>
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          role: "tab",
                          "aria-selected": F === p,
                          className: "bn-pill" + (F === p ? " is-active" : ""),
                          onClick: () => Q(p),
                          children: r(Ul[p]),
                        },
                        p,
                      ),
                    ),
                  }),
                  (0, m.jsxs)("p", {
                    className: "bn-trade-count",
                    children: [r(d), " \u00b7 ", K.length],
                  }),
                  (0, m.jsx)("ul", {
                    className: "bn-trade-list",
                    children: K.map((p) =>
                      (0, m.jsxs)(
                        "li",
                        {
                          className: "bn-trade-card",
                          children: [
                            (0, m.jsxs)("button", {
                              type: "button",
                              className: "bn-trade-head",
                              onClick: () =>
                                n.openUser({ type: "demo", proId: p.id }),
                              children: [
                                (0, m.jsx)(Zn, {
                                  initials: r(p.initials),
                                  tint: p.tint,
                                  size: 46,
                                  photo: p.photo,
                                }),
                                (0, m.jsxs)("span", {
                                  className: "bn-trade-who",
                                  children: [
                                    (0, m.jsxs)("span", {
                                      className: "bn-name-row",
                                      children: [
                                        (0, m.jsx)("span", {
                                          className: "bn-name",
                                          children: r(p.name),
                                        }),
                                        p.verified &&
                                          (0, m.jsx)(dn, { size: 14 }),
                                      ],
                                    }),
                                    (0, m.jsxs)("span", {
                                      className: "bn-meta",
                                      children: [
                                        r(p.title),
                                        " \u00b7 ",
                                        r(p.location),
                                      ],
                                    }),
                                    (0, m.jsxs)("span", {
                                      className: "bn-pro-stats",
                                      children: [
                                        (0, m.jsxs)("span", {
                                          className: "bn-star",
                                          children: [
                                            (0, m.jsx)(f, {
                                              name: "spark",
                                              size: 12,
                                              filled: !0,
                                            }),
                                            p.rating.toFixed(1),
                                          ],
                                        }),
                                        (0, m.jsxs)("span", {
                                          children: [p.jobs, " ", i("jobs")],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, m.jsx)(f, { name: "chevron", size: 16 }),
                              ],
                            }),
                            (0, m.jsx)("p", {
                              className: "bn-trade-line",
                              children: r(p.bio),
                            }),
                            !!p.work?.length &&
                              (0, m.jsx)("div", {
                                className: "bn-trade-photos",
                                children: p.work
                                  .slice(0, 3)
                                  .map((A, k) =>
                                    (0, m.jsx)(
                                      "button",
                                      {
                                        type: "button",
                                        onClick: () =>
                                          n.openUser({
                                            type: "demo",
                                            proId: p.id,
                                          }),
                                        "aria-label": r(p.title),
                                        children: (0, m.jsx)("img", {
                                          src: A,
                                          alt: "",
                                          loading: "lazy",
                                        }),
                                      },
                                      A + k,
                                    ),
                                  ),
                              }),
                            (0, m.jsxs)("div", {
                              className: "bn-pro-actions",
                              children: [
                                (0, m.jsxs)("button", {
                                  type: "button",
                                  className: "bn-mini-btn is-primary",
                                  onClick: () => u(p),
                                  children: [
                                    (0, m.jsx)(f, { name: "chat", size: 14 }),
                                    (0, m.jsx)("span", {
                                      children: i("reelsContact"),
                                    }),
                                  ],
                                }),
                                (0, m.jsx)("button", {
                                  type: "button",
                                  className: "bn-mini-btn",
                                  onClick: () =>
                                    n.openUser({ type: "demo", proId: p.id }),
                                  children: i("viewProfile"),
                                }),
                              ],
                            }),
                          ],
                        },
                        p.id,
                      ),
                    ),
                  }),
                ],
              }),
        b &&
          (0, m.jsx)(aa, {
            value: c,
            onChange: T,
            count: y.length,
            onClose: () => q(!1),
            t: (p) => i(p),
          }),
      ],
    });
  }
  function W1({ onCreate: e, onCancel: n }) {
    let i = (0, ae.useContext)(qe),
      { t: r } = i,
      [stp, s] = (0, ae.useState)("");
    if (stp) return (0, m.jsx)(W1f, { onCreate: e, onCancel: n, mode: stp });
    return (0, m.jsxs)("div", {
      className: "bn-screen bn-create",
      children: [
        (0, m.jsxs)("div", {
          className: "bn-screen-head",
          children: [
            (0, m.jsx)("button", {
              type: "button",
              className: "bn-icon-btn bn-flip",
              onClick: n,
              "aria-label": r("back"),
              children: (0, m.jsx)(f, { name: "back", size: 20 }),
            }),
            (0, m.jsx)("h1", {
              className: "bn-screen-title",
              children: r("create"),
            }),
          ],
        }),
        (0, m.jsxs)("div", {
          className: "bn-create-menu",
          children: [
            (0, m.jsxs)("button", {
              type: "button",
              className: "bn-create-opt",
              onClick: () => s("photos"),
              children: [
                (0, m.jsx)(f, { name: "grid", size: 22 }),
                (0, m.jsxs)("span", {
                  className: "bn-create-opt-body",
                  children: [
                    (0, m.jsx)("b", { children: r("postPhotos") }),
                    (0, m.jsx)("i", { children: r("postPhotosHint") }),
                  ],
                }),
              ],
            }),
            (0, m.jsxs)("button", {
              type: "button",
              className: "bn-create-opt",
              onClick: () => s("video"),
              children: [
                (0, m.jsx)(f, { name: "reels", size: 22 }),
                (0, m.jsxs)("span", {
                  className: "bn-create-opt-body",
                  children: [
                    (0, m.jsx)("b", { children: r("postVideo") }),
                    (0, m.jsx)("i", { children: r("postVideoHint") }),
                  ],
                }),
              ],
            }),
            (0, m.jsxs)("button", {
              type: "button",
              className: "bn-create-opt",
              onClick: () => {
                (__storyPick && __storyPick(), n());
              },
              children: [
                (0, m.jsx)(f, { name: "plus", size: 22 }),
                (0, m.jsxs)("span", {
                  className: "bn-create-opt-body",
                  children: [
                    (0, m.jsx)("b", { children: r("addStory") }),
                    (0, m.jsx)("i", { children: r("addStoryHint") }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function W1f({ onCreate: e, onCancel: n, mode: md = "photos" }) {
    let i = (0, ae.useContext)(qe),
      { t: r } = i,
      [t, s] = (0, ae.useState)("apartment"),
      [o, U] = (0, ae.useState)(""),
      [a, c] = (0, ae.useState)(""),
      [T, b] = (0, ae.useState)(""),
      [mp, setMp] = (0, ae.useState)(null),
      [q, F] = (0, ae.useState)(""),
      [Q, y] = (0, ae.useState)(""),
      [K, d] = (0, ae.useState)(""),
      [u, p] = (0, ae.useState)([Mr[0]]),
      [A, k] = (0, ae.useState)(!1),
      [I, R] = (0, ae.useState)(null),
      [dFin, sFin] = (0, ae.useState)(""),
      [dPay, sPay] = (0, ae.useState)("cash"),
      [dNeg, sNeg] = (0, ae.useState)(!1),
      [dFlr, sFlr] = (0, ae.useState)(""),
      [dFeat, sFeat] = (0, ae.useState)([]),
      [dNear, sNear] = (0, ae.useState)([]),
      [dDown, sDown] = (0, ae.useState)(""),
      [dErr, sErr] = (0, ae.useState)(""),
      h = i.mode === "live",
      M = (0, ae.useRef)(null),
      j = 10;
    function E(N) {
      return new Promise((ce) => {
        let J = URL.createObjectURL(N),
          B = new Image();
        ((B.onload = () => {
          let H = Math.min(1, 1200 / Math.max(B.width, B.height)),
            ie = document.createElement("canvas");
          ((ie.width = Math.round(B.width * H)),
            (ie.height = Math.round(B.height * H)));
          let me = ie.getContext("2d");
          (me && me.drawImage(B, 0, 0, ie.width, ie.height),
            URL.revokeObjectURL(J),
            ce(ie.toDataURL("image/jpeg", 0.8)));
        }),
          (B.onerror = () => {
            (URL.revokeObjectURL(J), ce(""));
          }),
          (B.src = J));
      });
    }
    async function V(N) {
      if (!N || !N.length) return;
      let ce = N[0];
      if (ce && ce.type.startsWith("video/")) {
        R(ce);
        return;
      }
      let J = j - u.length;
      if (J <= 0) return;
      let B = Array.from(N).slice(0, J);
      k(!0);
      let H = [];
      for (let ie of B)
        if (h) {
          let me = await i.uploadPhotoFile(ie);
          me && H.push(me);
        } else {
          let me = await E(ie);
          me && H.push(me);
        }
      (p((ie) => [...ie, ...H].slice(0, j)), k(!1));
    }
    function Z(N) {
      (R(null),
        p((ce) =>
          [
            N.videoUrl,
            ...(N.coverUrl ? [N.coverUrl] : []),
            ...ce.filter((J) => J !== Mr[0]),
          ].slice(0, j),
        ));
    }
    function w(N) {
      p((ce) => ce.filter((J, B) => B !== N));
    }
    function Y(N) {
      p((ce) => (ce.includes(N) || ce.length >= j ? ce : [...ce, N]));
    }
    let [re, de] = (0, ae.useState)(!1),
      fe = o.trim().length > 0 && a.trim().length > 0;
    function S() {
      if (!fe) {
        de(!0);
        return;
      }
      let PZ = Number(_arxLatin(String(a)).replace(/[^0-9.]/g, "")) || 0,
        SZ = Number(_arxLatin(String(Q)).replace(/[^0-9.]/g, "")) || 0,
        PR = t === "apartment" || t === "villa";
      if (PZ <= 0) {
        sErr(r("priceSane"));
        return;
      }
      if (PR && (PZ < 100000 || PZ > 500000000)) {
        sErr(r("priceSane"));
        return;
      }
      if (PR && (SZ < 20 || SZ > 5000)) {
        sErr(r("sizeSane"));
        return;
      }
      if (PR && SZ > 0 && (PZ / SZ < 3000 || PZ / SZ > 400000)) {
        sErr(r("ppmSane"));
        return;
      }
      let FL =
        dFlr === "" ? null : Number(_arxLatin(String(dFlr)).replace(/[^0-9]/g, "")) || 0;
      if (PR && FL !== null && (FL < 0 || FL > 60)) {
        sErr(r("floorSane"));
        return;
      }
      let DN = Number(_arxLatin(String(dDown)).replace(/[^0-9.]/g, "")) || 0;
      if (PR && dPay === "installment" && (DN <= 0 || DN >= PZ)) {
        sErr(r("downSane"));
        return;
      }
      sErr("");
      e({
        title: o.trim(),
        price: a.trim(),
        location: T.trim(),
        description: K.trim(),
        photo: u[0] ?? "",
        photos: u,
        kind: t,
        bedrooms: q.trim(),
        sizeSqm: Q.trim(),
        map: mp,
        details: PR
          ? {
              v: 1,
              finishing: dFin || null,
              payment: dPay,
              negotiable: !!dNeg,
              floor: FL,
              down: dPay === "installment" ? DN : null,
              features: dFeat,
              nearby: dNear,
            }
          : { v: 1, nearby: dNear },
      });
    }
    return (0, m.jsxs)("div", {
      className: "bn-screen bn-create",
      children: [
        (0, m.jsxs)("div", {
          className: "bn-screen-head",
          children: [
            (0, m.jsx)("button", {
              type: "button",
              className: "bn-icon-btn bn-flip",
              onClick: n,
              "aria-label": r("back"),
              children: (0, m.jsx)(f, { name: "back", size: 20 }),
            }),
            (0, m.jsx)("h1", {
              className: "bn-screen-title",
              children: r("newPost"),
            }),
          ],
        }),
        /* Whether this post is real or only on this device has to be visible
           before a word is typed, not in small grey text under the button. */
        (0, m.jsx)("p", {
          className:
            "bn-create-mode " + (h ? "is-live" : "is-demo"),
          children: r(h ? "createLiveBanner" : "createDemoBanner"),
        }),
        (0, m.jsx)("p", {
          className: "bn-field-label",
          children: r("postKind"),
        }),
        (0, m.jsx)("div", {
          className: "bn-kinds",
          children: ["apartment", "villa", "contractor", "worker"].map((N) =>
            (0, m.jsx)(
              "button",
              {
                type: "button",
                className: "bn-kind" + (t === N ? " is-active" : ""),
                onClick: () => s(N),
                children: r(N),
              },
              N,
            ),
          ),
        }),
        (0, m.jsxs)("label", {
          className: "bn-field",
          children: [
            (0, m.jsx)("span", {
              className: "bn-field-label",
              children: r("title"),
            }),
            (0, m.jsx)("input", {
              className: "bn-input",
              value: o,
              onChange: (N) => {
                (U(N.target.value), de(!1));
              },
              placeholder: r("titleHint"),
            }),
          ],
        }),
        (0, m.jsxs)("div", {
          className: "bn-field-row",
          children: [
            (0, m.jsxs)("label", {
              className: "bn-field",
              children: [
                (0, m.jsx)("span", {
                  className: "bn-field-label",
                  children: r("price"),
                }),
                (0, m.jsx)("input", {
                  className: "bn-input",
                  value: a,
                  onChange: (N) => {
                    (c(N.target.value), de(!1));
                  },
                  /* typing stays Latin; the field shows the number the way the
                     cards print it once he leaves it */
                  onFocus: () => c(_arxLatin(a)),
                  onBlur: () => c(_arxFmtAr(a)),
                  placeholder: r("priceHint"),
                  inputMode: "numeric",
                }),
              ],
            }),
            (0, m.jsxs)("label", {
              className: "bn-field",
              children: [
                (0, m.jsx)("span", {
                  className: "bn-field-label",
                  children: r("location"),
                }),
                (0, m.jsx)("input", {
                  className: "bn-input",
                  value: T,
                  onChange: (N) => b(N.target.value),
                  placeholder: r("locationHint"),
                }),
              ],
            }),
          ],
        }),
        (0, m.jsxs)("div", {
          className: "bn-field-row",
          children: [
            (0, m.jsxs)("label", {
              className: "bn-field",
              children: [
                (0, m.jsx)("span", {
                  className: "bn-field-label",
                  children: e.lang === "en" ? "Location on the map" : "الموقع على الخريطة",
                }),
                (0, m.jsx)("button", {
                  type: "button",
                  className: "bn-ghost-btn",
                  onClick: () => {
                    window.arxMapPick({
                      lat: mp && mp.lat,
                      lng: mp && mp.lng,
                      url: mp && mp.url,
                      lang: e.lang || "ar",
                    }).then(function (v) {
                      if (!v) return;
                      setMp(v);
                      if (!T.trim() && v.city) b(v.city);
                    });
                  },
                  children: mp
                    ? e.lang === "en"
                      ? "Location pinned"
                      : "تم تحديد الموقع"
                    : e.lang === "en"
                      ? "Pick it on the map"
                      : "اختار الموقع على الخريطة",
                }),
              ],
            }),
          ],
        }),
        (0, m.jsxs)("div", {
          className: "bn-field-row",
          children: [
            (0, m.jsxs)("label", {
              className: "bn-field",
              children: [
                (0, m.jsx)("span", {
                  className: "bn-field-label",
                  children: r("bedroomsLabel"),
                }),
                (0, m.jsx)("input", {
                  className: "bn-input",
                  value: q,
                  onChange: (N) => F(N.target.value),
                  onFocus: () => F(_arxLatin(q)),
                  onBlur: () => F(_arxFmtAr(q, false)),
                  placeholder: r("bedroomsHint"),
                  inputMode: "numeric",
                }),
              ],
            }),
            (0, m.jsxs)("label", {
              className: "bn-field",
              children: [
                (0, m.jsx)("span", {
                  className: "bn-field-label",
                  children: r("sizeLabel"),
                }),
                (0, m.jsx)("input", {
                  className: "bn-input",
                  value: Q,
                  onChange: (N) => y(N.target.value),
                  onFocus: () => y(_arxLatin(Q)),
                  onBlur: () => y(_arxFmtAr(Q, false)),
                  placeholder: r("sizeHint"),
                  inputMode: "numeric",
                }),
              ],
            }),
          ],
        }),
        (0, m.jsxs)("label", {
          className: "bn-field",
          children: [
            (0, m.jsx)("span", {
              className: "bn-field-label",
              children: r("description"),
            }),
            (0, m.jsx)("textarea", {
              className: "bn-input bn-textarea",
              value: K,
              onChange: (N) => d(N.target.value),
              placeholder: r("descriptionHint"),
              rows: 3,
            }),
          ],
        }),
        (t === "apartment" || t === "villa") &&
          (0, m.jsxs)(m.Fragment, {
            children: [
              (0, m.jsxs)("div", {
                className: "bn-field",
                children: [
                  (0, m.jsx)("span", {
                    className: "bn-field-label",
                    children: r("finishingLabel"),
                  }),
                  (0, m.jsx)("div", {
                    className: "bn-chip-row",
                    children: [
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFin === "finishingSuper" ? " is-on" : ""),
                          onClick: () => sFin("finishingSuper"),
                          children: r("finishingSuper"),
                        },
                        "finishingSuper",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFin === "finishingSemi" ? " is-on" : ""),
                          onClick: () => sFin("finishingSemi"),
                          children: r("finishingSemi"),
                        },
                        "finishingSemi",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFin === "finishingCore" ? " is-on" : ""),
                          onClick: () => sFin("finishingCore"),
                          children: r("finishingCore"),
                        },
                        "finishingCore",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFin === "finishingFurnished" ? " is-on" : ""),
                          onClick: () => sFin("finishingFurnished"),
                          children: r("finishingFurnished"),
                        },
                        "finishingFurnished",
                      ),
                    ],
                  }),
                ],
              }),
              (0, m.jsxs)("div", {
                className: "bn-field",
                children: [
                  (0, m.jsx)("span", {
                    className: "bn-field-label",
                    children: r("paymentLabel"),
                  }),
                  (0, m.jsx)("div", {
                    className: "bn-chip-row",
                    children: [
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" + (dPay === "cash" ? " is-on" : ""),
                          onClick: () => sPay("cash"),
                          children: r("cash"),
                        },
                        "cash",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dPay === "installment" ? " is-on" : ""),
                          onClick: () => sPay("installment"),
                          children: r("installment"),
                        },
                        "installment",
                      ),
                    ],
                  }),
                ],
              }),
              dPay === "installment" &&
                (0, m.jsxs)("label", {
                  className: "bn-field",
                  children: [
                    (0, m.jsx)("span", {
                      className: "bn-field-label",
                      children: r("downLabel"),
                    }),
                    (0, m.jsx)("input", {
                      className: "bn-input",
                      value: dDown,
                      onChange: (N) => sDown(N.target.value),
                      placeholder: r("downHint"),
                      inputMode: "numeric",
                    }),
                  ],
                }),
              (0, m.jsx)("button", {
                type: "button",
                className: "bn-chip" + (dNeg ? " is-on" : ""),
                onClick: () => sNeg(!dNeg),
                children: r("negotiableLabel"),
              }),
              (0, m.jsxs)("label", {
                className: "bn-field",
                children: [
                  (0, m.jsx)("span", {
                    className: "bn-field-label",
                    children: r("floorLabel"),
                  }),
                  (0, m.jsx)("input", {
                    className: "bn-input",
                    value: dFlr,
                    onChange: (N) => sFlr(N.target.value),
                    placeholder: r("floorHint"),
                    inputMode: "numeric",
                  }),
                ],
              }),
              (0, m.jsxs)("div", {
                className: "bn-field",
                children: [
                  (0, m.jsx)("span", {
                    className: "bn-field-label",
                    children: r("featuresLabel"),
                  }),
                  (0, m.jsx)("div", {
                    className: "bn-chip-row",
                    children: [
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFeat.includes("featBalcony") ? " is-on" : ""),
                          onClick: () =>
                            sFeat((N) =>
                              N.includes("featBalcony")
                                ? N.filter((ce) => ce !== "featBalcony")
                                : [...N, "featBalcony"],
                            ),
                          children: r("featBalcony"),
                        },
                        "featBalcony",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFeat.includes("featGarage") ? " is-on" : ""),
                          onClick: () =>
                            sFeat((N) =>
                              N.includes("featGarage")
                                ? N.filter((ce) => ce !== "featGarage")
                                : [...N, "featGarage"],
                            ),
                          children: r("featGarage"),
                        },
                        "featGarage",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFeat.includes("featLift") ? " is-on" : ""),
                          onClick: () =>
                            sFeat((N) =>
                              N.includes("featLift")
                                ? N.filter((ce) => ce !== "featLift")
                                : [...N, "featLift"],
                            ),
                          children: r("featLift"),
                        },
                        "featLift",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFeat.includes("featSecurity") ? " is-on" : ""),
                          onClick: () =>
                            sFeat((N) =>
                              N.includes("featSecurity")
                                ? N.filter((ce) => ce !== "featSecurity")
                                : [...N, "featSecurity"],
                            ),
                          children: r("featSecurity"),
                        },
                        "featSecurity",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFeat.includes("featPool") ? " is-on" : ""),
                          onClick: () =>
                            sFeat((N) =>
                              N.includes("featPool")
                                ? N.filter((ce) => ce !== "featPool")
                                : [...N, "featPool"],
                            ),
                          children: r("featPool"),
                        },
                        "featPool",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFeat.includes("featGarden") ? " is-on" : ""),
                          onClick: () =>
                            sFeat((N) =>
                              N.includes("featGarden")
                                ? N.filter((ce) => ce !== "featGarden")
                                : [...N, "featGarden"],
                            ),
                          children: r("featGarden"),
                        },
                        "featGarden",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFeat.includes("featAC") ? " is-on" : ""),
                          onClick: () =>
                            sFeat((N) =>
                              N.includes("featAC")
                                ? N.filter((ce) => ce !== "featAC")
                                : [...N, "featAC"],
                            ),
                          children: r("featAC"),
                        },
                        "featAC",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dFeat.includes("featKitchen") ? " is-on" : ""),
                          onClick: () =>
                            sFeat((N) =>
                              N.includes("featKitchen")
                                ? N.filter((ce) => ce !== "featKitchen")
                                : [...N, "featKitchen"],
                            ),
                          children: r("featKitchen"),
                        },
                        "featKitchen",
                      ),
                    ],
                  }),
                ],
              }),
              (0, m.jsxs)("div", {
                className: "bn-field",
                children: [
                  (0, m.jsx)("span", {
                    className: "bn-field-label",
                    children: r("nearbyLabel"),
                  }),
                  (0, m.jsx)("div", {
                    className: "bn-chip-row",
                    children: [
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dNear.includes("nearMetro") ? " is-on" : ""),
                          onClick: () =>
                            sNear((N) =>
                              N.includes("nearMetro")
                                ? N.filter((ce) => ce !== "nearMetro")
                                : [...N, "nearMetro"],
                            ),
                          children: r("nearMetro"),
                        },
                        "nearMetro",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dNear.includes("nearSchools") ? " is-on" : ""),
                          onClick: () =>
                            sNear((N) =>
                              N.includes("nearSchools")
                                ? N.filter((ce) => ce !== "nearSchools")
                                : [...N, "nearSchools"],
                            ),
                          children: r("nearSchools"),
                        },
                        "nearSchools",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dNear.includes("nearUni") ? " is-on" : ""),
                          onClick: () =>
                            sNear((N) =>
                              N.includes("nearUni")
                                ? N.filter((ce) => ce !== "nearUni")
                                : [...N, "nearUni"],
                            ),
                          children: r("nearUni"),
                        },
                        "nearUni",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dNear.includes("nearMall") ? " is-on" : ""),
                          onClick: () =>
                            sNear((N) =>
                              N.includes("nearMall")
                                ? N.filter((ce) => ce !== "nearMall")
                                : [...N, "nearMall"],
                            ),
                          children: r("nearMall"),
                        },
                        "nearMall",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dNear.includes("nearHospital") ? " is-on" : ""),
                          onClick: () =>
                            sNear((N) =>
                              N.includes("nearHospital")
                                ? N.filter((ce) => ce !== "nearHospital")
                                : [...N, "nearHospital"],
                            ),
                          children: r("nearHospital"),
                        },
                        "nearHospital",
                      ),
                      (0, m.jsx)(
                        "button",
                        {
                          type: "button",
                          className:
                            "bn-chip" +
                            (dNear.includes("nearClub") ? " is-on" : ""),
                          onClick: () =>
                            sNear((N) =>
                              N.includes("nearClub")
                                ? N.filter((ce) => ce !== "nearClub")
                                : [...N, "nearClub"],
                            ),
                          children: r("nearClub"),
                        },
                        "nearClub",
                      ),
                    ],
                  }),
                ],
              }),
            ],
          }),
        dErr &&
          (0, m.jsx)("p", {
            className: "bn-form-error",
            role: "alert",
            children: dErr,
          }),
        (0, m.jsxs)("p", {
          className: "bn-field-label",
          children: [
            r("photo"),
            " ",
            (0, m.jsxs)("span", {
              className: "bn-count",
              children: [u.length, "/", j],
            }),
          ],
        }),
        u.length > 0 &&
          (0, m.jsx)("ul", {
            className: "bn-pick-strip",
            children: u.map((N, ce) =>
              (0, m.jsxs)(
                "li",
                {
                  children: [
                    /\.(mp4|webm|mov|m4v)(\?|$)/i.test(N)
                      ? (0, m.jsx)("video", {
                          src: N,
                          muted: !0,
                          playsInline: !0,
                          preload: "metadata",
                        })
                      : (0, m.jsx)("img", { src: N, alt: "" }),
                    (0, m.jsx)("span", {
                      className: "bn-pick-order",
                      children: ce + 1,
                    }),
                    (0, m.jsx)("button", {
                      type: "button",
                      className: "bn-pick-remove",
                      onClick: () => w(ce),
                      "aria-label": r("removePhoto"),
                      children: (0, m.jsx)(f, { name: "close", size: 12 }),
                    }),
                  ],
                },
                N.slice(0, 24) + ce,
              ),
            ),
          }),
        (0, m.jsxs)("div", {
          className: "bn-live-upload",
          children: [
            (0, m.jsxs)("button", {
              type: "button",
              className: "bn-ghost-btn",
              onClick: () => M.current?.click(),
              disabled: A || u.length >= j,
              children: [
                (0, m.jsx)(f, { name: "camera", size: 15 }),
                (0, m.jsx)("span", {
                  children: r(
                    A
                      ? "liveUploading"
                      : md === "video"
                        ? "pickVideo"
                        : "addPhotos",
                  ),
                }),
              ],
            }),
            (0, m.jsx)("input", {
              ref: M,
              type: "file",
              accept: md === "video" ? "video/*" : "image/*,video/*",
              multiple: !0,
              className: "bn-file",
              onChange: (N) => {
                (V(N.target.files), (N.currentTarget.value = ""));
              },
            }),
          ],
        }),
        (0, m.jsx)("div", {
          className: "bn-photo-picker",
          style: md === "video" ? { display: "none" } : void 0,
          children: Mr.slice(0, 10).map((N) =>
            (0, m.jsx)(
              "button",
              {
                type: "button",
                className: "bn-thumb" + (u.includes(N) ? " is-active" : ""),
                onClick: () => Y(N),
                "aria-pressed": u.includes(N),
                children: (0, m.jsx)("img", { src: N, alt: "" }),
              },
              N,
            ),
          ),
        }),
        (0, m.jsx)("p", {
          className: "bn-sample-note",
          children: r("photoHint"),
        }),
        (0, m.jsxs)("div", {
          className: "bn-create-foot",
          children: [
            re &&
              (0, m.jsx)("p", {
                className: "bn-error",
                children: r("needFields"),
              }),
            (0, m.jsx)("button", {
              type: "button",
              className: "bn-primary-btn bn-shimmer",
              onClick: S,
              disabled: !fe,
              children: r("publish"),
            }),
          ],
        }),
        (0, m.jsx)("p", {
          className: "bn-note bn-center",
          children: r(h ? "liveAdminNote" : "publishHint"),
        }),
        I &&
          (0, m.jsx)(k1, {
            file: I,
            live: h,
            upload: (N) => i.uploadPhotoFile(N),
            onCancel: () => R(null),
            onDone: Z,
            t: r,
          }),
      ],
    });
  }
  function G1({ chats: e, onOpen: n }) {
    let i = (0, ae.useContext)(qe),
      { t: r, tr: t } = i,
      [s, o] = (0, ae.useState)(null),
      [U, a] = (0, ae.useState)(!1),
      [c, T] = (0, ae.useState)(!1);
    return (
      (0, ae.useEffect)(() => {
        if (c || !e.length) return;
        let b = window.setTimeout(() => {
          (o(e[0]), T(!0));
        }, 4200);
        return () => window.clearTimeout(b);
      }, [e, c]),
      (0, m.jsxs)("div", {
        className: "bn-screen",
        children: [
          (0, m.jsx)("h1", {
            className: "bn-screen-title",
            children: r("chats"),
          }),
          s &&
            !U &&
            (0, m.jsxs)("div", {
              className: "bn-incoming",
              role: "status",
              children: [
                (0, m.jsx)(Zn, {
                  initials: t(s.initials),
                  tint: s.tint,
                  size: 40,
                }),
                (0, m.jsxs)("div", {
                  className: "bn-incoming-body",
                  children: [
                    (0, m.jsx)("span", {
                      className: "bn-incoming-label",
                      children: r("incomingDemo"),
                    }),
                    (0, m.jsx)("span", {
                      className: "bn-incoming-name",
                      children: t(s.name),
                    }),
                  ],
                }),
                (0, m.jsx)("button", {
                  type: "button",
                  className: "bn-incoming-btn is-decline",
                  onClick: () => {
                    (o(null), i.setFlash(r("decline") + " \u00b7 " + t(s.name)));
                  },
                  "aria-label": r("decline"),
                  children: (0, m.jsx)(f, { name: "phone-down", size: 17 }),
                }),
                (0, m.jsx)("button", {
                  type: "button",
                  className: "bn-incoming-btn is-accept",
                  onClick: () => a(!0),
                  "aria-label": r("accept"),
                  children: (0, m.jsx)(f, { name: "phone", size: 17 }),
                }),
              ],
            }),
          e.length === 0 &&
            (0, m.jsx)("p", { className: "bn-empty", children: r("noChats") }),
          (0, m.jsx)("ul", {
            className: "bn-chat-list",
            children: e.map((b) => {
              let q = b.messages[b.messages.length - 1];
              return (0, m.jsx)(
                "li",
                {
                  children: (0, m.jsxs)("button", {
                    type: "button",
                    className: "bn-chat-row",
                    onClick: () => n(b.id),
                    children: [
                      (0, m.jsx)(Zn, {
                        initials: t(b.initials),
                        tint: b.tint,
                        size: 46,
                      }),
                      (0, m.jsxs)("span", {
                        className: "bn-chat-row-body",
                        children: [
                          (0, m.jsxs)("span", {
                            className: "bn-chat-row-top",
                            children: [
                              (0, m.jsx)("span", {
                                className: "bn-name",
                                children: t(b.name),
                              }),
                              b.verified && (0, m.jsx)(dn, { size: 13 }),
                              (0, m.jsx)("span", {
                                className: "bn-chat-stamp",
                                children: t(b.stamp),
                              }),
                            ],
                          }),
                          (0, m.jsx)("span", {
                            className: "bn-chat-preview",
                            children: q
                              ? Dt(
                                  typeof q.text == "string"
                                    ? q.text
                                    : t(q.text),
                                )
                                ? "\u{1F4F7} " +
                                  (Dt(
                                    typeof q.text == "string"
                                      ? q.text
                                      : t(q.text),
                                  ).text || r("story"))
                                : t(q.text)
                              : "",
                          }),
                        ],
                      }),
                      b.unread > 0 &&
                        (0, m.jsx)(
                          "span",
                          {
                            className: "bn-unread bn-badge-pop",
                            children: b.unread,
                          },
                          b.unread,
                        ),
                    ],
                  }),
                },
                b.id,
              );
            }),
          }),
          s &&
            U &&
            (0, m.jsx)(Ql, {
              name: t(s.name),
              initials: t(s.initials),
              tint: s.tint,
              mode: "incoming",
              answered: !0,
              t: r,
              onClose: (b) => {
                (a(!1),
                  o(null),
                  i.setFlash(r(b === "declined" ? "decline" : "endCall")));
              },
            }),
        ],
      })
    );
  }
  function V1({
    chat: e,
    onSend: n,
    onBack: i,
    reactions: r = [],
    meId: t = "",
    onReact: s,
    onSendVoice: o,
    initialDraft: U = "",
  }) {
    let a = (0, ae.useContext)(qe),
      { t: c, tr: T } = a,
      [b, q] = (0, ae.useState)(U),
      [F, Q] = (0, ae.useState)(null),
      [y, K] = (0, ae.useState)(!1),
      d = (0, ae.useRef)(null),
      u = (0, ae.useRef)(null),
      [p, A] = (0, ae.useState)(null),
      [k, I] = (0, ae.useState)("idle"),
      [R, h] = (0, ae.useState)(0),
      [M, j] = (0, ae.useState)(""),
      E = (0, ae.useRef)(null),
      V = (0, ae.useRef)([]),
      Z = (0, ae.useRef)(null),
      w = (0, ae.useRef)(null);
    function Y() {
      (w.current &&
        (w.current.getTracks().forEach((O) => O.stop()), (w.current = null)),
        Z.current && (window.clearInterval(Z.current), (Z.current = null)));
    }
    async function re() {
      if ((j(""), !!o)) {
        if (
          !navigator.mediaDevices ||
          !navigator.mediaDevices.getUserMedia ||
          typeof MediaRecorder > "u"
        ) {
          j(c("voiceUnsupported"));
          return;
        }
        try {
          let O = await navigator.mediaDevices.getUserMedia({ audio: !0 });
          ((w.current = O), (V.current = []));
          let We = new MediaRecorder(O);
          ((We.ondataavailable = (Fe) => {
            Fe.data && Fe.data.size && V.current.push(Fe.data);
          }),
            (We.onstop = () => {
              let Fe = new Blob(V.current, {
                type: We.mimeType || "audio/webm",
              });
              if (((V.current = []), de.current)) {
                de.current = !1;
                return;
              }
              if (!Fe.size) {
                (j(c("voiceEmpty")), I("idle"));
                return;
              }
              let Ce = Math.max(1, fe.current);
              (I("uploading"),
                o(Fe, Ce),
                window.setTimeout(() => I("idle"), 400));
            }),
            (E.current = We),
            (de.current = !1),
            (fe.current = 0),
            h(0),
            I("recording"),
            We.start(),
            (Z.current = window.setInterval(() => {
              ((fe.current += 1), h(fe.current));
            }, 1e3)));
        } catch (O) {
          let We = O;
          (j(
            We.name === "NotAllowedError" || We.name === "SecurityError"
              ? c("voiceDenied")
              : c("voiceFailed"),
          ),
            Y());
        }
      }
    }
    let de = (0, ae.useRef)(!1),
      fe = (0, ae.useRef)(0);
    function S() {
      ((de.current = !0),
        E.current && E.current.state !== "inactive" && E.current.stop(),
        Y(),
        I("idle"),
        h(0));
    }
    function N() {
      (E.current && E.current.state !== "inactive" && E.current.stop(), Y());
    }
    let ce = (0, ae.useRef)(null),
      J = (0, ae.useRef)(null);
    (0, ae.useEffect)(() => {
      J.current && J.current.scrollIntoView({ block: "nearest" });
    }, [e.messages.length]);
    let B = [
      "\u2764\uFE0F",
      "\u{1F44D}",
      "\u{1F602}",
      "\u{1F62E}",
      "\u{1F622}",
    ];
    function H(O) {
      let We = r.filter((Ce) => Ce.message_id === O),
        Fe = [];
      for (let Ce of We) {
        let Dn = Fe.find((Jt) => Jt.emoji === Ce.emoji);
        Dn
          ? ((Dn.count += 1), (Dn.mine = Dn.mine || Ce.user_id === t))
          : Fe.push({ emoji: Ce.emoji, count: 1, mine: Ce.user_id === t });
      }
      return Fe;
    }
    function ie() {
      if (e.otherId) {
        a.openUser({ type: "live", id: e.otherId });
        return;
      }
      let O = a.posts.find((We) => We.id === e.postId);
      O
        ? a.openUser({ type: "demo", authorId: O.authorId })
        : a.openUser({
            type: "demo",
            name: e.name,
            initials: e.initials,
            tint: e.tint,
            verified: e.verified,
          });
    }
    function me() {
      let O = b.trim();
      O && (n(O), q(""));
    }
    function P(O) {
      O && n("", O);
    }
    return (0, m.jsxs)("div", {
      className: "bn-screen bn-chat",
      children: [
        (0, m.jsxs)("div", {
          className: "bn-chat-head",
          children: [
            (0, m.jsx)("button", {
              type: "button",
              className: "bn-icon-btn bn-flip",
              onClick: i,
              "aria-label": c("back"),
              children: (0, m.jsx)(f, { name: "back", size: 20 }),
            }),
            (0, m.jsxs)("span", {
              className: "bn-avatar-online bn-tap",
              role: "button",
              tabIndex: 0,
              onClick: () => ie(),
              children: [
                (0, m.jsx)(Zn, {
                  initials: T(e.initials),
                  tint: e.tint,
                  size: 36,
                }),
                (0, m.jsx)("span", {
                  className: "bn-online-dot",
                  "aria-hidden": "true",
                }),
              ],
            }),
            (0, m.jsxs)("div", {
              className: "bn-chat-who bn-tap",
              role: "button",
              tabIndex: 0,
              onClick: () => ie(),
              children: [
                (0, m.jsxs)("div", {
                  className: "bn-name-row",
                  children: [
                    (0, m.jsx)("span", {
                      className: "bn-name",
                      children: T(e.name),
                    }),
                    e.verified && (0, m.jsx)(dn, { size: 13 }),
                  ],
                }),
                (0, m.jsx)("div", {
                  className: "bn-meta",
                  children: (0, m.jsx)("span", {
                    className: "bn-online-text",
                    children: c("onlineNow"),
                  }),
                }),
              ],
            }),
            (0, m.jsx)("button", {
              type: "button",
              className: "bn-icon-btn",
              onClick: () => A("outgoing"),
              "aria-label": c("voiceCall"),
              children: (0, m.jsx)(f, { name: "phone", size: 19 }),
            }),
          ],
        }),
        (0, m.jsx)("p", {
          className: "bn-demo-strip",
          children: a.mode === "live" ? c("liveChat") : c("demoChat"),
        }),
        (0, m.jsxs)("div", {
          className: "bn-messages",
          children: [
            (0, m.jsx)("p", { className: "bn-day", children: c("today") }),
            e.messages.map((O) => {
              let We = H(O.id);
              return (0, m.jsx)(
                "div",
                {
                  className:
                    "bn-msg " + (O.from === "me" ? "is-me" : "is-them"),
                  children: (0, m.jsxs)("div", {
                    className: "bn-msg-col",
                    onPointerDown: () => {
                      d.current = window.setTimeout(() => Q(O.id), 420);
                    },
                    onPointerUp: () => {
                      d.current &&
                        (window.clearTimeout(d.current), (d.current = null));
                    },
                    onPointerLeave: () => {
                      d.current &&
                        (window.clearTimeout(d.current), (d.current = null));
                    },
                    children: [
                      (0, m.jsxs)("div", {
                        className:
                          "bn-bubble" +
                          (O.photo ? " has-photo" : "") +
                          (/^\p{Extended_Pictographic}+$/u.test(
                            String(T(O.text) || ""),
                          )
                            ? " is-emoji"
                            : "") +
                          (O.audio ? " has-voice" : "") +
                          (O.story ? " is-story" : "") +
                          (O.post ? " is-post" : ""),
                        children: [
                          O.story &&
                            (0, m.jsx)("span", {
                              className: "bn-story-badge",
                              children: "قصة",
                            }),
                          O.post &&
                            (0, m.jsxs)("button", {
                              type: "button",
                              className: "bn-post-card",
                              onClick: () => {
                                try {
                                  window.arxOpenPostId &&
                                    window.arxOpenPostId(O.post);
                                } catch (e) {}
                              },
                              children: [
                                (() => {
                                  var pi = (window.arxPostsIndex || []).filter(
                                    function (pp) {
                                      return pp.id === O.post;
                                    },
                                  )[0];
                                  if (!pi || !pi.photo) return null;
                                  var vd = /\.(mp4|webm|mov|m4v)(\?|$)/i.test(
                                    pi.photo,
                                  );
                                  var po =
                                    (pi.photos || []).filter(function (u) {
                                      return (
                                        u &&
                                        !/\.(mp4|webm|mov|m4v)(\?|$)/i.test(u)
                                      );
                                    })[0] || "";
                                  return vd
                                    ? (0, m.jsx)("video", {
                                        src: pi.photo,
                                        poster: po || void 0,
                                        muted: !0,
                                        playsInline: !0,
                                        preload: "auto",
                                        onLoadedMetadata: function (e) {
                                          try {
                                            if (
                                              e.currentTarget.currentTime < 0.05
                                            )
                                              e.currentTarget.currentTime = 0.2;
                                          } catch (x) {}
                                        },
                                      })
                                    : (0, m.jsx)("img", {
                                        src: pi.photo,
                                        alt: "",
                                      });
                                })(),
                                (0, m.jsxs)("span", {
                                  className: "bn-post-card-t",
                                  children: [
                                    (0, m.jsx)("b", {
                                      children: (() => {
                                        var pi = (
                                          window.arxPostsIndex || []
                                        ).filter(function (pp) {
                                          return pp.id === O.post;
                                        })[0];
                                        return pi ? T(pi.title) : "الإعلان";
                                      })(),
                                    }),
                                    (0, m.jsx)("span", {
                                      children: "افتح الإعلان",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          O.audio && (0, m.jsx)(K4, { path: O.audio }),
                          (() => {
                            let Fe =
                                typeof O.text == "string" ? O.text : T(O.text),
                              Ce = Dt(Fe);
                            return Ce
                              ? (0, m.jsx)("button", {
                                  type: "button",
                                  className: "bn-story-thumb",
                                  onClick: () =>
                                    a.openStoryPeek(Ce.url, T(e.name)),
                                  "aria-label": c("story"),
                                  children: (0, m.jsx)("img", {
                                    src: Ce.url,
                                    alt: "",
                                    loading: "lazy",
                                    onError: (Dn) => {
                                      Dn.currentTarget.style.display = "none";
                                    },
                                  }),
                                })
                              : null;
                          })(),
                          O.loc &&
                            (0, m.jsx)("button", {
                              type: "button",
                              className: "bn-loc-msg",
                              onClick: () => {
                                let c2 = window.arxMapParse
                                  ? window.arxMapParse(O.loc)
                                  : null;
                                if (c2)
                                  window.arxMapView({
                                    lat: c2.lat,
                                    lng: c2.lng,
                                    url: O.loc,
                                    lang: a.lang,
                                  });
                                else
                                  window.open(O.loc, "_blank", "noopener");
                              },
                              children: [
                                (0, m.jsx)(f, { name: "pin", size: 18 }),
                                (0, m.jsx)("span", {
                                  children: "\u0627\u0644\u0645\u0648\u0642\u0639",
                                }),
                              ],
                            }),
                          O.photo &&
                            (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(O.photo)
                              ? (0, m.jsx)("video", {
                                  className: "bn-bubble-video",
                                  src: O.photo,
                                  controls: !0,
                                  playsInline: !0,
                                  preload: "metadata",
                                })
                              : (0, m.jsx)(P4, { src: O.photo })),
                          !O.audio &&
                            !!T(O.text) &&
                            T(O.text) !== "\u{1F4F7}" &&
                            !Dt(
                              typeof O.text == "string" ? O.text : T(O.text),
                            ) &&
                            (0, m.jsx)("span", {
                              className: "bn-bubble-text",
                              children: T(O.text),
                            }),
                          (() => {
                            let Fe =
                                typeof O.text == "string" ? O.text : T(O.text),
                              Ce = Dt(Fe);
                            return Ce && Ce.text
                              ? (0, m.jsx)("span", {
                                  className: "bn-bubble-text",
                                  children: Ce.text,
                                })
                              : null;
                          })(),
                          (0, m.jsx)("span", {
                            className: "bn-bubble-time",
                            children:
                              typeof O.time == "string" ? O.time : T(O.time),
                          }),
                        ],
                      }),
                      (0, m.jsxs)("div", {
                        className: "bn-react-row",
                        children: [
                          We.map((Fe) =>
                            (0, m.jsxs)(
                              "button",
                              {
                                type: "button",
                                className:
                                  "bn-react-chip" + (Fe.mine ? " is-mine" : ""),
                                onClick: () => s && s(O.id, Fe.emoji),
                                children: [
                                  (0, m.jsx)("span", {
                                    className: "bn-react-emoji",
                                    children: Fe.emoji,
                                  }),
                                  Fe.count > 1 &&
                                    (0, m.jsx)("span", {
                                      className: "bn-react-count",
                                      children: Number(Fe.count || 0).toLocaleString(arxLocale()),
                                    }),
                                ],
                              },
                              Fe.emoji,
                            ),
                          ),
                          (0, m.jsx)("button", {
                            type: "button",
                            className: "bn-react-add",
                            "aria-label": c("react"),
                            onClick: () => Q(F === O.id ? null : O.id),
                            children: (0, m.jsx)(f, {
                              name: "heart",
                              size: 13,
                            }),
                          }),
                          F === O.id &&
                            (0, m.jsx)("div", {
                              className: "bn-emoji-row",
                              children: B.map((Fe) =>
                                (0, m.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    className: "bn-emoji",
                                    onClick: () => {
                                      (s && s(O.id, Fe), Q(null));
                                    },
                                    children: Fe,
                                  },
                                  Fe,
                                ),
                              ),
                            }),
                        ],
                      }),
                    ],
                  }),
                },
                O.id,
              );
            }),
            (0, m.jsx)("div", { ref: J }),
          ],
        }),
        k === "recording"
          ? (0, m.jsxs)("div", {
              className: "bn-composer bn-recorder",
              children: [
                (0, m.jsx)("span", {
                  className: "bn-rec-dot",
                  "aria-hidden": "true",
                }),
                (0, m.jsxs)("span", {
                  className: "bn-rec-time",
                  children: [
                    String(Math.floor(R / 60)).padStart(2, "0"),
                    ":",
                    String(R % 60).padStart(2, "0"),
                  ],
                }),
                (0, m.jsx)("span", {
                  className: "bn-rec-hint",
                  children: c("recording"),
                }),
                (0, m.jsx)("button", {
                  type: "button",
                  className: "bn-ghost-btn",
                  onClick: S,
                  children: c("cancel"),
                }),
                (0, m.jsx)("button", {
                  type: "button",
                  className: "bn-send bn-send-lg",
                  onClick: N,
                  "aria-label": c("send"),
                  children: (0, m.jsx)(f, { name: "send", size: 18 }),
                }),
              ],
            })
          : (0, m.jsxs)("div", {
              className: "bn-composer",
              children: [
                (0, m.jsx)("button", {
                  type: "button",
                  className: "bn-icon-btn",
                  onClick: () => ce.current?.click(),
                  "aria-label": c("addPhoto"),
                  children: (0, m.jsx)(f, { name: "camera", size: 20 }),
                }),
                (0, m.jsx)("button", {
                  type: "button",
                  className: "bn-icon-btn",
                  onClick: () => K((O) => !O),
                  "aria-label": c("emoji"),
                  children: "\u263A",
                }),
                (0, m.jsx)("button", {
                  type: "button",
                  className: "bn-icon-btn",
                  onClick: async () => {
                    if (!window.arxMapPick || !e || !e.id) return;
                    let O = await window.arxMapPick({ lang: a.lang });
                    if (!O) return;
                    try {
                      await window.arxSendLocation(e.id, O.lat, O.lng);
                    } catch (We) {
                      j(le(We));
                    }
                  },
                  "aria-label": "\u0627\u0628\u0639\u062a \u0645\u0648\u0642\u0639\u0643",
                  children: (0, m.jsx)(f, { name: "pin", size: 20 }),
                }),
                (0, m.jsx)("input", {
                  ref: u,
                  className: "bn-input bn-composer-input",
                  value: b,
                  onChange: (O) => q(O.target.value),
                  onKeyDown: (O) => {
                    O.key === "Enter" && (O.preventDefault(), me());
                  },
                  placeholder: c("typeMessage"),
                  "aria-label": c("typeMessage"),
                }),
                b.trim()
                  ? (0, m.jsx)("button", {
                      type: "button",
                      className: "bn-send bn-send-lg",
                      onClick: me,
                      "aria-label": c("send"),
                      children: (0, m.jsx)(f, { name: "send", size: 18 }),
                    })
                  : (0, m.jsx)("button", {
                      type: "button",
                      className: "bn-icon-btn bn-mic",
                      onClick: () => void re(),
                      disabled: k === "uploading",
                      "aria-label": c("recordVoice"),
                      children: (0, m.jsx)(f, { name: "mic", size: 20 }),
                    }),
                (0, m.jsx)("input", {
                  ref: ce,
                  type: "file",
                  accept: "image/*",
                  className: "bn-file",
                  onChange: (O) => {
                    (P(O.target.files?.[0]), (O.currentTarget.value = ""));
                  },
                }),
              ],
            }),
        y &&
          (0, m.jsx)("div", {
            className: "bn-emoji-dock",
            children: (0, m.jsx)(ra, {
              onPick: (O) => q((We) => ta(u.current, We, O)),
              onClose: () => K(!1),
            }),
          }),
        M &&
          (0, m.jsx)("p", {
            className: "bn-rec-error",
            role: "alert",
            children: M,
          }),
        k === "uploading" &&
          (0, m.jsx)("p", {
            className: "bn-rec-error",
            children: c("voiceUploading"),
          }),
        p &&
          (0, m.jsx)(Ql, {
            name: T(e.name),
            initials: T(e.initials),
            tint: e.tint,
            mode: p,
            t: c,
            onClose: (O) => {
              (A(null),
                a.setFlash(
                  O === "declined"
                    ? c("decline") + " \u00b7 " + T(e.name)
                    : c("endCall") + " \u00b7 " + T(e.name),
                ));
            },
          }),
      ],
    });
  }
  function K4({ path: e }) {
    let n = (0, ae.useContext)(qe),
      { t: i } = n,
      r = (0, ae.useRef)(null),
      [t, s] = (0, ae.useState)(""),
      [o, U] = (0, ae.useState)(!1),
      [a, c] = (0, ae.useState)(0),
      [T, b] = (0, ae.useState)(0),
      [q, F] = (0, ae.useState)("");
    ((0, ae.useEffect)(() => {
      if (e.startsWith("blob:") || e.startsWith("http")) {
        s(e);
        return;
      }
      let u = !0;
      return (
        m1(e)
          .then((p) => {
            u && s(p);
          })
          .catch((p) => {
            u && F(le(p));
          }),
        () => {
          u = !1;
        }
      );
    }, [e]),
      (0, ae.useEffect)(() => {
        let u = r.current;
        if (!u) return;
        let p = () => {
            (c(u.duration ? (u.currentTime / u.duration) * 100 : 0),
              u.duration && isFinite(u.duration) && b(u.duration));
          },
          A = () => {
            (U(!1), c(0), (u.currentTime = 0));
          };
        return (
          u.addEventListener("timeupdate", p),
          u.addEventListener("loadedmetadata", p),
          u.addEventListener("ended", A),
          () => {
            (u.removeEventListener("timeupdate", p),
              u.removeEventListener("loadedmetadata", p),
              u.removeEventListener("ended", A));
          }
        );
      }, [t]));
    function Q() {
      let u = r.current;
      if (u) {
        if (o) {
          (u.pause(), U(!1));
          return;
        }
        u.play()
          .then(() => U(!0))
          .catch(() => F(i("voicePlaybackFailed")));
      }
    }
    let y = T ? Math.round(T) : 0,
      K =
        String(Math.floor(y / 60)).padStart(2, "0") +
        ":" +
        String(y % 60).padStart(2, "0"),
      d = [
        10, 16, 22, 14, 26, 18, 12, 24, 16, 20, 12, 18, 22, 14, 10, 18, 24, 12,
        16, 20, 14, 10,
      ];
    return (0, m.jsxs)("div", {
      className: "bn-voice",
      children: [
        (0, m.jsx)("button", {
          type: "button",
          className: "bn-voice-play",
          onClick: Q,
          disabled: !t,
          "aria-label": i(o ? "pause" : "play"),
          children: o
            ? (0, m.jsx)("span", {
                className: "bn-voice-pause",
                "aria-hidden": "true",
                children: "\u275A\u275A",
              })
            : (0, m.jsx)("span", {
                className: "bn-voice-tri",
                "aria-hidden": "true",
              }),
        }),
        (0, m.jsx)("span", {
          className: "bn-voice-wave",
          "aria-hidden": "true",
          children: d.map((u, p) =>
            (0, m.jsx)(
              "span",
              {
                className:
                  "bn-voice-bar" +
                  ((p / d.length) * 100 <= a ? " is-done" : ""),
                style: { height: u + "px" },
              },
              p,
            ),
          ),
        }),
        (0, m.jsx)("span", { className: "bn-voice-time", children: K }),
        t && (0, m.jsx)("audio", { ref: r, src: t, preload: "metadata" }),
        q && (0, m.jsx)("span", { className: "bn-voice-error", children: q }),
      ],
    });
  }
  function P4({ src: e }) {
    let n = (0, ae.useContext)(qe),
      { t: i } = n,
      [r, t] = (0, ae.useState)(!1);
    return r
      ? (0, m.jsxs)("span", {
          className: "bn-photo-broken",
          children: [
            (0, m.jsx)(f, { name: "camera", size: 14 }),
            (0, m.jsx)("span", { children: i("photoFailed") }),
          ],
        })
      : (0, m.jsx)("img", {
          className: "bn-bubble-photo",
          src: e,
          alt: i("photoSent"),
          loading: "lazy",
          decoding: "async",
          onError: () => t(!0),
        });
  }
  var Y1 = ee(Vn()),
    Qe = ee(Ze());
var _ARX_PLACES = {
  "\u0627\u0644\u0645\u0639\u0627\u062f\u064a": "Maadi",
  "\u0627\u0644\u0642\u0627\u0647\u0631\u0629": "Cairo",
  "\u0627\u0644\u062a\u062c\u0645\u0639 \u0627\u0644\u062e\u0627\u0645\u0633": "Fifth Settlement",
  "\u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f": "Sheikh Zayed",
  "\u0627\u0644\u0639\u064a\u0646 \u0627\u0644\u0633\u062e\u0646\u0629": "Ain Sokhna",
  "\u0627\u0644\u0633\u0648\u064a\u0633": "Suez",
  "\u0627\u0644\u0645\u0647\u0646\u062f\u0633\u064a\u0646": "Mohandessin",
  "\u0645\u0635\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629": "Heliopolis",
  "\u0645\u062f\u064a\u0646\u0629 \u0646\u0635\u0631": "Nasr City",
  "\u0627\u0644\u0632\u0645\u0627\u0644\u0643": "Zamalek",
  "\u0627\u0644\u062c\u064a\u0632\u0629": "Giza",
  "\u0627\u0644\u0623\u0647\u0631\u0627\u0645": "Haram",
  "\u0627\u0644\u0631\u0645\u0633\u064a\u0633": "Rehab",
  "\u0627\u0644\u0639\u0628\u0648\u0631": "Obour",
  "\u0627\u0644\u0634\u0631\u0648\u0642": "Shorouk",
  "\u0627\u0644\u0634\u064a\u0627\u062d": "Sheikh Zayed"
};
function _arxPlace(v) {
  if (!v) return "";
  if (typeof arxIsEn === "function" && !arxIsEn()) return v;
  return String(v)
    .split("\u060C ")
    .map(function (part) {
      var k = part.trim();
      return _ARX_PLACES[k] || k;
    })
    .join(", ");
}
