export const site = {
  name: "VASSA Web Studio",
  tagline: "Website untuk bisnis yang ingin tumbuh",
  description:
    "VASSA Web Studio membuat website untuk UMKM dan perusahaan, dari landing page sampai company profile.",
  url: "https://www.vassa.web.id",
  whatsappNumber: "6289665972747",
  whatsappGreeting: "Halo VASSA, saya ingin konsultasi tentang website.",
  email: "",
  social: {
    instagram: "",
    linkedin: "",
  },
  availability: {
    isAvailable: true,
    label: "Menerima proyek baru",
  },
};

export function whatsappLink(message = site.whatsappGreeting): string {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
