/* ============================================================
   Kost.In - 05-upload-kost.js
   Drag & drop dan pratinjau/crop foto kost
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var byId = K.byId;
  var toast = K.toast;

  /* ---------- Tarik & lepas berkas ---------- */
  function bindDrop(zoneId, inputId) {
    var zone = byId(zoneId);
    var input = byId(inputId);
    if (!zone || !input) { return; }
    function over(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      zone.classList.add('dragging');
    }
    function leave(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      zone.classList.remove('dragging');
    }
    function drop(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      zone.classList.remove('dragging');
      if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files.length) {
        input.files = ev.dataTransfer.files;
        var evt = document.createEvent('HTMLEvents');
        evt.initEvent('change', true, false);
        input.dispatchEvent(evt);
      }
    }
    zone.addEventListener('dragenter', over);
    zone.addEventListener('dragover', over);
    zone.addEventListener('dragleave', leave);
    zone.addEventListener('drop', drop);
  }
  bindDrop('avatarDrop', 'foto');
  bindDrop('kostDrop', 'fotoInput');

  window.previewKostPhotos = function (input) {
    var box = byId('photoPreview');
    if (!input) { return; }
    if (!box) {
      window.tampilNamaFile(input, 'kostFileNames');
      return;
    }

    // Tambahkan pilihan baru ke daftar yang sudah dipilih, bukan menggantinya.
    // Ini membuat pengguna dapat memilih foto beberapa kali tanpa kehilangan foto sebelumnya.
    if (!input._skipKostMerge && input._kostPhotoFiles && input.files && input.files.length) {
      if (typeof DataTransfer !== 'undefined') {
        var merged = new DataTransfer();
        for (var oldIndex = 0; oldIndex < input._kostPhotoFiles.length; oldIndex++) {
          merged.items.add(input._kostPhotoFiles[oldIndex]);
        }
        for (var newIndex = 0; newIndex < input.files.length; newIndex++) {
          var candidate = input.files[newIndex];
          var duplicate = false;
          for (var checkIndex = 0; checkIndex < input._kostPhotoFiles.length; checkIndex++) {
            var existing = input._kostPhotoFiles[checkIndex];
            if (existing.name === candidate.name && existing.size === candidate.size && existing.lastModified === candidate.lastModified) {
              duplicate = true;
              break;
            }
          }
          if (!duplicate && merged.files.length < 5) { merged.items.add(candidate); }
        }
        input.files = merged.files;
      }
    }

    input._kostPhotoFiles = input.files ? Array.prototype.slice.call(input.files) : [];
    input._skipKostMerge = false;
    window.tampilNamaFile(input, 'kostFileNames');
    box.innerHTML = '';
    var files = input._kostPhotoFiles.slice();
    var max = Math.min(files.length, 5);

    for (var i = 0; i < max; i++) {
      (function (file, index) {
        if (!/^image\//.test(file.type)) {
          toast('Berkas ' + file.name + ' bukan gambar yang didukung.', 'err');
          return;
        }
        var wrap = document.createElement('div');
        wrap.className = 'photo-preview-item crop-photo-item';
        var canvas = document.createElement('canvas');
        canvas.width = 720; canvas.height = 540;
        canvas.className = 'kost-crop-canvas';
        canvas.setAttribute('aria-label', 'Atur posisi foto ' + file.name);
        var name = document.createElement('small');
        name.textContent = file.name;
        var remove = document.createElement('button');
        remove.type = 'button'; remove.className = 'photo-preview-remove';
        remove.textContent = 'Hapus foto';
        remove.setAttribute('aria-label', 'Hapus ' + file.name + ' dari pilihan');
        remove.addEventListener('click', function () {
          if (typeof DataTransfer === 'undefined') {
            toast('Browser tidak mendukung penghapusan pilihan foto. Silakan pilih ulang foto.', 'err');
            input.value = '';
          } else {
            var dt = new DataTransfer();
            for (var j = 0; j < input.files.length; j++) {
              if (j !== index) { dt.items.add(input.files[j]); }
            }
            input.files = dt.files;
            input._kostPhotoFiles = Array.prototype.slice.call(input.files);
          }
          input._skipKostMerge = true;
          window.previewKostPhotos(input);
        });
        var controls = document.createElement('div');
        controls.className = 'photo-crop-controls';
        var zoomLabel = document.createElement('label');
        zoomLabel.textContent = 'Ukuran foto';
        var zoom = document.createElement('input');
        zoom.type = 'range'; zoom.min = '1'; zoom.max = '2.5';
        zoom.step = '0.05'; zoom.value = '1';
        zoomLabel.appendChild(zoom); controls.appendChild(zoomLabel);
        var hint = document.createElement('span');
        hint.textContent = 'Geser foto untuk mengatur posisi';
        hint.className = 'crop-hint';
        var hidden = document.createElement('input');
        hidden.type = 'hidden'; hidden.name = 'foto_crop[' + index + ']';
        wrap.appendChild(canvas); wrap.appendChild(name); wrap.appendChild(remove);
        wrap.appendChild(controls); wrap.appendChild(hint); wrap.appendChild(hidden);
        box.appendChild(wrap);

        var img = new Image();
        var zoomValue = 1, offsetX = 0, offsetY = 0;
        var drawW = 0, drawH = 0, dragging = false, lastX = 0, lastY = 0;
        function draw() {
          var ctx = canvas.getContext('2d');
          var cw = canvas.width, ch = canvas.height;
          ctx.clearRect(0, 0, cw, ch);
          ctx.fillStyle = '#EAF3FF'; ctx.fillRect(0, 0, cw, ch);
          if (!img.complete || !img.naturalWidth) { return; }
          var baseScale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
          drawW = img.naturalWidth * baseScale * zoomValue;
          drawH = img.naturalHeight * baseScale * zoomValue;
          offsetX = Math.min(0, Math.max(cw - drawW, offsetX));
          offsetY = Math.min(0, Math.max(ch - drawH, offsetY));
          if (drawW <= cw) { offsetX = (cw - drawW) / 2; }
          if (drawH <= ch) { offsetY = (ch - drawH) / 2; }
          ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
          try { hidden.value = canvas.toDataURL('image/jpeg', 0.88); } catch (e) {}
        }
        img.onload = function () {
          var baseScale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
          drawW = img.naturalWidth * baseScale; drawH = img.naturalHeight * baseScale;
          offsetX = (canvas.width - drawW) / 2;
          offsetY = (canvas.height - drawH) / 2;
          draw();
        };
        img.onerror = function () { toast('Tidak dapat membaca foto ' + file.name + '.', 'err'); };
        img.src = URL.createObjectURL(file);
        zoom.addEventListener('input', function () { zoomValue = parseFloat(zoom.value) || 1; draw(); });
        function point(ev) {
          var t = ev.touches && ev.touches.length ? ev.touches[0] : ev;
          var rect = canvas.getBoundingClientRect();
          return { x: (t.clientX - rect.left) * (canvas.width / rect.width), y: (t.clientY - rect.top) * (canvas.height / rect.height) };
        }
        function down(ev) { ev.preventDefault(); dragging = true; var pt = point(ev); lastX = pt.x; lastY = pt.y; canvas.classList.add('dragging'); }
        function move(ev) { if (!dragging) { return; } ev.preventDefault(); var pt = point(ev); offsetX += pt.x - lastX; offsetY += pt.y - lastY; lastX = pt.x; lastY = pt.y; draw(); }
        function up() { dragging = false; canvas.classList.remove('dragging'); }
        canvas.addEventListener('mousedown', down); document.addEventListener('mousemove', move); document.addEventListener('mouseup', up);
        canvas.addEventListener('touchstart', down, { passive: false }); document.addEventListener('touchmove', move, { passive: false }); document.addEventListener('touchend', up);
      })(files[i], i);
    }
    if (files.length > 5) { toast('Maksimal 5 foto. Hapus foto berlebih sebelum menyimpan.', 'warn'); }
  };
})();
