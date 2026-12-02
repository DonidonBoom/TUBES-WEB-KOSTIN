/* ============================================================
   Kost.In - 00-core.js
   Helper bersama. WAJIB dimuat PERTAMA, sebelum file js lainnya.
   Dipakai file lain lewat window.KostIn.
   ============================================================ */
(function () {
  'use strict';

  var body = document.body;
  var base = body ? (body.getAttribute('data-base') || '') : '';

  function byId(id) { return document.getElementById(id); }

  function csrfToken() {
    var m = document.querySelector('meta[name="csrf"]');
    return m ? m.getAttribute('content') : '';
  }

  function rupiah(n) {
    n = Math.round(Number(n) || 0);
    return 'Rp ' + n.toLocaleString('id-ID');
  }

  function toast(message, type) {
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' ' + type : '');
    el.setAttribute('role', 'status');
    el.textContent = message;
    document.body.appendChild(el);
    window.setTimeout(function () { el.classList.add('show'); }, 20);
    window.setTimeout(function () {
      el.classList.remove('show');
      window.setTimeout(function () {
        if (el.parentNode) { el.parentNode.removeChild(el); }
      }, 240);
    }, 2600);
  }

  window.KostIn = {
    body: body,
    base: base,
    byId: byId,
    csrfToken: csrfToken,
    rupiah: rupiah,
    toast: toast
  };
})();
