/* ============================================================
   Kost.In - 04-foto-profil.js
   Nama berkas terpilih dan crop foto profil
   Membutuhkan 00-core.js (dimuat lebih dulu).
   ============================================================ */
(function () {
  'use strict';

  var K = window.KostIn;
  var base = K.base;
  var byId = K.byId;
  var toast = K.toast;

  /* ---------- Nama berkas terpilih ---------- */
  window.tampilNamaFile = function (input, targetId) {
    var target = byId(targetId);
    if (!target) { return; }
    var files = input && input.files ? input.files : [];
    if (!files.length) {
      target.textContent = 'Belum ada berkas dipilih';
      return;
    }
    var names = [];
    for (var i = 0; i < files.length; i++) { names.push(files[i].name); }
    target.textContent = names.join(', ');
  };

  /* ---------- Pratinjau + crop foto profil (geser & zoom) ---------- */
  var cropState = { img: null, zoom: 1, x: 0, y: 0 };

  function cropGeometry(size) {
    var img = cropState.img;
    if (!img) { return null; }
    var base = Math.max(size / img.width, size / img.height);
    var scale = base * cropState.zoom;
    var w = img.width * scale;
    var h = img.height * scale;
    var maxX = Math.max(0, (w - size) / 2);
    var maxY = Math.max(0, (h - size) / 2);
    cropState.x = Math.max(-maxX, Math.min(maxX, cropState.x));
    cropState.y = Math.max(-maxY, Math.min(maxY, cropState.y));
    return { w: w, h: h, dx: (size - w) / 2 + cropState.x, dy: (size - h) / 2 + cropState.y };
  }

  function drawCrop() {
    var canvas = byId('cropCanvas');
    if (!canvas) { return; }
    var ctx = canvas.getContext('2d');
    var size = canvas.width;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#EAF3FF';
    ctx.fillRect(0, 0, size, size);
    var g = cropGeometry(size);
    if (!g) { return; }
    ctx.drawImage(cropState.img, g.dx, g.dy, g.w, g.h);
  }

  window.avatarCropper = function (input) {
    var file = input && input.files ? input.files[0] : null;
    var box = byId('avatarCropper');
    if (!file) { return; }
    window.tampilNamaFile(input, 'avatarFileName');
    if (!/^image\//.test(file.type)) {
      toast('Pilih berkas gambar JPG, PNG, atau WEBP.', 'err');
      input.value = '';
      window.tampilNamaFile(input, 'avatarFileName');
      return;
    }
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        cropState.img = img;
        cropState.zoom = 1;
        cropState.x = 0;
        cropState.y = 0;
        var zoom = byId('cropZoom');
        if (zoom) { zoom.value = '1'; }
        if (box) { box.style.display = 'block'; }
        if (byId('avatarPreview')) { byId('avatarPreview').style.display = 'none'; }
        drawCrop();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  window.avatarCropCancel = function () {
    var box = byId('avatarCropper');
    var input = byId('foto');
    var crop = byId('fotoCrop');
    if (box) { box.style.display = 'none'; }
    if (input) { input.value = ''; }
    if (crop) { crop.value = ''; }
    window.tampilNamaFile(input, 'avatarFileName');
    cropState.img = null;
  };

  window.avatarCropApply = function () {
    if (!cropState.img) { toast('Pilih foto terlebih dahulu.', 'err'); return; }
    var out = document.createElement('canvas');
    out.width = 480;
    out.height = 480;
    var ctx = out.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 480, 480);
    var g = cropGeometry(480);
    ctx.drawImage(cropState.img, g.dx, g.dy, g.w, g.h);

    var data = out.toDataURL('image/jpeg', 0.92);
    var crop = byId('fotoCrop');
    if (crop) { crop.value = data; }
    var preview = byId('avatarPreview');
    if (preview) { preview.src = data; preview.style.display = 'block'; }
    var box = byId('avatarCropper');
    if (box) { box.style.display = 'none'; }
    toast('Foto siap diunggah. Tekan "Upload Foto".');
  };

  (function setupCropper() {
    var stage = byId('cropStage');
    var canvas = byId('cropCanvas');
    var zoom = byId('cropZoom');
    if (zoom && canvas) {
      zoom.addEventListener('input', function () {
        cropState.zoom = parseFloat(zoom.value) || 1;
        drawCrop();
      });
    }
    if (!stage || !canvas) { return; }

    var dragging = false;
    var startX = 0;
    var startY = 0;
    var startOffX = 0;
    var startOffY = 0;

    function point(ev) {
      var t = ev.touches && ev.touches.length ? ev.touches[0] : ev;
      return { x: t.clientX, y: t.clientY };
    }
    function down(ev) {
      if (!cropState.img) { return; }
      ev.preventDefault();
      dragging = true;
      var p = point(ev);
      startX = p.x; startY = p.y;
      startOffX = cropState.x; startOffY = cropState.y;
      stage.classList.add('dragging');
    }
    function move(ev) {
      if (!dragging) { return; }
      ev.preventDefault();
      var p = point(ev);
      var ratio = canvas.width / (canvas.getBoundingClientRect().width || canvas.width);
      cropState.x = startOffX + (p.x - startX) * ratio;
      cropState.y = startOffY + (p.y - startY) * ratio;
      drawCrop();
    }
    function up() {
      dragging = false;
      stage.classList.remove('dragging');
    }

    stage.addEventListener('mousedown', down);
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
    stage.addEventListener('touchstart', down, { passive: false });
    document.addEventListener('touchmove', move, { passive: false });
    document.addEventListener('touchend', up);
    stage.addEventListener('wheel', function (ev) {
      if (!cropState.img) { return; }
      ev.preventDefault();
      var z = cropState.zoom + (ev.deltaY < 0 ? 0.08 : -0.08);
      z = Math.max(1, Math.min(3, z));
      cropState.zoom = z;
      if (zoom) { zoom.value = String(z); }
      drawCrop();
    }, { passive: false });
  })();
})();
