"use client";

import { useState } from "react";
import { packages } from "@/data/pricing";
import { site, whatsappLink } from "@/data/site";
import { getButtonClasses } from "./Button";

const SERVICE_OPTIONS = [
  ...packages.map((pkg) => pkg.name),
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
      className="rounded-xl border border-charcoal/20 bg-soft-gray/60 p-6 sm:p-8"
    >
      <h2
        id="contact-form-heading"
        className="font-sans text-xl font-bold text-charcoal sm:text-2xl"
      >
        Kirim pesan konsultasi
      </h2>
      <p className="mt-2 font-dm-sans text-sm leading-relaxed text-charcoal">
        Isi ringkasan kebutuhan Anda. Pesan akan diteruskan ke WhatsApp dengan
        isi yang sudah tersusun.
      </p>

      {/* TODO: formulir belum terhubung ke backend; pengiriman sementara diarahkan ke WhatsApp. */}
      <div className="mt-6 space-y-5">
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
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-charcoal/70 bg-warm-white px-3.5 py-2.5 font-dm-sans text-base text-charcoal placeholder:text-charcoal/60"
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
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-charcoal/70 bg-warm-white px-3.5 py-2.5 font-dm-sans text-base text-charcoal placeholder:text-charcoal/60"
          />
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
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-charcoal/70 bg-warm-white px-3.5 py-2.5 font-dm-sans text-base text-charcoal"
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
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Ceritakan singkat jenis usaha dan website yang dibutuhkan..."
            className="mt-1.5 w-full rounded-lg border border-charcoal/70 bg-warm-white px-3.5 py-2.5 font-dm-sans text-base text-charcoal placeholder:text-charcoal/60"
          />
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-lg border border-charcoal bg-warm-white px-4 py-3 font-dm-sans text-sm font-medium text-charcoal"
          >
            {errorMessage}
          </p>
        )}

        <div className="pt-1">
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
            <p className="mt-2 font-dm-sans text-xs leading-relaxed text-charcoal">
              Tombol kirim ke WhatsApp akan aktif setelah nomor WhatsApp resmi
              studio diisi.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
