/* ============================================================
   Kost.In - 08-form-booking.js
   Kalkulasi booking, format ribuan, peringatan form kost
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var byId = K.byId;
  var rupiah = K.rupiah;

  /* ---------- Kalkulasi booking ---------- */
  window.hitung = function () {
    var dur = byId('dur');
    var sewa = byId('sw');
    var fee = byId('fee');
    var total = byId('tot');
    var label = byId('lbl');
    if (!dur || !sewa || !fee || !total) { return; }

    var harga = parseInt(sewa.getAttribute('data-harga'), 10) || 0;
    var biaya = parseInt(fee.getAttribute('data-fee'), 10) || 0;
    var bulan = parseInt(dur.value, 10) || 1;
    var nilaiSewa = harga * bulan;

    sewa.textContent = rupiah(nilaiSewa);
    if (label) { label.textContent = 'Sewa ' + bulan + ' bulan'; }
    total.textContent = rupiah(nilaiSewa + biaya);
  };

  /* ---------- Format ribuan untuk input harga ---------- */
  function formatRibuan(input) {
    var digits = input.value.replace(/\D/g, '');
    if (digits === '') { input.value = ''; return; }
    input.value = Number(digits).toLocaleString('id-ID');
  }

  var priceInputs = document.querySelectorAll('input[inputmode="numeric"]');
  for (var p = 0; p < priceInputs.length; p++) {
    (function (input) {
      if (input.type === 'hidden') { return; }
      input.addEventListener('blur', function () { formatRibuan(input); });
    })(priceInputs[p]);
  }

  /* ---------- Peringatan sebelum meninggalkan form kost ---------- */
  var kostForm = byId('kostForm');
  if (kostForm) {
    var dirty = false;
    kostForm.addEventListener('input', function () { dirty = true; });
    kostForm.addEventListener('change', function () { dirty = true; });
    kostForm.addEventListener('submit', function () { dirty = false; });
    window.addEventListener('beforeunload', function (ev) {
      if (!dirty) { return; }
      ev.preventDefault();
      ev.returnValue = '';
      return '';
    });
  }
})();
