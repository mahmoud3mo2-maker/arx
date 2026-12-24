/* Two panels that were drawn but not finished.
   The report sheet's reasons had no selection state and its send button fell
   under the panel's edge; the filter panel called the governorate list
   «كل المناطق», listed the top price twice and spelled شاليه as شالية. */
(function () {
  function lang() {
    return document.documentElement.getAttribute("data-lang") === "ar" ? "ar" : "en";
  }

  /* --- report sheet: a radio on every reason, one clear pick, footer inside --- */
  function dressReport(sheet) {
    if (!sheet || sheet.classList.contains("arx-report-dressed")) return;
    var rows = sheet.querySelectorAll(".bn-report-reason, button");
    var reasons = 0;
    for (var i = 0; i < rows.length; i++) {
      var b = rows[i];
      var txt = String(b.innerText || "").trim();
      if (!txt || /إلغاء|ابعت|Send|Cancel/.test(txt)) continue;
      if (b.closest(".bn-report-actions")) continue;
      reasons++;
      b.classList.add("arx-reason");
      if (!b.querySelector(".arx-radio")) {
        var dot = document.createElement("span");
        dot.className = "arx-radio";
        b.appendChild(dot);
      }
    }
    if (reasons) sheet.classList.add("arx-report-dressed");
  }

  /* --- filter panel: the governorate list, the repeated price, the spelling --- */
  function dressFilter(panel) {
    if (!panel) return;
    var nodes = panel.querySelectorAll("option, span, div, button");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length) continue;
      var t = String(el.textContent || "").trim();
      if (t === "كل المناطق") el.textContent = "كل المحافظات";
      else if (t === "شالية") el.textContent = "شاليه";
    }
    /* the top price chip appeared twice */
    var seen = {};
    var chips = panel.querySelectorAll("button");
    for (var j = 0; j < chips.length; j++) {
      var c = chips[j];
      var key = String(c.textContent || "").trim();
      if (!key) continue;
      if (seen[key]) { c.style.display = "none"; }
      else seen[key] = true;
    }
  }

  /* the governorate list is labelled «كل المناطق» wherever the panel is built */
  function fixWords() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (v && v.indexOf("كل المناطق") >= 0) n.nodeValue = v.replace(/كل المناطق/g, "كل المحافظات");
      else if (v && v.indexOf("شالية") >= 0) n.nodeValue = v.replace(/شالية/g, "شاليه");
    }
  }

  function scan() {
    fixWords();
    var report = document.querySelector(".bn-report");
    if (report) dressReport(report);
    var panels = document.querySelectorAll(".bn-filter-panel, .bn-filter-sheet, .bn-filter-body, .bn-sheet");
    for (var i = 0; i < panels.length; i++) dressFilter(panels[i]);
  }
  try {
    new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  document.addEventListener("click", function () { setTimeout(scan, 40); }, true);
  setInterval(scan, 1200);
})();
