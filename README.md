# Mohammad Ammar Nasywa Rizqi — Portofolio Full Stack Web Developer

Website portofolio pribadi untuk **Mohammad Ammar Nasywa Rizqi**, mahasiswa program studi Teknologi Informasi (Semester 5) di **Institut Teknologi dan Bisnis Ahmad Dahlan Lamongan**, Indonesia.

## Stack Teknologi

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animasi reveal yang halus dan ramah `prefers-reduced-motion`)
- **Lucide React** (ikon antarmuka yang bersih)

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Build untuk produksi:

```bash
npm run build
npm run preview
```

## Menyesuaikan Konten

Seluruh data profil, kontak, daftar proyek, stack teknologi, dan bagian pengalaman yang dapat diedit tersimpan terpusat di [`src/data/portfolioData.js`](src/data/portfolioData.js):

- **Foto Profil**: Ganti `public/images/profile-ammar.svg` (atau simpan foto Anda di `public/images/profile-ammar.jpg` lalu perbarui `PROFILE.photo`).
- **File CV PDF**: Ganti `public/CV-Mohammad-Ammar-Nasywa-Rizqi.pdf` dengan versi CV terbaru Anda.
- **Proyek**: Perbarui daftar `PROJECTS` dengan tautan repositori GitHub, demo live, dan tangkapan layar asli di `public/images/`.
- **Pengalaman & Kredensial**: Isi `EDITABLE_RECORDS` (`academic-projects`, `internship`, `organization`, `certificates`, `training`) seiring pencapaian baru.
