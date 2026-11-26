import type { Metadata } from "next";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  description: "Halaman yang Anda cari tidak tersedia di VASSA Web Studio.",
};

export default function NotFound() {
  return (
    <main id="main-content" className="bg-warm-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-xl border border-charcoal/20 bg-soft-gray p-8 sm:p-10">
          <h1 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Halaman tidak ditemukan
          </h1>
          <p className="mt-4 font-dm-sans text-base leading-relaxed text-charcoal">
            Halaman yang Anda cari tidak tersedia atau alamat tautannya sudah
            berubah.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button href="/" variant="primary" size="sm">
              Kembali ke beranda
            </Button>
            <Button href="/portofolio" variant="secondary" size="sm">
              Lihat portofolio
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
