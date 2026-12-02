/* ============================================================
   Kost.In - 07-lokasi.js
   Peta pilih titik, geolokasi pencarian, pemilih lokasi kost
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var byId = K.byId;
  var toast = K.toast;

  /* ---------- Peta titik lokasi kost yang dapat dipilih manual ---------- */
  (function setupKostMap() {
    var mapEl = byId('kostMap');
    var latEl = byId('lat');
    var lngEl = byId('lng');
    var statusEl = byId('geoStatus');
    if (!mapEl || !latEl || !lngEl || !window.L) { return; }
    var initialLat = parseFloat(latEl.value);
    var initialLng = parseFloat(lngEl.value);
    var hasInitial = isFinite(initialLat) && isFinite(initialLng);
    var start = hasInitial ? [initialLat, initialLng] : [-7.7956, 110.3695];
    var map = window.L.map(mapEl).setView(start, hasInitial ? 16 : 12);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; OpenStreetMap'
    }).addTo(map);
    var marker = null;
    function setPoint(lat, lng) {
      latEl.value = Number(lat).toFixed(6);
      lngEl.value = Number(lng).toFixed(6);
      if (!marker) { marker = window.L.marker([lat, lng], { draggable: true }).addTo(map); }
      else { marker.setLatLng([lat, lng]); }
      marker.off('dragend').on('dragend', function (ev) {
        var point = ev.target.getLatLng();
        latEl.value = point.lat.toFixed(6); lngEl.value = point.lng.toFixed(6);
        if (statusEl) { statusEl.textContent = 'Titik lokasi: ' + latEl.value + ', ' + lngEl.value; }
      });
      if (statusEl) { statusEl.textContent = 'Titik lokasi: ' + latEl.value + ', ' + lngEl.value + '. Klik peta atau geser pin untuk mengubahnya.'; }
    }
    if (hasInitial) { marker = window.L.marker(start, { draggable: true }).addTo(map); setPoint(initialLat, initialLng); }
    map.on('click', function (ev) { setPoint(ev.latlng.lat, ev.latlng.lng); });
    function syncManual() {
      var lat = parseFloat(latEl.value), lng = parseFloat(lngEl.value);
      if (isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
        setPoint(lat, lng); map.setView([lat, lng], 16);
      }
    }
    latEl.addEventListener('change', syncManual); lngEl.addEventListener('change', syncManual);
    var locateBtn = byId('manualLocateBtn');
    if (locateBtn) { locateBtn.addEventListener('click', function () {
      if (!navigator.geolocation) { toast('Browser tidak mendukung geolokasi.', 'err'); return; }
      var label = locateBtn.innerHTML;
      locateBtn.disabled = true;
      locateBtn.textContent = 'Mengambil lokasi...';
      if (statusEl) { statusEl.textContent = 'Mengambil lokasi perangkat...'; }
      function done() { locateBtn.disabled = false; locateBtn.innerHTML = label; }
      navigator.geolocation.getCurrentPosition(function (pos) {
        done();
        setPoint(pos.coords.latitude, pos.coords.longitude);
        map.setView([pos.coords.latitude, pos.coords.longitude], 17);
        toast('Lokasi saat ini berhasil diambil. Anda masih bisa menggeser titiknya.');
      }, function (err) {
        done();
        var msg = 'Lokasi perangkat tidak dapat diambil. Coba lagi.';
        if (err && err.code === 1) { msg = 'Izin lokasi ditolak. Aktifkan izin lokasi pada browser.'; }
        else if (err && err.code === 3) { msg = 'Waktu pengambilan lokasi habis. Coba lagi.'; }
        else if (window.isSecureContext === false) { msg = 'Geolokasi hanya berjalan lewat HTTPS atau localhost.'; }
        if (statusEl) { statusEl.textContent = msg; }
        toast(msg, 'err');
      }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 });
    }); }
    window.setTimeout(function () { map.invalidateSize(); }, 250);
  })();

  /* ---------- Geolokasi pencarian ---------- */
  function setValue(id, value) {
    var el = byId(id);
    if (el) { el.value = value; }
  }

  window.useMyLocation = function (formId) {
    var form = byId(formId);
    var note = byId('geoNote');
    if (!form) { return; }
    if (!navigator.geolocation) {
      if (note) { note.textContent = 'Browser ini tidak mendukung geolokasi.'; }
      return;
    }
    if (note) { note.textContent = 'Mengambil lokasi Anda...'; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      var lat = pos.coords.latitude.toFixed(6);
      var lng = pos.coords.longitude.toFixed(6);
      setValue('nearInput', '1');
      setValue('latInput', lat);
      setValue('lngInput', lng);
      setValue('srtInput', 'near');
      if (note) { note.textContent = 'Lokasi ditemukan. Mengurutkan kost terdekat...'; }
      form.submit();
    }, function (err) {
      var msg = err && err.code === 1
        ? 'Izin lokasi ditolak. Aktifkan izin lokasi pada browser.'
        : 'Lokasi tidak dapat diambil. Periksa koneksi lalu coba lagi.';
      if (note) { note.textContent = msg; }
      toast(msg, 'err');
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  };

  /* ---------- Pemilih lokasi kost ---------- */
  window.pickLocation = function () {
    var status = byId('geoStatus');
    if (!navigator.geolocation) {
      if (status) { status.textContent = 'Browser ini tidak mendukung geolokasi.'; }
      return;
    }
    if (status) { status.textContent = 'Mengambil lokasi Anda...'; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      var lat = pos.coords.latitude.toFixed(6);
      var lng = pos.coords.longitude.toFixed(6);
      setValue('lat', lat);
      setValue('lng', lng);

      var frame = byId('mapPreview');
      var placeholder = byId('mapPlaceholder');
      if (frame) {
        var d = 0.006;
        var bbox = (Number(lng) - d) + ',' + (Number(lat) - d) + ',' + (Number(lng) + d) + ',' + (Number(lat) + d);
        frame.src = 'https://www.openstreetmap.org/export/embed.html?bbox=' + bbox
          + '&layer=mapnik&marker=' + lat + ',' + lng;
        frame.style.display = 'block';
      }
      if (placeholder) { placeholder.style.display = 'none'; }
      if (status) { status.textContent = 'Lokasi tersimpan: ' + lat + ', ' + lng; }
      toast('Lokasi berhasil diambil.');
    }, function (err) {
      var msg = err && err.code === 1
        ? 'Izin lokasi ditolak. Aktifkan izin lokasi pada browser.'
        : 'Lokasi tidak dapat diambil. Coba lagi.';
      if (status) { status.textContent = msg; }
      toast(msg, 'err');
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  };
})();
