// Switching a language or platform tab also switches every other tab group on the page that has
// the same label, and those groups change height. When one of them is above the reader, the
// page jumps. Keep the tab group that was clicked where it is on screen while the layout settles.
(function () {
  if (typeof window === 'undefined' || window.__radarKeepTabInPlace) return;
  window.__radarKeepTabInPlace = true;

  var SETTLE_MS = 700;

  document.addEventListener(
    'click',
    function (event) {
      var target = event.target;
      var tab = target && target.closest ? target.closest('#content-area [role="tab"]') : null;
      if (!tab) return;

      // React replaces the tab element itself, so hold its container, which stays in the page.
      var anchor = tab.closest('.code-group') || tab.closest('.tabs') || tab.parentElement;
      while (anchor && anchor.getAttribute('role') === 'tablist') anchor = anchor.parentElement;
      if (!anchor) return;

      var top = anchor.getBoundingClientRect().top;
      var end = performance.now() + SETTLE_MS;

      var hold = function () {
        if (!anchor.isConnected) return;
        var shift = anchor.getBoundingClientRect().top - top;
        if (Math.abs(shift) >= 1) window.scrollBy(0, shift);
        if (performance.now() < end) window.requestAnimationFrame(hold);
      };
      window.requestAnimationFrame(hold);
    },
    true
  );
})();
