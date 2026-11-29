import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { KeywordMarquee } from "@/components/KeywordMarquee";
import { ProjectCard } from "@/components/ProjectCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { formatRupiah, packages, pricingNotes, type Package } from "@/data/pricing";
import { projects, projectTypeLabel, type Project } from "@/data/projects";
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

function renderPackagePrice(pkg: Package) {
  return (
    <div>
      {pkg.priceNote && (
        <p className="font-dm-sans text-xs font-medium text-charcoal">
          {pkg.priceNote}
        </p>
      )}
      <p className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
        {formatRupiah(pkg.normalPrice)}
        {pkg.period && (
          <span className="ml-1 font-dm-sans text-sm font-normal text-charcoal">
            /{pkg.period}
          </span>
        )}
      </p>
    </div>
  );
}

function EditorialShowcaseRow({
  project,
  dark = false,
  reverse = false,
}: {
  project: Project;
  dark?: boolean;
  reverse?: boolean;
}) {
  const typeLabel = projectTypeLabel[project.type];
  const imageAlt = `Tangkapan layar ${project.title} (${typeLabel})`;

  return (
    <article
      className={`group overflow-hidden rounded-2xl border ${
        dark
          ? "border-charcoal bg-charcoal text-warm-white [&_a:focus-visible]:outline-vassa-yellow"
          : "border-charcoal/20 bg-soft-gray/70 text-charcoal"
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[360px] ${
            reverse ? "lg:order-2" : ""
          } ${
            dark
              ? "border-b border-warm-white/15 bg-charcoal lg:border-b-0 lg:border-r"
              : `border-b border-charcoal/15 bg-soft-gray lg:border-b-0 ${
                  reverse ? "lg:border-l" : "lg:border-r"
                }`
          }`}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center px-4 text-center">
              <span className="font-dm-sans text-xs font-medium">
                Pratinjau gambar belum tersedia
              </span>
            </div>
          )}
        </div>

        <div
          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 ${
            reverse ? "lg:order-1" : ""
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 font-dm-sans text-xs font-medium">
              <span
                className={`rounded-md px-2.5 py-1 ${
                  dark
                    ? "bg-warm-white/15 text-warm-white"
                    : "border border-charcoal/15 bg-warm-white text-charcoal"
                }`}
              >
                {project.category}
              </span>
              <span
                className={`rounded-md border px-2.5 py-1 ${
                  dark
                    ? "border-warm-white/30 text-soft-gray"
                    : "border-charcoal/25 text-charcoal"
                }`}
              >
                {typeLabel}
              </span>
            </div>

            <h3 className="mt-4 font-sans text-2xl font-bold tracking-tight sm:text-3xl">
              {project.title}
            </h3>
            <p
              className={`mt-3 font-dm-sans text-sm leading-relaxed sm:text-base ${
                dark ? "text-soft-gray" : "text-charcoal"
              }`}
            >
              {project.summary}
            </p>
          </div>

          <div className="mt-6">
            <Link
              href={`/portofolio/${project.slug}`}
              className={`inline-flex min-h-[44px] items-center font-dm-sans text-sm font-semibold underline decoration-vassa-yellow decoration-2 underline-offset-4 ${
                dark
                  ? "text-warm-white hover:text-vassa-yellow"
                  : "text-charcoal hover:bg-warm-white"
              }`}
            >
              Lihat detail proyek
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const mainPackages = packages.filter((pkg) => pkg.id !== "perawatan");
  const recommendedPackage = mainPackages.find((pkg) => pkg.recommended);
  const standardPackages = mainPackages.filter((pkg) => !pkg.recommended);

  const featuredProjects = projects.filter((project) => project.featured);
  const primaryFeatured = featuredProjects[0];
  const secondaryFeatured = featuredProjects[1];
  const extraFeatured = featuredProjects.slice(2);

  const heroPrimaryImage = featuredProjects[0] ?? projects[0];
  const heroCompanionA =
    projects.find((p) => p.slug === "msi-dashboard-analytics") ?? projects[1];
  const heroCompanionB =
    projects.find((p) => p.slug === "la-nadiya-website") ?? projects[2];

  const processPreview = projects.find((p) => p.slug === "la-nadiya-admin");
  const ctaStripA =
    projects.find((p) => p.slug === "inventaris-sekolah") ?? projects[0];
  const ctaStripB =
    projects.find((p) => p.slug === "portofolio-pribadi") ?? projects[1];
  const ctaStripC =
    projects.find((p) => p.slug === "senja-coffee") ?? projects[2];

  return (
    <main id="main-content">
      <section className="bg-warm-white pt-10 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 pb-10 sm:pb-12 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-sans text-4xl font-bold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.75rem]">
                Website yang membantu bisnis Anda{" "}
                <span className="inline-block rounded-lg bg-vassa-yellow px-3 py-0.5 text-charcoal">
                  tumbuh
                </span>
              </h1>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <p className="font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
                {site.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <WhatsAppButton label="Konsultasi" variant="primary" />
                <Button href="/layanan" variant="secondary">
                  Lihat layanan
                </Button>
              </div>

              <div className="rounded-xl border border-charcoal/20 bg-soft-gray/70 px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-full border border-charcoal ${
                      site.availability.isAvailable
                        ? "bg-vassa-yellow"
                        : "bg-soft-gray"
                    }`}
                  />
                  <p className="font-sans text-sm font-semibold text-charcoal">
                    {site.availability.label}
                  </p>
                </div>
                <p className="mt-1 font-dm-sans text-xs leading-relaxed text-charcoal sm:text-sm">
                  Terbuka untuk pembuatan landing page dan company profile UMKM
                  maupun perusahaan.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-charcoal py-8 sm:py-12">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:px-6 lg:grid-cols-12 lg:items-stretch">
            {heroPrimaryImage?.image && (
              <div className="group relative aspect-[16/9] overflow-hidden rounded-2xl border border-warm-white/20 bg-charcoal lg:col-span-8 lg:aspect-auto lg:min-h-[380px]">
                <Image
                  src={heroPrimaryImage.image}
                  alt={`Pratinjau ${heroPrimaryImage.title} oleh ${site.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
              {heroCompanionA?.image && (
                <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-warm-white/20 bg-charcoal">
                  <Image
                    src={heroCompanionA.image}
                    alt={`Pratinjau ${heroCompanionA.title} oleh ${site.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                  />
                </div>
              )}

              {heroCompanionB?.image && (
                <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-warm-white/20 bg-charcoal">
                  <Image
                    src={heroCompanionB.image}
                    alt={`Pratinjau ${heroCompanionB.title} oleh ${site.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <KeywordMarquee keywords={MARQUEE_KEYWORDS} />

      <section className="bg-warm-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
            <div>
              <h2 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                Layanan ringkas
              </h2>
              <p className="mt-3 font-dm-sans text-base leading-relaxed text-charcoal">
                Pilih paket website sesuai kebutuhan halaman dan fitur usaha
                Anda.
              </p>
              <div className="mt-6">
                <Button href="/layanan" variant="secondary" size="sm">
                  Lihat semua layanan
                </Button>
              </div>
            </div>

            <p className="rounded-xl border border-charcoal/20 bg-soft-gray p-4 font-dm-sans text-sm leading-relaxed text-charcoal">
              {pricingNotes[0]}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-8">
            {recommendedPackage && (
              <article className="rounded-2xl border-2 border-charcoal bg-charcoal p-6 text-warm-white shadow-sm sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-warm-white/20 pb-5">
                  <div>
                    <span className="inline-block rounded-md border border-charcoal bg-vassa-yellow px-2.5 py-1 font-dm-sans text-xs font-semibold text-charcoal">
                      Rekomendasi
                    </span>
                    <h3 className="mt-2 font-sans text-2xl font-bold text-warm-white">
                      {recommendedPackage.name}
                    </h3>
                  </div>

                  <div>
                    {recommendedPackage.priceNote && (
                      <p className="font-dm-sans text-xs font-medium text-soft-gray">
                        {recommendedPackage.priceNote}
                      </p>
                    )}
                    <p className="font-sans text-2xl font-bold tracking-tight text-vassa-yellow sm:text-3xl">
                      {formatRupiah(recommendedPackage.normalPrice)}
                      {recommendedPackage.period && (
                        <span className="ml-1 font-dm-sans text-sm font-normal text-soft-gray">
                          /{recommendedPackage.period}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-3 font-dm-sans text-sm leading-relaxed text-soft-gray sm:grid-cols-3">
                  {recommendedPackage.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-vassa-yellow"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {standardPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-charcoal/20 bg-soft-gray/60 p-6"
                >
                  <div>
                    <h3 className="font-sans text-xl font-bold text-charcoal">
                      {pkg.name}
                    </h3>
                    <div className="mt-4 border-b border-charcoal/15 pb-4">
                      {renderPackagePrice(pkg)}
                    </div>
                    <ul className="mt-4 space-y-2.5 font-dm-sans text-sm leading-relaxed text-charcoal">
                      {pkg.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-charcoal"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-16 text-warm-white sm:py-24 [&_a:focus-visible]:outline-vassa-yellow [&_button:focus-visible]:outline-vassa-yellow">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div>
              <h2 className="font-sans text-3xl font-bold tracking-tight text-warm-white sm:text-4xl">
                Proses kerja
              </h2>
              <p className="mt-3 font-dm-sans text-base leading-relaxed text-soft-gray">
                Lima tahap pengerjaan dari diskusi awal hingga website siap
                tayang.
              </p>
            </div>

            {processPreview?.image && (
              <div className="hidden overflow-hidden rounded-xl border border-warm-white/20 lg:block">
                <Image
                  src={processPreview.image}
                  alt={`Pratinjau ${processPreview.title}`}
                  width={1024}
                  height={529}
                  className="h-auto w-full object-cover"
                />
              </div>
            )}
          </div>

          <ol className="divide-y divide-warm-white/15 border-y border-warm-white/15 lg:col-span-8">
            {WORK_PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-3 sm:col-span-4">
                  <span className="inline-block rounded bg-vassa-yellow px-2 py-0.5 font-dm-sans text-xs font-bold text-charcoal">
                    {step.number}
                  </span>
                  <h3 className="font-sans text-lg font-bold text-warm-white">
                    {step.title}
                  </h3>
                </div>
                <p className="font-dm-sans text-sm leading-relaxed text-soft-gray sm:col-span-8 sm:text-base">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-warm-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-charcoal/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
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
            <div className="mt-10 space-y-6">
              {primaryFeatured && (
                <EditorialShowcaseRow project={primaryFeatured} dark />
              )}

              {secondaryFeatured && (
                <EditorialShowcaseRow project={secondaryFeatured} reverse />
              )}

              {extraFeatured.length > 0 && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {extraFeatured.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-charcoal/15 bg-soft-gray p-8">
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

      <section className="border-t border-charcoal/15 bg-soft-gray py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Siap mulai membuat website?
            </h2>
            <p className="mt-4 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
              Konsultasikan kebutuhan website bisnis Anda untuk menentukan paket
              yang paling sesuai.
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
