/* ============================================================
   Kost.In - 11-status-booking.js
   Hitung mundur pembayaran dan sinkronisasi status booking
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var base = K.base;

  /* ---------- Hitung mundur batas pembayaran ---------- */
  var countdowns = document.querySelectorAll('.countdown');
  for (var cd = 0; cd < countdowns.length; cd++) {
    (function (el) {
      var remaining = parseInt(el.getAttribute('data-remaining'), 10);
      if (isNaN(remaining)) { return; }
      var value = el.querySelector('.cd-value');
      function tick() {
        if (remaining <= 0) {
          if (value) { value.textContent = '00:00:00'; }
          el.classList.add('expired');
          return;
        }
        var h = Math.floor(remaining / 3600);
        var m = Math.floor((remaining % 3600) / 60);
        var s = remaining % 60;
        function two(n) { return (n < 10 ? '0' : '') + n; }
        if (value) { value.textContent = two(h) + ':' + two(m) + ':' + two(s); }
        if (remaining < 3600) { el.classList.add('urgent'); }
        remaining--;
        window.setTimeout(tick, 1000);
      }
      tick();
    })(countdowns[cd]);
  }

  /* ---------- Sinkronisasi status booking penyewa ---------- */
  (function watchBookingStatus() {
    var cards = document.querySelectorAll('.booking-card-lg[data-booking-id]');
    if (!cards.length || !window.fetch) { return; }
    var expected = {};
    for (var i = 0; i < cards.length; i++) {
      expected[cards[i].getAttribute('data-booking-id')] = cards[i].getAttribute('data-booking-status');
    }
    function checkStatus() {
      fetch((base || '') + '/pesanan.php?status_check=1', {
        credentials: 'same-origin',
        headers: { 'X-Requested-With': 'XMLHttpRequest' }
      }).then(function (res) {
        if (!res.ok) { return null; }
        return res.json();
      }).then(function (rows) {
        if (!rows || !rows.length) { return; }
        for (var j = 0; j < rows.length; j++) {
          var id = String(rows[j].id);
          if (Object.prototype.hasOwnProperty.call(expected, id) && expected[id] !== rows[j].status) {
            window.location.reload();
            return;
          }
        }
      }).catch(function () {});
    }
    window.setInterval(checkStatus, 15000);
  })();
})();
