export type Package = {
  id: "starter" | "bisnis" | "custom" | "perawatan";
  name: string;
  normalPrice: number;
  priceNote?: string;
  period?: "per bulan";
  estimatedDuration?: string;
  description: string;
  features: string[];
  limits: string[];
  notes?: string[];
  recommended?: boolean;
};

export type IncidentalMaintenance = {
  id: "insidental";
  name: string;
  normalPrice: number;
  priceNote: string;
  unitNote: string;
  description: string;
  terms: string[];
};

export const packages: Package[] = [
  {
    id: "starter",
    name: "Starter",
    normalPrice: 2_000_000,
    estimatedDuration: "5–7 hari kerja",
    description:
      "Cocok untuk bisnis atau individu yang membutuhkan website sederhana untuk memperkenalkan usaha dan layanan.",
    features: [
      "Website 1 halaman",
      "Profil bisnis dan informasi layanan",
      "Galeri sederhana",
      "Tombol WhatsApp",
      "Desain responsif untuk desktop, tablet, dan smartphone",
      "Integrasi media sosial melalui tautan ke akun bisnis",
      "Integrasi Google Maps untuk menampilkan lokasi bisnis",
      "Formulir kontak sederhana",
      "SEO dasar",
    ],
    limits: [],
  },
  {
    id: "bisnis",
    name: "Bisnis",
    normalPrice: 3_500_000,
    estimatedDuration: "8–12 hari kerja",
    description:
      "Cocok untuk bisnis yang membutuhkan website lebih lengkap untuk menampilkan profil, layanan, dan informasi usaha secara profesional.",
    features: [
      "Website hingga 5 halaman",
      "Desain lebih kustom sesuai identitas bisnis",
      "Halaman layanan atau produk",
      "Portofolio atau galeri",
      "FAQ",
      "Desain responsif untuk desktop, tablet, dan smartphone",
      "Integrasi media sosial melalui tautan ke akun bisnis",
      "Integrasi Google Maps untuk menampilkan lokasi bisnis",
      "Formulir kontak",
      "SEO dasar",
    ],
    limits: [],
    recommended: true,
  },
  {
    id: "custom",
    name: "Custom Website",
    normalPrice: 5_500_000,
    priceNote: "Mulai dari",
    estimatedDuration: "20–30+ hari kerja",
    description:
      "Cocok untuk kebutuhan website atau sistem yang memerlukan fitur, alur kerja, atau integrasi khusus.",
    features: [
      "Website atau sistem sesuai kebutuhan proyek",
      "Desain UI/UX yang disesuaikan dengan tujuan dan kebutuhan pengguna",
      "Alur kerja dan fitur khusus sesuai kesepakatan",
      "Database atau API jika diperlukan",
      "Dashboard jika termasuk dalam ruang lingkup proyek",
      "Desain responsif",
      "Integrasi media sosial, Google Maps, dan formulir kontak sesuai kebutuhan",
      "Pengujian dan konfigurasi sebelum website diserahkan",
    ],
    limits: [
      "Harga dan durasi final Custom Website ditentukan setelah kebutuhan serta ruang lingkup proyek disepakati.",
    ],
  },
  {
    id: "perawatan",
    name: "Perawatan Bulanan",
    normalPrice: 150_000,
    period: "per bulan",
    description:
      "Layanan opsional untuk membantu menjaga informasi website tetap terbaru dan memastikan website tetap dapat diakses.",
    features: [
      "Maksimal 2 permintaan perubahan konten kecil per bulan, seperti teks, foto, atau informasi kontak.",
      "Pemeriksaan dasar apakah website dapat diakses.",
      "Bantuan awal untuk kendala ringan pada website yang dikembangkan VASSA.",
    ],
    limits: [
      "Penambahan halaman atau fitur baru.",
      "Perubahan desain besar atau redesign website.",
      "Perbaikan akibat perubahan kode, konfigurasi, atau akses yang dilakukan pihak lain.",
      "Pengembangan atau integrasi sistem baru.",
      "Biaya domain, hosting, email bisnis, atau layanan pihak ketiga.",
      "Pemulihan website dari kerusakan besar atau insiden keamanan.",
    ],
    notes: [
      "Permintaan di luar cakupan layanan akan diinformasikan terlebih dahulu dan dapat dikenakan biaya tambahan setelah disetujui klien.",
      "Layanan ini tidak mencakup pemantauan keamanan 24/7 atau jaminan website selalu bebas gangguan. Ketersediaan website juga bergantung pada layanan hosting dan pihak ketiga yang digunakan.",
    ],
  },
];

export const incidentalMaintenance: IncidentalMaintenance = {
  id: "insidental",
  name: "Pembaruan Insidental (Per Permintaan)",
  normalPrice: 100_000,
  priceNote: "Mulai dari",
  unitNote: "per permintaan",
  description:
    "Untuk klien yang membutuhkan perubahan konten sesekali tanpa berlangganan perawatan bulanan.",
  terms: [
    "Biaya akhir disesuaikan dengan jenis dan jumlah perubahan.",
    "Estimasi biaya dan waktu pengerjaan diinformasikan sebelum pekerjaan dimulai.",
    "Penambahan fitur, perubahan desain besar, dan perbaikan teknis kompleks tidak termasuk dalam layanan ini dan akan dihitung sebagai pekerjaan terpisah.",
  ],
};

export const basicFeatureLimits: string[] = [
  "Desain responsif berarti tampilan menyesuaikan desktop, tablet, dan smartphone.",
  "Integrasi media sosial berupa tautan menuju akun bisnis, bukan integrasi API atau otomatisasi khusus.",
  "Google Maps berupa peta atau tautan lokasi bisnis.",
  "Formulir kontak sederhana digunakan untuk menerima pertanyaan atau permintaan informasi. Integrasi khusus dan otomatisasi tidak termasuk kecuali disepakati.",
  "CMS, dashboard, database, API, atau sistem khusus hanya termasuk jika tercantum dalam ruang lingkup proyek.",
  "Fitur atau permintaan di luar ruang lingkup yang disepakati dapat dikenakan biaya tambahan.",
];

export const workTerms: string[] = [
  "Estimasi waktu dihitung dalam hari kerja, mulai setelah pembayaran awal diterima dan materi dari klien lengkap.",
  "Waktu pengerjaan dapat berubah sesuai kompleksitas proyek, jumlah revisi, dan kecepatan respons klien.",
  "Ruang lingkup, batas revisi, jadwal pembayaran, serta biaya tambahan disepakati secara tertulis sebelum proyek dimulai.",
  "Klien menyediakan teks, foto, logo, dan materi lain yang diperlukan, kecuali ada kesepakatan layanan tambahan.",
];

export const domainHostingPolicy = {
  summary:
    "Domain dan hosting standar untuk tahun pertama sudah termasuk dalam harga paket. VASSA membantu pengadaan dan konfigurasi domain serta hosting agar website siap digunakan.",
  details: [
    "Paket mencakup satu domain standar dan hosting yang sesuai dengan kebutuhan website.",
    "Domain didaftarkan atas nama klien.",
    "Biaya perpanjangan domain dan hosting setelah tahun pertama dibayar terpisah oleh klien.",
    "Domain premium, email bisnis, server khusus, atau kebutuhan hosting di luar standar tidak termasuk dan dapat dikenakan biaya tambahan.",
    "Kebutuhan hosting khusus untuk website dengan fitur atau sistem tertentu ditentukan setelah ruang lingkup proyek disepakati.",
  ],
};

export const pricingNotes = [domainHostingPolicy.summary, workTerms[2]];

export function formatRupiah(value: number): string {
  return "Rp" + value.toLocaleString("id-ID");
}
