import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/data/site";
import "./globals.css";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta.woff2",
  variable: "--font-plus-jakarta",
  weight: "400 800",
  display: "swap",
});

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant.woff2", weight: "500 700", style: "normal" },
    { path: "./fonts/cormorant-italic.woff2", weight: "500 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "NCC Global Events",
    "Event Planning Egypt",
    "Corporate Event Management Cairo",
    "Wedding Planning Egypt",
    "Conference Organizer Cairo",
    "Sports Event Management Alexandria",
    "Event Production Egypt",
  ],
  openGraph: {
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.name,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
