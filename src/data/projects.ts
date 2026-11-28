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
    problem: "TODO: isi masalah yang diselesaikan (1 sampai 2 kalimat).",
    solution: "TODO: isi solusi yang dibangun (1 sampai 2 kalimat).",
    technologies: ["PHP", "MySQL", "Bootstrap"],
    role: "TODO: isi peran kamu.",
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
    problem: "TODO: isi masalah yang diselesaikan (1 sampai 2 kalimat).",
    solution: "TODO: isi solusi yang dibangun (1 sampai 2 kalimat).",
    technologies: ["TODO: isi teknologi yang dipakai"],
    role: "TODO: isi kontribusi kamu, misalnya bagian grafik, tabel, atau filter.",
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
    problem: "TODO: isi masalah yang diselesaikan (1 sampai 2 kalimat).",
    solution: "TODO: isi solusi yang dibangun (1 sampai 2 kalimat).",
    technologies: ["TODO: isi teknologi yang dipakai"],
    role: "TODO: isi kontribusi kamu, misalnya halaman katalog atau alur pemesanan.",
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
    problem: "TODO: isi masalah yang diselesaikan (1 sampai 2 kalimat).",
    solution: "TODO: isi solusi yang dibangun (1 sampai 2 kalimat).",
    technologies: ["TODO: isi teknologi yang dipakai"],
    role: "TODO: isi kontribusi kamu.",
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
    problem: "TODO: isi masalah yang diselesaikan (1 sampai 2 kalimat).",
    solution: "TODO: isi solusi yang dibangun (1 sampai 2 kalimat).",
    technologies: ["TODO: isi teknologi yang dipakai"],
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
    problem: "TODO: isi masalah yang diselesaikan (1 sampai 2 kalimat).",
    solution: "TODO: isi solusi yang dibangun (1 sampai 2 kalimat).",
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
