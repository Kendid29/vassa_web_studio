import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { WhatsAppButton } from "./WhatsAppButton";

const FOOTER_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Tentang", href: "/tentang" },
  { label: "Kontak", href: "/kontak" },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hasEmail =
    Boolean(site.email.trim()) && !site.email.includes("TODO");
  const hasWhatsapp =
    Boolean(site.whatsappNumber.trim()) &&
    !site.whatsappNumber.includes("TODO");

  return (
    <footer className="bg-charcoal text-warm-white [&_a:focus-visible]:outline-vassa-yellow [&_button:focus-visible]:outline-vassa-yellow">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="Beranda VASSA Web Studio"
              className="inline-flex min-h-[44px] items-center"
            >
              <Image
                src="/logo-light.png"
                alt="VASSA Web Studio"
                width={378}
                height={249}
                className="h-14 w-auto"
              />
            </Link>
            <p className="mt-3 max-w-sm font-dm-sans text-sm leading-relaxed text-soft-gray">
              {site.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-warm-white">
              Halaman
            </h2>
            <ul className="mt-3 flex flex-col gap-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center font-dm-sans text-sm text-soft-gray transition-colors duration-150 hover:text-vassa-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-sm font-semibold text-warm-white">
              Kontak
            </h2>
            <dl className="mt-3 space-y-2 font-dm-sans text-sm text-soft-gray">
              {hasEmail && (
                <div>
                  <dt className="inline font-medium text-warm-white">
                    Email:{" "}
                  </dt>
                  <dd className="inline">{site.email}</dd>
                </div>
              )}
              {hasWhatsapp && (
                <div>
                  <dt className="inline font-medium text-warm-white">
                    WhatsApp:{" "}
                  </dt>
                  <dd className="inline">{site.whatsappNumber}</dd>
                </div>
              )}
            </dl>
            <div className="mt-5">
              <WhatsAppButton
                label="Konsultasi via WhatsApp"
                variant="primary"
                size="sm"
                surface="dark"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-warm-white/15 pt-6 font-dm-sans text-xs text-soft-gray">
          <p>
            &copy; {currentYear} {site.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}
