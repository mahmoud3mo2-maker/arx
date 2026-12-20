
  (0, mI.createRoot)(document.getElementById("root")).render(
    (0, TI.jsx)(dI, {}),
  );
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/

/* header scroll behaviour: hide the top bar while the feed moves up, bring it back on pull down */
(function () {
  var lastY = 0, acc = 0, hidden = false;
  function bar() { return document.querySelector(".bn-top"); }
  function apply(hide) {
    var el = bar();
    if (!el || hide === hidden) return;
    hidden = hide;
    el.classList.toggle("is-search-hidden", hide);
    var tabs = document.querySelector(".bn-tabs");
    if (tabs) tabs.classList.toggle("is-search-hidden", hide);
  }
  function pos(t) {
    if (!t || t === document || t === window || t === document.documentElement || t === document.body)
      return window.scrollY || document.documentElement.scrollTop || 0;
    return t.scrollTop || 0;
  }
  function onScroll(e) {
    var y = pos(e.target), d = y - lastY;
    lastY = y;
    if (y <= 6) { acc = 0; apply(false); return; }
    if (Math.abs(d) < 4) return;
    acc += d;
    if (acc > 26) { acc = 0; apply(true); }
    else if (acc < -26) { acc = 0; apply(false); }
  }
  document.addEventListener("scroll", onScroll, true);
  window.addEventListener("scroll", onScroll, { passive: true });
})();
