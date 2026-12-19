# Nuvora — Satu Tempat, Semua Pembayaran.

**Nuvora** adalah aplikasi web frontend untuk simulasi pembayaran tagihan rutin, biaya kuliah, pulsa, dan paket data. Nuvora dirancang sebagai aplikasi pembayaran digital dengan tampilan modern, sederhana, dan mudah digunakan.

## Fokus Desain

Proyek ini menggunakan pendekatan **mobile-first** untuk mengutamakan kenyamanan pengguna perangkat mobile. Navigasi utama ditempatkan di bagian bawah layar agar mudah dijangkau, kartu layanan disusun dalam dua kolom, dan formulir dibuat ringkas. Layout juga dirancang responsif agar tetap nyaman digunakan pada tablet maupun desktop.

## Cara Menjalankan

1. Unduh dan ekstrak ZIP proyek.
2. Buka folder proyek Nuvora.
3. Klik dua kali file `index.html` atau buka file tersebut melalui browser.
4. Tidak perlu instalasi package maupun backend.

**Catatan:** Koneksi internet diperlukan untuk memuat Google Fonts dan library yang digunakan melalui CDN, seperti Tailwind CSS, Font Awesome, QRCode.js, jsPDF, dan Chart.js.

## Fitur yang Diimplementasikan

- **Dashboard:** saldo simulasi, akses cepat layanan, banner informasi, statistik pengeluaran berdasarkan kategori transaksi berhasil, dan aktivitas terbaru.
- **Pembayaran tagihan:** simulasi tagihan PLN, PDAM, internet, serta seminar/event menggunakan data dummy dan validasi input.
- **SPP dan biaya kuliah:** pencarian berdasarkan NIM, daftar cicilan, pemilihan beberapa cicilan, perhitungan total otomatis, dan penyimpanan status pembayaran.
- **Pulsa dan paket data:** pilihan enam provider (Telkomsel, XL, Indosat, Tri, Smartfren, dan Axis), pilihan nominal, nominal custom Rp5.000–Rp500.000, validasi nomor, serta pemeriksaan prefix provider.
- **Metode pembayaran simulasi:** Virtual Account (BCA, BNI, Mandiri, dan BRI), QRIS simulasi dengan countdown lima menit, serta teller/kasir.
- **Alur pembayaran:** loading state, konfirmasi pembayaran, instruksi pembayaran, notifikasi, dan bukti transaksi yang dapat dicetak sebagai PDF.
- **Riwayat transaksi:** daftar transaksi, filter status, dan fitur hapus riwayat.
- **Pusat bantuan/FAQ:** panduan penggunaan layanan, pembayaran, SPP, pulsa, dan informasi keamanan simulasi.
- **Penyimpanan lokal:** riwayat transaksi, status cicilan SPP, dan preferensi tema disimpan menggunakan `localStorage`.
- **Tampilan responsif:** pendekatan mobile-first, navigasi bawah pada perangkat mobile, serta dukungan mode gelap.

## Screenshot Aplikasi

Tambahkan screenshot asli aplikasi pada folder `assets/screenshots/` dengan nama file berikut.

### Tampilan Desktop

![Dashboard Nuvora Desktop] 
(assets/dashboard.png)


### Tampilan Mobile

![Dashboard Nuvora Mobile]
(assets/screenshots/dashboard-mobile.png)

> Pastikan file `dashboard-desktop.png` dan `dashboard-mobile.png` sudah dimasukkan ke folder tersebut agar gambar tampil di README.

## Data Uji

Data berikut dapat digunakan untuk mencoba fitur simulasi.

### Tagihan PLN

- `123456789012`
- `123456789013`
- `123456789014`
- `123456789015`
- `123456789016`

### Tagihan PDAM

- `880012340001`
- `880012340002`
- `880012340003`

### Tagihan Internet

- `770045670001`
- `770045670002`
- `770045670003`

### Seminar/Event

- `SEM2026A01`
- `WEB2026B02`
- `DEV2026C03`

### NIM

- `202310001001`
- `202310001002`
- `202310001003`

### Contoh Nomor HP untuk Pengujian

- Telkomsel: `081234567890`
- XL: `087812345678`
- Indosat: `085712345678`
- Tri: `089612345678`
- Smartfren: `088812345678`
- Axis: `083812345678`

## Struktur Folder

```text
nuvora-app/
├── index.html
├── styles.css
├── data.js
├── app.js
├── README.md
└── assets/
    └── screenshots/
        ├── dashboard-desktop.png
        └── dashboard-mobile.png
```

## Demo Aplikasi

Jika aplikasi belum di-deploy, jalankan secara lokal dengan membuka file `index.html` melalui browser.

Jika sudah di-deploy ke GitHub Pages atau Netlify, cantumkan tautan publik aplikasi di bawah ini:

**Link demo:** https://syafaauliya.github.io/UAS-Pemgrograman-Web-Nuvora/

## Video Demo (Opsional)

Video demo berdurasi sekitar **2–5 menit** dapat digunakan untuk memperlihatkan alur utama aplikasi. Rekomendasi isi video:

1. Perkenalkan Nuvora dan tampilkan Dashboard (sekitar 30 detik).
2. Cek salah satu tagihan dan tampilkan detailnya (sekitar 45 detik).
3. Tunjukkan simulasi pembayaran menggunakan QRIS atau Virtual Account hingga bukti transaksi muncul (sekitar 60 detik).
4. Cari data mahasiswa menggunakan NIM dan pilih cicilan SPP (sekitar 60 detik).
5. Tunjukkan pembelian pulsa atau paket data beserta validasi provider (sekitar 45 detik).
6. Buka riwayat transaksi, muat ulang halaman untuk menunjukkan penyimpanan lokal, dan perlihatkan mode gelap (sekitar 30 detik).

**Link video demo:** Belum tersedia.

## Library CDN

Aplikasi menggunakan library berikut melalui CDN:

- Tailwind CSS
- Font Awesome 6
- QRCode.js
- jsPDF
- Chart.js

QRCode.js digunakan untuk membuat QR simulasi, bukan QR pembayaran nyata. jsPDF digunakan untuk menghasilkan bukti transaksi dalam format PDF, sedangkan Chart.js digunakan untuk menampilkan statistik pengeluaran pada Dashboard.

## Catatan dan Batasan

Nuvora merupakan proyek frontend untuk pembelajaran dan demonstrasi. Aplikasi tidak terhubung ke bank, PLN, PDAM, operator seluler, maupun sistem kampus. Nomor pelanggan, NIM, saldo, tagihan, Virtual Account, QRIS, kode kasir, dan transaksi yang ditampilkan merupakan data simulasi. **Tidak ada uang sungguhan yang diproses.**

Riwayat transaksi, status cicilan SPP, dan preferensi tema disimpan pada `localStorage` browser di perangkat yang digunakan. Data tersebut tidak otomatis tersinkronisasi ke perangkat lain.
