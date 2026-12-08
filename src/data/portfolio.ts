export type ProjectCategory =
  | "Semua"
  | "Web App"
  | "UI/UX Design"
  | "Landing Page"
  | "Mobile & Systems";

export interface PortfolioProject {
  id: string;
  indexCode: string;
  title: string;
  category: Exclude<ProjectCategory, "Semua">;
  year: string;
  role: string;
  shortDesc: string;
  fullDesc: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stack: string[];
  accentTheme:
    | "dark-laptop"
    | "light-tablet"
    | "obsidian-studio"
    | "blue-analytics"
    | "clean-commerce"
    | "mobile-fintech";
  coverImage?: string;
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  isPlaceholder?: boolean;
}

export interface TimelinePhase {
  id: string;
  label: string;
  progress: number;
  status: "done" | "active";
  startCol: number;
  spanCols: number;
  badgeText: string;
  deliverables: string[];
  summary: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  category: string;
  tool: string;
  image?: string;
  variant: "image" | "ui-dashboard" | "ui-mobile";
  row: 1 | 2;
  widthClass: "wide" | "compact";
  notes: string;
}

export interface PrincipleItem {
  id: string;
  label: string;
  quote: string;
  author: string;
  role: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface InternshipItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  image?: string;
  credentialUrl?: string;
  isPlaceholder?: boolean;
}

export interface OrganizationItem {
  id: string;
  name: string;
  role: string;
  period: string;
  summary: string;
  isPlaceholder?: boolean;
}

export interface SocialLink {
  name: string;
  href: string;
  label: string;
}

export interface SiteProfile {
  firstName: string;
  lastName: string;
  brandName: string;
  fullName: string;
  roleTitle: string;
  heroSummary: string;
  portraitUrl: string;
  location: string;
  email: string;
  availability: string;
  availabilityId: string;
  shortBio: string;
  aboutTitle: string;
  aboutBody: string;
  socials: SocialLink[];
}

export interface PortfolioContent {
  profile: SiteProfile;
  projects: PortfolioProject[];
  certificates: CertificateItem[];
  internships: InternshipItem[];
  organizations: OrganizationItem[];
  explorations: ExplorationItem[];
  timelinePhases: TimelinePhase[];
  principles: PrincipleItem[];
  skillGroups: SkillGroup[];
  updatedAt?: string;
}

export const SITE_PROFILE: SiteProfile = {
  firstName: "IVAN",
  lastName: "PRASETYA",
  brandName: "Ivan Prasetya.",
  fullName: "Ivan Prasetya",
  roleTitle: "UI/UX Designer, Web Developer & Prompt Engineer",
  heroSummary:
    "Merancang antarmuka di Figma, membangun website Next.js yang cepat, serta meramu prompt AI yang terstruktur dan efektif.",
  portraitUrl: "/images/hero-portrait.png",
  location: "Yogyakarta, Indonesia",
  email: "ivan.prasetya@example.com",
  availability: "Available for New Project",
  availabilityId: "Terbuka untuk Proyek & Magang",
  shortBio:
    "UI/UX Designer, Web Developer, dan Prompt Engineer yang fokus pada antarmuka presisi, pengembangan web modern, dan alur kerja AI.",
  aboutTitle: "Menggabungkan Desain UI/UX, Kode Web & Rekayasa Prompt AI",
  aboutBody:
    "Saya memadukan kepekaan UI/UX di Figma, pengembangan aplikasi web berbasis Next.js, serta Prompt Engineering untuk merancang produk digital dan alur kerja berbasis AI yang jernih, cepat, dan terukur.",
  socials: [
    { name: "Dribbble", href: "https://dribbble.com", label: "Dribbble Ivan Prasetya" },
    { name: "Instagram", href: "https://instagram.com", label: "Instagram Ivan Prasetya" },
    { name: "LinkedIn", href: "https://linkedin.com", label: "LinkedIn Ivan Prasetya" },
    { name: "GitHub", href: "https://github.com", label: "GitHub Ivan Prasetya" },
  ],
};

export const TECH_STACK_STRIP = [
  { name: "Next.js", key: "nextjs" },
  { name: "Figma", key: "figma" },
  { name: "TypeScript", key: "typescript" },
  { name: "Tailwind CSS", key: "tailwind" },
  { name: "PostgreSQL", key: "postgres" },
] as const;

export const WORKFLOW_DAYS = [
  "H01",
  "H02",
  "H03",
  "H04",
  "H05",
  "H06",
  "H07",
  "H08",
  "H09",
  "H10",
  "H11",
  "H12",
] as const;

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    id: "design-system",
    label: "Design System",
    progress: 100,
    status: "done",
    startCol: 1,
    spanCols: 5,
    badgeText: "DS",
    summary:
      "Menyusun token warna, skala tipografi, grid responsif, dan komponen modular di Figma sebelum menulis baris kode pertama.",
    deliverables: [
      "Token warna dengan uji kontras WCAG AA",
      "Skala tipografi responsif desktop & mobile",
      "Library komponen tombol, form, dan kartu",
    ],
  },
  {
    id: "wireframe",
    label: "Wireframe & Flow",
    progress: 80,
    status: "active",
    startCol: 4,
    spanCols: 6,
    badgeText: "UX",
    summary:
      "Memetakan arsitektur informasi, alur navigasi pengguna, dan prototipe interaktif agar setiap bagian punya fungsi yang jelas.",
    deliverables: [
      "Struktur halaman & hierarki konten",
      "Prototipe klik untuk validasi alur utama",
      "Penyesuaian tata letak tablet & ponsel",
    ],
  },
  {
    id: "frontend-build",
    label: "UI & Next.js Build",
    progress: 45,
    status: "active",
    startCol: 7,
    spanCols: 5,
    badgeText: "DEV",
    summary:
      "Mengubah desain Figma menjadi komponen React & Next.js yang semantik, cepat dimuat, dan mudah dipelihara.",
    deliverables: [
      "Implementasi Next.js App Router + TypeScript",
      "Optimasi performa, aksesibilitas keyboard, dan SEO",
      "Integrasi API / formulir kontak & pengujian lintas layar",
    ],
  },
];

export const ALL_PROJECTS: PortfolioProject[] = [
  {
    id: "portal-akademik-lms",
    indexCode: "01",
    title: "Portal Akademik & Ruang Kelas Digital",
    category: "Web App",
    year: "2026",
    role: "UI/UX Designer & Full-Stack Developer",
    shortDesc:
      "Perancangan ulang antarmuka portal pembelajaran siswa dengan jadwal interaktif, pengumpulan tugas, dan manajemen nilai terpusat.",
    fullDesc:
      "Proyek aplikasi web pendidikan yang dirancang untuk menyederhanakan akses materi kelas, jadwal tatap muka, dan pengumuman akademik dalam satu antarmuka bersih.",
    challenge:
      "Antarmuka portal lama memiliki navigasi bertumpuk dan sulit dibaca di layar ponsel sehingga siswa sering melewatkan tenggat tugas.",
    solution:
      "Menyusun ulang struktur informasi berbasis prioritas harian, komponen kartu jadwal yang kontras, serta implementasi Next.js App Router dengan loading yang ringan.",
    deliverables: [
      "Audit UX & arsitektur navigasi baru",
      "Komponen jadwal & kartu tugas responsif",
      "Skema PostgreSQL untuk mata kuliah & pengumpulan tugas",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    accentTheme: "dark-laptop",
    featured: true,
    repoUrl: "https://github.com",
    isPlaceholder: true,
  },
  {
    id: "editorial-school-web",
    indexCode: "02",
    title: "Website Profil & Blog Edukasi Modern",
    category: "Landing Page",
    year: "2026",
    role: "UI Designer & Frontend Developer",
    shortDesc:
      "Eksplorasi landing page editorial bernuansa bersih dengan fokus keterbacaan artikel, navigasi terstruktur, dan tata letak responsif.",
    fullDesc:
      "Dirancang untuk menampilkan berita kegiatan, profil pengajar, serta direktori program dengan hierarki tipografi yang tegas dan waktu muat cepat.",
    challenge:
      "Menjaga tampilan halaman tetap tenang dan mudah dipindai meski memuat banyak artikel serta galeri foto kegiatan.",
    solution:
      "Menerapkan sistem grid editorial 12 kolom, ukuran gambar terukur dengan rasio aspek tetap, dan penyaringan kategori artikel tanpa reload.",
    deliverables: [
      "Landing page responsif 6 seksi",
      "Template detail artikel & galeri kegiatan",
      "Optimasi font & Core Web Vitals",
    ],
    stack: ["Figma", "Next.js", "Tailwind CSS", "Responsive Grid"],
    accentTheme: "light-tablet",
    featured: true,
    repoUrl: "https://github.com",
    isPlaceholder: true,
  },
  {
    id: "dashboard-manajemen-proyek",
    indexCode: "03",
    title: "Workspace Timeline & Pelacak Proyek",
    category: "UI/UX Design",
    year: "2026",
    role: "Product Designer & Frontend Engineer",
    shortDesc:
      "Antarmuka pelacakan progres proyek berbasis timeline sprint untuk membantu tim kecil memantau status desain hingga rilis.",
    fullDesc:
      "Sistem antarmuka web yang menggabungkan tampilan progres mingguan, status tugas, dan ringkasan kolaborasi dalam layout yang ringkas.",
    challenge:
      "Banyak tools manajemen tugas terlalu padat dengan panel dan menu sekunder yang membingungkan pengguna baru.",
    solution:
      "Merancang papan timeline visual yang memisahkan tahap selesai dan tahap berjalan secara kontras, lengkap dengan detail deliverable per klik.",
    deliverables: [
      "Interactive Gantt timeline component",
      "Design system token warna & status",
      "Prototipe interaktif Figma + React",
    ],
    stack: ["Figma", "React", "TypeScript", "Design System"],
    accentTheme: "obsidian-studio",
    featured: true,
    repoUrl: "https://github.com",
    isPlaceholder: true,
  },
  {
    id: "analitik-keuangan-umkm",
    indexCode: "04",
    title: "Dashboard Kas & Laporan UMKM",
    category: "Web App",
    year: "2025",
    role: "Full-Stack Web Developer",
    shortDesc:
      "Aplikasi pencatatan arus kas harian, faktur pelanggan, dan ringkasan laba rugi bulanan yang mudah dipakai pemilik usaha kecil.",
    fullDesc:
      "Dibangun untuk membantu pelaku UMKM beralih dari catatan kertas ke pencatatan web yang cepat diakses dari laptop maupun ponsel.",
    challenge:
      "Pemilik usaha sering kesulitan memahami istilah akuntansi kompleks dan butuh input transaksi kurang dari 15 detik.",
    solution:
      "Menyederhanakan form transaksi menjadi 3 kolom inti, ringkasan grafik kas mingguan yang jelas, serta ekspor laporan CSV sekali klik.",
    deliverables: [
      "Form input transaksi cepat mobile-friendly",
      "Grafik arus kas masuk & keluar",
      "API CRUD + autentikasi pengguna",
    ],
    stack: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
    accentTheme: "blue-analytics",
    repoUrl: "https://github.com",
    isPlaceholder: true,
  },
  {
    id: "katalog-produk-lokal",
    indexCode: "05",
    title: "Etalase Web & Pemesanan Produk Lokal",
    category: "Landing Page",
    year: "2025",
    role: "UI/UX Designer & Frontend Dev",
    shortDesc:
      "Halaman katalog produk kerajinan lokal dengan filter varian instan, galeri detail, dan integrasi keranjang belanja ringan.",
    fullDesc:
      "Website etalase modern yang menonjolkan fotografi produk, transparansi bahan, dan proses checkout singkat tanpa halaman berlapis.",
    challenge:
      "Pengunjung mobile sering keluar di tengah halaman karena gambar produk terlalu berat dan tombol beli terlalu kecil.",
    solution:
      "Menggunakan rasio gambar konsisten, lazy-loading, serta tombol aksi sticky berdimensi tap target minimal 44px di mobile.",
    deliverables: [
      "Katalog filter multi-kategori",
      "Drawer keranjang belanja aksesibel",
      "Desain halaman detail produk di Figma",
    ],
    stack: ["Next.js", "React", "Figma", "Tailwind CSS"],
    accentTheme: "clean-commerce",
    repoUrl: "https://github.com",
    isPlaceholder: true,
  },
  {
    id: "desain-aplikasi-dompet-kampus",
    indexCode: "06",
    title: "Konsep Aplikasi Dompet & Kantin Kampus",
    category: "Mobile & Systems",
    year: "2025",
    role: "UI/UX Designer",
    shortDesc:
      "Eksplorasi antarmuka aplikasi mobile pembayaran non-tunai untuk kantin, fotokopi, dan administrasi kegiatan mahasiswa.",
    fullDesc:
      "Studi kasus desain mobile dari riset singkat mahasiswa, penyusunan user flow, hingga prototipe high-fidelity di Figma.",
    challenge:
      "Antrean pembayaran di jam istirahat sering menumpuk karena langkah konfirmasi terlalu panjang.",
    solution:
      "Memangkas alur scan-dan-bayar menjadi dua ketukan dengan ringkasan saldo dan riwayat transaksi langsung di layar utama.",
    deliverables: [
      "User flow & wireframe 18 layar",
      "Komponen UI mobile Figma Auto Layout",
      "Uji keterbacaan & kontras layar terang",
    ],
    stack: ["Figma", "Mobile UX", "Prototyping", "Design System"],
    accentTheme: "mobile-fintech",
    repoUrl: "https://github.com",
    isPlaceholder: true,
  },
  {
    id: "sistem-pendaftaran-event",
    indexCode: "07",
    title: "Platform Pendaftaran Seminar & E-Tiket",
    category: "Web App",
    year: "2025",
    role: "Full-Stack Developer",
    shortDesc:
      "Web manajemen pendaftaran peserta seminar kampus lengkap dengan validasi kuota otomatis dan kode check-in QR.",
    fullDesc:
      "Menyatukan halaman publik jadwal pembicara dengan panel panitia untuk memantau kehadiran peserta secara real-time.",
    challenge:
      "Panitia sebelumnya memakai form terpisah dan spreadsheet manual sehingga sering terjadi data ganda saat registrasi ulang.",
    solution:
      "Membangun validasi email unik di sisi database PostgreSQL serta halaman check-in ringan untuk panitia di meja registrasi.",
    deliverables: [
      "Halaman publik event & jadwal sesi",
      "Form registrasi + validasi kuota otomatis",
      "Dashboard daftar hadir panitia",
    ],
    stack: ["Next.js", "PostgreSQL", "TypeScript", "REST API"],
    accentTheme: "blue-analytics",
    repoUrl: "https://github.com",
    isPlaceholder: true,
  },
  {
    id: "design-system-komponen-web",
    indexCode: "08",
    title: "Library Komponen UI & Dokumentasi Token",
    category: "UI/UX Design",
    year: "2025",
    role: "Design Systems Engineer",
    shortDesc:
      "Kumpulan komponen React + Tailwind dan file Figma terstandarisasi untuk mempercepat handoff dari desain ke kode.",
    fullDesc:
      "Sistem dokumentasi komponen dasar mulai dari tombol, input formulir, dialog modal, hingga pola navigasi yang memenuhi standar aksesibilitas keyboard.",
    challenge:
      "Inkonsistensi jarak, radius, dan fokus keyboard antar proyek sering memperlambat proses slicing desain.",
    solution:
      "Menyelaraskan nama token CSS dengan variabel Figma sehingga komponen dapat langsung dipakai ulang dengan perilaku keyboard bawaan.",
    deliverables: [
      "24 komponen dasar React + TypeScript",
      "Variabel warna & tipografi Figma",
      "Panduan fokus keyboard & kontras AA",
    ],
    stack: ["Figma", "React", "Tailwind CSS", "Accessibility"],
    accentTheme: "obsidian-studio",
    repoUrl: "https://github.com",
    isPlaceholder: true,
  },
];

export const FEATURED_PROJECTS = ALL_PROJECTS.filter((p) => p.featured);

export const UI_EXPLORATIONS: ExplorationItem[] = [
  {
    id: "exp-1",
    title: "Landing Page Portal Pendidikan",
    category: "Web Design",
    tool: "Figma",
    image: "/images/explore-1.png",
    variant: "image",
    row: 1,
    widthClass: "compact",
    notes:
      "Eksplorasi layout halaman utama lengkap dengan daftar guru, galeri kegiatan, dan daftar berita.",
  },
  {
    id: "exp-2",
    title: "Hero Banner Fotografi & Jadwal",
    category: "Hero Exploration",
    tool: "Figma",
    image: "/images/explore-2.png",
    variant: "image",
    row: 1,
    widthClass: "wide",
    notes:
      "Uji kontras tipografi putih di atas fotografi ruang kuliah dengan strip agenda 3 kolom di bagian bawah.",
  },
  {
    id: "exp-3",
    title: "Editorial Minimalist Header",
    category: "Typography UI",
    tool: "Figma",
    image: "/images/explore-3.png",
    variant: "image",
    row: 1,
    widthClass: "wide",
    notes:
      "Tata letak hero bersih bergaya editorial dengan aksen ilustrasi garis tipis dan tombol kontras tinggi.",
  },
  {
    id: "exp-4",
    title: "Sistem Kartu Berita & Visi Misi",
    category: "Design System",
    tool: "Figma",
    image: "/images/explore-4.png",
    variant: "image",
    row: 2,
    widthClass: "compact",
    notes:
      "Komposisi modular bagian profil, visi misi, dan grid berita dalam satu ritme visual yang konsisten.",
  },
  {
    id: "exp-5",
    title: "Komponen Timeline & Analitik Proyek",
    category: "Web App UI",
    tool: "Figma + Next.js",
    variant: "ui-dashboard",
    row: 2,
    widthClass: "wide",
    notes:
      "Eksplorasi antarmuka metrik mingguan, status pengerjaan sprint, dan kartu tugas berbasis komponen.",
  },
  {
    id: "exp-6",
    title: "Tampilan Mobile Portfolio & Navigasi",
    category: "Mobile UI",
    tool: "Figma + Tailwind",
    variant: "ui-mobile",
    row: 2,
    widthClass: "wide",
    notes:
      "Adaptasi antarmuka desktop menjadi navigasi satu ibu jari yang nyaman pada layar ponsel.",
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    id: "clarity",
    label: "Kejelasan Antarmuka",
    quote:
      "Desain yang baik bukan sekadar terlihat menarik di Figma, tetapi tetap cepat, mudah dipahami, dan nyaman digunakan ketika sudah menjadi kode di layar pengguna.",
    author: "Ivan Prasetya",
    role: "Informatics Student & Web Developer",
  },
  {
    id: "craft",
    label: "Presisi Komponen",
    quote:
      "Jarak antar elemen, kontras warna, dan responsivitas mobile bukan detail tambahan di akhir. Ketiganya adalah fondasi agar sebuah website terasa terpercaya sejak detik pertama.",
    author: "Ivan Prasetya",
    role: "UI/UX & Frontend Engineering",
  },
  {
    id: "performance",
    label: "Kode yang Terukur",
    quote:
      "Setiap interaksi harus benar-benar bekerja, bisa diakses lewat keyboard maupun sentuhan, dan ditulis dengan struktur komponen yang rapi agar mudah dikembangkan kembali.",
    author: "Ivan Prasetya",
    role: "Next.js & TypeScript",
  },
];

// Angka dihitung otomatis dari data proyek & eksplorasi (bisa disesuaikan kapan saja)
export const PORTFOLIO_STATS = [
  {
    id: "complete-project",
    value: ALL_PROJECTS.length,
    suffix: "+",
    label: "Complete Project",
  },
  {
    id: "ui-exploration",
    value: UI_EXPLORATIONS.length,
    suffix: "+",
    label: "UI Exploration",
  },
] as const;

// Data Tentang Saya: Skill, Magang/Intern, Sertifikat, dan Organisasi
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "uiux",
    title: "UI/UX Design",
    subtitle: "Perancangan antarmuka, sistem komponen, dan prototipe interaktif.",
    items: [
      "Figma",
      "Auto Layout",
      "Design System",
      "Wireframing",
      "Prototyping",
      "Responsive UI",
    ],
  },
  {
    id: "webdev",
    title: "Web Development",
    subtitle: "Implementasi frontend & full-stack web modern yang cepat.",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    id: "prompt",
    title: "Prompt Engineering",
    subtitle: "Perancangan prompt terstruktur dan integrasi alur kerja AI.",
    items: [
      "System Prompting",
      "Few-Shot Design",
      "Structured Output",
      "AI Workflow",
      "LLM Evaluation",
      "AI-Assisted Dev",
    ],
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: "intern-1",
    company: "Nama Perusahaan / Studio Magang [Contoh]",
    role: "UI/UX Designer & Frontend Intern",
    period: "2025 - 2026",
    location: "Yogyakarta / Remote",
    summary:
      "Terlibat dalam perancangan tampilan web di Figma sekaligus implementasi komponen antarmuka menggunakan React dan Next.js.",
    highlights: [
      "Menyusun komponen UI responsif bersama tim produk",
      "Mengubah desain Figma menjadi halaman Next.js + Tailwind CSS",
      "Membantu optimasi alur kerja konten menggunakan prompt AI",
    ],
    isPlaceholder: true,
  },
  {
    id: "intern-2",
    company: "Instansi / Tim Proyek Kolaborasi [Contoh]",
    role: "Web Developer & Prompt Engineer Intern",
    period: "2024 - 2025",
    location: "Yogyakarta",
    summary:
      "Mendukung pengembangan portal web internal dan merancang template prompt untuk mempercepat dokumentasi serta riset produk.",
    highlights: [
      "Membangun halaman katalog & formulir data responsif",
      "Merapikan struktur prompt untuk kebutuhan otomasi tim",
    ],
    isPlaceholder: true,
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-1",
    title: "UI/UX Design & Figma Design System",
    issuer: "Platform Pelatihan / Lembaga Sertifikasi",
    year: "2025",
    category: "UI/UX Design",
    image: "/images/explore-1.png",
    isPlaceholder: true,
  },
  {
    id: "cert-2",
    title: "Modern Frontend Web Development (React & Next.js)",
    issuer: "Dicoding / Akademi Web",
    year: "2025",
    category: "Web Development",
    image: "/images/explore-2.png",
    isPlaceholder: true,
  },
  {
    id: "cert-3",
    title: "Prompt Engineering for Developers",
    issuer: "DeepLearning.AI / Platform AI",
    year: "2026",
    category: "Prompt Engineering",
    image: "/images/explore-3.png",
    isPlaceholder: true,
  },
  {
    id: "cert-4",
    title: "Database & SQL Fundamentals",
    issuer: "Lembaga Sertifikasi IT",
    year: "2024",
    category: "Backend & Data",
    image: "/images/explore-4.png",
    isPlaceholder: true,
  },
];

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    id: "org-1",
    name: "Komunitas / Organisasi Media & Teknologi [Contoh]",
    role: "Divisi Desain & Dokumentasi Kreatif",
    period: "2024 - Sekarang",
    summary:
      "Mengelola identitas visual kegiatan, dokumentasi foto/video, serta publikasi digital komunitas.",
    isPlaceholder: true,
  },
  {
    id: "org-2",
    name: "Himpunan / Klub Pemrograman & UI/UX [Contoh]",
    role: "Anggota Aktif & Kontributor Web",
    period: "2023 - 2025",
    summary:
      "Berpartisipasi dalam workshop pengembangan web, sesi berbagi desain Figma, dan proyek kolaborasi tim.",
    isPlaceholder: true,
  },
];

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  profile: SITE_PROFILE,
  projects: ALL_PROJECTS,
  certificates: CERTIFICATES,
  internships: INTERNSHIPS,
  organizations: ORGANIZATIONS,
  explorations: UI_EXPLORATIONS,
  timelinePhases: TIMELINE_PHASES,
  principles: PRINCIPLES,
  skillGroups: SKILL_GROUPS,
};

export function createDefaultPortfolioContent(): PortfolioContent {
  return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_CONTENT)) as PortfolioContent;
}
