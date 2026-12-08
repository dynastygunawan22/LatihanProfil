# Latihan Mandiri: Halaman Profil Diri, Back-End NestJS, PostgreSQL & Prisma

Repositori ini berisi tugas latihan bertahap pengembangan halaman web profil diri berbasis **HTML5 Semantik**, **CSS3 Eksternal**, **React (CDN)**, **NestJS REST API**, **PostgreSQL**, **Prisma ORM**, dan **Swagger UI** untuk mata kuliah Perancangan dan Pemrograman Web — Fakultas Informatika, Telkom University.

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
- [x] **Interaksi & Validasi**: Tombol toggle untuk menyembunyikan/menampilkan tabel jadwal (`Sembunyikan jadwal` / `Tampilkan jadwal`) serta validasi form kontak.
- [x] **Integrasi API NestJS + Paginasi**: Mengambil data jadwal dari `GET http://localhost:3000/api/jadwal?page=1&limit=10` dan mendukung penambahan jadwal ke database PostgreSQL melalui `POST http://localhost:3000/api/jadwal`.

### 2. Back-End NestJS + PostgreSQL + Prisma (`profil-api/`)
- [x] Proyek NestJS (`profil-api`) dengan global prefix `/api`, CORS aktif, `ValidationPipe` global, dan **Swagger UI** di `/api/docs`.
- [x] Basis data **PostgreSQL** (`profil_db`) terhubung melalui **Prisma ORM** (`prisma/schema.prisma`, `PrismaModule`, `PrismaService` dengan `@prisma/adapter-pg`).
- [x] Model `Jadwal` dengan tipe tepat (`Int`, `String`/`VarChar`, `DateTime`) dan constraint `@@unique([hari, jam])` agar jadwal kuliah tidak bentrok.
- [x] Berkas migrasi SQL (`prisma/migrations/`) serta seeder (`prisma/seed.mjs`).
- [x] `GET /api/jadwal?page=1&limit=10` — Mengembalikan daftar jadwal terpaginasi dari PostgreSQL (`{ data, meta }`).
- [x] `GET /api/jadwal/:hari` — Mengembalikan jadwal untuk satu hari tertentu (`404 Not Found` bila tidak ada).
- [x] `POST /api/jadwal` — Validasi DTO (`hari`, `mataKuliah`, `jam` wajib diisi -> `400 Bad Request` bila kosong, `409 Conflict` bila jadwal bentrok).

---

## 📂 Struktur Berkas
```text
├── profil.html                     # Halaman profil diri (React + Fetch API + Paginasi)
├── style.css                       # Stylesheet eksternal
├── foto-profil.jpg                 # Foto profil mahasiswa
├── profil-api/                     # Back-End API NestJS + PostgreSQL + Prisma
│   ├── prisma/
│   │   ├── migrations/             # Berkas migrasi database Prisma
│   │   ├── schema.prisma           # Skema model Jadwal dengan @@unique([hari, jam])
│   │   └── seed.mjs                # Data awal jadwal kuliah
│   ├── prisma.config.ts            # Konfigurasi Prisma 7
│   ├── .env.example                # Contoh variabel environment DATABASE_URL
│   ├── src/
│   │   ├── prisma/                 # PrismaModule & PrismaService
│   │   ├── jadwal/                 # JadwalModule, Controller, Service & DTO
│   │   ├── app.module.ts
│   │   └── main.ts                 # ValidationPipe, CORS, Swagger /api/docs
│   ├── package.json
│   └── tsconfig.json
├── screenshots/                    # Tangkapan layar Prisma Studio, Swagger & tampilan web
└── README.md                       # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan Proyek

### 1. Siapkan Database & Environment
Salin `profil-api/.env.example` menjadi `profil-api/.env` lalu sesuaikan `DATABASE_URL` PostgreSQL Anda.

### 2. Jalankan Migrasi, Generate Prisma, Seed, dan Server
```bash
cd profil-api
npm install
npx prisma migrate dev
npx prisma generate
npx prisma db seed
npm run start:dev
```
- REST API berjalan di: `http://localhost:3000/api/jadwal`
- Swagger UI tersedia di: `http://localhost:3000/api/docs`
- Prisma Studio: `npx prisma studio`

### 3. Jalankan Pengujian Unit NestJS
```bash
cd profil-api
npm test
```

### 4. Buka Front-End (`profil.html`)
Buka `profil.html` di browser saat server `profil-api` sedang berjalan.
