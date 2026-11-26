export const site = {
  name: "VASSA Web Studio",
  tagline: "Website untuk bisnis yang ingin tumbuh",
  description:
    "VASSA Web Studio membuat website untuk UMKM dan perusahaan, dari landing page sampai company profile.",
  url: "https://TODO-isi-domain",
  whatsappNumber: "62TODO",
  whatsappGreeting: "Halo VASSA, saya ingin konsultasi tentang website.",
  email: "TODO@isi-email",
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
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
