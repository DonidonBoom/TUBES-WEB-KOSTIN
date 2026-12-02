/* ============================================================
   Kost.In - 09-slider-hero.js
   Slider hero beranda
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var byId = K.byId;

  /* ---------- Slider hero beranda ---------- */
  var heroSlides = document.querySelectorAll('.hero-slide');
  var heroDotWrap = byId('heroDots');
  var heroIndex = 0;
  var heroTimer = null;
  var heroPaused = false;

  function heroGoTo(i) {
    if (!heroSlides.length) { return; }
    heroIndex = (i + heroSlides.length) % heroSlides.length;
    for (var s = 0; s < heroSlides.length; s++) {
      heroSlides[s].classList.toggle('active', s === heroIndex);
    }
    if (heroDotWrap) {
      var dots = heroDotWrap.querySelectorAll('button');
      for (var d = 0; d < dots.length; d++) { dots[d].classList.toggle('active', d === heroIndex); }
    }
  }
  function heroStart() {
    if (heroSlides.length < 2) { return; }
    if (heroTimer) { window.clearInterval(heroTimer); }
    heroTimer = window.setInterval(function () {
      if (!heroPaused) { heroGoTo(heroIndex + 1); }
    }, 5000);
  }
  window.heroGo = function (i) { heroGoTo(i); heroStart(); };
  window.heroSlide = function (dir) { heroGoTo(heroIndex + dir); heroStart(); };
  if (heroSlides.length) {
    heroStart();
    var heroWrap = byId('heroSlider');
    if (heroWrap) {
      heroWrap.addEventListener('mouseenter', function () { heroPaused = true; });
      heroWrap.addEventListener('mouseleave', function () { heroPaused = false; });
      heroWrap.addEventListener('focusin', function () { heroPaused = true; });
      heroWrap.addEventListener('focusout', function () { heroPaused = false; });
    }
  }
})();
