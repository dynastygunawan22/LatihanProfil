# Latihan Mandiri: Halaman Profil Diri & Back-End API NestJS

Repositori ini berisi tugas latihan bertahap pengembangan halaman web profil diri berbasis **HTML5 Semantik**, **CSS3 Eksternal**, **React (CDN)**, dan **Back-End API NestJS** untuk mata kuliah Perancangan dan Pemrograman Web — Fakultas Informatika, Telkom University.

## 👤 Biodata Mahasiswa
- **Nama**: Dynasty Danna Gunawan
- **NIM**: 103082400037
- **Kelas**: SE-07-02
- **Jurusan**: S1 Software Engineering (Rekayasa Perangkat Lunak)
- **Universitas**: Telkom University
- **GitHub**: [dynastygunawan22](https://github.com/dynastygunawan22)
- **LinkedIn**: [Dynasty Danna Gunawan](https://www.linkedin.com/feed/)

---

## 📋 Daftar Fitur & Ketentuan Tugas

### 1. Front-End (`profil.html` & `style.css`)
- [x] Kerangka HTML5 semantik (`<header>`, `<nav>`, `<main>`, `<footer>`) dan `<title>` berisi nama mahasiswa.
- [x] **CSS Eksternal** terpisah pada berkas `style.css`.
- [x] **React Komponen Ber-props & `.map()`**: Kartu profil (`KartuProfil`) ber-props serta daftar hobi dan baris tabel jadwal dirender menggunakan `.map()`.
- [x] **Interaksi & Validasi**: Tombol toggle untuk menyembunyikan/menampilkan tabel jadwal (`Sembunyikan jadwal` / `Tampilkan jadwal`) serta validasi form kontak (menolak nama/email kosong).
- [x] **Integrasi API NestJS**: Mengambil data jadwal kuliah secara dinamis dari `GET http://localhost:3000/api/jadwal` (bukan JSON statis) serta mendukung penambahan jadwal melalui `POST http://localhost:3000/api/jadwal`.

### 2. Back-End NestJS (`profil-api/`)
- [x] Proyek NestJS baru (`nest new profil-api`) dengan global prefix `/api` dan CORS aktif.
- [x] Module `jadwal` terpisah (`jadwal.module.ts`, `jadwal.controller.ts`, `jadwal.service.ts`).
- [x] `GET /api/jadwal` — Mengembalikan daftar jadwal kuliah.
- [x] `GET /api/jadwal/:hari` — Mengembalikan jadwal untuk satu hari tertentu, atau `404 Not Found` bila hari tidak ditemukan.
- [x] `POST /api/jadwal` — Menggunakan `CreateJadwalDto` (`hari`, `mataKuliah`, `jam` wajib diisi).
- [x] `ValidationPipe` global di `main.ts` — Menolak kiriman kosong/tidak valid dengan status `400 Bad Request`.

---

## 📂 Struktur Berkas
```text
├── profil.html                     # Halaman profil diri (React + Fetch API NestJS)
├── style.css                       # Stylesheet eksternal
├── foto-profil.jpg                 # Foto profil mahasiswa
├── profil-api/                     # Back-End API NestJS
│   ├── src/
│   │   ├── jadwal/
│   │   │   ├── dto/
│   │   │   │   └── create-jadwal.dto.ts
│   │   │   ├── jadwal.controller.ts
│   │   │   ├── jadwal.service.ts
│   │   │   └── jadwal.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   └── tsconfig.json
├── screenshots/                    # Tangkapan layar hasil uji endpoint & tampilan web
└── README.md                       # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan Proyek

### 1. Jalankan Back-End API (`profil-api`)
```bash
cd profil-api
npm install
npm run start:dev
```
API akan berjalan di `http://localhost:3000/api/jadwal`.

### 2. Jalankan Pengujian Unit NestJS
```bash
cd profil-api
npm test
```

### 3. Buka Front-End (`profil.html`)
Buka `profil.html` di browser (atau melalui Live Server) saat server `profil-api` sedang berjalan. Tabel jadwal akan otomatis terisi dari `http://localhost:3000/api/jadwal`.
