# Nuvora — Satu Tempat, Semua Pembayaran.

**Nuvora** adalah aplikasi web frontend untuk simulasi pembayaran tagihan rutin, biaya kuliah, pulsa, dan paket data. Aplikasi ini dibuat sebagai proyek pembelajaran dengan tampilan modern, sederhana, dan responsif.

> **Penting:** Nuvora hanya menyediakan simulasi transaksi. Aplikasi tidak memproses pembayaran atau uang sungguhan.

## Daftar Isi

- [Tentang Nuvora](#tentang-nuvora)
- [Screenshot Aplikasi](#screenshot-aplikasi)
- [Fokus Desain](#fokus-desain)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Fitur Aplikasi](#fitur-aplikasi)
- [Struktur dan Arsitektur Aplikasi](#struktur-dan-arsitektur-aplikasi)
- [Cara Menjalankan](#cara-menjalankan)
- [Data Uji](#data-uji)
- [Demo Aplikasi](#demo-aplikasi)
- [Pengujian Aplikasi](#pengujian-aplikasi)
- [Library Eksternal](#library-eksternal)
- [Batasan Aplikasi](#batasan-aplikasi)

## Tentang Nuvora

Nuvora menggabungkan beberapa kebutuhan pembayaran dalam satu antarmuka, yaitu pembayaran tagihan, biaya pendidikan, pulsa, dan paket data. Pengguna dapat mencoba alur pengecekan tagihan, memilih layanan, melihat rincian pembayaran, menjalankan simulasi pembayaran, serta melihat riwayat transaksi.

## Screenshot Aplikasi

Masukkan screenshot **asli** aplikasi ke folder `assets/screenshots/` dengan nama file berikut. Gambar akan tampil setelah file screenshot tersebut tersedia di repository.

### Tampilan Desktop

[Dashboard]
<img width="1918" height="1022" alt="image" src="https://github.com/user-attachments/assets/6f86e678-9463-4a12-8f7f-e1d7fe5ab7cf" />

[Tagihan - Listrik]
<img width="1910" height="967" alt="image" src="https://github.com/user-attachments/assets/b759f6f3-7ce7-45c6-b959-b9d0b4588e8c" />

[Cek Tagihan]
<img width="1900" height="962" alt="image" src="https://github.com/user-attachments/assets/27c336e3-b1fe-4808-a224-d3543f929676" />

[Metode Pembayaran]
<img width="1900" height="947" alt="image" src="https://github.com/user-attachments/assets/e391b184-183b-4d66-ba1b-176751af452d" />
<img width="1892" height="983" alt="image" src="https://github.com/user-attachments/assets/1f3e799c-d608-4059-ad98-4600d4649f59" />
<img width="1893" height="942" alt="image" src="https://github.com/user-attachments/assets/0b327232-24e1-405c-9605-f430aa2bd08a" />

[Cetak Struk]




<img width="535" height="867" alt="image" src="https://github.com/user-attachments/assets/ebf5214b-2685-483e-bca0-4e36a5e385ef" />

[Riwayat Transaksi]
<img width="1895" height="950" alt="image" src="https://github.com/user-attachments/assets/354c1c62-5ae3-498a-a127-eb25b292fe62" />

[Statistik Transaksi]
<img width="1893" height="941" alt="image" src="https://github.com/user-attachments/assets/35ca6701-59fc-4600-a637-5e0eb88a1243" />


### Tampilan Mobile

[Dashboard]




<img width="736" height="1600" alt="image" src="https://github.com/user-attachments/assets/edd8e372-4b1b-4fb3-b761-392e7c26c153" />

[Tagihan - SPP]




<img width="736" height="1600" alt="image" src="https://github.com/user-attachments/assets/65112232-e5da-4e09-9033-aff7938634b8" />
<img width="736" height="1600" alt="image" src="https://github.com/user-attachments/assets/8e5624e8-21df-4d94-8843-9c2264816a86" />

[Cek Tagihan]




<img width="736" height="1600" alt="image" src="https://github.com/user-attachments/assets/f86487e5-7d52-49aa-ba68-8664081dafff" />

[Metode Pembayaran]




<img width="736" height="1600" alt="image" src="https://github.com/user-attachments/assets/d27a9cf9-cf44-4183-94fa-ad15c1f48732" />
<img width="736" height="1600" alt="image" src="https://github.com/user-attachments/assets/c5ad7d88-f477-475b-a4e6-d41831e355f0" />
<img width="736" height="1600" alt="image" src="https://github.com/user-attachments/assets/319c846d-f061-40f8-b8a3-41fa2ebbc88b" />

[Cetak Struk]




<img width="535" height="867" alt="Screenshot 2026-12-19 234921" src="https://github.com/user-attachments/assets/2a052839-49eb-48a8-8aca-6087c7143357" />


[Riwayat Transaksi]




<img width="736" height="1600" alt="image" src="https://github.com/user-attachments/assets/e51dad96-db02-4d20-888c-3f7b7c20cc83" />

[Statistik Transaksi]




<img width="736" height="1600" alt="image" src="https://github.com/user-attachments/assets/7eea0350-0c71-40a9-adc6-4dc471e8cba3" />




## Fokus Desain

Proyek ini menggunakan pendekatan **mobile-first** untuk mengutamakan kenyamanan pengguna perangkat mobile. Navigasi utama ditempatkan di bagian bawah layar agar mudah dijangkau, kartu layanan disusun dalam grid, dan formulir dibuat ringkas. Layout juga dirancang responsif agar tetap nyaman digunakan pada tablet maupun desktop.

Antarmuka menggunakan identitas visual Nuvora dengan warna utama teal, komponen berbentuk kartu, serta pilihan tema terang dan gelap.

## Teknologi yang Digunakan

- **HTML5** — menyusun struktur dan elemen halaman aplikasi.
- **CSS3** — mengatur tampilan, layout, responsivitas, dan tema.
- **JavaScript ES6+** — menangani interaksi pengguna, validasi, dan logika simulasi transaksi.
- **LocalStorage** — menyimpan data tertentu pada browser, seperti riwayat transaksi, status pembayaran SPP, saldo simulasi, dan preferensi tema.
- **Git dan GitHub** — mengelola versi serta menyimpan source code proyek.
- **GitHub Pages** — mempublikasikan aplikasi agar dapat diakses melalui browser.

## Fitur Aplikasi

- **Dashboard:** menampilkan saldo simulasi, akses cepat layanan, informasi, statistik pengeluaran, dan aktivitas terbaru.
- **Pembayaran tagihan:** simulasi pengecekan tagihan PLN, PDAM, internet, serta seminar/event menggunakan data dummy dan validasi input.
- **SPP dan biaya kuliah:** pencarian data berdasarkan NIM, daftar cicilan, pemilihan beberapa cicilan, perhitungan total otomatis, dan penyimpanan status pembayaran.
- **Pulsa dan paket data:** pilihan provider Telkomsel, XL, Indosat, Tri, Smartfren, dan Axis; pilihan nominal pulsa; nominal custom Rp5.000–Rp500.000; serta pilihan paket data.
- **Metode pembayaran simulasi:** Virtual Account (BCA, BNI, Mandiri, dan BRI), QRIS simulasi dengan hitung mundur, serta teller/kasir.
- **Alur pembayaran:** konfirmasi transaksi, instruksi pembayaran, indikator proses, notifikasi, dan bukti transaksi yang dapat dicetak sebagai PDF.
- **Saldo simulasi:** saldo berkurang setelah simulasi pembayaran berhasil.
- **Riwayat transaksi:** menampilkan transaksi yang tersimpan, filter riwayat, dan pengelolaan riwayat.
- **Pusat bantuan/FAQ:** informasi penggunaan layanan dan penjelasan mengenai simulasi.
- **Tampilan responsif:** layout mobile-first, navigasi bawah pada perangkat mobile, dan dukungan mode gelap.

## Struktur dan Arsitektur Aplikasi

Aplikasi menggunakan pendekatan **frontend-only**. Kode dipisahkan ke dalam beberapa file berdasarkan tanggung jawabnya:

- `index.html` — struktur halaman dan elemen antarmuka.
- `styles.css` — desain visual, layout, dan responsive design.
- `data.js` — data dummy layanan, nominal, paket, dan data pengujian.
- `app.js` — logika interaksi, validasi input, simulasi pembayaran, riwayat, dan penyimpanan lokal.

Seluruh logika utama berjalan pada sisi client di browser. Proyek ini tidak menggunakan backend atau database server.

## Cara Menjalankan

### Menjalankan secara lokal

1. Unduh atau clone repository Nuvora.
2. Buka folder proyek.
3. Pastikan file `index.html`, `styles.css`, `data.js`, dan `app.js` berada pada struktur folder yang benar.
4. Buka `index.html` melalui browser. Jika tersedia, kamu juga dapat menggunakan ekstensi server lokal pada editor kode.
5. Pastikan koneksi internet aktif untuk memuat font dan library eksternal melalui CDN.

Tidak diperlukan instalasi package atau konfigurasi backend untuk menjalankan versi frontend ini.

## Data Uji

Gunakan data berikut untuk mencoba fitur simulasi.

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

## Demo Aplikasi

**Link demo:** [Nuvora — GitHub Pages](https://syafaauliya.github.io/UAS-Pemgrograman-Web-Nuvora/)

**Repository:** [UAS-Pemrograman-Web-Nuvora](https://github.com/syafaauliya/UAS-Pemrograman-Web-Nuvora)

## Pengujian Aplikasi

Berikut skenario pengujian manual yang dapat digunakan untuk memeriksa fungsi aplikasi. Tandai hasil pengujian setelah skenario benar-benar dijalankan.

| No. | Skenario pengujian | Hasil yang diharapkan |
|---:|---|---|
| 1 | Membuka aplikasi dan berpindah menu | Halaman/menu yang dipilih tampil dengan benar. |
| 2 | Memasukkan ID pelanggan yang valid | Data tagihan simulasi ditampilkan jika ID tersedia. |
| 3 | Memasukkan ID pelanggan yang tidak valid | Pesan validasi atau data tidak ditemukan ditampilkan. |
| 4 | Memasukkan NIM yang tersedia | Informasi mahasiswa dan daftar tagihan ditampilkan. |
| 5 | Memilih nominal pulsa atau paket data | Pilihan terpilih dan total pembayaran diperbarui. |
| 6 | Memasukkan nomor HP dengan provider yang tidak sesuai | Aplikasi menampilkan pesan validasi provider. |
| 7 | Menyelesaikan simulasi pembayaran | Transaksi tercatat dan saldo simulasi berkurang sesuai total transaksi. |
| 8 | Memuat ulang halaman | Data yang disimpan di LocalStorage tetap tersedia pada browser yang sama. |
| 9 | Mengganti tema terang dan gelap | Warna antarmuka berubah dan komponen tetap dapat digunakan. |
| 10 | Membuka aplikasi pada ukuran layar berbeda | Layout tetap terbaca dan dapat digunakan pada mobile maupun desktop. |

## Library Eksternal

Aplikasi memuat library eksternal melalui CDN sesuai kebutuhan implementasi:

- **Google Fonts** — memuat keluarga font yang digunakan pada antarmuka.
- **Font Awesome 6** — menyediakan ikon antarmuka.
- **QRCode.js** — menghasilkan QR untuk kebutuhan simulasi.
- **jsPDF** — menghasilkan bukti transaksi dalam format PDF.
- **Chart.js** — menampilkan visualisasi statistik pengeluaran.
- **Tailwind CSS** — tersedia melalui CDN apabila digunakan oleh halaman aplikasi.

QR yang ditampilkan bukan QR pembayaran sungguhan. Virtual Account, kode kasir, dan instruksi pembayaran juga hanya untuk demonstrasi.

## Batasan Aplikasi

Nuvora merupakan proyek frontend untuk pembelajaran dan demonstrasi. Aplikasi tidak terhubung ke bank, PLN, PDAM, operator seluler, maupun sistem kampus. Nomor pelanggan, NIM, saldo, tagihan, Virtual Account, QRIS, kode kasir, dan transaksi yang ditampilkan merupakan data simulasi. **Tidak ada uang sungguhan yang diproses.**

Data yang disimpan melalui `localStorage` hanya tersedia pada browser dan perangkat yang digunakan. Data tidak otomatis tersinkronisasi ke perangkat lain, dan dapat hilang apabila penyimpanan browser dihapus. Karena aplikasi tidak menggunakan backend, data simulasi tidak boleh dianggap sebagai catatan pembayaran resmi.
