<img width="436" height="142" alt="Web Dasar" src="https://github.com/user-attachments/assets/e6c9bd50-c756-48eb-af49-9b369366c1a4" />

https://kostinpwdtubes.great-site.net/
# Kost.In — Aplikasi Pencarian & Booking Kost

Aplikasi web **Kost.In** 
Backend **PHP murni**, antarmuka **XHTML**, **CSS**, dan **JavaScript**

## Kebutuhan

- PHP 7.4 dengan ekstensi `pdo_mysql`, `mbstring`, dan `fileinfo`.
- MySQL 5.7+.
- Apache (XAMPP).
- Browser modern dengan dukungan JavaScript dan Geolocation.
- Koneksi internet saat memakai peta interaktif (Leaflet dan tile OpenStreetMap).

## Akun Demo

| Peran | Email | Password |
| --- | --- | --- |
| Admin | `admin@kostin.id` | `password` |
| Pemilik | `sari@email.com` | `password` |
| Pemilik | `hendra@email.com` | `password` |
| Pencari | `diptuy@email.com` | `password` |
| Pencari | `risky@email.com` | `password` |

Halaman login juga menyediakan tombol pintas **Admin**, **Pemilik**, dan **Pencari** untuk mengisi kredensial demo.

## Fitur Utama

### Autentikasi & Akun
- Registrasi dengan pilihan peran **Pencari Kost** atau **Pemilik Kost**.
- Deteksi duplikat **username** dan **email** secara langsung saat mengisi form.
- Password disimpan menggunakan dan diverifikasi.
- Login menggunakan email **atau** username, opsi *Remember Me*, dan logout aman.
- Halaman lupa password berisi panduan menghubungi admin.
- Proteksi halaman berdasarkan peran: `pencari`, `pemilik`, `admin`.

### Profil
- Melihat dan memperbarui nama, username, email, serta nomor telepon.
- Validasi keunikan username/email saat memperbarui profil.
- Menambah, mengganti, dan menghapus **foto profil** (JPG/PNG/WEBP, maks. 2 MB).
- Mengganti password dengan verifikasi password lama.

### Pencarian & Booking
- Pencarian kost dengan filter harga, tipe, fasilitas, kota, dan ketersediaan kamar.
- Pengurutan berdasarkan popularitas, harga, dan **jarak terdekat**.
- **Geolokasi**: tombol "Gunakan lokasi saya" memakai `navigator.geolocation`,
  lalu menghitung jarak dengan rumus Haversine dan mengurutkan hasil terdekat.
- Peta lokasi memakai **OpenStreetMap embed**.
- Detail kost: galeri foto/ilustrasi, fasilitas, deskripsi, peta, dan ulasan.
- Favorit per akun dengan tombol hati.
- Booking dengan perhitungan total otomatis (harga × durasi + biaya layanan),
  pengurangan kamar tersedia secara transaksional, dan kode booking unik.
- Halaman pesanan pencari: status, rincian, dan pembatalan booking.

### Panel Pemilik
- Dashboard statistik: jumlah kost, kamar tersedia, booking baru, pendapatan.
- Grafik pendapatan 6 bulan dan pendapatan per kost (CSS bar/progress chart).
- **CRUD Kost**: tambah, lihat, edit, hapus listing. unggah hingga 5 foto per kost
  pilih titik lokasi dengan klik/geser pin pada peta atau input koordinat manual, serta opsi gunakan geolokasi. status verifikasi admin.
- Booking masuk: konfirmasi pembayaran, tolak, atau tandai selesai.
- Ulasan: melihat, membalas, dan melaporkan ulasan ke admin.

### Panel Admin
- Dashboard ringkasan platform, grafik booking 6 bulan, dan log aktivitas.
- **Verifikasi kost**: setujui/tolak pengajuan dengan catatan admin.
- **CRUD Pengguna**: tambah, ubah, aktif/nonaktifkan, dan hapus pengguna.
- **Moderasi ulasan**: sembunyikan, tampilkan, hapus, atau abaikan laporan.
- **Pengaturan aplikasi**: nama situs, email/telepon kontak, alamat, biaya layanan,
  dan teks tentang aplikasi.

## Struktur Folder

```
final/
├── config.php                                       # Konfigurasi database & aplikasi
├── functions.php                                    # Helper inti, auth, upload, render kartu
├── database.sql                                     # Skema + data demo
├── header.php / footer.php                          # Layout publik (XHTML)
├── dash-header.php / dash-footer.php                # Layout dashboard admin & pemilik
├── index.php                                        # Beranda
├── cari.php                                         # Pencarian + filter + geolokasi
├── detail.php                                       # Detail kost, peta, ulasan
├── booking.php                                      # Form booking
├── sukses.php                                       # Konfirmasi booking berhasil
├── favorit.php                                      # Daftar favorit
├── login.php / daftar.php / logout.php / lupa.php
├── profil.php                                       # Profil + foto + password
├── pesanan.php                                      # Pesanan pencari
├── check.php                                        # cek username/email
├── fav.php                                          # favorit
├── admin.php
├── admin-verifikasi.php
├── admin-pengguna.php
├── admin-ulasan.php
├── admin-pengaturan.php
├── pemilik.php
├── kost-saya.php
├── kost-form.php
├── booking-masuk.php
├── ulasan.php
├── css-links.php                                     # Daftar <link> stylesheet (urutan penting!)
├── css/                                              # CSS dipecah per bagian (dimuat berurutan 01 → 19)
│   ├── 01-base.css                                   # Variabel :root, reset, tipografi dasar
│   ├── 02-komponen-umum.css                          # Tombol, logo, avatar, navigasi, flash, toast
│   ├── 03-beranda.css                                # Hero, ilustrasi kamar, kategori, kartu kost, "kenapa"
│   ├── 04-footer-form.css                            # Footer, form dasar, chip
│   ├── 05-cari-detail.css                            # Pencarian, breadcrumb, halaman detail
│   ├── 06-booking-auth.css                           # Booking, sukses, login/daftar
│   ├── 07-panel-tabel.css                            # Panel & profil, tabel, badge
│   ├── 08-dashboard.css                              # Dashboard, tab, panel dashboard, form kost
│   ├── 09-responsif.css                              # Media query utama + animasi masuk
│   ├── 10-notif-modal.css                            # Lonceng notifikasi, modal flash
│   ├── 11-beranda-lanjutan.css                       # Slider, showcase, statistik, langkah, CTA, filter harga
│   ├── 12-detail-lanjutan.css                        # Galeri detail, kartu pemilik
│   ├── 13-pesanan.css                                # Halaman pesanan
│   ├── 14-upload-aksi.css                            # Crop foto, upload, aksi booking pemilik
│   ├── 15-notif-sukses.css                           # Halaman notifikasi, sukses booking
│   ├── 16-tentang.css                                # Tentang Kami
│   ├── 17-invoice.css                                # E-Invoice / cetak
│   ├── 18-responsif-lanjutan.css                     # Media query komponen baru
│   └── 19-peta.css                                   # Peta interaktif & tombol lokasi
├── js/
│   ├── 00-core.js             # Helper bersama (WAJIB dimuat pertama), diekspor lewat window.KostIn
│   ├── 01-navigasi.js         # Menu navigasi mobile
│   ├── 02-favorit-filter.js   # Favorit dan filter mobile
│   ├── 03-validasi-form.js    # Cek username/email unik, kekuatan password
│   ├── 04-foto-profil.js      # Nama berkas, crop foto profil
│   ├── 05-upload-kost.js      # Drag & drop, pratinjau/crop foto kost
│   ├── 06-modal-flash.js      # Modal sukses/gagal
│   ├── 07-lokasi.js           # Peta pilih titik, geolokasi, pemilih lokasi
│   ├── 08-form-booking.js     # Kalkulasi booking, format ribuan, peringatan form
│   ├── 09-slider-hero.js      # Slider hero beranda
│   ├── 10-galeri.js           # Galeri detail dan lightbox
│   ├── 11-status-booking.js   # Hitung mundur dan sinkronisasi status booking
│   ├── 12-efek-masuk.js       # Efek masuk halus
│   └── invoice-print.js
└── uploads/
│   ├── avatars/
│   └── kost/
├── xhtml/
    └── tentang-isi.xhtml/
```


## Alur Uji Cepat

1. Buka beranda → cari kost → buka detail → booking (login sebagai pencari).
2. Daftar akun baru dan coba isi username/email yang sudah dipakai untuk melihat error handling.
3. Login sebagai pemilik → tambah kost → atur lokasi → unggah foto → tunggu verifikasi.
4. Login sebagai admin → setujui kost → kelola pengguna dan moderasi ulasan.
5. Login sebagai pencari → cek Pesanan dan Favorit.


## Penyempurnaan lanjutan

Versi ini mempertahankan struktur project awal dan menambahkan/menyempurnakan:
- Crop foto kost sebelum disimpan: pengguna dapat mengatur pembesaran melalui slider dan menggeser posisi foto. Hasil crop disimpan sebagai foto galeri.
- Preview foto menampilkan nama file dan hasil penyesuaian sebelum form disimpan.
- Status booking pada halaman Pesanan Saya diperiksa berkala setiap 15 detik. Jika status berubah dari sisi pemilik, halaman penyewa akan diperbarui otomatis.
- Pendapatan dashboard pemilik dihitung berdasarkan waktu pembayaran/verifikasi (fallback ke waktu konfirmasi atau pembuatan untuk data lama), bukan hanya waktu pengajuan booking.
- Validasi stok kamar tetap dilakukan dalam transaksi database ketika booking disetujui, dibatalkan, atau diselesaikan.

Catatan:
- Galeri detail kost menampilkan minimal lima slide. Jika pemilik belum mengunggah lima foto asli, slot sisanya memakai ilustrasi bawaan agar navigasi galeri tetap berfungsi.
- Pastikan folder `uploads/kost` dan `uploads/bukti` dapat ditulisi oleh server web.
- Batas ukuran berkas foto tetap 2 MB per file.
