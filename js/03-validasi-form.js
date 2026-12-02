/* ============================================================
   Kost.In - 03-validasi-form.js
   Deteksi username/email unik dan kekuatan password
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var byId = K.byId;
  var toast = K.toast;

  /* ---------- Deteksi username / email ---------- */
  function runCheck(input, form, hint) {
    var field = input.getAttribute('data-check');
    var value = input.value.trim();
    var exclude = input.getAttribute('data-exclude') || form.getAttribute('data-exclude') || '';
    var url = form.getAttribute('data-check-url');

    if (!field || !url) { return; }
    if (value === '') {
      input.setAttribute('data-check-state', '');
      if (hint) { hint.className = 'field-hint'; hint.textContent = ''; }
      return;
    }

    input.setAttribute('data-check-state', 'loading');
    if (hint) { hint.className = 'field-hint loading'; hint.textContent = 'Memeriksa ketersediaan...'; }

    var endpoint = url + '?field=' + encodeURIComponent(field) + '&value=' + encodeURIComponent(value)
      + (exclude ? '&exclude=' + encodeURIComponent(exclude) : '');

    fetch(endpoint, {
      credentials: 'same-origin',
      headers: { 'X-Requested-With': 'XMLHttpRequest' }
    }).then(function (res) {
      return res.json();
    }).then(function (data) {
      var good = !!(data && data.ok && data.available);
      input.setAttribute('data-check-state', good ? 'ok' : 'bad');
      if (hint) {
        hint.className = 'field-hint ' + (good ? 'ok' : 'bad');
        hint.textContent = (data && data.message) ? data.message : (good ? 'Tersedia.' : 'Tidak tersedia.');
      }
    }).catch(function () {
      input.setAttribute('data-check-state', '');
      if (hint) {
        hint.className = 'field-hint';
        hint.textContent = 'Tidak dapat memeriksa saat ini.';
      }
    });
  }

  function setupUniqueChecks() {
    var forms = document.querySelectorAll('form[data-check-url]');
    for (var f = 0; f < forms.length; f++) {
      (function (form) {
        var inputs = form.querySelectorAll('[data-check]');
        for (var i = 0; i < inputs.length; i++) {
          (function (input) {
            var hint = byId('hint-' + input.getAttribute('data-check'));
            var timer = null;

            input.addEventListener('input', function () {
              input.setAttribute('data-check-state', '');
              if (hint) { hint.className = 'field-hint'; hint.textContent = ''; }
              if (timer) { window.clearTimeout(timer); }
              timer = window.setTimeout(function () { runCheck(input, form, hint); }, 450);
            });

            input.addEventListener('blur', function () {
              if (timer) { window.clearTimeout(timer); }
              if (input.value.trim() !== '') { runCheck(input, form, hint); }
            });

            form.addEventListener('submit', function (ev) {
              if (input.getAttribute('data-check-state') === 'bad') {
                ev.preventDefault();
                input.focus();
                toast('Periksa kembali username/email Anda.', 'err');
              }
            });
          })(inputs[i]);
        }
      })(forms[f]);
    }
  }
  setupUniqueChecks();

  /* ---------- Kekuatan password (halaman daftar) ---------- */
  var pwInput = byId('pw');
  var pwHint = byId('hint-pw');
  if (pwInput && pwHint) {
    pwInput.addEventListener('input', function () {
      var v = pwInput.value;
      if (v === '') {
        pwHint.className = 'field-hint';
        pwHint.textContent = '';
      } else if (v.length < 8) {
        pwHint.className = 'field-hint bad';
        pwHint.textContent = 'Password minimal 8 karakter (' + v.length + '/8).';
      } else {
        pwHint.className = 'field-hint ok';
        pwHint.textContent = 'Password memenuhi syarat.';
      }
    });
  }
})();
