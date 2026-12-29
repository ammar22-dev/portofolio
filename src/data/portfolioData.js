/**
 * Data Terpusat Portofolio: Mohammad Ammar Nasywa Rizqi
 *
 * Ubah file ini untuk memperbarui data profil, mengganti foto profil,
 * menambahkan tautan proyek asli, atau mengisi catatan organisasi,
 * magang, sertifikat, pelatihan, dan proyek akademik.
 */

export const PROFILE = {
  greeting: 'HALO, SAYA',
  name: 'Mohammad Ammar Nasywa Rizqi',
  shortName: 'M. Ammar',
  monogram: 'MA',
  role: 'Full Stack Web Developer Enthusiast',
  headline: 'Mengembangkan Aplikasi Web Full Stack yang Fungsional dan Modern.',
  description:
    'Membangun aplikasi web yang rapi dari sisi antarmuka hingga basis data, mulai dari sistem informasi multi-peran hingga portal organisasi yang langsung digunakan.',
  university: 'Institut Teknologi dan Bisnis Ahmad Dahlan Lamongan',
  universityShort: 'ITB Ahmad Dahlan Lamongan',
  major: 'Teknologi Informasi',
  semester: 'Semester 5',
  studentStatus: 'Mahasiswa Aktif S1',
  location: 'Lamongan, Jawa Timur, Indonesia',
  focus: 'Pengembangan Web Full Stack',
  availability: 'Terbuka untuk Magang & Kolaborasi Proyek',
  photo: '/images/profile-ammar.png?v=2',
  photoWidth: 628,
  photoHeight: 1223,
  photoAlt: 'Foto Mohammad Ammar Nasywa Rizqi, mahasiswa Teknologi Informasi',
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
  lead: 'Saya membangun aplikasi web yang dipakai untuk mempermudah pekerjaan sehari-hari, mulai dari sistem akademik sekolah hingga portal kelas dan organisasi.',
  paragraphs: [
    'Fokus utama saya adalah memahami alur aplikasi secara utuh. Di sisi antarmuka, saya menyusun tampilan responsif dengan HTML, CSS, JavaScript, React.js, dan Tailwind CSS. Di sisi server dan data, saya mengerjakan autentikasi multi-peran (Admin, Guru, Siswa), pengelolaan data master, hingga CMS menggunakan PHP, Laravel, Node.js, dan MySQL.',
    'Cara kerja saya langsung pada inti masalah: petakan peran pengguna dan relasi datanya terlebih dahulu, bangun fitur utama hingga stabil, lalu rapikan detail tampilan dan kenyamanan pakai di layar ponsel maupun desktop.',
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
      { name: 'React.js', icon: 'react', role: 'Library Antarmuka' },
      { name: 'Tailwind CSS', icon: 'tailwind', role: 'Utility CSS' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    code: '02',
    summary: 'Logika server, hak akses multi-peran, dan pengembangan aplikasi web sisi server.',
    items: [
      { name: 'Node.js', icon: 'nodejs', role: 'Runtime JavaScript' },
      { name: 'PHP', icon: 'php', role: 'Pengembangan Sisi Server' },
      { name: 'Laravel', icon: 'laravel', role: 'Framework PHP' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    code: '03',
    summary: 'Perancangan tabel relasional, relasi data master, dan pengelolaan data transaksi.',
    items: [
      { name: 'MySQL', icon: 'mysql', role: 'Basis Data Relasional' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    code: '04',
    summary: 'Perangkat harian untuk menulis kode, kontrol versi, kolaborasi repositori, dan desain UI.',
    items: [
      { name: 'VS Code', icon: 'vscode', role: 'Editor Kode' },
      { name: 'Antigravity IDE', icon: 'antigravity', role: 'IDE Pengembangan' },
      { name: 'Git', icon: 'git', role: 'Kontrol Versi' },
      { name: 'GitHub', icon: 'github', role: 'Repositori & Kolaborasi' },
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
    developerRole: 'Full Stack Web Developer',
    scope: 'UI Dashboard · Backend RBAC · MySQL',
    name: 'SIAKAD SMAN 3 Lamongan',
    shortDescription:
      'Sistem informasi akademik berbasis web multi-peran (Admin, Guru, dan Siswa) untuk SMAN 3 Lamongan yang memusatkan manajemen data sekolah, presensi, input nilai, materi ajar, dan jadwal kelas.',
    accessMatrix: [
      {
        role: 'Admin Sekolah',
        summary:
          'Kelola data master (Guru, Siswa, Kelas, Mapel, Wali Kelas), tahun ajaran, jadwal aktif, grafik distribusi siswa, kalender akademik, dan unduh laporan.',
      },
      {
        role: 'Guru & Wali Kelas',
        summary:
          'Ringkasan sesi mengajar & rombel ampu, jadwal harian dengan aksi cepat Presensi dan Input Nilai, kartu Fokus Berikutnya, serta unggah materi ajar.',
      },
      {
        role: 'Siswa',
        summary:
          'Jadwal harian dengan status sesi & Cetak PDF, ringkasan rata-rata nilai dan kehadiran, materi terbaru, pengumuman sekolah, serta Kartu Pelajar digital.',
      },
    ],
    schemaEntities: [
      {
        table: 'tahun_ajaran',
        columns: ['id (PK)', 'nama_periode', 'semester', 'is_active'],
        relations: '1:N kelas · 1:N jadwal_pelajaran',
        purpose: 'Mengunci konteks tahun ajaran aktif di seluruh portal Admin, Guru, dan Siswa.',
      },
      {
        table: 'users',
        columns: ['id (PK)', 'email', 'password_hash', 'role (admin|guru|siswa)'],
        relations: '1:1 guru · 1:1 siswa',
        purpose: 'Autentikasi pusat dan pemisahan hak akses berbasis peran (RBAC).',
      },
      {
        table: 'kelas & mapel',
        columns: ['id (PK)', 'jenjang (X|XI|XII)', 'wali_kelas_id (FK)', 'tahun_ajaran_id (FK)'],
        relations: '1:N siswa · 1:N penugasan_guru',
        purpose: 'Menyusun struktur 36 rombel, mata pelajaran, dan distribusi siswa per jenjang.',
      },
      {
        table: 'jadwal_pelajaran',
        columns: ['id (PK)', 'kelas_id (FK)', 'guru_id (FK)', 'mapel_id (FK)', 'hari', 'jam_mulai'],
        relations: '1:N presensi · 1:N materi_ajar',
        purpose: 'Menghubungkan sesi mengajar guru dengan jadwal harian serta ekspor PDF siswa.',
      },
      {
        table: 'presensi & nilai',
        columns: ['id (PK)', 'siswa_id (FK)', 'jadwal_id (FK)', 'status_hadir', 'skor_nilai'],
        relations: 'N:1 siswa · N:1 jadwal_pelajaran',
        purpose: 'Menyimpan input cepat presensi dan penilaian guru untuk rekap otomatis siswa.',
      },
    ],
    problem:
      'Operasional akademik sekolah melibatkan tiga aktor utama: Admin sekolah, Guru atau Wali Kelas, dan Siswa yang datanya sering terpisah di berbagai berkas. SIAKAD SMAN 3 Lamongan menyatukan seluruh alur akademik berdasarkan tahun ajaran dengan hak akses terpisah untuk setiap peran.',
    architecture:
      'Dibangun dengan arsitektur web Full Stack berbasis Laravel (PHP) dan MySQL menggunakan autentikasi multi-peran (Role-Based Access Control) untuk memisahkan portal Admin, Guru, dan Siswa. Data master terhubung secara relasional (tahun ajaran, user, guru, siswa, kelas, mata pelajaran, penugasan, jadwal, presensi, nilai, dan materi) dengan antarmuka dasbor yang responsif.',
    features: [
      'Portal Admin: Manajemen Data Master (Guru, Siswa, Kelas, Mapel, Penugasan & Wali Kelas), Tahun Ajaran, Jadwal Aktif, grafik distribusi siswa per kelas dengan filter jenjang (X, XI, XII), kalender akademik, dan unduh laporan',
      'Portal Guru: Ringkasan sesi mengajar & siswa diajar, jadwal harian dengan aksi cepat Presensi dan Input Nilai, kartu Fokus Berikutnya, serta unggah materi pembelajaran',
      'Portal Siswa: Jadwal pelajaran harian dengan status berlangsung & ekspor Cetak PDF, ringkasan rata-rata nilai dan kehadiran, akses materi terbaru, pengumuman sekolah, serta Kartu Pelajar digital',
      'Pencarian menu cepat, sakelar tahun ajaran aktif, indikator waktu Server WIB, serta dukungan mode terang/gelap',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Tailwind CSS'],
    screenshot: '/images/project-siakad-sman3.jpg',
    screenshots: [
      {
        label: 'Admin',
        src: '/images/project-siakad-sman3.jpg',
        caption: 'Dashboard Admin: ringkasan 1.296 siswa, 100 guru, dan 36 rombel, grafik distribusi siswa dengan filter jenjang, kalender akademik, serta aksi unduh laporan dan tambah data.',
      },
      {
        label: 'Guru',
        src: '/images/project-siakad-guru.jpg',
        caption: 'Dashboard Guru: ringkasan sesi harian & rombel ampu, jadwal mengajar dengan aksi cepat Presensi dan Nilai, kartu Fokus Berikutnya, serta tombol buat materi ajar.',
      },
      {
        label: 'Siswa',
        src: '/images/project-siakad-siswa.jpg',
        caption: 'Dashboard Siswa: jadwal pelajaran harian dengan status sesi & Cetak PDF, ringkasan rata-rata nilai dan kehadiran, materi terbaru, pengumuman sekolah, serta Kartu Pelajar.',
      },
    ],
    aspectClass: 'aspect-[1024/486]',
    imageWidth: 1024,
    imageHeight: 486,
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
    developerRole: 'Full Stack Web Developer',
    scope: 'Inventaris · Alur Persetujuan · Audit Log',
    name: 'Sistem Peminjaman Barang & Peralatan Sekolah',
    shortDescription:
      'Aplikasi web manajemen inventaris dan sirkulasi peminjaman barang sekolah (Unit Sarana & Prasarana SMAN 3 Lamongan) dengan hak akses multi-peran Admin, Guru, dan Siswa.',
    accessMatrix: [
      {
        role: 'Admin Sarpras',
        summary:
          'Kelola kategori & inventaris barang, kelola pengguna, verifikasi pengajuan pinjam, pantau keterlambatan pengembalian, laporan rekap, dan log aktivitas.',
      },
      {
        role: 'Guru',
        summary:
          'Akses katalog inventaris, ajukan peminjaman sesuai batas kuota aktif (maks. 3 slot), serta pantau status verifikasi dan riwayat peminjaman.',
      },
      {
        role: 'Siswa',
        summary:
          'Telusuri ketersediaan peralatan sekolah, kirim permintaan pinjam sesuai kuota aktif, dan pantau status persetujuan hingga pengembalian.',
      },
    ],
    schemaEntities: [
      {
        table: 'users',
        columns: ['id (PK)', 'nama', 'role (admin|guru|siswa)', 'max_kuota (3)'],
        relations: '1:N peminjaman · 1:N log_aktivitas',
        purpose: 'Memisahkan hak akses Admin Sarpras, Guru, dan Siswa serta batas 3 slot pinjam aktif.',
      },
      {
        table: 'kategori_barang',
        columns: ['id (PK)', 'kode_kategori', 'nama_kategori'],
        relations: '1:N inventaris_barang',
        purpose: 'Mengelompokkan peralatan sekolah seperti kamera DSLR, proyektor, laptop, dan printer.',
      },
      {
        table: 'inventaris_barang',
        columns: ['id (PK)', 'kategori_id (FK)', 'nama_barang', 'stok_tersedia', 'kondisi'],
        relations: 'N:1 kategori_barang · 1:N peminjaman',
        purpose: 'Menjaga ketersediaan stok barang secara real-time saat pengajuan diverifikasi.',
      },
      {
        table: 'peminjaman',
        columns: ['id (PK)', 'user_id (FK)', 'barang_id (FK)', 'status_transaksi', 'tgl_kembali'],
        relations: 'N:1 users · 1:N log_aktivitas',
        purpose: 'Mengatur siklus status Menunggu, Disetujui, Dipinjam, Dikembalikan, hingga Terlambat.',
      },
      {
        table: 'log_aktivitas',
        columns: ['id (PK)', 'peminjaman_id (FK)', 'aktor_id (FK)', 'aksi', 'created_at'],
        relations: 'N:1 peminjaman',
        purpose: 'Mencatat jejak audit persetujuan dan pengembalian barang secara transparan.',
      },
    ],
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
    aspectClass: 'aspect-[1024/486]',
    imageWidth: 1024,
    imageHeight: 486,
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
    developerRole: 'Full Stack Web Developer',
    scope: 'Website Publik 6 Halaman · Admin CMS · MySQL',
    name: 'SMAGAPALA: Website Organisasi & Admin CMS',
    shortDescription:
      'Website publik dan panel Admin CMS untuk SMAGAPALA (Siswa Pecinta Alam SMA Negeri 3 Lamongan) lengkap dengan halaman Beranda, Profil, Kegiatan, Galeri, Anggota, serta Kontak & Pendaftaran.',
    accessMatrix: [
      {
        role: 'Pengunjung & Calon Anggota',
        summary:
          'Akses Beranda, Profil & sejarah sejak 1998, pencarian & filter Kegiatan per divisi, Galeri Foto, Struktur Anggota, serta formulir Kontak & Pendaftaran.',
      },
      {
        role: 'Pengurus (Admin CMS)',
        summary:
          'Kelola publikasi kegiatan per divisi, unggah foto galeri, perbarui struktur anggota, kelola pesan masuk, pengaturan logo/web, dan pencarian cepat Ctrl+K.',
      },
    ],
    schemaEntities: [
      {
        table: 'pengaturan_web',
        columns: ['id (PK)', 'nama_org', 'logo_path', 'koordinat_base', 'sejarah'],
        relations: 'Beranda & Profil Publik',
        purpose: 'Memungkinkan pengurus mengubah profil, logo, dan info sekretariat tanpa menyentuh kode.',
      },
      {
        table: 'kegiatan',
        columns: ['id (PK)', 'divisi', 'judul', 'tanggal', 'status_publikasi'],
        relations: '1:N galeri_foto',
        purpose: 'Menyimpan program Pendakian, Panjat, DIKSAR, Konservasi, dan Sosial dengan filter kategori.',
      },
      {
        table: 'galeri_foto',
        columns: ['id (PK)', 'kegiatan_id (FK)', 'kategori', 'image_path', 'caption'],
        relations: 'N:1 kegiatan',
        purpose: 'Mengelola arsip foto ekspedisi alam bebas yang dapat dicari dan disaring pengunjung.',
      },
      {
        table: 'anggota',
        columns: ['id (PK)', 'nama', 'jabatan', 'divisi', 'kelas', 'status_aktif'],
        relations: 'Direktori Struktur Organisasi',
        purpose: 'Menampilkan pembina, pengurus inti, dan anggota aktif dengan pencarian cepat.',
      },
      {
        table: 'pesan_pendaftaran',
        columns: ['id (PK)', 'nama', 'kontak', 'tipe (daftar|pesan)', 'dibaca'],
        relations: 'Inbox Admin CMS',
        purpose: 'Menampung formulir pendaftaran calon anggota baru dan pesan langsung ke pengurus.',
      },
    ],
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
    aspectClass: 'aspect-[1024/486]',
    imageWidth: 1024,
    imageHeight: 486,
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
    developerRole: 'Full Stack Web Developer',
    scope: 'Portal Publik 7 Halaman · Admin Panel · MySQL',
    name: 'Kelas Teknologi Informasi: Portal & Admin Panel',
    shortDescription:
      'Website portal informasi kelas untuk Program Studi Teknologi Informasi Semester 5 (ITB Ahmad Dahlan Lamongan) lengkap dengan halaman Beranda, Mahasiswa, Jadwal, Piket, Pengumuman, Galeri, Profil, dan Dashboard Admin.',
    accessMatrix: [
      {
        role: 'Mahasiswa & Pengunjung',
        summary:
          'Agenda harian Beranda, Direktori Mahasiswa (cari nama/NIM + mode Kartu/Tabel), Jadwal Kuliah (cetak), Jadwal Piket & 4 SOP, Mading, Galeri, dan Profil.',
      },
      {
        role: 'Pengurus Kelas (Admin)',
        summary:
          'Dasbor ringkasan operasional, pintasan pengelolaan (Mahasiswa, Jadwal, Piket, Galeri, Profil Kelas), serta tabel pengumuman dan dokumentasi terbaru.',
      },
    ],
    schemaEntities: [
      {
        table: 'mahasiswa',
        columns: ['id (PK)', 'nim', 'nama', 'peran_kelas', 'foto_path'],
        relations: '1:N jadwal_piket',
        purpose: 'Sumber data direktori anggota kelas TI dengan pencarian nama/NIM dan mode Kartu/Tabel.',
      },
      {
        table: 'jadwal_kuliah',
        columns: ['id (PK)', 'hari', 'mata_kuliah', 'dosen', 'ruang', 'jam'],
        relations: 'Agenda Beranda & Cetak Jadwal',
        purpose: 'Menyajikan jadwal mata kuliah mingguan sekaligus kartu agenda harian otomatis.',
      },
      {
        table: 'jadwal_piket',
        columns: ['id (PK)', 'hari', 'lokasi (kelas|lab)', 'mahasiswa_id (FK)', 'sop_checklist'],
        relations: 'N:1 mahasiswa',
        purpose: 'Mengatur pembagian regu piket harian kelas & lab lengkap dengan 4 poin SOP.',
      },
      {
        table: 'pengumuman',
        columns: ['id (PK)', 'kategori', 'judul', 'isi', 'tanggal_post'],
        relations: 'Mading Digital Publik',
        purpose: 'Publikasi resmi kelas berkategori (Akademik, Tugas, Kas, Kegiatan, Informasi).',
      },
      {
        table: 'galeri_kelas',
        columns: ['id (PK)', 'kategori', 'judul', 'image_path', 'created_at'],
        relations: 'Arsip Momen Kelas',
        purpose: 'Menyimpan dokumentasi perkuliahan, karya proyek, dan prestasi angkatan.',
      },
    ],
    problem:
      'Informasi perkuliahan kelas seperti direktori mahasiswa, jadwal kuliah, jadwal piket kelas/lab, mading pengumuman tugas & kas, serta dokumentasi kegiatan sering tenggelam di grup obrolan. Website ini menjadi pusat informasi terstruktur yang dapat dikelola langsung oleh pengurus kelas.',
    architecture:
      'Dibangun dengan PHP dan MySQL yang menghubungkan portal publik 7 halaman (Beranda, Mahasiswa, Jadwal, Piket, Pengumuman, Galeri, Profil) dengan Admin Panel khusus pengurus kelas. Mendukung pencarian mahasiswa berdasarkan nama/NIM dengan mode tampilan kartu & tabel, cetak jadwal, filter kategori galeri, serta panel akses cepat admin.',
    features: [
      'Portal Publik Responsif dengan Mode Terang/Gelap: Beranda dengan kartu Agenda harian real-time, Jadwal Kuliah (cetak jadwal), serta Jadwal Piket Kelas & Lab lengkap dengan 4 standar operasional',
      'Mading & Pengumuman Prodi berkategori (Akademik & Ujian, Tugas & Praktikum, Kas & Keuangan, Kegiatan & Acara, Informasi) serta Galeri & Momen Kelas yang dapat difilter',
      'Direktori Data Mahasiswa dengan pencarian nama/NIM serta pengalih mode tampilan Kartu dan Tabel',
      'Panel Pengurus (Dashboard Admin): ringkasan operasional kelas, Pintasan Pengelolaan (Tambah Mahasiswa, Tambah Jadwal, Tambah Piket, Upload Galeri, Edit Profil Kelas), serta tabel Pengumuman & Dokumentasi Galeri terbaru',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'HTML'],
    screenshot: '/images/project-kelas-beranda.jpg',
    screenshots: [
      {
        label: 'Beranda',
        src: '/images/project-kelas-beranda.jpg',
        caption: 'Beranda: hero Portal Akademik TI Semester 5 dengan ringkasan kelas, kartu Agenda harian real-time, tombol aksi cepat, sakelar mode terang/gelap, dan Papan Mading Digital.',
      },
      {
        label: 'Jadwal',
        src: '/images/project-kelas-jadwal.jpg',
        caption: 'Jadwal Perkuliahan: halaman jadwal mata kuliah mingguan dilengkapi tombol Cetak Jadwal serta tampilan empty state yang informatif.',
      },
      {
        label: 'Piket',
        src: '/images/project-kelas-piket.jpg',
        caption: 'Jadwal Piket Kelas & Lab: pembagian regu piket harian dilengkapi 4 poin standar operasional (Kedatangan, Kebersihan, Perangkat, Penutupan).',
      },
      {
        label: 'Mading',
        src: '/images/project-kelas-pengumuman.jpg',
        caption: 'Mading & Pengumuman: publikasi resmi kelas dengan filter kategori (Akademik & Ujian, Tugas & Praktikum, Kas & Keuangan, Kegiatan & Acara, Informasi).',
      },
      {
        label: 'Mahasiswa',
        src: '/images/project-kelas-mahasiswa.jpg',
        caption: 'Data Mahasiswa: direktori anggota kelas TI Semester 5 dengan pencarian nama/NIM serta pengalih tampilan Kartu dan Tabel.',
      },
      {
        label: 'Galeri',
        src: '/images/project-kelas-galeri.jpg',
        caption: 'Galeri & Momen Kelas: arsip visual dokumentasi perkuliahan, proyek karya, prestasi, dan lomba dengan filter kategori.',
      },
      {
        label: 'Profil',
        src: '/images/project-kelas-profil.jpg',
        caption: 'Profil & Struktur Kelas: identitas resmi kelas TI Semester 5, tahun akademik aktif, visi misi angkatan, dan profil Dosen Wali.',
      },
      {
        label: 'Admin',
        src: '/images/project-kelas-admin.jpg',
        caption: 'Panel Pengurus (Dashboard Admin): ringkasan operasional kelas, Pintasan Pengelolaan konten, tabel Pengumuman Terbaru, dan Dokumentasi Galeri Terbaru.',
      },
    ],
    aspectClass: 'aspect-[1024/486]',
    imageWidth: 1024,
    imageHeight: 486,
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
    'Berfokus pada prinsip rekayasa perangkat lunak, pemrograman web full-stack, perancangan basis data relasional, serta pengembangan aplikasi praktis untuk menyelesaikan permasalahan nyata.',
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
 * Dijaga tetap autentik: tanpa pengalaman organisasi, magang, atau sertifikat fiktif.
 * Tambahkan objek ke array `entries` pada masing-masing kategori seiring pencapaian baru.
 *
 * Struktur entri:
 * {
 *   title: 'Judul Peran atau Program',
 *   organization: 'Nama Organisasi / Lembaga',
 *   period: '2026 - Sekarang',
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
        period: 'Semester 4 - Semester 5',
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
    title: 'Perencanaan & UI/UX',
    summary:
      'Memetakan masalah nyata, daftar peran pengguna (Admin, Guru, Siswa), hak akses tiap modul, serta menyusun wireframe dan tata letak responsif sebelum menulis kode.',
    example: 'Contoh nyata: pemetaan alur 3 peran SIAKAD & Sarpras serta konsistensi tampilan publik hingga Admin CMS SMAGAPALA.',
    tools: ['Figma', 'Draw.io'],
  },
  {
    step: '02',
    title: 'Perancangan Database',
    summary:
      'Merancang tabel dan relasi antar entitas sejak awal agar data master, transaksi, jadwal, serta log aktivitas tersimpan konsisten dan cepat saat dicari atau direkap.',
    example: 'Contoh nyata: relasi tahun ajaran, 36 rombel, penugasan wali kelas, presensi, dan nilai di MySQL.',
    tools: ['MySQL', 'phpMyAdmin'],
  },
  {
    step: '03',
    title: 'Pengembangan Frontend',
    summary:
      'Membangun komponen antarmuka yang responsif, interaksi pencarian dan filter data, modal detail, serta validasi input langsung di sisi klien.',
    example: 'Contoh nyata: pencarian mahasiswa nama/NIM dan pengalih mode Kartu/Tabel di Portal Kelas TI.',
    tools: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    step: '04',
    title: 'Pengembangan Backend',
    summary:
      'Mengimplementasikan autentikasi berbasis peran, validasi sisi server, operasi CRUD, CMS, serta aturan bisnis seperti batas kuota pinjam.',
    example: 'Contoh nyata: validasi kuota maksimal 3 barang aktif dan alur verifikasi admin di sistem Sarpras.',
    tools: ['PHP', 'Laravel', 'Node.js'],
  },
  {
    step: '05',
    title: 'Lingkungan Pengembangan',
    summary:
      'Menyusun struktur folder yang terorganisir, menjalankan server lokal pengembangan, dan menjaga kerapian komponen selama iterasi proyek.',
    example: 'Contoh nyata: server lokal domain proyek (.test) serta pemisahan komponen UI dan konteks secara modular.',
    tools: ['VS Code', 'Antigravity IDE', 'Laragon'],
  },
  {
    step: '06',
    title: 'Pengujian & Verifikasi',
    summary:
      'Menguji alur login lintas peran, kasus input kosong atau berlebih, inspeksi console dan network, pengecekan lint, serta tampilan responsif dari ponsel hingga desktop.',
    example: 'Contoh nyata: uji batas akses antar portal Admin/Guru/Siswa, validasi form, cek lint tanpa warning, dan responsivitas mobile.',
    tools: ['Browser DevTools', 'Oxlint', 'Vite'],
  },
  {
    step: '07',
    title: 'Kontrol Versi & Rilis',
    summary:
      'Menjaga riwayat commit tetap rapi, mengelola repositori publik maupun privat, dan memastikan hasil build produksi siap dipublikasikan.',
    example: 'Contoh nyata: manajemen commit bertahap di GitHub dan konfigurasi deployment produksi untuk portofolio.',
    tools: ['Git', 'GitHub', 'Vercel'],
  },
];
