# HIMASI CONNECT

Website pendaftaran anggota Himpunan Mahasiswa Sistem Informasi (HIMASI). Proyek UAS Pemrograman Web 1, Universitas Pamulang Kampus Serang, Semester Ganjil 2026/2027.

## Identitas Mahasiswa

- **Nama:** Dea Nur Pitasari
- **NIM:** 241091700069
- **Program Studi:** Sistem Informasi S-1
- **Semester:** 5 (Lima)
- **Kelas:** 05SISE001
- **Mata Kuliah:** Pemrograman Web 1 (3 SKS)
- **Nomor Absensi:** 4
- **Tema:** Tema 4, Website Pendaftaran Anggota Organisasi

## Deskripsi dan Tujuan

HIMASI CONNECT adalah website satu halaman yang memuat informasi organisasi, persyaratan bergabung, formulir pendaftaran, daftar anggota, dan informasi divisi.

Tujuan pengembangannya:

1. Memperkenalkan HIMASI kepada mahasiswa Sistem Informasi.
2. Memudahkan calon anggota untuk mendaftar secara online.
3. Membantu pengelolaan data pendaftar agar rapi dan mudah dicari.

## Fitur Utama

- **Informasi organisasi:** beranda, tentang kami, visi, misi, kegiatan, dan persyaratan bergabung.
- **Formulir pendaftaran** dengan validasi JavaScript (semua kolom wajib diisi):
  - Nama minimal 3 karakter, berupa huruf, spasi, titik, tanda petik, atau tanda hubung.
  - NIM berupa 5 sampai 15 angka.
  - Email berformat `nama@domain.com`.
  - Nomor HP diawali `08`, total 10 sampai 15 angka.
  - Alasan bergabung minimal 10 karakter.
- **Penolakan NIM yang sudah terdaftar.**
- **Notifikasi** berhasil atau gagal dengan pesan kesalahan yang spesifik.
- **Tabel daftar anggota** beserta jumlah total anggota.
- **Pencarian** berdasarkan nama atau NIM.
- **Sembunyikan atau tampilkan** tabel anggota.
- **Hapus data** dengan konfirmasi.
- **Informasi divisi** dimuat dari file JSON menggunakan AJAX, lengkap dengan pesan berhasil atau gagal.
- **Menu navigasi responsif** dan tampilan yang menyesuaikan layar komputer maupun smartphone.

Data anggota disimpan di `localStorage` sebagai simulasi, tanpa database atau backend. Data hanya tersedia pada browser yang sama.

## Teknologi

- **HTML:** struktur halaman dengan elemen semantik (`header`, `nav`, `main`, `section`, `article`, `footer`).
- **CSS:** Flexbox, Grid, dan media query untuk tampilan responsif.
- **JavaScript:** variabel, percabangan, fungsi, array, perulangan, DOM, event handling, dan validasi.
- **jQuery 3.7.1 (CDN):** selector, `.text()`, `.html()`, `.val()`, `.append()`, `.remove()`, `.on()`, efek `slideToggle`, `fadeIn`, `fadeOut`, serta event `click`, `keyup`, `mouseenter`, dan `mouseleave`.
- **AJAX:** `$.getJSON()` untuk mengambil data divisi dari `anggota.json`.

## Struktur Folder

```
.
├── index.html
├── style.css
├── script.js
├── anggota.json
├── README.md
├── assets/
│   ├── logohima.png
│   ├── hero-organisasi.png
│   ├── kegiatan-1.jpg
│   └── kegiatan-2.jpg
└── screenshots/
    ├── Beranda.png
    ├── informasi.png
    ├── aktifitas.png
    ├── persyaratan.png
    ├── formulir.png
    └── daftaranggota.png
```

## Cara Menjalankan

1. Clone repository ini, ganti `URL-REPOSITORY` dengan tautan repository:
   ```bash
   git clone URL-REPOSITORY
   ```
2. Buka folder proyek di Visual Studio Code.
3. Pasang ekstensi **Live Server**.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.

Koneksi internet diperlukan untuk memuat jQuery. Jangan membuka `index.html` langsung dengan klik ganda, karena data JSON bisa gagal dimuat.

## Tautan

- **Website:** [https://deanur17.github.io/himasi-connect/](https://deanur17.github.io/himasi-connect/)]
- **Video tutorial:** [https://youtu.be/aWbhahnjuqs](https://youtu.be/aWbhahnjuqs)

## Screenshot

### Beranda
![Beranda](screenshots/Beranda.png)

### Tentang Kami
![Tentang Kami](screenshots/informasi.png)

### Kegiatan
![Kegiatan](screenshots/aktifitas.png)

### Persyaratan
![Persyaratan](screenshots/persyaratan.png)

### Formulir Pendaftaran
![Formulir Pendaftaran](screenshots/formulir.png)

### Daftar Anggota
![Daftar Anggota](screenshots/daftaranggota.png)
