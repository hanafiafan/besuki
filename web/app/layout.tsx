import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Announcement from "@/components/layout/Announcement";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import SmoothScroll from "@/components/ui/SmoothScroll";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz", "wdth"], adjustFontFallback: false }); // Huruf cadangannya diatur di globals.css.

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id"),
  title: { default: "Besuki | CV Besuki Jaya Hanuris Sejahtera", template: "%s | Besuki" },
  description: "Produsen abon sapi dan abon ayam sejak 1984 dari Besuki, Ampel, Boyolali. Bersertifikat BPOM RI MD, Halal BPJPH, & CPPOB untuk merek sendiri dan mitra maklon (OEM & White Label).",
  // Relatif terhadap alamat tiap halaman, jadi setiap halaman menunjuk ke dirinya sendiri.
  alternates: { canonical: "./" },
  twitter: { card: "summary_large_image" },
  openGraph: { type: "website", images: ["/img/og-image.jpg"], locale: "id_ID", siteName: "Besuki" },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CV Besuki Jaya Hanuris Sejahtera",
  alternateName: ["Besuki", "BJHS", "CV Besuki Jaya Abadi"],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id",
  logo: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id"}/logo/05-horizontal-navy.svg`,
  foundingDate: "1984",
  founder: { "@type": "Person", name: "Winoto" },
  email: "besukijayahanuris@gmail.com",
  telephone: "+62-851-2466-9498",
  sameAs: ["https://instagram.com/abonbesukijaya.id", "https://tiktok.com/@abonbesukijaya"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Besuki RT 02/RW 03, Desa Tanduk, Kecamatan Ampel",
    addressLocality: "Boyolali",
    addressRegion: "Jawa Tengah",
    postalCode: "57352",
    addressCountry: "ID",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${bricolage.variable} bertahap antialiased`}>
      <body className="font-sans">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-amber focus:px-5 focus:py-2.5 focus:font-bold focus:text-navy-deep"
        >
          Lompat ke konten
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd).replace(/</g, "\\u003c") }} />
        <SmoothScroll />
        <ScrollProgress />
        <Announcement />
        <Header />
        {/* Tumpukan panel penuh tanpa margin/border putih di sekeliling halaman. */}
        <div className="flex w-full flex-col">
          <main id="konten" className="contents">{children}</main>
          <Footer />
        </div>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
