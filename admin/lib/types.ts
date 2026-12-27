export type UserRole = "admin" | "editor";

export interface SessionUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface SiteInfo {
  name: string;
  shortName: string;
  legacyEntity: string;
  founded: number;
  founder: string;
  address: string;
  email: string;
  altEmail: string;
  phoneDisplay: string;
  phoneIntl: string;
  whatsappDefault: string;
  nibBjhs: string;
  nibBja: string;
  halalNumber: string;
  halalProductCount: number;
  socials: {
    instagram: { handle: string; url: string };
    tiktok: { handle: string; url: string };
  };
}

export interface AnalyticsConfig {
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
}

export interface SeoGeoConfig {
  defaultTitle: string;
  defaultDescription: string;
  primaryKeywords: string;
  allowAiCrawlers: boolean;
  aiSummaryFacts: string;
  moqEstimate: string;
  productionLeadTime: string;
  monthlyCapacity: string;
}

export interface CertificationItem {
  category: string;
  code: string;
  detail: string;
}

export interface MaklonTermItem {
  label: string;
  value: string;
}

export interface ProductFact {
  label: string;
  value: string;
}

export interface ProductRecord {
  id: number;
  slug: string;
  name: string;
  group_label: string;
  img: string;
  summary: string;
  description: string[];
  facts: ProductFact[];
  sort_order: number;
  published: boolean;
  updated_at: string;
}

export interface BrandLineRecord {
  id: number;
  name: string;
  meat: string;
  variants: string;
  product_slug: string;
  sort_order: number;
  active: boolean;
  updated_at: string;
}

export interface ArticleRecord {
  id: number;
  slug: string;
  title: string;
  date_label: string;
  tag: "Berita" | "Kegiatan" | "CSR";
  img: string;
  excerpt: string;
  body: string[];
  status: "draft" | "published";
  created_at: string;
  updated_at: string;
}

export interface GalleryRecord {
  id: number;
  src: string;
  alt: string;
  category: string;
  sort_order: number;
  published: boolean;
  created_at: string;
}

export interface FaqRecord {
  id: number;
  group_type: "umum" | "maklon";
  question: string;
  answer: string;
  sort_order: number;
  published: boolean;
  updated_at: string;
}

export interface JobRecord {
  id: number;
  title: string;
  dept: string;
  type: string;
  loc: string;
  summary: string;
  status: "draft" | "published" | "closed";
  created_at: string;
  updated_at: string;
}

export type InquiryStatus = "baru" | "diproses" | "selesai" | "arsip";

export interface InquiryRecord {
  id: number;
  nama: string;
  kontak: string;
  subjek: string;
  pesan: string;
  source: string;
  status: InquiryStatus;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface MediaRecord {
  id: number;
  filename: string;
  original_name: string;
  mime_type: string;
  size_bytes: number;
  url: string;
  alt: string;
  uploaded_by: string;
  created_at: string;
}

export interface ActivityLogRecord {
  id: number;
  user_id: number | null;
  user_name: string;
  action: string;
  entity: string;
  entity_id: string;
  detail: string;
  created_at: string;
}

export interface ElementOverride {
  text?: string;
  href?: string;
  src?: string;
  alt?: string;
  color?: string;
  bgColor?: string;
  fontSize?: string;
  textAlign?: "left" | "center" | "right";
  hidden?: boolean;
}

export type CustomBlockType = "hero" | "split" | "cards" | "stats" | "cta" | "faq" | "banner";
export type CustomBlockBg = "cream" | "mist" | "white" | "cobalt" | "navy" | "amber" | "brown";

export interface CustomBlockItem {
  title: string;
  text: string;
  badge?: string;
}

export interface CustomBlock {
  id: string;
  type: CustomBlockType;
  position: string; // "top" | "bottom" | "after:sec-0" dst.
  bg: CustomBlockBg;
  badge?: string;
  title: string;
  subtitle?: string;
  image?: string;
  buttonLabel?: string;
  buttonHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  items?: CustomBlockItem[];
}

export interface PageCustomization {
  elements: Record<string, ElementOverride>;
  sectionOrder?: string[];
  hiddenSections?: string[];
  customBlocks: CustomBlock[];
}

export interface PageLayoutRecord {
  id: number;
  page_path: string;
  title: string;
  is_custom: boolean;
  status: "draft" | "published";
  draft: PageCustomization;
  published: PageCustomization;
  updated_at: string;
}

export type ApiTokenScope = "read" | "write:content" | "write:inquiries" | "write:settings";

export interface ApiTokenRecord {
  id: number;
  name: string;
  token_prefix: string;
  scopes: ApiTokenScope[];
  active: boolean;
  expires_at: string | null;
  last_used_at: string | null;
  last_used_ip: string | null;
  usage_count: number;
  created_by: string;
  created_at: string;
}


