/* ============================================================
   Kost.In - 10-galeri.js
   Galeri detail kost dan lightbox
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var byId = K.byId;

  /* ---------- Galeri detail kost + lightbox ---------- */
  var galSlides = document.querySelectorAll('.gallery-slide');
  var galThumbs = document.querySelectorAll('.gallery-thumb');
  var galIndex = 0;
  var lightboxOpen = false;

  function galRender() {
    for (var i = 0; i < galSlides.length; i++) {
      galSlides[i].classList.toggle('active', i === galIndex);
    }
    for (var t = 0; t < galThumbs.length; t++) {
      galThumbs[t].classList.toggle('active', t === galIndex);
    }
    var cur = byId('galleryCurrent');
    if (cur) { cur.textContent = String(galIndex + 1); }
    if (lightboxOpen) {
      var stage = byId('lightboxStage');
      if (stage && galSlides[galIndex]) {
        stage.innerHTML = '';
        var inner = galSlides[galIndex].querySelector('img');
        if (inner) {
          var big = document.createElement('img');
          big.src = inner.getAttribute('src');
          big.alt = inner.getAttribute('alt') || 'Foto kost';
          stage.appendChild(big);
        } else {
          stage.innerHTML = galSlides[galIndex].innerHTML;
        }
      }
    }
  }
  window.galleryGo = function (i) {
    if (!galSlides.length) { return; }
    galIndex = (i + galSlides.length) % galSlides.length;
    galRender();
  };
  window.gallerySlide = function (dir) { window.galleryGo(galIndex + dir); };

  window.openLightbox = function () {
    var lb = byId('lightbox');
    if (!lb || !galSlides.length) { return; }
    lightboxOpen = true;
    lb.classList.add('show');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    galRender();
  };
  window.closeLightbox = function () {
    var lb = byId('lightbox');
    if (!lb) { return; }
    lightboxOpen = false;
    lb.classList.remove('show');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
  };
  (function setupLightbox() {
    var lb = byId('lightbox');
    if (!lb) { return; }
    lb.addEventListener('click', function (ev) {
      if (ev.target === lb) { window.closeLightbox(); }
    });
    document.addEventListener('keydown', function (ev) {
      if (!lightboxOpen) { return; }
      if (ev.key === 'Escape' || ev.keyCode === 27) { window.closeLightbox(); }
      if (ev.key === 'ArrowRight' || ev.keyCode === 39) { window.gallerySlide(1); }
      if (ev.key === 'ArrowLeft' || ev.keyCode === 37) { window.gallerySlide(-1); }
    });
    galRender();
  })();
})();
