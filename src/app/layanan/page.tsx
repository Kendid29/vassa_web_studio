import type { Metadata } from "next";
import Image from "next/image";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  basicFeatureLimits,
  domainHostingPolicy,
  formatRupiah,
  incidentalMaintenance,
  packages,
  workTerms,
  type Package,
} from "@/data/pricing";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Pilihan paket pembuatan website Starter, Bisnis, Custom Website, serta layanan perawatan website dari VASSA Web Studio.",
};

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Konsultasi",
    description:
      "Anda menyampaikan tujuan website, target pengunjung, dan referensi tampilan agar kami dapat merekomendasikan paket yang paling sesuai.",
  },
  {
    number: "02",
    title: "Perencanaan",
    description:
      "Kami menyusun daftar halaman, ruang lingkup pekerjaan, batas revisi, dan jadwal pembayaran secara tertulis sebelum pengerjaan dimulai.",
  },
  {
    number: "03",
    title: "Pengembangan",
    description:
      "Website dibangun mengikuti struktur yang telah disepakati dengan tata letak responsif untuk perangkat desktop maupun ponsel.",
  },
  {
    number: "04",
    title: "Review",
    description:
      "Anda memeriksa hasil pengembangan melalui tautan pratinjau dan menyampaikan catatan penyesuaian sesuai ruang lingkup paket.",
  },
  {
    number: "05",
    title: "Peluncuran",
    description:
      "Website dipublikasikan ke domain dan hosting Anda setelah seluruh bagian yang disepakati selesai ditinjau dan disetujui.",
  },
] as const;

function PackagePrice({
  pkg,
  dark = false,
}: {
  pkg: Package;
  dark?: boolean;
}) {
  const periodSuffix = pkg.period === "per bulan" ? "/bulan" : "";

  return (
    <div>
      {pkg.priceNote && (
        <p
          className={`font-dm-sans text-xs font-medium ${
            dark ? "text-soft-gray" : "text-charcoal"
          }`}
        >
          {pkg.priceNote}
        </p>
      )}
      <p
        className={`mt-0.5 font-sans text-3xl font-bold tracking-tight ${
          dark ? "text-vassa-yellow" : "text-charcoal"
        }`}
      >
        {formatRupiah(pkg.normalPrice)}
        {periodSuffix && (
          <span
            className={`font-dm-sans text-sm font-normal ${
              dark ? "text-soft-gray" : "text-charcoal"
            }`}
          >
            {periodSuffix}
          </span>
        )}
      </p>
      {pkg.estimatedDuration && (
        <p
          className={`mt-2 font-dm-sans text-xs font-medium ${
            dark ? "text-soft-gray" : "text-charcoal"
          }`}
        >
          Estimasi pengerjaan: {pkg.estimatedDuration}
        </p>
      )}
    </div>
  );
}

export default function LayananPage() {
  const buildPackages = packages.filter((pkg) => pkg.id !== "perawatan");
  const maintenancePackage = packages.find((pkg) => pkg.id === "perawatan");

  return (
    <main id="main-content">
      <section className="border-b border-charcoal/15 bg-warm-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="font-sans text-4xl font-bold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.5rem]">
              Layanan
            </h1>
            <p className="mt-4 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
              Pilihan paket pembuatan website dan perawatan bulanan dengan ruang
              lingkup tertulis yang jelas sebelum pengerjaan dimulai.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
            <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-charcoal/20 bg-soft-gray">
              <Image
                src="/projects/senja-coffee.png"
                alt="Contoh tampilan landing page yang dibuat oleh VASSA Web Studio"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
              />
            </div>
            <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-charcoal/20 bg-soft-gray">
              <Image
                src="/projects/msi-dashboard-analytics.png"
                alt="Contoh tampilan web aplikasi analitik yang dikembangkan oleh VASSA Web Studio"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-warm-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-b border-charcoal/15 pb-6">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Paket pembuatan website
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
            {buildPackages.map((pkg, index) => {
              const isRecommended = Boolean(pkg.recommended);
              const isThirdOnTablet = index === 2;

              const cardClasses = isRecommended
                ? "border-2 border-charcoal bg-charcoal text-warm-white shadow-sm"
                : pkg.id === "custom"
                  ? "border border-charcoal/20 bg-soft-gray/70 text-charcoal"
                  : "border border-charcoal/20 bg-warm-white text-charcoal";

              const limitsBoxClasses = isRecommended
                ? "border border-warm-white/25 bg-charcoal text-soft-gray"
                : pkg.id === "custom"
                  ? "border border-charcoal/15 bg-warm-white text-charcoal"
                  : "border border-charcoal/15 bg-soft-gray/70 text-charcoal";

              return (
                <article
                  key={pkg.id}
                  className={`flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8 ${cardClasses} ${
                    isThirdOnTablet ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3
                        className={`font-sans text-2xl font-bold ${
                          isRecommended ? "text-warm-white" : "text-charcoal"
                        }`}
                      >
                        {pkg.name}
                      </h3>
                      {isRecommended && (
                        <span className="shrink-0 rounded-md border border-charcoal bg-vassa-yellow px-2.5 py-1 font-dm-sans text-xs font-semibold text-charcoal">
                          Rekomendasi
                        </span>
                      )}
                    </div>

                    <div
                      className={`mt-5 border-b pb-5 ${
                        isRecommended
                          ? "border-warm-white/20"
                          : "border-charcoal/15"
                      }`}
                    >
                      <PackagePrice pkg={pkg} dark={isRecommended} />
                    </div>

                    <p
                      className={`mt-5 font-dm-sans text-sm leading-relaxed ${
                        isRecommended ? "text-soft-gray" : "text-charcoal"
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <ul
                      className={`mt-5 space-y-3 font-dm-sans text-sm leading-relaxed ${
                        isRecommended ? "text-soft-gray" : "text-charcoal"
                      }`}
                    >
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 ${
                              isRecommended ? "bg-vassa-yellow" : "bg-charcoal"
                            }`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {pkg.limits.length > 0 && (
                    <div className={`mt-8 rounded-xl p-4 ${limitsBoxClasses}`}>
                      <p
                        className={`font-dm-sans text-xs font-semibold ${
                          isRecommended ? "text-warm-white" : "text-charcoal"
                        }`}
                      >
                        Catatan
                      </p>
                      <ul className="mt-2 space-y-1.5 font-dm-sans text-xs leading-relaxed">
                        {pkg.limits.map((limit) => (
                          <li key={limit} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-1 w-1 shrink-0 ${
                                isRecommended
                                  ? "bg-vassa-yellow"
                                  : "bg-charcoal"
                              }`}
                            />
                            <span>{limit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-14 border-t border-charcoal/15 pt-12">
            <div className="rounded-2xl border border-charcoal/20 bg-soft-gray/60 p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <h3 className="font-sans text-2xl font-bold text-charcoal">
                    Domain dan Hosting
                  </h3>
                  <p className="mt-3 font-dm-sans text-sm leading-relaxed text-charcoal sm:text-base">
                    {domainHostingPolicy.summary}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className="font-dm-sans text-xs font-semibold text-charcoal">
                    Rincian
                  </p>
                  <ul className="mt-3 space-y-2.5 font-dm-sans text-sm leading-relaxed text-charcoal">
                    {domainHostingPolicy.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-charcoal"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-charcoal/20 bg-warm-white p-6 sm:p-8">
                <h3 className="font-sans text-xl font-bold text-charcoal">
                  Fitur Dasar dan Batasan
                </h3>
                <ul className="mt-4 space-y-2.5 font-dm-sans text-sm leading-relaxed text-charcoal">
                  {basicFeatureLimits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-charcoal"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-charcoal/20 bg-warm-white p-6 sm:p-8">
                <h3 className="font-sans text-xl font-bold text-charcoal">
                  Ketentuan Pengerjaan
                </h3>
                <ul className="mt-4 space-y-2.5 font-dm-sans text-sm leading-relaxed text-charcoal">
                  {workTerms.map((term) => (
                    <li key={term} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-charcoal"
                      />
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-charcoal/15 pt-12">
            <h3 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Perawatan Website (Opsional)
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              {maintenancePackage && (
                <article className="flex flex-col justify-between rounded-2xl border border-charcoal/25 bg-soft-gray/70 p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="border-b border-charcoal/15 pb-5">
                      <h4 className="font-sans text-2xl font-bold text-charcoal">
                        {maintenancePackage.name}
                      </h4>
                      <div className="mt-3">
                        <PackagePrice pkg={maintenancePackage} />
                      </div>
                      <p className="mt-3 font-dm-sans text-sm leading-relaxed text-charcoal">
                        {maintenancePackage.description}
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <p className="font-dm-sans text-xs font-semibold text-charcoal">
                          Termasuk
                        </p>
                        <ul className="mt-3 space-y-2 font-dm-sans text-sm leading-relaxed text-charcoal">
                          {maintenancePackage.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-charcoal"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-dm-sans text-xs font-semibold text-charcoal">
                          Tidak termasuk
                        </p>
                        <ul className="mt-3 space-y-2 font-dm-sans text-sm leading-relaxed text-charcoal">
                          {maintenancePackage.limits.map((limit) => (
                            <li key={limit} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-charcoal"
                              />
                              <span>{limit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {maintenancePackage.notes &&
                    maintenancePackage.notes.length > 0 && (
                      <div className="mt-6 space-y-2 rounded-xl border border-charcoal/15 bg-warm-white p-4 font-dm-sans text-xs leading-relaxed text-charcoal">
                        {maintenancePackage.notes.map((note) => (
                          <p key={note}>{note}</p>
                        ))}
                      </div>
                    )}
                </article>
              )}

              <article className="flex flex-col justify-between rounded-2xl border border-charcoal/20 bg-warm-white p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="border-b border-charcoal/15 pb-5">
                    <h4 className="font-sans text-2xl font-bold text-charcoal">
                      {incidentalMaintenance.name}
                    </h4>
                    <div className="mt-3">
                      <p className="font-dm-sans text-xs font-medium text-charcoal">
                        {incidentalMaintenance.priceNote}
                      </p>
                      <p className="mt-0.5 font-sans text-3xl font-bold tracking-tight text-charcoal">
                        {formatRupiah(incidentalMaintenance.normalPrice)}
                        <span className="ml-1.5 font-dm-sans text-sm font-normal text-charcoal">
                          {incidentalMaintenance.unitNote}
                        </span>
                      </p>
                    </div>
                    <p className="mt-3 font-dm-sans text-sm leading-relaxed text-charcoal">
                      {incidentalMaintenance.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="font-dm-sans text-xs font-semibold text-charcoal">
                      Ketentuan
                    </p>
                    <ul className="mt-3 space-y-2.5 font-dm-sans text-sm leading-relaxed text-charcoal">
                      {incidentalMaintenance.terms.map((term) => (
                        <li key={term} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-charcoal"
                          />
                          <span>{term}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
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
                Tahapan pengerjaan dari diskusi awal sampai website aktif di
                domain Anda.
              </p>
            </div>

            <div className="hidden overflow-hidden rounded-xl border border-warm-white/20 lg:block">
              <Image
                src="/projects/la-nadiya-admin.png"
                alt="Pratinjau antarmuka sistem yang dikerjakan"
                width={1024}
                height={529}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <ol className="divide-y divide-warm-white/15 border-y border-warm-white/15 lg:col-span-8">
            {PROCESS_STEPS.map((step) => (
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

      <section className="border-t border-charcoal/15 bg-soft-gray py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Belum yakin memilih paket yang mana?
            </h2>
            <p className="mt-4 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
              Diskusikan kebutuhan usaha Anda lewat WhatsApp agar kami bantu
              menentukan opsi yang tepat.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                label="Konsultasi via WhatsApp"
                variant="primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 items-start gap-3 sm:gap-4 lg:col-span-6">
            <div className="pt-4 sm:pt-8">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-charcoal/20 bg-warm-white">
                <Image
                  src="/projects/inventaris-sekolah.png"
                  alt="Pratinjau Inventaris Sekolah"
                  fill
                  sizes="(max-width: 1024px) 33vw, 16vw"
                  className="object-cover object-left-top"
                />
              </div>
            </div>

            <div className="pt-8 sm:pt-14">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-charcoal/20 bg-warm-white">
                <Image
                  src="/projects/portofolio-pribadi.png"
                  alt="Pratinjau Portofolio Pribadi"
                  fill
                  sizes="(max-width: 1024px) 33vw, 16vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-charcoal/20 bg-warm-white">
                <Image
                  src="/projects/senja-coffee.png"
                  alt="Pratinjau Senja Coffee: Landing Page"
                  fill
                  sizes="(max-width: 1024px) 33vw, 16vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
