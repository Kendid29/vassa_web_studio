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
  const isEmailTodo = !site.email || site.email.includes("TODO");
  const isWhatsappTodo =
    !site.whatsappNumber || site.whatsappNumber.includes("TODO");

  const activeSocials = (
    Object.entries(site.social) as [keyof typeof site.social, string][]
  ).filter(([, url]) => url.trim().length > 0);

  return (
    <main id="main-content">
      <section className="border-b border-charcoal/15 bg-warm-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            Kontak
          </h1>
          <p className="mt-4 max-w-2xl font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
            Sampaikan kebutuhan website Anda melalui formulir atau kanal kontak
            yang tersedia.
          </p>
        </div>
      </section>

      <section className="bg-warm-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-charcoal/20 bg-warm-white p-6 sm:p-8">
              <h2 className="font-sans text-xl font-bold text-charcoal sm:text-2xl">
                Informasi kontak
              </h2>

              <dl className="mt-6 space-y-5 font-dm-sans text-sm sm:text-base">
                <div className="border-b border-charcoal/15 pb-4">
                  <dt className="font-semibold text-charcoal">Email</dt>
                  <dd className="mt-1 text-charcoal">
                    {isEmailTodo ? (
                      "Akan segera tersedia"
                    ) : (
                      <a
                        href={`mailto:${site.email}`}
                        className="inline-flex min-h-[44px] items-center underline decoration-vassa-yellow decoration-2 underline-offset-4 hover:bg-soft-gray"
                      >
                        {site.email}
                      </a>
                    )}
                  </dd>
                </div>

                <div className="border-b border-charcoal/15 pb-4">
                  <dt className="font-semibold text-charcoal">WhatsApp</dt>
                  <dd className="mt-1 text-charcoal">
                    {isWhatsappTodo ? (
                      "Akan segera tersedia"
                    ) : (
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center underline decoration-vassa-yellow decoration-2 underline-offset-4 hover:bg-soft-gray"
                      >
                        {site.whatsappNumber}
                      </a>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="font-semibold text-charcoal">Status</dt>
                  <dd className="mt-1.5 flex items-center gap-2 text-charcoal">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        site.availability.isAvailable
                          ? "bg-vassa-yellow ring-1 ring-charcoal"
                          : "bg-soft-gray"
                      }`}
                    />
                    <span>{site.availability.label}</span>
                  </dd>
                </div>
              </dl>

              {activeSocials.length > 0 && (
                <div className="mt-6 border-t border-charcoal/15 pt-5">
                  <h3 className="font-sans text-sm font-semibold text-charcoal">
                    Media sosial
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-3">
                    {activeSocials.map(([key, url]) => (
                      <li key={key}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center rounded-lg border border-charcoal/30 px-3 font-dm-sans text-sm font-medium text-charcoal hover:bg-soft-gray"
                        >
                          {SOCIAL_LABELS[key]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 border-t border-charcoal/15 pt-6">
                <WhatsAppButton
                  label="Konsultasi via WhatsApp"
                  variant="primary"
                  className="w-full"
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
