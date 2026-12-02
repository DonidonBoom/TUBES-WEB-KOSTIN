/* ============================================================
   Kost.In - 02-favorit-filter.js
   Favorit (hati) dan filter mobile
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var body = K.body;
  var base = K.base;
  var byId = K.byId;
  var csrfToken = K.csrfToken;
  var toast = K.toast;

  /* ---------- Favorit ---------- */
  window.toggleFav = function (id, el) {
    if (!id) { return; }
    var card = el && el.closest ? el.closest('.card') : null;
    var heart = card ? card.querySelector('.hb') : null;
    var buttons = card ? card.querySelectorAll('.hb, .btn') : [];

    function enableCard() {
      if (!card) { return; }
      var all = card.querySelectorAll('.hb, .btn');
      for (var k = 0; k < all.length; k++) { all[k].removeAttribute('disabled'); }
    }

    for (var i = 0; i < buttons.length; i++) { buttons[i].setAttribute('disabled', 'disabled'); }

    var payload = 'csrf=' + encodeURIComponent(csrfToken()) + '&id=' + encodeURIComponent(id);

    fetch(base + '/fav.php', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest'
      },
      body: payload
    }).then(function (res) {
      return res.json().then(function (data) { return { status: res.status, data: data }; });
    }).then(function (out) {
      var data = out.data || {};
      if (out.status === 401 && data.login) {
        window.location.href = data.login;
        return;
      }
      if (!data.ok) {
        enableCard();
        toast('Gagal memperbarui favorit. Silakan coba lagi.', 'err');
        return;
      }

      var hearts = document.querySelectorAll('#kost-' + id + ' .hb');
      for (var h = 0; h < hearts.length; h++) {
        hearts[h].classList.toggle('on', !!data.fav);
        hearts[h].removeAttribute('disabled');
      }

      if (!data.fav) {
        toast('Dihapus dari favorit.');
        if (byId('favEmpty') && card) { removeFavCard(card); }
      } else {
        toast('Ditambahkan ke favorit.');
      }

      var other = card ? card.querySelectorAll('.btn') : [];
      for (var b = 0; b < other.length; b++) { other[b].removeAttribute('disabled'); }
      if (heart) { heart.removeAttribute('disabled'); }
      enableCard();
    }).catch(function () {
      toast('Koneksi bermasalah. Coba lagi.', 'err');
      enableCard();
    });
  };

  function removeFavCard(card) {
    card.style.transition = 'opacity .2s ease, transform .2s ease';
    card.style.opacity = '0';
    card.style.transform = 'scale(.96)';
    window.setTimeout(function () {
      if (card.parentNode) { card.parentNode.removeChild(card); }
      updateFavCount();
    }, 210);
  }

  function updateFavCount() {
    var grid = byId('grid');
    var countEl = byId('favCount');
    var empty = byId('favEmpty');
    if (!grid) { return; }
    var count = grid.querySelectorAll('.card').length;
    if (countEl) {
      countEl.textContent = count + ' kost tersimpan';
    }
    if (empty) {
      empty.style.display = count === 0 ? '' : 'none';
    }
  }

  /* ---------- Filter mobile ---------- */
  window.toggleFilter = function () {
    var card = document.querySelector('.filter-card');
    if (!card) { return; }
    var shown = card.classList.toggle('show');
    if (shown) {
      var first = card.querySelector('input, select, button');
      if (first && first.focus) { first.focus(); }
    }
  };
})();
