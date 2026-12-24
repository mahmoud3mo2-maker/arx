/* Desktop search results: the phone feed stretched to 1440 is not a results page.
   The app renders its results as a column of post cards, so this re-lays that
   column into a grid, folds the two entry cards into one segmented row, drops the
   stories (they belong on the feed) and puts a real heading over the count. */
(function () {
  if (window.innerWidth < 900) return;

  function lang() {
    var d = document.documentElement;
    return (d.getAttribute("dir") === "rtl" || (d.getAttribute("lang") || "").indexOf("ar") === 0) ? "ar" : "en";
  }
  function L(en, ar) { return lang() === "ar" ? ar : en; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }

  function query() {
    var i = document.querySelector(".bn-search input");
    return i && i.value ? i.value.trim() : "";
  }

  function build() {
    var feed = document.querySelector("main.bn-main .bn-view .bn-feed");
    if (!feed) return;
    var count = feed.querySelector(".bn-filter-count");
    var entry = feed.querySelector(".bn-entry");
    var isSearch = !!(count && entry);
    feed.classList.toggle("arx-search", isSearch);
    if (!isSearch) {
      var old = feed.querySelector(".arx-search-head");
      if (old) old.remove();
      return;
    }
    var head = feed.querySelector(".arx-search-head");
    if (!head) {
      head = document.createElement("div");
      head.className = "arx-search-head";
      feed.insertBefore(head, feed.firstChild);
    }
    var q = query();
    var label = q ? L("Results for \u00ab" + q + "\u00bb", "نتائج البحث عن \u00ab" + q + "\u00bb") : L("Search results", "نتائج البحث");
    if (head.getAttribute("data-q") !== label) {
      head.innerHTML = '<b>' + esc(label) + "</b>" +
        '<span>' + esc(L("Listings and trades, filtered by country", "عقارات وصنايعية، حسب الدولة")) + "</span>";
      head.setAttribute("data-q", label);
    }
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; try { build(); } catch (e) {} });
  }
  document.addEventListener("input", function (e) {
    if (e.target && e.target.closest && e.target.closest(".bn-search")) schedule();
  }, true);
  try { new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  window.addEventListener("resize", schedule);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule, { once: true });
  else schedule();
})();
