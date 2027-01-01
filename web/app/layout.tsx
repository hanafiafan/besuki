import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import AnalyticsScripts from "@/components/analytics/AnalyticsScripts";
import Announcement from "@/components/layout/Announcement";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import SmoothScroll from "@/components/ui/SmoothScroll";
import PageLoader from "@/components/ui/PageLoader";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import VisualPageRuntime from "@/components/visual-editor/VisualPageRuntime";
import { getCmsContent } from "@/lib/cms";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz", "wdth"], adjustFontFallback: false });

const siteBase = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id";

export const viewport: Viewport = {
  themeColor: "#0b1c48",
};

export async function generateMetadata(): Promise<Metadata> {
  const { analytics, seoGeo } = await getCmsContent();
  const otherVerification: Record<string, string> = {};
  if (analytics.bingSiteVerification) otherVerification["msvalidate.01"] = analytics.bingSiteVerification;
  if (analytics.metaDomainVerification) otherVerification["facebook-domain-verification"] = analytics.metaDomainVerification;

  return {
    metadataBase: new URL(siteBase),
    title: { default: seoGeo.defaultTitle || "Besuki | CV Besuki Jaya Hanuris Sejahtera", template: "%s | Besuki" },
    description: seoGeo.defaultDescription,
    keywords: seoGeo.primaryKeywords ? seoGeo.primaryKeywords.split(",").map((k) => k.trim()).filter(Boolean) : undefined,
    alternates: { canonical: "./" },
    twitter: { card: "summary_large_image" },
    openGraph: { type: "website", images: ["/img/og-image.jpg"], locale: "id_ID", siteName: "Besuki" },
    verification: {
      google: analytics.googleSiteVerification || undefined,
      other: Object.keys(otherVerification).length > 0 ? otherVerification : undefined,
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { site, analytics, pageLayouts } = await getCmsContent();
  const cmsPublicUrl = process.env.NEXT_PUBLIC_CMS_PUBLIC_URL || process.env.CMS_API_URL;

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: ["Besuki", "BJHS", site.legacyEntity],
    url: siteBase,
    logo: `${siteBase}/logo/05-horizontal-navy.svg`,
    foundingDate: String(site.founded),
    founder: { "@type": "Person", name: site.founder.replace(/^Bapak\s+/i, "") },
    email: site.email,
    telephone: site.phoneIntl,
    areaServed: { "@type": "Country", name: "Indonesia" },
    knowsAbout: [
      "Produksi Abon Sapi",
      "Produksi Abon Ayam",
      "Jasa Maklon Pangan Olahan (OEM & White Label)",
      "Standar CPPOB, BPOM RI MD, dan Halal BPJPH",
    ],
    identifier: [
      { "@type": "PropertyValue", name: "NIB", value: site.nibBjhs },
      { "@type": "PropertyValue", name: "Sertifikat Halal BPJPH", value: site.halalNumber },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phoneIntl,
        email: site.email,
        contactType: "sales",
        areaServed: "ID",
        availableLanguage: ["id"],
      },
    ],
    sameAs: [site.socials.instagram.url, site.socials.tiktok.url],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Besuki RT 02/RW 03, Desa Tanduk, Kecamatan Ampel",
      addressLocality: "Boyolali",
      addressRegion: "Jawa Tengah",
      postalCode: "57352",
      addressCountry: "ID",
    },
  };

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
        <PageLoader />
        <Suspense fallback={null}>
          <AnalyticsScripts config={analytics} cmsPublicUrl={cmsPublicUrl} />
        </Suspense>
        <Suspense fallback={null}>
          <SmoothScroll />
        </Suspense>
        <Suspense fallback={null}>
          <ScrollProgress />
        </Suspense>
        <Announcement />
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        <div className="flex w-full flex-col">
          <div id="ve-top-root" className="contents" suppressHydrationWarning />
          <main id="konten" className="flex flex-col">{children}</main>
          <div id="ve-bottom-root" className="contents" suppressHydrationWarning />
          <Footer />
        </div>
        <Suspense fallback={null}>
          <VisualPageRuntime pageLayouts={pageLayouts} cmsPublicUrl={cmsPublicUrl} />
        </Suspense>
        <Suspense fallback={null}>
          <FloatingWhatsApp />
        </Suspense>
      </body>
    </html>
  );
}
