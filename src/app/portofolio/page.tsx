import type { Metadata } from "next";
import Image from "next/image";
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
  const ctaStripA =
    projects.find((p) => p.slug === "inventaris-sekolah") ?? projects[0];
  const ctaStripB =
    projects.find((p) => p.slug === "portofolio-pribadi") ?? projects[1];
  const ctaStripC =
    projects.find((p) => p.slug === "senja-coffee") ?? projects[2];

  const heroVisualA =
    projects.find((p) => p.slug === "senja-coffee") ?? projects[0];
  const heroVisualB =
    projects.find((p) => p.slug === "msi-dashboard-analytics") ?? projects[1];
  const heroVisualC =
    projects.find((p) => p.slug === "la-nadiya-website") ?? projects[2];

  return (
    <main id="main-content">
      <section className="bg-warm-white pt-10 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 sm:pb-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-6">
              <h1 className="font-sans text-4xl font-bold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.5rem]">
                Portofolio
              </h1>
            </div>
            <p className="font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg lg:col-span-6">
              Dokumentasi proyek website yang pernah dikerjakan beserta peran
              dan pendekatannya.
            </p>
          </div>
        </div>

        {projects.length > 0 && (
          <div className="bg-charcoal py-6 sm:py-8">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 lg:grid-cols-12">
              {heroVisualA?.image && (
                <div className="group relative col-span-2 aspect-[16/8] overflow-hidden rounded-xl border border-warm-white/20 bg-charcoal lg:col-span-6 lg:aspect-[16/9]">
                  <Image
                    src={heroVisualA.image}
                    alt={`Pratinjau ${heroVisualA.title}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                  />
                </div>
              )}
              {heroVisualB?.image && (
                <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-warm-white/20 bg-charcoal lg:col-span-3 lg:aspect-auto">
                  <Image
                    src={heroVisualB.image}
                    alt={`Pratinjau ${heroVisualB.title}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                  />
                </div>
              )}
              {heroVisualC?.image && (
                <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-warm-white/20 bg-charcoal lg:col-span-3 lg:aspect-auto">
                  <Image
                    src={heroVisualC.image}
                    alt={`Pratinjau ${heroVisualC.title}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="bg-warm-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {projects.length > 0 ? (
            <PortfolioGrid projects={projects} />
          ) : (
            <div className="rounded-2xl border border-charcoal/15 bg-soft-gray p-8 sm:p-10">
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

      <section className="border-t border-charcoal/15 bg-soft-gray py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Ingin mendiskusikan rencana website Anda?
            </h2>
            <p className="mt-4 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
              Sampaikan kebutuhan usaha Anda melalui WhatsApp untuk konsultasi
              awal.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                label="Konsultasi via WhatsApp"
                variant="primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 items-start gap-3 sm:gap-4 lg:col-span-6">
            {ctaStripA?.image && (
              <div className="pt-4 sm:pt-8">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-charcoal/20 bg-warm-white">
                  <Image
                    src={ctaStripA.image}
                    alt={`Pratinjau ${ctaStripA.title}`}
                    fill
                    sizes="(max-width: 1024px) 33vw, 16vw"
                    className="object-cover object-left-top"
                  />
                </div>
              </div>
            )}

            {ctaStripB?.image && (
              <div className="pt-8 sm:pt-14">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-charcoal/20 bg-warm-white">
                  <Image
                    src={ctaStripB.image}
                    alt={`Pratinjau ${ctaStripB.title}`}
                    fill
                    sizes="(max-width: 1024px) 33vw, 16vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            )}

            {ctaStripC?.image && (
              <div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-charcoal/20 bg-warm-white">
                  <Image
                    src={ctaStripC.image}
                    alt={`Pratinjau ${ctaStripC.title}`}
                    fill
                    sizes="(max-width: 1024px) 33vw, 16vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
