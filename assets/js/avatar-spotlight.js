// Participants spotlight: shows one avatar at a time with their quote in a
// speech bubble, moving on after long enough to read the quote. Pauses while hovered or focused,
// has a pause button, and does not move on its own for people who prefer
// reduced motion. Without JavaScript it stays hidden; the grid shows everyone.
document.querySelectorAll("[data-avatar-spotlight]").forEach(function (spot) {
  var slides = spot.querySelectorAll(".avatar-spotlight__slide");
  var controls = spot.querySelector("[data-avatar-controls]");
  var toggle = spot.querySelector("[data-avatar-toggle]");
  // How long a slide stays: time to read its quote (about 20 characters a
  // second) plus a moment for the photo.
  function delay(slide) {
    var bubble = slide.querySelector(".avatar-spotlight__bubble");
    var chars = bubble ? bubble.textContent.trim().length : 0;
    return Math.min(12000, Math.max(3000, 1500 + chars * 50));
  }
  // Start on a random slide, but never on one marked to follow the one before
  // it (follows_previous: true in the participants data), so such a run is
  // always seen from its first slide, in order.
  var starts = Array.prototype.filter.call(slides, function (s) { return !s.hasAttribute("data-follows-previous"); });
  var start = starts.length ? starts[Math.floor(Math.random() * starts.length)] : slides[0];
  var current = Array.prototype.indexOf.call(slides, start);
  var paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hovering = false;
  var timer = null;

  // All slides share one grid cell, so the box keeps the height of the
  // longest quote; only the active one is visible.
  function show(i) {
    slides[current].classList.remove("is-active");
    current = (i + slides.length) % slides.length;
    slides[current].classList.add("is-active");
  }

  function schedule() {
    window.clearTimeout(timer);
    timer = null;
    if (!paused && !hovering) {
      timer = window.setTimeout(function () { show(current + 1); schedule(); }, delay(slides[current]));
    }
  }

  slides[current].classList.add("is-active");
  spot.hidden = false;
  if (slides.length < 2) return;

  function label() { toggle.textContent = paused ? "Play" : "Pause"; }
  toggle.addEventListener("click", function () { paused = !paused; label(); schedule(); });
  // Previous/next step one slide and restart the timer, so the new quote gets its full time.
  spot.querySelector("[data-avatar-prev]").addEventListener("click", function () { show(current - 1); schedule(); });
  spot.querySelector("[data-avatar-next]").addEventListener("click", function () { show(current + 1); schedule(); });
  controls.hidden = false;
  label();

  ["mouseenter", "focusin"].forEach(function (e) { spot.addEventListener(e, function () { hovering = true; schedule(); }); });
  ["mouseleave", "focusout"].forEach(function (e) { spot.addEventListener(e, function () { hovering = false; schedule(); }); });
  schedule();
});
