import { site, whatsappLink } from "@/data/site";
import {
  getButtonClasses,
  type ButtonSize,
  type ButtonSurface,
  type ButtonVariant,
} from "./Button";

export interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  surface?: ButtonSurface;
  className?: string;
}

export function WhatsAppButton({
  label = "Konsultasi",
  message,
  variant = "primary",
  size = "md",
  surface = "light",
  className = "",
}: WhatsAppButtonProps) {
  const isWhatsappTodo =
    !site.whatsappNumber || site.whatsappNumber.includes("TODO");
  const classes = getButtonClasses(variant, size, className, surface);

  if (isWhatsappTodo) {
    // TODO: tautan WhatsApp akan aktif otomatis setelah nomor asli diisi di src/data/site.ts.
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="Nomor WhatsApp belum diisi (TODO)"
        className={classes}
      >
        {label}
      </button>
    );
  }

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {label}
    </a>
  );
}
