import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { site } from "@/data/site";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/DMSans-Variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: "%s | VASSA",
  },
  description: site.description,
  verification: {
    google: "-6GNco40mTS0JbO1-i5MXhwOdYMCoQsE3p8zd491a08",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${dmSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-warm-white text-charcoal font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:border focus:border-charcoal focus:bg-vassa-yellow focus:px-4 focus:py-2 focus:font-dm-sans focus:text-sm focus:font-medium focus:text-charcoal"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
