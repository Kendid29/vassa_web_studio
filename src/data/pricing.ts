export type Package = {
  id: "starter" | "bisnis" | "pro" | "perawatan";
  name: string;
  introPrice: number | null;
  normalPrice: number;
  priceNote?: string;
  period?: "per bulan";
  features: string[];
  limits: string[];
  recommended?: boolean;
};

export const packages: Package[] = [
  {
    id: "starter",
    name: "Starter",
    introPrice: 1_500_000,
    normalPrice: 2_000_000,
    features: [
      "Landing page 1–3 halaman",
      "Desain responsif",
      "Tombol WhatsApp",
      "Integrasi Google Maps",
      "Formulir kontak",
      "SEO dasar",
    ],
    limits: ["Harga intro untuk 3 klien pertama"],
  },
  {
    id: "bisnis",
    name: "Bisnis",
    introPrice: 3_000_000,
    normalPrice: 4_500_000,
    features: [
      "Company profile 5–7 halaman",
      "Galeri",
      "Portofolio atau layanan",
      "Blog",
      "Formulir dengan notifikasi email",
    ],
    limits: ["Harga intro untuk 3 klien pertama"],
    recommended: true,
  },
  {
    id: "pro",
    name: "Pro / Custom",
    introPrice: null,
    normalPrice: 5_500_000,
    priceNote: "mulai dari",
    features: [
      "Website 8 halaman atau lebih",
      "CMS sederhana",
      "Katalog produk",
      "Fitur khusus sesuai kesepakatan tertulis",
    ],
    limits: [
      "Maksimal 12 halaman",
      "Maksimal satu tipe CMS",
      "Estimasi pengerjaan 3–5 minggu",
      "Fitur di luar daftar tertulis dihitung tambahan",
    ],
  },
  {
    id: "perawatan",
    name: "Perawatan bulanan",
    introPrice: 150_000,
    normalPrice: 250_000,
    period: "per bulan",
    features: ["Ganti teks, foto, atau informasi kontak"],
    limits: [
      "Maksimal 2 permintaan kecil per bulan",
      "Sekitar 1 jam kerja per bulan",
      "Fitur baru, desain ulang, dan perbaikan akibat perubahan pihak lain tidak termasuk",
    ],
  },
];

export const pricingNotes = [
  "Domain dan hosting dibayar langsung oleh klien dan tidak termasuk harga paket.",
  "Batas revisi, ruang lingkup, dan jadwal pembayaran dijelaskan tertulis sebelum proyek dimulai.",
];

export function formatRupiah(value: number): string {
  return "Rp" + value.toLocaleString("id-ID");
}
