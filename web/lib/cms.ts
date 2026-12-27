import { cacheLife, cacheTag } from "next/cache";
import {
  articles as staticArticles,
  brandLines as staticBrandLines,
  certifications as staticCertifications,
  faqs as staticFaqs,
  gallery as staticGallery,
  generalFaqs as staticGeneralFaqs,
  jobs as staticJobs,
  maklonTerms as staticMaklonTerms,
  missions as staticMissions,
  productList as staticProducts,
  site as staticSite,
  vision as staticVision,
  type Job,
} from "@/lib/data";

export type AnalyticsConfig = {
  enabled: boolean;
  gtmId: string;
  ga4Id: string;
  metaPixelId: string;
  metaDomainVerification: string;
  tiktokPixelId: string;
  clarityId: string;
  googleSiteVerification: string;
  bingSiteVerification: string;
  trackWhatsAppClicks: boolean;
  trackFormSubmits: boolean;
};

export type SeoGeoConfig = {
  defaultTitle: string;
  defaultDescription: string;
  primaryKeywords: string;
  allowAiCrawlers: boolean;
  aiSummaryFacts: string;
  moqEstimate: string;
  productionLeadTime: string;
  monthlyCapacity: string;
};

export type ElementOverride = {
  text?: string;
  href?: string;
  src?: string;
  alt?: string;
  color?: string;
  bgColor?: string;
  fontSize?: string;
  textAlign?: "left" | "center" | "right";
  hidden?: boolean;
};

export type CustomBlock = {
  id: string;
  type: "hero" | "split" | "cards" | "stats" | "cta" | "faq" | "banner";
  position: string;
  bg: "cream" | "mist" | "white" | "cobalt" | "navy" | "amber" | "brown";
  badge?: string;
  title: string;
  subtitle?: string;
  image?: string;
  buttonLabel?: string;
  buttonHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  items?: { title: string; text: string; badge?: string }[];
};

export type PageCustomization = {
  elements: Record<string, ElementOverride>;
  sectionOrder?: string[];
  hiddenSections?: string[];
  customBlocks: CustomBlock[];
};

export type PageLayoutMap = Record<
  string,
  { title: string; isCustom: boolean; status: string; data: PageCustomization }
>;

export type CmsContent = {
  site: typeof staticSite;
  vision: string;
  missions: string[];
  certifications: typeof staticCertifications;
  maklonTerms: typeof staticMaklonTerms;
  productList: typeof staticProducts;
  brandLines: typeof staticBrandLines;
  articles: typeof staticArticles;
  gallery: { src: string; alt: string }[];
  generalFaqs: typeof staticGeneralFaqs;
  faqs: typeof staticFaqs;
  jobs: Job[];
  analytics: AnalyticsConfig;
  seoGeo: SeoGeoConfig;
  pageLayouts: PageLayoutMap;
};

const defaultAnalytics: AnalyticsConfig = {
  enabled: true,
  gtmId: "",
  ga4Id: "",
  metaPixelId: "",
  metaDomainVerification: "",
  tiktokPixelId: "",
  clarityId: "",
  googleSiteVerification: "",
  bingSiteVerification: "",
  trackWhatsAppClicks: true,
  trackFormSubmits: true,
};

const defaultSeoGeo: SeoGeoConfig = {
  defaultTitle: "Besuki | Produsen Abon Sapi, Abon Ayam & Jasa Maklon Sejak 1984",
  defaultDescription:
    "Produsen abon sapi & abon ayam sejak 1984 di Boyolali. Bersertifikat BPOM RI MD, Halal BPJPH & CPPOB. Melayani ritel, grosir, dan maklon (OEM/White Label).",
  primaryKeywords: "pabrik abon boyolali, jasa maklon abon sapi, maklon abon ayam bpom halal, produsen abon sejak 1984, oem abon jawa tengah",
  allowAiCrawlers: true,
  aiSummaryFacts:
    "CV Besuki Jaya Hanuris Sejahtera (BJHS) adalah produsen manufaktur abon sapi dan abon ayam bersertifikat BPOM RI MD, Halal BPJPH (62 produk), SPP-IRT, dan CPPOB yang berdiri sejak April 1984 di Besuki, Ampel, Boyolali, Jawa Tengah. Melayani penjualan ritel/grosir serta jasa maklon (OEM, White Label, Private Label) nasional.",
  moqEstimate: "Fleksibel mulai skala UMKM hingga korporasi (konsultasi via WhatsApp)",
  productionLeadTime: "Sampel R&D 3–7 hari kerja, produksi terukur sesuai antrean batch",
  monthlyCapacity: "Kapasitas industri berstandar CPPOB untuk distribusi ritel & HOREKA nasional",
};

const fallbackContent: CmsContent = {
  site: staticSite,
  vision: staticVision,
  missions: staticMissions,
  certifications: staticCertifications,
  maklonTerms: staticMaklonTerms,
  productList: staticProducts,
  brandLines: staticBrandLines,
  articles: staticArticles,
  gallery: staticGallery,
  generalFaqs: staticGeneralFaqs,
  faqs: staticFaqs,
  jobs: staticJobs,
  analytics: defaultAnalytics,
  seoGeo: defaultSeoGeo,
  pageLayouts: {},
};

export async function getCmsContent(): Promise<CmsContent> {
  "use cache";
  cacheTag("cms");
  cacheLife({ revalidate: 5 });

  const cmsUrl = process.env.CMS_API_URL?.trim();
  if (!cmsUrl) return fallbackContent;

  try {
    const res = await fetch(`${cmsUrl.replace(/\/$/, "")}/api/public/content`, {
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });
    if (!res.ok) return fallbackContent;
    const data = (await res.json()) as Partial<CmsContent>;
    return {
      site: data.site ?? fallbackContent.site,
      vision: data.vision ?? fallbackContent.vision,
      missions: Array.isArray(data.missions) && data.missions.length > 0 ? data.missions : fallbackContent.missions,
      certifications: Array.isArray(data.certifications) && data.certifications.length > 0 ? data.certifications : fallbackContent.certifications,
      maklonTerms: Array.isArray(data.maklonTerms) && data.maklonTerms.length > 0 ? data.maklonTerms : fallbackContent.maklonTerms,
      productList: Array.isArray(data.productList) && data.productList.length > 0 ? data.productList : fallbackContent.productList,
      brandLines: Array.isArray(data.brandLines) && data.brandLines.length > 0 ? data.brandLines : fallbackContent.brandLines,
      articles: Array.isArray(data.articles) ? data.articles : fallbackContent.articles,
      gallery: Array.isArray(data.gallery) && data.gallery.length > 0 ? data.gallery : fallbackContent.gallery,
      generalFaqs: Array.isArray(data.generalFaqs) && data.generalFaqs.length > 0 ? data.generalFaqs : fallbackContent.generalFaqs,
      faqs: Array.isArray(data.faqs) && data.faqs.length > 0 ? data.faqs : fallbackContent.faqs,
      jobs: Array.isArray(data.jobs) ? data.jobs : fallbackContent.jobs,
      analytics: { ...defaultAnalytics, ...(data.analytics ?? {}) },
      seoGeo: { ...defaultSeoGeo, ...(data.seoGeo ?? {}) },
      pageLayouts: data.pageLayouts && typeof data.pageLayouts === "object" ? data.pageLayouts : {},
    };
  } catch {
    return fallbackContent;
  }
}
