export type ProjectType = "klien" | "pribadi" | "sekolah" | "pkl";

export type Project = {
  slug: string;
  title: string;
  category: string;
  type: ProjectType;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  role: string;
  image: string; // path di /public
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "inventaris-sekolah",
    title: "Inventaris Sekolah",
    category: "Web App",
    type: "sekolah",
    summary:
      "Web aplikasi inventaris barang sekolah dengan pengelolaan data barang dan kategori, pencarian dengan filter kategori dan kondisi, status kondisi barang (baik, rusak ringan, rusak berat), serta tabel dengan pagination. Antarmukanya responsif dengan Bootstrap.",
    problem:
      "Pencatatan inventaris sekolah membutuhkan informasi yang tersusun agar data barang lebih mudah ditinjau dan dikelola.",
    solution:
      "Membangun aplikasi inventaris sekolah untuk menyajikan data barang dalam satu sistem.",
    technologies: ["PHP", "MySQL", "Bootstrap"],
    role: "",
    image: "/projects/inventaris-sekolah.png",
    featured: false,
  },
  {
    slug: "msi-dashboard-analytics",
    title: "MSI Multi Supra Indah: Dashboard Analytics",
    category: "Dashboard",
    type: "pkl",
    summary:
      "Dashboard analitik penjualan untuk distributor bahan bangunan. Menampilkan ringkasan performa penjualan, peringkat produk terlaris, dan kinerja sales representative beserta total omzet dan kontribusi. Dilengkapi filter periode dan ekspor laporan ke PDF.",
    problem:
      "Informasi analitik perlu disajikan dengan cara yang lebih terstruktur agar lebih mudah dibaca.",
    solution:
      "Membangun dashboard analytics untuk menyajikan informasi dalam bentuk tampilan dashboard.",
    technologies: [],
    role: "",
    image: "/projects/msi-dashboard-analytics.png",
    featured: false,
  },
  {
    slug: "la-nadiya-website",
    title: "La Nadiya Villa: Website Pemesanan",
    category: "Website",
    type: "pkl",
    summary:
      "Website pemesanan kamar dan villa dengan halaman katalog kamar, paket wisata, promo, dan voucher.",
    problem:
      "Informasi villa dan pilihan pemesanan perlu disajikan dengan jelas agar calon tamu lebih mudah memahami penawaran yang tersedia.",
    solution:
      "Membangun website La Nadiya Villa yang menyajikan informasi villa dan mendukung alur pemesanan yang tersedia pada proyek.",
    technologies: [],
    role: "",
    image: "/projects/la-nadiya-website.png",
    featured: false,
  },
  {
    slug: "la-nadiya-admin",
    title: "La Nadiya Villa: Admin Dashboard",
    category: "Dashboard",
    type: "pkl",
    summary:
      "Dashboard admin untuk mengelola operasional villa, mulai dari statistik booking, check-in dan check-out, pengelolaan reservasi, tipe kamar, add-on kamar, hingga pengaturan harga.",
    problem:
      "Pengelolaan informasi pemesanan membutuhkan tampilan administrasi yang terstruktur.",
    solution:
      "Membangun dashboard admin untuk mendukung pengelolaan informasi pada website La Nadiya Villa.",
    technologies: [],
    role: "",
    image: "/projects/la-nadiya-admin.png",
    featured: false,
  },
  {
    slug: "senja-coffee",
    title: "Senja Coffee: Landing Page",
    category: "Landing Page",
    type: "pribadi",
    summary:
      "Landing page untuk kedai kopi di Bandung dengan desain hangat dan minimalis. Menampilkan cerita brand, menu, galeri, dan informasi lokasi. Dibuat sebagai latihan membangun tampilan yang fokus pada visual dan pengalaman pengguna.",
    problem:
      "Menyajikan informasi Senja Coffee dalam halaman yang menarik dan mudah dipahami pengunjung.",
    solution:
      "Membangun landing page yang memperkenalkan Senja Coffee dan menyajikan informasi utamanya.",
    technologies: [],
    role: "Pembuat landing page.",
    image: "/projects/senja-coffee.png",
    featured: true,
  },
  {
    slug: "portofolio-pribadi",
    title: "Portofolio Pribadi",
    category: "Website",
    type: "pribadi",
    summary:
      "Website portofolio dengan gaya neo-brutalism, dibangun dengan Next.js, TypeScript, dan Tailwind CSS. Berisi profil, daftar proyek, skill, dan kontak, dengan komponen modular dan performa yang dioptimalkan.",
    problem:
      "Membutuhkan tempat untuk menampilkan profil, kemampuan, dan proyek yang pernah dikerjakan.",
    solution:
      "Membangun website portofolio pribadi sebagai media untuk memperkenalkan diri dan menampilkan karya.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    role: "Pembuat seluruh website.",
    image: "/projects/portofolio-pribadi.png",
    featured: true,
  },
];

export const projectTypeLabel: Record<ProjectType, string> = {
  klien: "Proyek klien",
  pribadi: "Proyek pribadi",
  sekolah: "Proyek sekolah",
  pkl: "Proyek PKL",
};
