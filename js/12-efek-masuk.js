/* ============================================================
   Kost.In - 12-efek-masuk.js
   Efek masuk halus (IntersectionObserver)
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Efek masuk halus ---------- */
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('in-view');
          observer.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.08 });
    var reveal = document.querySelectorAll('.card, .category-card, .why-card, .stat-card');
    for (var r = 0; r < reveal.length; r++) { observer.observe(reveal[r]); }
  }
})();
