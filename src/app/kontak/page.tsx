import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi VASSA Web Studio untuk konsultasi pembuatan website UMKM dan perusahaan.",
};

const SOCIAL_LABELS: Record<keyof typeof site.social, string> = {
  instagram: "Instagram",
  linkedin: "LinkedIn",
};

export default function KontakPage() {
  const hasEmail =
    Boolean(site.email.trim()) && !site.email.includes("TODO");
  const hasWhatsapp =
    Boolean(site.whatsappNumber.trim()) &&
    !site.whatsappNumber.includes("TODO");

  const activeSocials = (
    Object.entries(site.social) as [keyof typeof site.social, string][]
  ).filter(([, url]) => url.trim().length > 0);

  return (
    <main id="main-content">
      <section className="border-b border-charcoal/15 bg-warm-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="font-sans text-4xl font-bold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.5rem]">
              Kontak
            </h1>
          </div>
          <p className="font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg lg:col-span-6">
            Sampaikan kebutuhan website Anda melalui formulir atau kanal kontak
            yang tersedia.
          </p>
        </div>
      </section>

      <section className="bg-soft-gray py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-10">
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-charcoal bg-charcoal p-6 text-warm-white sm:p-8 [&_a:focus-visible]:outline-vassa-yellow [&_button:focus-visible]:outline-vassa-yellow">
              <h2 className="font-sans text-2xl font-bold tracking-tight text-warm-white sm:text-3xl">
                Informasi kontak
              </h2>

              <dl className="mt-6 divide-y divide-warm-white/15 border-y border-warm-white/15 font-dm-sans text-sm sm:text-base">
                {hasEmail && (
                  <div className="py-4">
                    <dt className="text-xs font-medium text-soft-gray">
                      Email
                    </dt>
                    <dd className="mt-1.5 font-medium text-warm-white">
                      <a
                        href={`mailto:${site.email}`}
                        className="inline-flex min-h-[44px] items-center underline decoration-vassa-yellow decoration-2 underline-offset-4 hover:text-vassa-yellow"
                      >
                        {site.email}
                      </a>
                    </dd>
                  </div>
                )}

                {hasWhatsapp && (
                  <div className="py-4">
                    <dt className="text-xs font-medium text-soft-gray">
                      WhatsApp
                    </dt>
                    <dd className="mt-1.5 font-medium text-warm-white">
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center underline decoration-vassa-yellow decoration-2 underline-offset-4 hover:text-vassa-yellow"
                      >
                        {site.whatsappNumber}
                      </a>
                    </dd>
                  </div>
                )}

                <div className="py-4">
                  <dt className="text-xs font-medium text-soft-gray">Status</dt>
                  <dd className="mt-1.5 flex items-center gap-2.5 font-medium text-warm-white">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        site.availability.isAvailable
                          ? "bg-vassa-yellow"
                          : "bg-soft-gray/40"
                      }`}
                    />
                    <span>{site.availability.label}</span>
                  </dd>
                </div>
              </dl>

              {activeSocials.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-sans text-sm font-semibold text-warm-white">
                    Media sosial
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {activeSocials.map(([key, url]) => (
                      <li key={key}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center rounded-lg border border-warm-white/30 px-3.5 font-dm-sans text-sm font-medium text-warm-white transition-colors duration-150 hover:border-vassa-yellow hover:text-vassa-yellow"
                        >
                          {SOCIAL_LABELS[key]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <WhatsAppButton
                  label="Konsultasi via WhatsApp"
                  variant="primary"
                  surface="dark"
                  className="w-full"
                />
              </div>
            </div>
          </aside>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
