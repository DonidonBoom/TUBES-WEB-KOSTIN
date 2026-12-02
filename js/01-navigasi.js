/* ============================================================
   Kost.In - 01-navigasi.js
   Navigasi publik (tombol menu mobile)
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var byId = K.byId;

  /* ---------- Navigasi publik ---------- */
  var navToggle = byId('navToggle');
  var navLinks = byId('navLinks');
  if (navToggle && navLinks) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', function (ev) {
      if (ev.target && ev.target.tagName === 'A') {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
})();
