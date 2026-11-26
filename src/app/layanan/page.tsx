import type { Metadata } from "next";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { packages, pricingNotes } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Pilihan paket pembuatan website Starter, Bisnis, Pro / Custom, serta layanan perawatan bulanan dari VASSA Web Studio.",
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

export default function LayananPage() {
  const buildPackages = packages.filter((pkg) => pkg.id !== "perawatan");
  const maintenancePackage = packages.find((pkg) => pkg.id === "perawatan");

  return (
    <main id="main-content">
      <section className="border-b border-charcoal/15 bg-warm-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            Layanan
          </h1>
          <p className="mt-4 max-w-2xl font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
            Pilihan paket pembuatan website dan perawatan bulanan dengan ruang
            lingkup tertulis yang jelas sebelum pengerjaan dimulai.
          </p>
        </div>
      </section>

      <section className="bg-warm-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Paket pembuatan website
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {buildPackages.map((pkg) => (
              <ServiceCard
                key={pkg.id}
                pkg={pkg}
                showIntroPrice
                showLimits
              />
            ))}
          </div>

          {maintenancePackage && (
            <div className="mt-8">
              <ServiceCard
                pkg={maintenancePackage}
                showIntroPrice
                showLimits
                layout="wide"
              />
            </div>
          )}

          <div className="mt-10 rounded-xl border border-charcoal/20 bg-soft-gray p-6">
            <h3 className="font-sans text-base font-bold text-charcoal">
              Catatan penting
            </h3>
            <ul className="mt-3 space-y-2 font-dm-sans text-sm leading-relaxed text-charcoal">
              {pricingNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-charcoal"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-charcoal/15 bg-soft-gray py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Proses kerja
          </h2>
          <p className="mt-2 max-w-2xl font-dm-sans text-base leading-relaxed text-charcoal">
            Tahapan pengerjaan dari diskusi awal sampai website aktif di domain
            Anda.
          </p>

          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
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
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Belum yakin memilih paket yang mana?
            </h2>
            <p className="mt-2 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal">
              Diskusikan kebutuhan usaha Anda lewat WhatsApp agar kami bantu
              menentukan opsi yang tepat.
            </p>
          </div>
          <WhatsAppButton label="Konsultasi via WhatsApp" variant="primary" />
        </div>
      </section>
    </main>
  );
}
