import type { Metadata } from "next";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Mengenal VASSA Web Studio dan pendekatan kerja dalam membangun website untuk UMKM dan perusahaan.",
};

const WORK_APPROACHES = [
  {
    title: "Komunikasi rutin",
    description:
      "Setiap perkembangan pengerjaan disampaikan secara berkala melalui kanal komunikasi yang disepakati sejak awal proyek.",
  },
  {
    title: "Batas ruang lingkup tertulis",
    description:
      "Daftar halaman, fitur, batas revisi, dan ketentuan lainnya dicatat secara tertulis sebelum pengerjaan dimulai agar semua pihak memiliki acuan yang sama.",
  },
  {
    title: "Jadwal yang jujur",
    description:
      "Perkiraan waktu pengerjaan disusun berdasarkan ruang lingkup nyata tanpa janji tenggat yang berlebihan.",
  },
] as const;

export default function TentangPage() {
  return (
    <main id="main-content">
      <section className="border-b border-charcoal/15 bg-warm-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            Tentang VASSA
          </h1>
          <p className="mt-4 max-w-2xl font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
            Studio pembuatan website untuk UMKM dan perusahaan dengan proses
            kerja yang rapi, jujur, dan terukur.
          </p>
        </div>
      </section>

      <section className="bg-warm-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Cerita singkat
          </h2>
          {/* TODO: isi nama lengkap, cerita singkat, dan foto pemilik ketika sudah tersedia. */}
          <div className="mt-6 max-w-3xl rounded-xl border border-charcoal/20 bg-soft-gray p-6 sm:p-8">
            <p className="font-dm-sans text-base leading-relaxed text-charcoal">
              TODO: cerita singkat dan profil pemilik VASSA Web Studio akan
              ditambahkan di bagian ini setelah materi resmi tersedia.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-charcoal/15 bg-soft-gray py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Pendekatan kerja
          </h2>
          <p className="mt-2 max-w-2xl font-dm-sans text-base leading-relaxed text-charcoal">
            Prinsip kerja yang menjadi pegangan dalam setiap proyek website.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORK_APPROACHES.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-charcoal/15 bg-warm-white p-6"
              >
                <h3 className="font-sans text-lg font-bold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 font-dm-sans text-sm leading-relaxed text-charcoal sm:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-warm-white py-14 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Ingin berdiskusi mengenai proyek Anda?
            </h2>
            <p className="mt-2 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal">
              Sampaikan kebutuhan website usaha Anda melalui WhatsApp untuk
              konsultasi awal.
            </p>
          </div>
          <WhatsAppButton label="Konsultasi via WhatsApp" variant="primary" />
        </div>
      </section>
    </main>
  );
}
