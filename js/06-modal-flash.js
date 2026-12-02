/* ============================================================
   Kost.In - 06-modal-flash.js
   Modal flash sukses/gagal
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var byId = K.byId;

  /* ---------- Modal flash (sukses / gagal) ---------- */
  window.closeFlashModal = function () {
    var modal = byId('flashModal');
    if (!modal) { return; }
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    modal.style.display = 'none';
    if (modal.parentNode) { modal.parentNode.removeChild(modal); }
  };
  document.addEventListener('click', function (ev) {
    var target = ev.target;
    if (!target) { return; }
    var closeBtn = target.closest ? target.closest('[data-close-flash]') : null;
    if (closeBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      window.closeFlashModal();
      return;
    }
    var modal = byId('flashModal');
    if (modal && target === modal) {
      ev.preventDefault();
      window.closeFlashModal();
    }
  });
  (function autoFlash() {
    var modal = byId('flashModal');
    if (!modal) { return; }
    modal.addEventListener('click', function (ev) {
      if (ev.target === modal) { window.closeFlashModal(); }
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' || ev.keyCode === 27) { window.closeFlashModal(); }
    });
    window.setTimeout(function () { window.closeFlashModal(); }, 9000);
  })();
})();
