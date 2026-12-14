/**
 * Data Terpusat Portofolio — Mohammad Ammar Nasywa Rizqi
 *
 * Ubah file ini untuk memperbarui data profil, mengganti foto profil,
 * menambahkan tautan proyek asli, atau mengisi catatan organisasi,
 * magang, sertifikat, pelatihan, dan proyek akademik.
 */

export const PROFILE = {
  greeting: 'HALO, SAYA',
  name: 'Mohammad Ammar Nasywa Rizqi',
  shortName: 'M. Ammar',
  monogram: 'MAR',
  role: 'Full Stack Web Developer Enthusiast',
  headline: 'Mengembangkan Aplikasi Web Full Stack yang Fungsional dan Modern.',
  description:
    'Saya adalah mahasiswa Teknologi Informasi di Institut Teknologi dan Bisnis Ahmad Dahlan Lamongan yang saat ini menempuh semester lima. Saya antusias mengembangkan aplikasi web modern, mengeksplorasi teknologi frontend dan backend, serta membangun solusi digital yang praktis.',
  university: 'Institut Teknologi dan Bisnis Ahmad Dahlan Lamongan',
  universityShort: 'ITB Ahmad Dahlan Lamongan',
  major: 'Teknologi Informasi',
  semester: 'Semester 5',
  studentStatus: 'Mahasiswa Aktif S1',
  location: 'Lamongan, Jawa Timur, Indonesia',
  focus: 'Pengembangan Web Full Stack',
  availability: 'Terbuka untuk Magang & Kolaborasi Proyek',
  photo: '/images/profile-ammar.jpg',
  photoAlt: 'Potret Mohammad Ammar Nasywa Rizqi, mahasiswa Teknologi Informasi',
  cvRequestMailto:
    'mailto:mammarnr05@gmail.com?subject=Permintaan%20CV%20-%20Mohammad%20Ammar%20Nasywa%20Rizqi&body=Halo%20Ammar%2C%0A%0ASaya%20tertarik%20setelah%20melihat%20portofolio%20Anda%20dan%20ingin%20meminta%20salinan%20CV%20terbaru.%0A%0ANama%20%2F%20Perusahaan%3A%20%0AKeperluan%20(Magang%20%2F%20Proyek%20%2F%20Lainnya)%3A%20%0A%0ATerima%20kasih.',
  links: {
    email: 'mammarnr05@gmail.com',
    whatsapp: 'https://wa.me/6285791616232',
    whatsappDisplay: '+62 857-9161-6232',
    github: 'https://github.com/ammar22-dev',
    githubHandle: 'github.com/ammar22-dev',
    linkedin: 'https://www.linkedin.com/in/mohammad-ammar-nayswa-rizqi-ammar-0a166636a/',
    linkedinHandle: 'Mohammad Ammar Nasywa Rizqi',
    instagram: 'https://instagram.com/mamrnr.05',
    instagramHandle: '@mamrnr.05',
  },
};

export const NAV_ITEMS = [
  { label: 'Beranda', path: '/' },
  { label: 'Proyek', path: '/proyek' },
  { label: 'Tentang', path: '/tentang' },
  { label: 'Kontak', path: '/kontak' },
];

export const ABOUT_CONTENT = {
  lead: 'Saya fokus membangun aplikasi web yang dipakai untuk mempermudah pekerjaan sehari-hari, mulai dari sistem akademik sekolah hingga portal kelas dan organisasi.',
  paragraphs: [
    'Saat ini saya menjalani semester lima di program studi Teknologi Informasi, Institut Teknologi dan Bisnis Ahmad Dahlan Lamongan. Dari perkuliahan, saya mempelajari dasar pemrograman, struktur data, perancangan basis data, dan rekayasa perangkat lunak, lalu langsung mempraktikkannya lewat proyek web nyata.',
    'Saya mendalami Full Stack Web Development karena ingin memahami alur aplikasi secara utuh. Di sisi frontend, saya menyusun antarmuka responsif menggunakan HTML, CSS, JavaScript, React, dan Tailwind CSS. Di sisi backend dan basis data, saya mengerjakan autentikasi multi-peran (Admin, Guru, Siswa), pengelolaan data master, hingga manajemen konten menggunakan PHP, Node.js, Express.js, MySQL, PostgreSQL, dan MongoDB.',
    'Cara kerja saya sederhana: pahami dulu alur pengguna dan relasi datanya di atas kertas atau Figma, bangun fitur inti sampai berjalan stabil, lalu rapikan detail tampilan dan responsivitasnya. Ke depan, saya ingin bergabung dengan tim pengembangan sebagai Full Stack Web Developer untuk terus belajar di skala produksi.',
  ],
  principles: [
    {
      code: '01',
      title: 'Mulai dari Alur & Struktur Data',
      detail:
        'Sebelum menulis kode tampilan, saya memetakan peran pengguna, tabel relasi, dan alur transaksi agar sistem mudah dikembangkan.',
    },
    {
      code: '02',
      title: 'Antarmuka Rapi & Mudah Dipakai',
      detail:
        'Sistem informasi tidak harus rumit. Navigasi yang jelas, pencarian cepat, dan tata letak responsif membuat pengguna lebih nyaman.',
    },
    {
      code: '03',
      title: 'Belajar Lewat Proyek Nyata',
      detail:
        'Sebagian besar pemahaman saya tentang backend, hak akses multi-peran, dan CMS datang dari menyelesaikan kasus nyata di lingkungan sekolah dan kampus.',
    },
  ],
};

export const TECH_STACK = [
  {
    id: 'frontend',
    category: 'Frontend',
    code: '01',
    summary: 'Antarmuka web yang semantik, rapi, dan responsif di berbagai ukuran layar.',
    items: [
      { name: 'HTML', icon: 'html', role: 'Markup Semantik' },
      { name: 'CSS', icon: 'css', role: 'Tata Letak & Gaya' },
      { name: 'JavaScript', icon: 'javascript', role: 'Interaksi & Logika Klien' },
      { name: 'React', icon: 'react', role: 'Library Antarmuka' },
      { name: 'Tailwind CSS', icon: 'tailwind', role: 'Utility CSS' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    code: '02',
    summary: 'Logika server, hak akses multi-peran, dan REST API.',
    items: [
      { name: 'Node.js', icon: 'nodejs', role: 'Runtime JavaScript' },
      { name: 'Express.js', icon: 'express', role: 'Framework REST API' },
      { name: 'PHP', icon: 'php', role: 'Pengembangan Sisi Server' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    code: '03',
    summary: 'Perancangan tabel relasional, relasi data master, dan basis data dokumen.',
    items: [
      { name: 'MySQL', icon: 'mysql', role: 'Basis Data Relasional' },
      { name: 'PostgreSQL', icon: 'postgresql', role: 'Basis Data Relasional' },
      { name: 'MongoDB', icon: 'mongodb', role: 'Basis Data Dokumen' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    code: '04',
    summary: 'Perangkat harian untuk versi kode, pengujian API, dan desain antarmuka.',
    items: [
      { name: 'Git', icon: 'git', role: 'Kontrol Versi' },
      { name: 'GitHub', icon: 'github', role: 'Repositori & Kolaborasi' },
      { name: 'VS Code', icon: 'vscode', role: 'Editor Utama' },
      { name: 'Postman', icon: 'postman', role: 'Pengujian Endpoint API' },
      { name: 'Figma', icon: 'figma', role: 'Wireframe & Desain UI' },
    ],
  },
];

export const PROJECT_CATEGORIES = ['Semua', 'Full Stack', 'Web & CMS'];

export const PROJECTS = [
  {
    id: 'siakad-sman3-lamongan',
    featured: true,
    category: 'Full Stack',
    type: 'Sistem Informasi Akademik (Multi-Role)',
    year: '2026',
    name: 'SIAKAD SMAN 3 Lamongan',
    shortDescription:
      'Sistem informasi akademik berbasis web multi-peran (Admin, Guru, dan Siswa) untuk SMAN 3 Lamongan yang memusatkan manajemen data sekolah, presensi, input nilai, materi ajar, dan jadwal kelas.',
    problem:
      'Operasional akademik sekolah melibatkan tiga aktor utama: Admin sekolah, Guru atau Wali Kelas, dan Siswa yang datanya sering terpisah di berbagai berkas. SIAKAD SMAN 3 Lamongan menyatukan seluruh alur akademik berdasarkan tahun ajaran dengan hak akses terpisah untuk setiap peran.',
    architecture:
      'Dibangun dengan arsitektur web Full Stack berbasis PHP dan MySQL menggunakan autentikasi multi-peran (Role-Based Access Control) untuk memisahkan portal Admin, Guru, dan Siswa. Data master terhubung secara relasional (tahun ajaran, user, guru, siswa, kelas, mata pelajaran, penugasan, jadwal, presensi, nilai, dan materi) dengan antarmuka dasbor yang responsif.',
    features: [
      'Portal Admin: Manajemen Data Master (Guru, Siswa, Kelas, Mapel, Penugasan & Wali Kelas), Tahun Ajaran, Jadwal Aktif, grafik distribusi siswa, kalender akademik, dan ekspor laporan',
      'Portal Guru: Jadwal mengajar, pengisian presensi dan input nilai per kelas ampu, unggah materi ajar, serta panel khusus Wali Kelas',
      'Portal Siswa: Jadwal pelajaran harian, ringkasan nilai & rapor terhadap KKM, rekap absensi pribadi, akses materi kelas, pengumuman, dan Kartu Pelajar digital',
      'Pencarian menu cepat, sakelar tahun ajaran aktif, indikator waktu Server WIB, serta dukungan mode terang/gelap',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'HTML'],
    screenshot: '/images/project-siakad-sman3.jpg',
    screenshots: [
      {
        label: 'Admin',
        src: '/images/project-siakad-sman3.jpg',
        caption: 'Dashboard Admin: ringkasan 36 rombel, grafik distribusi dan kehadiran siswa, kalender akademik, serta manajemen data master.',
      },
      {
        label: 'Guru',
        src: '/images/project-siakad-guru.jpg',
        caption: 'Dashboard Guru: daftar kelas dan pelajaran diampu dengan aksi cepat Presensi dan Input Nilai, unggah materi, serta status Wali Kelas.',
      },
      {
        label: 'Siswa',
        src: '/images/project-siakad-siswa.jpg',
        caption: 'Dashboard Siswa: jadwal pelajaran harian, ringkasan nilai dan rapor, rekap kehadiran, materi ajar, serta Kartu Pelajar digital.',
      },
    ],
    aspectClass: 'aspect-[16/9]',
    repoVisibility: 'private',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'sarpras-peminjaman-sekolah',
    featured: false,
    category: 'Full Stack',
    type: 'Sistem Sarpras Sekolah (Multi-Role)',
    year: '2026',
    name: 'Sistem Peminjaman Barang & Peralatan Sekolah',
    shortDescription:
      'Aplikasi web manajemen inventaris dan sirkulasi peminjaman barang sekolah (Unit Sarana & Prasarana SMAN 3 Lamongan) dengan hak akses multi-peran Admin, Guru, dan Siswa.',
    problem:
      'Peminjaman peralatan sekolah seperti kamera DSLR, proyektor, laptop, dan printer yang dicatat secara manual menyulitkan pemantauan ketersediaan barang, verifikasi persetujuan, serta pelacakan keterlambatan pengembalian. Sistem ini mendigitalisasi seluruh alur peminjaman dan audit inventaris.',
    architecture:
      'Dibangun dengan PHP dan MySQL menggunakan kontrol akses berbasis peran (Admin Sarpras, Guru, dan Siswa). Menyediakan manajemen master inventaris, batas kuota peminjaman aktif per pengguna, alur status persetujuan hingga pengembalian, serta log aktivitas untuk transparansi audit.',
    features: [
      'Portal Admin Sarpras: Kelola Kategori & Inventaris Barang, Kelola Pengguna, verifikasi Data Peminjaman, pantau keterlambatan, Laporan Rekap, dan Log Aktivitas',
      'Portal Guru & Siswa: Akses Katalog Barang, pengajuan pinjam dengan batas Kuota Aktif (maks. 3 slot), serta pelacakan status verifikasi dan riwayat peminjaman',
      'Alur status transaksi terstruktur (Menunggu Persetujuan, Disetujui, Dipinjam, Dikembalikan, dan Melewati Jadwal)',
      'Dasbor ringkasan real-time untuk memantau total jenis inventaris, transaksi aktif, dan antrean verifikasi admin',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'HTML'],
    screenshot: '/images/project-sarpras-admin.jpg',
    screenshots: [
      {
        label: 'Admin',
        src: '/images/project-sarpras-admin.jpg',
        caption: 'Dashboard Admin Sarpras: pantauan inventaris, persetujuan peminjaman terbaru, pelacakan keterlambatan, laporan rekap, dan log aktivitas.',
      },
      {
        label: 'Guru',
        src: '/images/project-sarpras-guru.jpg',
        caption: 'Dashboard Guru: ringkasan riwayat peminjaman, kuota aktif (3 slot), tombol pengajuan pinjam barang, dan status peminjaman terakhir.',
      },
      {
        label: 'Siswa',
        src: '/images/project-sarpras-siswa.jpg',
        caption: 'Dashboard Siswa: akses katalog inventaris sekolah, pengajuan peminjaman sesuai kuota aktif, dan pemantauan status persetujuan.',
      },
    ],
    aspectClass: 'aspect-[16/10]',
    repoVisibility: 'private',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'smagapala-web-cms',
    featured: false,
    category: 'Web & CMS',
    type: 'Landing Page Organisasi & Admin CMS',
    year: '2026',
    name: 'SMAGAPALA: Website Organisasi & Admin CMS',
    shortDescription:
      'Website publik dan panel Admin CMS untuk SMAGAPALA (Siswa Pecinta Alam SMA Negeri 3 Lamongan) lengkap dengan halaman Beranda, Profil, Kegiatan, Galeri, Anggota, serta Kontak & Pendaftaran.',
    problem:
      'Organisasi ekstrakurikuler sekolah membutuhkan media informasi resmi untuk memperkenalkan profil organisasi, mendokumentasikan kegiatan ekspedisi dan galeri foto, menampilkan struktur kepengurusan, serta menerima pendaftaran calon anggota baru yang mudah dikelola pengurus tanpa menyentuh kode.',
    architecture:
      'Menggabungkan website publik (Beranda, Profil, Kegiatan, Galeri, Anggota, dan Kontak & Daftar) dengan Admin Console CMS terintegrasi berbasis PHP dan MySQL. Pengurus dapat mengelola publikasi kegiatan per divisi, unggah galeri foto, struktur pengurus, pengaturan logo/info web, hingga membalas pesan masuk secara langsung.',
    features: [
      'Website Publik Lengkap: Beranda, Profil & Sejarah Organisasi (sejak 1998), Program & Kegiatan dengan pencarian & filter divisi, Galeri Foto, Struktur Anggota, serta Formulir Kontak & Daftar',
      'Admin Console CMS: Dasbor ringkasan pesan masuk, kegiatan terpublikasi, dokumentasi galeri, struktur organisasi, dan grafik distribusi kegiatan per divisi',
      'Aksi cepat pengurus (+ Kegiatan Baru, Upload Foto, Tambah Anggota, Pengaturan Web & Logo) serta pintasan pencarian cepat (Ctrl+K)',
      'Desain responsif yang memadukan tampilan publik organisasi dengan dasbor operasional di sisi admin',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'HTML'],
    screenshot: '/images/project-smagapala-beranda.jpg',
    screenshots: [
      {
        label: 'Beranda',
        src: '/images/project-smagapala-beranda.jpg',
        caption: 'Halaman Beranda: pengenalan SMAGAPALA, informasi pangkalan dan koordinat, tombol jelajahi kegiatan, serta pendaftaran anggota.',
      },
      {
        label: 'Profil',
        src: '/images/project-smagapala-profil.jpg',
        caption: 'Halaman Profil: sejarah singkat dan perjalanan SMAGAPALA SMA Negeri 3 Lamongan sejak 1998.',
      },
      {
        label: 'Kegiatan',
        src: '/images/project-smagapala-kegiatan.jpg',
        caption: 'Program & Kegiatan: pencarian dan filter kategori (Pendakian, Kompetisi & Panjat, DIKSAR & Pelatihan, Konservasi, Sosial).',
      },
      {
        label: 'Galeri',
        src: '/images/project-smagapala-galeri.jpg',
        caption: 'Galeri Foto: dokumentasi visual ekspedisi alam bebas, panjat tebing, dan konservasi dengan pencarian serta filter kategori.',
      },
      {
        label: 'Anggota',
        src: '/images/project-smagapala-anggota.jpg',
        caption: 'Struktur Anggota: direktori pembina, pengurus inti, dan anggota aktif lengkap dengan pencarian nama, jabatan, divisi, atau kelas.',
      },
      {
        label: 'Kontak',
        src: '/images/project-smagapala-kontak.jpg',
        caption: 'Kontak & Daftar: informasi sekretariat sekolah dan formulir pendaftaran calon anggota serta kirim pesan langsung ke pengurus.',
      },
      {
        label: 'Admin CMS',
        src: '/images/project-smagapala-admin.jpg',
        caption: 'Admin Console CMS: manajemen kegiatan, galeri foto, anggota dan pengurus, pesan masuk, distribusi kegiatan per divisi, serta pengaturan website.',
      },
    ],
    aspectClass: 'aspect-[16/10]',
    repoVisibility: 'private',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'kelas-teknologi-informasi',
    featured: false,
    category: 'Web & CMS',
    type: 'Portal Kelas & Admin Panel',
    year: '2026',
    name: 'Kelas Teknologi Informasi: Portal & Admin Panel',
    shortDescription:
      'Website portal informasi kelas untuk Program Studi Teknologi Informasi Semester 5 (ITB Ahmad Dahlan Lamongan) lengkap dengan halaman Beranda, Mahasiswa, Jadwal, Piket, Pengumuman, Galeri, Profil, dan Dashboard Admin.',
    problem:
      'Informasi perkuliahan kelas seperti direktori mahasiswa, jadwal kuliah, jadwal piket kelas/lab, mading pengumuman tugas & kas, serta dokumentasi kegiatan sering tenggelam di grup obrolan. Website ini menjadi pusat informasi terstruktur yang dapat dikelola langsung oleh pengurus kelas.',
    architecture:
      'Dibangun dengan PHP dan MySQL yang menghubungkan portal publik 7 halaman (Beranda, Mahasiswa, Jadwal, Piket, Pengumuman, Galeri, Profil) dengan Admin Panel khusus pengurus kelas. Mendukung pencarian mahasiswa berdasarkan nama/NIM dengan mode tampilan kartu & tabel, cetak jadwal, filter kategori galeri, serta panel akses cepat admin.',
    features: [
      'Portal Publik 7 Menu: Beranda (status jadwal harian & mading terbaru), Direktori Mahasiswa (pencarian nama/NIM, mode Kartu Foto & Tabel), Jadwal Kuliah (cetak jadwal), dan Jadwal Piket Kelas & Lab',
      'Mading & Pengumuman Prodi berkategori (Akademik & Ujian, Tugas & Praktikum, Kas & Keuangan, Kegiatan & Acara) serta Galeri & Momen Kelas yang dapat difilter',
      'Halaman Profil & Identitas Kelas yang menampilkan visi misi serta profil Dosen Wali',
      'Dashboard Admin Pengurus: ringkasan statistik kelas, tombol Akses Cepat (Tambah Mahasiswa, Input Grid Jadwal, Tambah Piket, Buat Pengumuman, Upload Galeri, Edit Profil), dan pengelolaan konten langsung',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'HTML'],
    screenshot: '/images/project-kelas-beranda.jpg',
    screenshots: [
      {
        label: 'Beranda',
        src: '/images/project-kelas-beranda.jpg',
        caption: 'Beranda: identitas kelas TI Semester 5 ITB Ahmad Dahlan Lamongan, status jadwal hari ini, tautan cepat, dan papan mading digital.',
      },
      {
        label: 'Mahasiswa',
        src: '/images/project-kelas-mahasiswa.jpg',
        caption: 'Data Mahasiswa: direktori mahasiswa kelas TI Semester 5 dengan pencarian nama/NIM serta pengalih tampilan Kartu Foto dan Tabel.',
      },
      {
        label: 'Jadwal',
        src: '/images/project-kelas-jadwal.jpg',
        caption: 'Jadwal Kuliah: tampilan jadwal perkuliahan per hari lengkap dengan tombol Cetak Jadwal.',
      },
      {
        label: 'Piket',
        src: '/images/project-kelas-piket.jpg',
        caption: 'Jadwal Piket: daftar regu piket kelas dan lab dilengkapi tata tertib serta daftar tugas piket harian.',
      },
      {
        label: 'Pengumuman',
        src: '/images/project-kelas-pengumuman.jpg',
        caption: 'Mading & Pengumuman: informasi resmi kelas dengan label kategori (Akademik, Tugas, Kas, dan Kegiatan).',
      },
      {
        label: 'Galeri',
        src: '/images/project-kelas-galeri.jpg',
        caption: 'Galeri & Momen Kelas: album dokumentasi perkuliahan, prestasi, proyek, dan lomba dengan filter kategori.',
      },
      {
        label: 'Profil',
        src: '/images/project-kelas-profil.jpg',
        caption: 'Profil Kelas: identitas kelas, tahun akademik aktif, visi misi, dan profil Dosen Wali.',
      },
      {
        label: 'Admin',
        src: '/images/project-kelas-admin.jpg',
        caption: 'Dashboard Admin Kelas: ringkasan data kelas, tombol Akses Cepat pengelolaan konten, serta daftar pengumuman dan foto galeri terbaru.',
      },
    ],
    aspectClass: 'aspect-[16/10]',
    repoVisibility: 'private',
    githubUrl: '',
    liveUrl: '',
  },
];

export const EDUCATION = {
  institution: 'Institut Teknologi dan Bisnis Ahmad Dahlan Lamongan',
  degree: 'Sarjana Teknologi Informasi (S1 Teknologi Informasi)',
  currentSemester: 'Semester 5',
  status: 'Mahasiswa Aktif',
  location: 'Lamongan, Jawa Timur, Indonesia',
  summary:
    'Berfokus pada prinsip rekayasa perangkat lunak, pemrograman web full-stack, perancangan basis data relasional maupun non-relasional, serta pengembangan aplikasi praktis untuk menyelesaikan permasalahan nyata.',
  coursework: [
    'Pemrograman Web (Frontend & Backend)',
    'Sistem Manajemen Basis Data',
    'Algoritma & Struktur Data',
    'Pemrograman Berorientasi Objek',
    'Dasar Rekayasa Perangkat Lunak',
    'Jaringan Komputer & Arsitektur Sistem',
  ],
};

/**
 * Catatan Pengalaman & Pengembangan (Dapat Diedit)
 * Dijaga tetap autentik — tanpa pengalaman organisasi, magang, atau sertifikat fiktif.
 * Tambahkan objek ke array `entries` pada masing-masing kategori seiring pencapaian baru.
 *
 * Struktur entri:
 * {
 *   title: 'Judul Peran atau Program',
 *   organization: 'Nama Organisasi / Lembaga',
 *   period: '2026 — Sekarang',
 *   description: 'Ringkasan tanggung jawab atau capaian.',
 *   tags: ['Tag 1', 'Tag 2']
 * }
 */
export const EDITABLE_RECORDS = [
  {
    id: 'academic-projects',
    label: 'Proyek Akademik',
    code: '01',
    statusLabel: 'Berjalan',
    emptyHeadline: 'Proyek Pengembangan Web Akademik',
    emptyNote:
      'Seluruh proyek web yang dibangun selama perkuliahan dapat dilihat pada bagian Portofolio Proyek di atas.',
    entries: [
      {
        title: 'Pengembangan Sistem Informasi & Portal Web Multi-Peran',
        organization: 'Institut Teknologi dan Bisnis Ahmad Dahlan Lamongan',
        period: 'Semester 4 — Semester 5',
        description:
          'Membangun empat aplikasi web fungsional meliputi SIAKAD SMAN 3 Lamongan (Admin, Guru, Siswa), Sistem Peminjaman Barang Sekolah, Website & Admin CMS SMAGAPALA, serta Portal Kelas Teknologi Informasi Semester 5.',
        tags: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'React'],
      },
    ],
  },
  {
    id: 'internship',
    label: 'Magang',
    code: '02',
    statusLabel: 'Terbuka',
    showContactCta: true,
    emptyHeadline: 'Terbuka untuk Kesempatan Magang Web Developer',
    emptyNote:
      'Saat ini saya sedang mencari kesempatan magang di bidang Full Stack atau Web Development (remote maupun on-site di area Lamongan / Jawa Timur) untuk menerapkan keterampilan pengembangan aplikasi di lingkungan tim profesional.',
    entries: [],
  },
  {
    id: 'organization',
    label: 'Organisasi',
    code: '03',
    statusLabel: 'Fokus Studi',
    emptyHeadline: 'Belum Ada Riwayat Organisasi yang Dicantumkan',
    emptyNote:
      'Saat ini saya memfokuskan waktu di luar perkuliahan untuk memperdalam pemrograman web dan menyelesaikan proyek aplikasi nyata.',
    entries: [],
  },
  {
    id: 'certificates',
    label: 'Sertifikat',
    code: '04',
    statusLabel: 'Dalam Persiapan',
    emptyHeadline: 'Belum Ada Sertifikasi Resmi yang Ditambahkan',
    emptyNote:
      'Bagian ini akan diperbarui secara berkala setelah menyelesaikan sertifikasi kompetensi pengembangan web dan basis data yang terverifikasi.',
    entries: [],
  },
  {
    id: 'training',
    label: 'Pelatihan',
    code: '05',
    statusLabel: 'Belajar Mandiri',
    emptyHeadline: 'Pembelajaran Mandiri & Praktik Proyek',
    emptyNote:
      'Pengembangan keterampilan saat ini dilakukan melalui mata kuliah inti Teknologi Informasi, dokumentasi resmi teknologi web, serta latihan membangun aplikasi Full Stack dari nol.',
    entries: [],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Perencanaan',
    summary:
      'Memetakan masalah nyata, daftar peran pengguna (seperti Admin, Guru, dan Siswa), hak akses tiap modul, serta batasan fitur inti sebelum mulai menulis kode.',
    example: 'Contoh nyata: pemisahan alur kerja Admin, Guru, dan Siswa pada SIAKAD & Sarpras.',
    tools: ['GitHub'],
  },
  {
    step: '02',
    title: 'UI/UX',
    summary:
      'Menyusun wireframe, struktur sidebar atau navigasi publik, hierarki data di tabel maupun kartu, dan memastikan tata letak nyaman dibuka dari layar ponsel.',
    example: 'Contoh nyata: tampilan publik editorial SMAGAPALA yang tetap konsisten dengan panel Admin CMS.',
    tools: ['Figma'],
  },
  {
    step: '03',
    title: 'Frontend',
    summary:
      'Membangun komponen antarmuka yang responsif, interaksi pencarian dan filter data, modal detail, serta validasi input langsung di sisi klien.',
    example: 'Contoh nyata: pencarian mahasiswa nama/NIM dan pengalih mode Kartu/Tabel di Portal Kelas TI.',
    tools: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    step: '04',
    title: 'Backend',
    summary:
      'Mengimplementasikan autentikasi berbasis peran, validasi sisi server, operasi CRUD, aturan bisnis seperti kuota pinjam, serta endpoint REST API.',
    example: 'Contoh nyata: validasi kuota maksimal 3 barang aktif dan alur verifikasi admin di sistem Sarpras.',
    tools: ['PHP', 'Node.js', 'Express.js'],
  },
  {
    step: '05',
    title: 'Database',
    summary:
      'Merancang tabel dan relasi antar entitas agar data master, transaksi, jadwal, serta log aktivitas tersimpan konsisten dan cepat saat dicari atau direkap.',
    example: 'Contoh nyata: relasi tahun ajaran, 36 rombel, penugasan wali kelas, presensi, dan nilai di MySQL.',
    tools: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    step: '06',
    title: 'Pengujian',
    summary:
      'Menguji alur login lintas peran, kasus input kosong atau berlebih, respons endpoint API di Postman, serta pengecekan tampilan di berbagai ukuran layar.',
    example: 'Contoh nyata: uji batas akses antar portal Admin/Guru/Siswa dan validasi input formulir.',
    tools: ['Postman', 'VS Code'],
  },
  {
    step: '07',
    title: 'Deployment',
    summary:
      'Menjaga riwayat commit tetap rapi di Git, mengoptimalkan aset build produksi, memisahkan konfigurasi lingkungan, dan memverifikasi aplikasi berjalan stabil.',
    example: 'Contoh nyata: build produksi Vite tanpa error/warning serta manajemen repositori privat di GitHub.',
    tools: ['Git', 'GitHub'],
  },
];
