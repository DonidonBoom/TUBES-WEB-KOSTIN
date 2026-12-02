<div align="center">

<img width="436" height="142" alt="Kost.In Logo" src="https://github.com/user-attachments/assets/e6c9bd50-c756-48eb-af49-9b369366c1a4" />

# 🏠 Kost.In — Aplikasi Pencarian & Booking Kost

**Platform pencarian, pemesanan, dan manajemen properti kost berbasis web.**  
Dibangun menggunakan **Native PHP**, **XHTML**, **CSS Modular**, dan **JavaScript** tanpa framework eksternal.

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Kunjungi_Situs-2ea44f?style=for-the-badge)](https://kostinpwdtubes.great-site.net/)
![PHP](https://img.shields.io/badge/PHP-7.4+-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-5.7+-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![XHTML](https://img.shields.io/badge/XHTML-1.0_Strict-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS-Modular-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[🌐 Live Demo](#-live-demo) • [⚙️ Kebutuhan Sistem](#%EF%B8%8F-kebutuhan-sistem) • [🔑 Akun Demo](#-akun-demo) • [✨ Fitur Utama](#-fitur-utama) • [📁 Struktur Folder](#-struktur-folder) • [👥 Tim Pengembang](#-tim-pengembang)

</div>

---

## 🌐 Live Demo

Aplikasi dapat diakses dan diuji langsung melalui tautan berikut:  
👉 **[https://kostinpwdtubes.great-site.net/](https://kostinpwdtubes.great-site.net/)**

---

## ⚙️ Kebutuhan Sistem

Pastikan lingkungan server lokal (seperti **XAMPP** atau **Laragon**) memenuhi spesifikasi berikut sebelum menjalankan proyek:

- **PHP 7.4+** dengan ekstensi aktif: `pdo_mysql`, `mbstring`, dan `fileinfo`.
- **MySQL 5.7+** atau **MariaDB**.
- **Apache Web Server** (XAMPP).
- **Browser modern** dengan dukungan JavaScript ES6+ dan API Geolocation.
- **Koneksi internet** untuk memuat peta interaktif (Leaflet.js & tile OpenStreetMap).

> [!IMPORTANT]
> Pastikan direktori `uploads/avatars/`, `uploads/kost/`, dan `uploads/bukti/` memiliki izin tulis (*write permission*) oleh server web, dengan batas ukuran unggahan maksimal **2 MB per file**.

---

## 🔑 Akun Demo

Gunakan kredensial berikut untuk menguji alur aplikasi sesuai masing-masing peran (*role*):

| Peran | Email | Password | Hak Akses Utama |
| :--- | :--- | :--- | :--- |
| 🛡️ **Admin** | `admin@kostin.id` | `password` | Verifikasi listing kost, manajemen pengguna, moderasi ulasan |
| 🏢 **Pemilik** | `sari@email.com` | `password` | Kelola unit kost, konfirmasi booking, laporan pendapatan |
| 🏢 **Pemilik** | `hendra@email.com` | `password` | Kelola unit kost, konfirmasi booking, laporan pendapatan |
| 🔍 **Pencari** | `diptuy@email.com` | `password` | Cari kost terdekat, simpan favorit, ajukan booking |
| 🔍 **Pencari** | `risky@email.com` | `password` | Cari kost terdekat, simpan favorit, ajukan booking |

> [!TIP]
> Halaman login sudah dilengkapi **tombol pintas sekali klik** (**Admin**, **Pemilik**, dan **Pencari**) untuk mengisi form kredensial demo secara otomatis.

---

## ✨ Fitur Utama

### 🔐 Autentikasi & Keamanan Akun
- **Registrasi Multi-Peran:** Pilihan mendaftar sebagai **Pencari Kost** atau **Pemilik Kost**.
- **Validasi Real-Time:** Deteksi duplikat *username* dan *email* secara langsung saat pengguna mengetik di formulir.
- **Keamanan Password:** Penyimpanan dan verifikasi kata sandi terenkripsi (*password hashing*).
- **Login Fleksibel:** Masuk menggunakan *email* atau *username*, dilengkapi fitur *Remember Me* dan *logout* aman.
- **Role-Based Access Control (RBAC):** Proteksi rute halaman ketat berdasarkan peran (`pencari`, `pemilik`, `admin`).

### 👤 Manajemen Profil
- Pembaruan biodata (nama, username, email, nomor telepon) dengan pengecekan keunikan data.
- **Crop & Upload Foto Profil:** Mendukung format `JPG`, `PNG`, dan `WEBP` (maks. 2 MB) lengkap dengan fitur hapus foto.
- Ganti password dengan verifikasi kata sandi lama.

### 🗺️ Pencarian, Geolokasi & Booking
- **Filter Lengkap:** Penyaringan kost berdasarkan rentang harga, tipe kost, fasilitas, kota, dan ketersediaan kamar.
- **Geolokasi & Rumus Haversine:** Tombol *"Gunakan lokasi saya"* memanfaatkan `navigator.geolocation` untuk menghitung jarak aktual dan mengurutkan kost terdekat.
- **Peta Interaktif:** Integrasi **OpenStreetMap** untuk visualisasi titik lokasi properti.
- **Detail & Favorit:** Galeri foto/ilustrasi (minimal 5 slide), daftar fasilitas, ulasan penghuni, serta simpan daftar kost favorit.
- **Sistem Booking Transaksional:** Kalkulasi total biaya otomatis (`harga × durasi + biaya layanan`), pengurangan stok kamar aman via transaksi database, serta pembuatan kode booking dan **E-Invoice** cetak.
- **Sinkronisasi Status Real-Time:** Halaman *Pesanan Saya* melakukan pengecekan status otomatis setiap **15 detik** tanpa perlu *reload* manual.

### 🏢 Panel Pemilik Kost
- **Dashboard Analitik:** Ringkasan total properti, kamar tersedia, pesanan baru, serta grafik pendapatan 6 bulan terakhir (berbasis waktu pembayaran/verifikasi).
- **CRUD Properti & Photo Cropper:** Kelola hingga 5 foto per kost dengan fitur *drag & drop*, *zoom slider*, dan *crop* interaktif sebelum disimpan.
- **Pinpoint Lokasi:** Tentukan koordinat kost dengan mengklik/menggeser pin pada peta, input manual, atau deteksi GPS.
- **Manajemen Pesanan & Ulasan:** Konfirmasi pembayaran, tolak pesanan, tandai selesai, serta balas atau laporkan ulasan.

### 🛡️ Panel Administrator
- **Ringkasan Platform:** Statistik global, grafik tren booking 6 bulan, dan catatan aktivitas sistem (*activity log*).
- **Verifikasi Listing:** Tinjau pengajuan kost baru dari pemilik dan berikan keputusan (Setujui/Tolak) beserta catatan.
- **Manajemen Pengguna & Moderasi:** CRUD akun pengguna, aktivasi/nonaktifkan akun, serta moderasi laporan ulasan.
- **Pengaturan Situs:** Konfigurasi nama aplikasi, kontak resmi, alamat, persentase/nominal biaya layanan, dan halaman *Tentang Kami*.

---

## 🧪 Alur Uji Cepat (*Quick Test Flow*)

1. **Alur Pencari:** Buka Beranda → Cari Kost (uji filter & geolokasi) → Buka Detail → Ajukan Booking (login sebagai **Pencari**).
2. **Alur Validasi:** Buka halaman Daftar → Masukkan *username* atau *email* yang sudah terdaftar untuk menguji peringatan error langsung.
3. **Alur Pemilik:** Login sebagai **Pemilik** → Tambah Kost Baru → Pilih titik koordinat di peta → Unggah & *crop* foto → Simpan.
4. **Alur Admin:** Login sebagai **Admin** → Masuk ke menu Verifikasi untuk menyetujui kost baru → Uji moderasi ulasan & kelola pengguna.
5. **Alur Sinkronisasi:** Pantau pembaruan status booking pada menu **Pesanan Saya** dan **Favorit** di akun **Pencari**.

---

## 📁 Struktur Folder

Klik bagian di bawah ini untuk melihat susunan lengkap direktori dan arsitektur file proyek:

<details>
<summary><b>📂 Klik untuk membuka struktur direktori <code>final/</code></b></summary>

    final/
    ├── config.php                        # Konfigurasi database & konstanta aplikasi
    ├── functions.php                     # Helper inti, autentikasi, upload, render komponen
    ├── database.sql                      # Skema database & data awal (seeder demo)
    ├── header.php / footer.php           # Layout halaman publik (XHTML)
    ├── dash-header.php / dash-footer.php # Layout dashboard Admin & Pemilik
    │
    ├── index.php                         # Halaman Beranda
    ├── cari.php                          # Pencarian, filter & geolokasi Haversine
    ├── detail.php                        # Detail properti, galeri, peta & ulasan
    ├── booking.php                       # Formulir pengajuan sewa kamar
    ├── sukses.php                        # Halaman konfirmasi booking & invoice
    ├── favorit.php                       # Daftar kost favorit pengguna
    ├── pesanan.php                       # Riwayat & status pesanan penyewa
    ├── profil.php                        # Pengaturan profil, avatar & password
    ├── login.php / daftar.php / logout.php / lupa.php
    ├── check.php / fav.php               # Endpoint AJAX cek duplikat & toggle favorit
    │
    ├── admin.php                         # Dashboard utama Admin
    ├── admin-verifikasi.php              # Moderasi & persetujuan listing kost
    ├── admin-pengguna.php                # Manajemen data & status pengguna
    ├── admin-ulasan.php                  # Moderasi ulasan yang dilaporkan
    ├── admin-pengaturan.php              # Konfigurasi sistem & biaya layanan
    │
    ├── pemilik.php                       # Dashboard statistik & grafik Pemilik
    ├── kost-saya.php                     # Daftar properti milik Pemilik
    ├── kost-form.php                     # Form tambah/edit kost & crop foto
    ├── booking-masuk.php                 # Verifikasi pembayaran & status pesanan masuk
    ├── ulasan.php                        # Daftar ulasan & fitur balas ulasan
    │
    ├── css-links.php                     # Loader urutan stylesheet (01 → 19)
    ├── css/                              # Stylesheet modular berdasarkan halaman & komponen
    │   ├── 01-base.css                   # Variabel :root, reset & tipografi
    │   ├── 02-komponen-umum.css          # Tombol, navbar, avatar, badge & toast
    │   ├── 03-beranda.css                # Hero section, kategori & kartu kost
    │   ├── 04-footer-form.css            # Footer, elemen form & filter chips
    │   ├── 05-cari-detail.css            # Halaman pencarian, breadcrumb & detail
    │   ├── 06-booking-auth.css           # Halaman booking, login & registrasi
    │   ├── 07-panel-tabel.css            # Tabel data, profil & komponen panel
    │   ├── 08-dashboard.css              # Layout dashboard, grafik CSS & form properti
    │   ├── 09-responsif.css              # Breakpoint responsif utama
    │   ├── 10-notif-modal.css            # Lonceng notifikasi & modal konfirmasi
    │   ├── 11-beranda-lanjutan.css       # Slider hero, statistik & CTA
    │   ├── 12-detail-lanjutan.css        # Lightbox galeri & kartu profil pemilik
    │   ├── 13-pesanan.css                # Tampilan kartu pesanan penyewa
    │   ├── 14-upload-aksi.css            # Antarmuka crop foto & tombol aksi
    │   ├── 15-notif-sukses.css           # Halaman notifikasi & sukses transaksi
    │   ├── 16-tentang.css                # Halaman Tentang Kami
    │   ├── 17-invoice.css                # Desain cetak E-Invoice
    │   ├── 18-responsif-lanjutan.css     # Penyesuaian responsif komponen tambahan
    │   └── 19-peta.css                   # Styling kontainer peta interaktif
    │
    ├── js/                               # Modul JavaScript terstruktur
    │   ├── 00-core.js                    # Utilitas inti (window.KostIn) — dimuat pertama
    │   ├── 01-navigasi.js                # Toggle menu navigasi mobile
    │   ├── 02-favorit-filter.js          # Aksi favorit AJAX & drawer filter
    │   ├── 03-validasi-form.js           # Pengecekan ketersediaan username/email
    │   ├── 04-foto-profil.js             # Pratinjau & crop foto profil
    │   ├── 05-upload-kost.js             # Drag-and-drop & cropper foto kost
    │   ├── 06-modal-flash.js             # Pengendali pop-up notifikasi sukses/gagal
    │   ├── 07-lokasi.js                  # Integrasi peta Leaflet & geolokasi GPS
    │   ├── 08-form-booking.js            # Kalkulator harga sewa & format ribuan
    │   ├── 09-slider-hero.js             # Kontrol carousel hero beranda
    │   ├── 10-galeri.js                  # Navigasi galeri & modal lightbox
    │   ├── 11-status-booking.js          # Polling status pesanan otomatis (15 detik)
    │   ├── 12-efek-masuk.js              # Animasi transisi elemen saat scroll
    │   └── invoice-print.js              # Handler cetak dokumen invoice
    │
    ├── uploads/                          # Direktori penyimpanan media unggahan
    │   ├── avatars/                      # Foto profil pengguna
    │   ├── kost/                         # Foto galeri properti kost
    │   └── bukti/                        # Bukti pembayaran booking
    │
    └── xhtml/
        └── tentang-isi.xhtml             # Konten statis halaman Tentang Kami

</details>

---

## 👥 Tim Pengembang

Proyek ini disusun dan dikembangkan oleh:

| No | Nama Anggota | Peran |
| :---: | :--- | :--- |
| 1 | **Doni Prakoso Suyono** | Developer |
| 2 | **Aditya Prima Putra** | Developer |
| 3 | **Hizkia Sinathryan Anugerah** | Developer |
| 4 | **Aloysius Gonzaga Dipta Krisna Atmaja** | Developer |
| 5 | **Satria Geneva Rawinda Utomo** | Developer |

---

<div align="center">

Dikembangkan untuk Tugas Besar Pemrograman Web Dasar — **Kost.In**

</div>
