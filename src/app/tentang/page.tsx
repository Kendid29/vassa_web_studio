import type { Metadata } from "next";
import Image from "next/image";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TeamCard } from "@/components/TeamCard";
import { TeamReveal } from "@/components/TeamReveal";
import { studioStory, teamIntro } from "@/data/about";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Mengenal VASSA Web Studio dan pendekatan kerja dalam membangun website untuk UMKM dan perusahaan.",
};

const WORK_APPROACHES = [
  {
    number: "01",
    title: "Komunikasi rutin",
    description:
      "Setiap perkembangan pengerjaan disampaikan secara berkala melalui kanal komunikasi yang disepakati sejak awal proyek.",
  },
  {
    number: "02",
    title: "Batas ruang lingkup tertulis",
    description:
      "Daftar halaman, fitur, batas revisi, dan ketentuan lainnya dicatat secara tertulis sebelum pengerjaan dimulai agar semua pihak memiliki acuan yang sama.",
  },
  {
    number: "03",
    title: "Jadwal yang jujur",
    description:
      "Perkiraan waktu pengerjaan disusun berdasarkan ruang lingkup nyata tanpa janji tenggat yang berlebihan.",
  },
] as const;

export default function TentangPage() {
  return (
    <main id="main-content">
      <section className="border-b border-charcoal/15 bg-warm-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="font-sans text-4xl font-bold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.5rem]">
              Tentang VASSA
            </h1>
          </div>
          <p className="font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg lg:col-span-6">
            Studio pembuatan website untuk UMKM dan perusahaan dengan proses
            kerja yang rapi, jujur, dan terukur.
          </p>
        </div>
      </section>

      <section className="bg-warm-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">

            <h2 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              {studioStory.heading}
            </h2>

            <div className="mt-6 rounded-2xl border border-charcoal/20 bg-soft-gray p-6 sm:p-8">
              <div className="border-b border-charcoal/15 pb-4">
                <p className="font-sans text-xl font-bold text-charcoal">
                  {studioStory.name}
                </p>
                <p className="mt-1 font-dm-sans text-sm font-medium text-charcoal">
                  {studioStory.tagline}
                </p>
              </div>

              <div className="mt-4 space-y-4 font-dm-sans text-base leading-relaxed text-charcoal">
                {studioStory.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
            <div className="group relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-charcoal/20 bg-soft-gray">
              <Image
                src="/projects/portofolio-pribadi.png"
                alt="Contoh tampilan website yang dibangun oleh VASSA Web Studio"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
              />
            </div>
            <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-charcoal/20 bg-soft-gray">
              <Image
                src="/projects/senja-coffee.png"
                alt="Contoh desain landing page oleh VASSA Web Studio"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
              />
            </div>
            <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-charcoal/20 bg-soft-gray">
              <Image
                src="/projects/la-nadiya-website.png"
                alt="Contoh desain website pemesanan oleh VASSA Web Studio"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section
        id="our-team"
        aria-labelledby="our-team-heading"
        className="border-t border-charcoal/15 bg-soft-gray py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">

          {/* Section Heading */}
          <TeamReveal className="max-w-2xl">
            <p className="font-dm-sans text-xs font-bold uppercase tracking-[0.2em] text-charcoal/70">
              {teamIntro.label}
            </p>

            <h2
              id="our-team-heading"
              className="mt-3 font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl"
            >
              {teamIntro.heading}
            </h2>

            <p className="mt-4 font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
              {teamIntro.description}
            </p>
          </TeamReveal>

          {/* Team Members */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {teamMembers.map((member, index) => (
              <TeamReveal key={member.id} delay={index * 140}>
                <TeamCard member={member} />
              </TeamReveal>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-charcoal py-16 text-warm-white sm:py-24 [&_a:focus-visible]:outline-vassa-yellow [&_button:focus-visible]:outline-vassa-yellow">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-warm-white sm:text-4xl">
              Pendekatan kerja
            </h2>
            <p className="mt-3 font-dm-sans text-base leading-relaxed text-soft-gray">
              Prinsip kerja yang menjadi pegangan dalam setiap proyek website.
            </p>
          </div>

          <ol className="divide-y divide-warm-white/15 border-y border-warm-white/15 lg:col-span-8">
            {WORK_APPROACHES.map((item) => (
              <li
                key={item.number}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-3 sm:col-span-5">
                  <span className="inline-block shrink-0 rounded bg-vassa-yellow px-2 py-0.5 font-dm-sans text-xs font-bold text-charcoal">
                    {item.number}
                  </span>
                  <h3 className="font-sans text-lg font-bold text-warm-white">
                    {item.title}
                  </h3>
                </div>
                <p className="font-dm-sans text-sm leading-relaxed text-soft-gray sm:col-span-7 sm:text-base">
                  {item.description}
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
              Ingin berdiskusi mengenai proyek Anda?
            </h2>
            <p className="mt-4 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
              Sampaikan kebutuhan website usaha Anda melalui WhatsApp untuk
              konsultasi awal.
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
