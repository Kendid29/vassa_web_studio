"use client";

import { useState } from "react";
import { incidentalMaintenance, packages } from "@/data/pricing";
import { site, whatsappLink } from "@/data/site";
import { getButtonClasses } from "./Button";

const SERVICE_OPTIONS = [
  ...packages.map((pkg) => pkg.name),
  incidentalMaintenance.name,
  "Belum yakin / Konsultasi awal",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const isWhatsappTodo =
    !site.whatsappNumber || site.whatsappNumber.includes("TODO");

  function handleSendToWhatsapp() {
    // TODO: hubungkan formulir ini ke backend jika pengiriman email/database sudah tersedia.
    if (isWhatsappTodo) {
      return;
    }

    if (!name.trim() || !contact.trim() || !message.trim()) {
      setErrorMessage(
        "Mohon lengkapi nama, email atau nomor WhatsApp, dan pesan Anda terlebih dahulu."
      );
      return;
    }

    setErrorMessage("");
    const composedMessage = [
      `Halo VASSA, saya ${name.trim()}.`,
      `Kontak: ${contact.trim()}`,
      `Layanan yang diminati: ${service}`,
      `Pesan: ${message.trim()}`,
    ].join("\n");

    window.open(whatsappLink(composedMessage), "_blank", "noopener,noreferrer");
  }

  return (
    <div
      role="group"
      aria-labelledby="contact-form-heading"
      className="rounded-2xl border border-charcoal/20 bg-warm-white p-6 shadow-sm sm:p-8 lg:p-10"
    >
      <div className="border-b border-charcoal/15 pb-5">
        <h2
          id="contact-form-heading"
          className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl"
        >
          Kirim pesan konsultasi
        </h2>
        <p className="mt-2 font-dm-sans text-sm leading-relaxed text-charcoal sm:text-base">
          Isi ringkasan kebutuhan Anda. Pesan akan diteruskan ke WhatsApp dengan
          isi yang sudah tersusun.
        </p>
      </div>

      {/* TODO: formulir belum terhubung ke backend; pengiriman sementara diarahkan ke WhatsApp. */}
      <div className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-dm-sans text-sm font-medium text-charcoal"
            >
              Nama
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nama Anda"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-charcoal/60 bg-soft-gray/40 px-3.5 py-2.5 font-dm-sans text-base text-charcoal transition-colors duration-150 placeholder:text-charcoal/70 focus:border-charcoal focus:bg-warm-white"
            />
          </div>

          <div>
            <label
              htmlFor="contact-info"
              className="block font-dm-sans text-sm font-medium text-charcoal"
            >
              Email atau WhatsApp
            </label>
            <input
              id="contact-info"
              type="text"
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              placeholder="email@usahaanda.com atau 08xxxxxxxxxx"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-charcoal/60 bg-soft-gray/40 px-3.5 py-2.5 font-dm-sans text-base text-charcoal transition-colors duration-150 placeholder:text-charcoal/70 focus:border-charcoal focus:bg-warm-white"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block font-dm-sans text-sm font-medium text-charcoal"
          >
            Jenis layanan
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-charcoal/60 bg-soft-gray/40 px-3.5 py-2.5 font-dm-sans text-base text-charcoal transition-colors duration-150 focus:border-charcoal focus:bg-warm-white"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-dm-sans text-sm font-medium text-charcoal"
          >
            Pesan
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Ceritakan singkat jenis usaha dan website yang dibutuhkan..."
            className="mt-1.5 w-full rounded-lg border border-charcoal/60 bg-soft-gray/40 px-3.5 py-2.5 font-dm-sans text-base text-charcoal transition-colors duration-150 placeholder:text-charcoal/70 focus:border-charcoal focus:bg-warm-white"
          />
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-lg border border-charcoal bg-soft-gray px-4 py-3 font-dm-sans text-sm font-medium text-charcoal"
          >
            {errorMessage}
          </p>
        )}

        <div className="border-t border-charcoal/15 pt-5">
          <button
            type="button"
            disabled={isWhatsappTodo}
            aria-disabled={isWhatsappTodo}
            title={
              isWhatsappTodo ? "Nomor WhatsApp belum diisi (TODO)" : undefined
            }
            onClick={handleSendToWhatsapp}
            className={getButtonClasses("primary", "md", "w-full sm:w-auto")}
          >
            Kirim via WhatsApp
          </button>

          {isWhatsappTodo && (
            <p className="mt-3 font-dm-sans text-xs leading-relaxed text-charcoal">
              Tombol kirim ke WhatsApp akan aktif setelah nomor WhatsApp resmi
              studio diisi.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
