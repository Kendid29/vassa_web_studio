import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { KeywordMarquee } from "@/components/KeywordMarquee";
import { ProjectCard } from "@/components/ProjectCard";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { packages, pricingNotes } from "@/data/pricing";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
};

const MARQUEE_KEYWORDS = [
  "Landing Page",
  "Company Profile",
  "Website Responsif",
  "SEO Dasar",
  "Formulir Kontak",
] as const;

const WORK_PROCESS_STEPS = [
  {
    number: "01",
    title: "Konsultasi",
    description:
      "Anda menyampaikan tujuan website, kebutuhan usaha, dan referensi tampilan yang diinginkan.",
  },
  {
    number: "02",
    title: "Perencanaan",
    description:
      "Kami menyusun struktur halaman, ruang lingkup kerja, dan rincian paket secara tertulis.",
  },
  {
    number: "03",
    title: "Pengembangan",
    description:
      "Website dibangun sesuai kesepakatan dengan tampilan responsif untuk ponsel dan desktop.",
  },
  {
    number: "04",
    title: "Review",
    description:
      "Anda meninjau hasil pengerjaan di tautan pratinjau lalu memberikan catatan penyesuaian.",
  },
  {
    number: "05",
    title: "Peluncuran",
    description:
      "Website dipublikasikan ke domain Anda setelah seluruh bagian disetujui bersama.",
  },
] as const;

export default function HomePage() {
  const mainPackages = packages.filter((pkg) => pkg.id !== "perawatan");
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <main id="main-content">
      <section className="bg-charcoal text-warm-white [&_a:focus-visible]:outline-vassa-yellow [&_button:focus-visible]:outline-vassa-yellow">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-end lg:py-24">
          <div className="lg:col-span-8">
            <h1 className="font-sans text-4xl font-bold leading-tight tracking-tight text-warm-white sm:text-5xl lg:text-6xl">
              Website yang membantu bisnis Anda{" "}
              <span className="text-vassa-yellow">tumbuh</span>
            </h1>
            <p className="mt-5 max-w-2xl font-dm-sans text-base leading-relaxed text-soft-gray sm:text-lg">
              {site.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                label="Konsultasi"
                variant="primary"
                surface="dark"
              />
              <Button href="/layanan" variant="secondary" surface="dark">
                Lihat layanan
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-xl border border-warm-white/25 bg-charcoal p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    site.availability.isAvailable
                      ? "bg-vassa-yellow"
                      : "bg-soft-gray/40"
                  }`}
                />
                <p className="font-sans text-sm font-semibold text-warm-white">
                  {site.availability.label}
                </p>
              </div>
              <p className="mt-2 font-dm-sans text-sm leading-relaxed text-soft-gray">
                Terbuka untuk pembuatan landing page dan company profile UMKM
                maupun perusahaan.
              </p>
            </div>
          </div>
        </div>
      </section>

      <KeywordMarquee keywords={MARQUEE_KEYWORDS} />

      <section className="bg-warm-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                Layanan ringkas
              </h2>
              <p className="mt-2 max-w-2xl font-dm-sans text-base leading-relaxed text-charcoal">
                Pilih paket website sesuai kebutuhan halaman dan fitur usaha
                Anda.
              </p>
            </div>
            <Button href="/layanan" variant="secondary" size="sm">
              Lihat semua layanan
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mainPackages.map((pkg) => (
              <ServiceCard key={pkg.id} pkg={pkg} maxFeatures={3} />
            ))}
          </div>

          <p className="mt-6 font-dm-sans text-sm text-charcoal">
            {pricingNotes[0]}
          </p>
        </div>
      </section>

      <section className="border-y border-charcoal/15 bg-soft-gray py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Proses kerja
          </h2>
          <p className="mt-2 max-w-2xl font-dm-sans text-base leading-relaxed text-charcoal">
            Lima tahap pengerjaan dari diskusi awal hingga website siap tayang.
          </p>

          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {WORK_PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col rounded-xl border border-charcoal/15 bg-warm-white p-5"
              >
                <span className="font-dm-sans text-sm font-bold text-charcoal">
                  {step.number}
                </span>
                <h3 className="mt-2 font-sans text-lg font-bold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 font-dm-sans text-sm leading-relaxed text-charcoal">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-warm-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                Proyek unggulan
              </h2>
              <p className="mt-2 max-w-2xl font-dm-sans text-base leading-relaxed text-charcoal">
                Beberapa proyek pilihan yang pernah dikerjakan.
              </p>
            </div>
            {featuredProjects.length > 0 && (
              <Button href="/portofolio" variant="secondary" size="sm">
                Lihat portofolio
              </Button>
            )}
          </div>

          {featuredProjects.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-charcoal/15 bg-soft-gray p-8">
              <h3 className="font-sans text-lg font-bold text-charcoal">
                Portofolio sedang disiapkan
              </h3>
              <p className="mt-2 max-w-xl font-dm-sans text-sm leading-relaxed text-charcoal">
                Studi kasus proyek nyata akan segera ditambahkan di halaman
                portofolio.
              </p>
              <div className="mt-5">
                <Button href="/portofolio" variant="secondary" size="sm">
                  Lihat portofolio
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
              Siap mulai membuat website?
            </h2>
            <p className="mt-2 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal">
              Konsultasikan kebutuhan website bisnis Anda untuk menentukan paket
              yang paling sesuai.
            </p>
          </div>
          <WhatsAppButton label="Konsultasi via WhatsApp" variant="primary" />
        </div>
      </section>
    </main>
  );
}
