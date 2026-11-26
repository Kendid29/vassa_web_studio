import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Kumpulan proyek website yang dikerjakan oleh VASSA Web Studio beserta studi kasus ringkasnya.",
};

export default function PortofolioPage() {
  return (
    <main id="main-content">
      <section className="border-b border-charcoal/15 bg-warm-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            Portofolio
          </h1>
          <p className="mt-4 max-w-2xl font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
            Dokumentasi proyek website yang pernah dikerjakan beserta peran dan
            pendekatannya.
          </p>
        </div>
      </section>

      <section className="bg-warm-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {projects.length > 0 ? (
            <PortfolioGrid projects={projects} />
          ) : (
            <div className="rounded-xl border border-charcoal/15 bg-soft-gray p-8 sm:p-10">
              <h2 className="font-sans text-xl font-bold text-charcoal sm:text-2xl">
                Portofolio sedang disiapkan
              </h2>
              <p className="mt-3 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal">
                Daftar studi kasus nyata akan ditampilkan di halaman ini setelah
                dokumentasi proyek selesai disusun.
              </p>
              <div className="mt-6">
                <Button href="/kontak" variant="secondary" size="sm">
                  Hubungi via halaman Kontak
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-charcoal/15 bg-soft-gray py-14 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Ingin mendiskusikan rencana website Anda?
            </h2>
            <p className="mt-2 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal">
              Sampaikan kebutuhan usaha Anda melalui WhatsApp untuk konsultasi
              awal.
            </p>
          </div>
          <WhatsAppButton label="Konsultasi via WhatsApp" variant="primary" />
        </div>
      </section>
    </main>
  );
}
