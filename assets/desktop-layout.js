/* Desktop build: a few screens need a real two-column layout, and the app renders
   them as a single column of siblings. This groups the side column so the gallery
   and the facts can sit beside each other, and re-applies it if the screen re-renders. */
(function () {
  if (window.innerWidth < 900) return;

  function wrapDetail() {
    var photo = document.querySelector(".bn-screen > .bn-detail-photo");
    if (!photo) return;
    var screen = photo.parentNode;
    if (screen.querySelector(":scope > .arx-detail-side")) return;
    var card = screen.querySelector(":scope > .bn-card");
    var body = screen.querySelector(":scope > .bn-detail-body");
    if (!card || !body) return;
    var side = document.createElement("div");
    side.className = "arx-detail-side";
    screen.insertBefore(side, card);
    side.appendChild(card);
    side.appendChild(body);
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; try { wrapDetail(); } catch (e) {} });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule, { once: true });
  else schedule();
  try {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
