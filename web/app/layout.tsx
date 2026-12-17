import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Announcement from "@/components/layout/Announcement";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz", "wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3100"),
  title: { default: "Besuki | CV Besuki Jaya Hanuris Sejahtera", template: "%s | Besuki" },
  description: "Produsen abon dan dendeng dari Dukuh Besuki, Ampel, Boyolali, untuk merek sendiri dan mitra maklon.",
  openGraph: { images: ["/img/og-image.jpg"], locale: "id_ID", siteName: "Besuki" },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CV Besuki Jaya Hanuris Sejahtera",
  alternateName: ["Besuki", "BJHS"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dukuh Besuki, Kecamatan Ampel",
    addressLocality: "Boyolali",
    addressRegion: "Jawa Tengah",
    postalCode: "57352",
    addressCountry: "ID",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${bricolage.variable} antialiased`}>
      <body className="font-sans">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-amber focus:px-5 focus:py-2.5 focus:font-bold focus:text-navy-deep"
        >
          Lompat ke konten
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd).replace(/</g, "\\u003c") }} />
        <Announcement />
        <Header />
        {/* Tumpukan panel: main memakai display:contents agar panel dan footer berbagi jarak yang sama. */}
        <div className="mx-auto flex max-w-[1664px] flex-col gap-4 px-4 pb-8 pt-4 md:gap-8 md:px-8 lg:px-12">
          <main id="konten" className="contents">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
