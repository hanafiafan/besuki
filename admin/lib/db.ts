import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { hashPassword } from "./auth";
import { getDataDir } from "./storage";
import {
  initialAnalytics,
  initialArticles,
  initialBrandLines,
  initialCertifications,
  initialFaqs,
  initialGallery,
  initialMaklonTerms,
  initialMissions,
  initialProducts,
  initialSeoGeo,
  initialSite,
  initialVision,
  sampleInquiries,
} from "./seed-data";
import type {
  ActivityLogRecord,
  AnalyticsConfig,
  ApiTokenRecord,
  ApiTokenScope,
  ArticleRecord,
  BrandLineRecord,
  CertificationItem,
  FaqRecord,
  GalleryRecord,
  InquiryRecord,
  JobRecord,
  MaklonTermItem,
  MediaRecord,
  PageCustomization,
  PageLayoutRecord,
  ProductFact,
  ProductRecord,
  SeoGeoConfig,
  SessionUser,
  SiteInfo,
} from "./types";

const globalForDb = globalThis as unknown as { __besukiCmsDb?: DatabaseSync };

function initSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'editor',
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      last_login_at TEXT
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      group_label TEXT NOT NULL,
      img TEXT NOT NULL,
      summary TEXT NOT NULL,
      description_json TEXT NOT NULL,
      facts_json TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS brand_lines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      meat TEXT NOT NULL,
      variants TEXT NOT NULL DEFAULT '',
      product_slug TEXT NOT NULL DEFAULT 'abon-sapi',
      sort_order INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      date_label TEXT NOT NULL,
      tag TEXT NOT NULL DEFAULT 'Berita',
      img TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      body_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      src TEXT NOT NULL,
      alt TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Produk',
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      group_type TEXT NOT NULL DEFAULT 'umum',
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      dept TEXT NOT NULL,
      type TEXT NOT NULL,
      loc TEXT NOT NULL,
      summary TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nama TEXT NOT NULL,
      kontak TEXT NOT NULL,
      subjek TEXT NOT NULL,
      pesan TEXT NOT NULL,
      source TEXT NOT NULL DEFAULT 'besuki-web',
      status TEXT NOT NULL DEFAULT 'baru',
      notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS media_files (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL UNIQUE,
      original_name TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      url TEXT NOT NULL,
      alt TEXT NOT NULL DEFAULT '',
      uploaded_by TEXT NOT NULL DEFAULT 'Admin',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      user_name TEXT NOT NULL,
      action TEXT NOT NULL,
      entity TEXT NOT NULL,
      entity_id TEXT NOT NULL DEFAULT '',
      detail TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS analytics_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT NOT NULL,
      page_path TEXT NOT NULL DEFAULT '/',
      label TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS page_layouts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_path TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      is_custom INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      draft_json TEXT NOT NULL DEFAULT '{"elements":{},"customBlocks":[]}',
      published_json TEXT NOT NULL DEFAULT '{"elements":{},"customBlocks":[]}',
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS api_tokens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      token_prefix TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      scopes_json TEXT NOT NULL DEFAULT '["read"]',
      active INTEGER NOT NULL DEFAULT 1,
      expires_at TEXT,
      last_used_at TEXT,
      last_used_ip TEXT,
      usage_count INTEGER NOT NULL DEFAULT 0,
      created_by TEXT NOT NULL DEFAULT 'Admin',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

function seedIfEmpty(db: DatabaseSync) {
  const userCount = Number(db.prepare("SELECT COUNT(*) as c FROM users").get()?.c ?? 0);
  if (userCount > 0) return;

  const adminEmail = process.env.CMS_ADMIN_EMAIL?.trim().toLowerCase() || "admin@besukijaya.co.id";
  const adminPassword = process.env.CMS_ADMIN_PASSWORD?.trim() || "Besuki@2026";

  db.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)").run(
    "Admin Besuki",
    adminEmail,
    hashPassword(adminPassword),
    "admin"
  );

  const upsertSetting = db.prepare("INSERT OR REPLACE INTO site_settings (key, value_json) VALUES (?, ?)");
  upsertSetting.run("site", JSON.stringify(initialSite));
  upsertSetting.run("vision", JSON.stringify(initialVision));
  upsertSetting.run("missions", JSON.stringify(initialMissions));
  upsertSetting.run("certifications", JSON.stringify(initialCertifications));
  upsertSetting.run("maklonTerms", JSON.stringify(initialMaklonTerms));
  upsertSetting.run("analytics", JSON.stringify(initialAnalytics));
  upsertSetting.run("seoGeo", JSON.stringify(initialSeoGeo));

  const insertProduct = db.prepare(
    "INSERT INTO products (slug, name, group_label, img, summary, description_json, facts_json, sort_order, published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)"
  );
  initialProducts.forEach((p, idx) => {
    insertProduct.run(p.slug, p.name, p.group_label, p.img, p.summary, JSON.stringify(p.description), JSON.stringify(p.facts), idx + 1);
  });

  const insertBrand = db.prepare(
    "INSERT INTO brand_lines (name, meat, variants, product_slug, sort_order, active) VALUES (?, ?, ?, ?, ?, 1)"
  );
  initialBrandLines.forEach((b, idx) => {
    insertBrand.run(b.name, b.meat, b.variants, b.product_slug, idx + 1);
  });

  const insertArticle = db.prepare(
    "INSERT INTO articles (slug, title, date_label, tag, img, excerpt, body_json, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
  );
  initialArticles.forEach((a) => {
    insertArticle.run(a.slug, a.title, a.date_label, a.tag, a.img, a.excerpt, JSON.stringify(a.body), a.status);
  });

  const insertGallery = db.prepare(
    "INSERT INTO gallery_items (src, alt, category, sort_order, published) VALUES (?, ?, ?, ?, 1)"
  );
  initialGallery.forEach((g, idx) => {
    insertGallery.run(g.src, g.alt, g.category, idx + 1);
  });

  const insertFaq = db.prepare(
    "INSERT INTO faqs (group_type, question, answer, sort_order, published) VALUES (?, ?, ?, ?, 1)"
  );
  initialFaqs.forEach((f, idx) => {
    insertFaq.run(f.group_type, f.question, f.answer, idx + 1);
  });

  const insertInquiry = db.prepare(
    "INSERT INTO inquiries (nama, kontak, subjek, pesan, source, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?)"
  );
  sampleInquiries.forEach((inq) => {
    insertInquiry.run(inq.nama, inq.kontak, inq.subjek, inq.pesan, inq.source, inq.status, inq.notes);
  });

  db.prepare(
    "INSERT INTO activity_logs (user_id, user_name, action, entity, entity_id, detail) VALUES (1, 'Sistem', 'init', 'cms', 'seed', 'Inisialisasi database CMS dengan data resmi CV Besuki Jaya Hanuris Sejahtera')"
  ).run();
}

export function getDb(): DatabaseSync {
  if (!globalForDb.__besukiCmsDb) {
    const dataDir = getDataDir();
    const dbPath = path.join(dataDir, "besuki-cms.db");
    const db = new DatabaseSync(dbPath);
    initSchema(db);
    seedIfEmpty(db);
    globalForDb.__besukiCmsDb = db;
  }
  return globalForDb.__besukiCmsDb;
}

export function logActivity(
  user: SessionUser | { id?: number | null; name: string },
  action: string,
  entity: string,
  entityId: string | number,
  detail: string
) {
  const db = getDb();
  db.prepare(
    "INSERT INTO activity_logs (user_id, user_name, action, entity, entity_id, detail) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(user.id ?? null, user.name, action, entity, String(entityId), detail);
}

export function getSetting<T>(key: string, fallback: T): T {
  const db = getDb();
  const row = db.prepare("SELECT value_json FROM site_settings WHERE key = ?").get(key);
  if (!row || typeof row.value_json !== "string") return fallback;
  try {
    return JSON.parse(row.value_json) as T;
  } catch {
    return fallback;
  }
}

export function setSetting(key: string, value: unknown) {
  const db = getDb();
  db.prepare(
    "INSERT INTO site_settings (key, value_json, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = datetime('now')"
  ).run(key, JSON.stringify(value));
}

export function mapProduct(row: Record<string, unknown>): ProductRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    group_label: String(row.group_label),
    img: String(row.img),
    summary: String(row.summary),
    description: JSON.parse(String(row.description_json || "[]")) as string[],
    facts: JSON.parse(String(row.facts_json || "[]")) as ProductFact[],
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    updated_at: String(row.updated_at ?? ""),
  };
}

export function mapBrand(row: Record<string, unknown>): BrandLineRecord {
  return {
    id: Number(row.id),
    name: String(row.name),
    meat: String(row.meat),
    variants: String(row.variants ?? ""),
    product_slug: String(row.product_slug ?? "abon-sapi"),
    sort_order: Number(row.sort_order ?? 0),
    active: Boolean(row.active),
    updated_at: String(row.updated_at ?? ""),
  };
}

export function mapArticle(row: Record<string, unknown>): ArticleRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    date_label: String(row.date_label),
    tag: (String(row.tag) as ArticleRecord["tag"]) || "Berita",
    img: String(row.img),
    excerpt: String(row.excerpt),
    body: JSON.parse(String(row.body_json || "[]")) as string[],
    status: row.status === "published" ? "published" : "draft",
    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}

export function mapGallery(row: Record<string, unknown>): GalleryRecord {
  return {
    id: Number(row.id),
    src: String(row.src),
    alt: String(row.alt),
    category: String(row.category ?? "Produk"),
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    created_at: String(row.created_at ?? ""),
  };
}

export function mapFaq(row: Record<string, unknown>): FaqRecord {
  return {
    id: Number(row.id),
    group_type: row.group_type === "maklon" ? "maklon" : "umum",
    question: String(row.question),
    answer: String(row.answer),
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    updated_at: String(row.updated_at ?? ""),
  };
}

export function mapJob(row: Record<string, unknown>): JobRecord {
  const s = String(row.status);
  return {
    id: Number(row.id),
    title: String(row.title),
    dept: String(row.dept),
    type: String(row.type),
    loc: String(row.loc),
    summary: String(row.summary),
    status: s === "published" || s === "closed" ? s : "draft",
    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}

export function mapInquiry(row: Record<string, unknown>): InquiryRecord {
  const s = String(row.status);
  return {
    id: Number(row.id),
    nama: String(row.nama),
    kontak: String(row.kontak),
    subjek: String(row.subjek),
    pesan: String(row.pesan),
    source: String(row.source ?? "besuki-web"),
    status: s === "diproses" || s === "selesai" || s === "arsip" ? s : "baru",
    notes: String(row.notes ?? ""),
    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}

export function mapMedia(row: Record<string, unknown>): MediaRecord {
  return {
    id: Number(row.id),
    filename: String(row.filename),
    original_name: String(row.original_name),
    mime_type: String(row.mime_type),
    size_bytes: Number(row.size_bytes ?? 0),
    url: String(row.url),
    alt: String(row.alt ?? ""),
    uploaded_by: String(row.uploaded_by ?? "Admin"),
    created_at: String(row.created_at ?? ""),
  };
}

export function mapLog(row: Record<string, unknown>): ActivityLogRecord {
  return {
    id: Number(row.id),
    user_id: row.user_id === null ? null : Number(row.user_id),
    user_name: String(row.user_name),
    action: String(row.action),
    entity: String(row.entity),
    entity_id: String(row.entity_id ?? ""),
    detail: String(row.detail ?? ""),
    created_at: String(row.created_at ?? ""),
  };
}

export function emptyCustomization(): PageCustomization {
  return { elements: {}, sectionOrder: [], hiddenSections: [], customBlocks: [] };
}

export function parseCustomization(raw: unknown): PageCustomization {
  if (typeof raw !== "string" || !raw) return emptyCustomization();
  try {
    const parsed = JSON.parse(raw) as Partial<PageCustomization>;
    return {
      elements: parsed.elements && typeof parsed.elements === "object" ? parsed.elements : {},
      sectionOrder: Array.isArray(parsed.sectionOrder) ? parsed.sectionOrder : [],
      hiddenSections: Array.isArray(parsed.hiddenSections) ? parsed.hiddenSections : [],
      customBlocks: Array.isArray(parsed.customBlocks) ? parsed.customBlocks : [],
    };
  } catch {
    return emptyCustomization();
  }
}

export function mapPageLayout(row: Record<string, unknown>): PageLayoutRecord {
  return {
    id: Number(row.id),
    page_path: String(row.page_path),
    title: String(row.title),
    is_custom: Boolean(row.is_custom),
    status: row.status === "draft" ? "draft" : "published",
    draft: parseCustomization(row.draft_json),
    published: parseCustomization(row.published_json),
    updated_at: String(row.updated_at ?? ""),
  };
}

export function mapApiToken(row: Record<string, unknown>): ApiTokenRecord {
  let scopes: ApiTokenScope[] = ["read"];
  try {
    const parsed = JSON.parse(String(row.scopes_json || '["read"]'));
    if (Array.isArray(parsed)) scopes = parsed as ApiTokenScope[];
  } catch {
    scopes = ["read"];
  }
  return {
    id: Number(row.id),
    name: String(row.name),
    token_prefix: String(row.token_prefix),
    scopes,
    active: Boolean(row.active),
    expires_at: row.expires_at ? String(row.expires_at) : null,
    last_used_at: row.last_used_at ? String(row.last_used_at) : null,
    last_used_ip: row.last_used_ip ? String(row.last_used_ip) : null,
    usage_count: Number(row.usage_count ?? 0),
    created_by: String(row.created_by ?? "Admin"),
    created_at: String(row.created_at ?? ""),
  };
}

export function getPublicContentSnapshot() {
  const db = getDb();
  const cmsUrl = (process.env.NEXT_PUBLIC_CMS_URL || "http://localhost:3100").replace(/\/$/, "");
  const normalizeImg = (src: string) => (src.startsWith("/api/uploads/") ? `${cmsUrl}${src}` : src);

  const site = getSetting<SiteInfo>("site", initialSite);
  const vision = getSetting<string>("vision", initialVision);
  const missions = getSetting<string[]>("missions", initialMissions);
  const certifications = getSetting<CertificationItem[]>("certifications", initialCertifications);
  const maklonTerms = getSetting<MaklonTermItem[]>("maklonTerms", initialMaklonTerms);
  const analytics = getSetting<AnalyticsConfig>("analytics", initialAnalytics);
  const seoGeo = getSetting<SeoGeoConfig>("seoGeo", initialSeoGeo);

  const products = db
    .prepare("SELECT * FROM products WHERE published = 1 ORDER BY sort_order ASC, id ASC")
    .all()
    .map(mapProduct)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      group: p.group_label,
      img: normalizeImg(p.img),
      text: p.summary,
      long: p.description,
      facts: p.facts,
    }));

  const brandLines = db
    .prepare("SELECT * FROM brand_lines WHERE active = 1 ORDER BY sort_order ASC, id ASC")
    .all()
    .map(mapBrand)
    .map((b) => ({
      name: b.name,
      meat: b.meat,
      variants: b.variants,
      slug: b.product_slug,
    }));

  const articles = db
    .prepare("SELECT * FROM articles WHERE status = 'published' ORDER BY id DESC")
    .all()
    .map(mapArticle)
    .map((a) => ({
      slug: a.slug,
      title: a.title,
      date: a.date_label,
      tag: a.tag,
      img: normalizeImg(a.img),
      text: a.excerpt,
      body: a.body,
    }));

  const gallery = db
    .prepare("SELECT * FROM gallery_items WHERE published = 1 ORDER BY sort_order ASC, id ASC")
    .all()
    .map(mapGallery)
    .map((g) => ({
      src: normalizeImg(g.src),
      alt: g.alt,
      category: g.category,
    }));

  const allFaqs = db
    .prepare("SELECT * FROM faqs WHERE published = 1 ORDER BY sort_order ASC, id ASC")
    .all()
    .map(mapFaq);

  const jobs = db
    .prepare("SELECT * FROM jobs WHERE status = 'published' ORDER BY id DESC")
    .all()
    .map(mapJob)
    .map((j) => ({
      id: String(j.id),
      title: j.title,
      dept: j.dept,
      type: j.type,
      loc: j.loc,
      summary: j.summary,
    }));

  const pageRows = db.prepare("SELECT * FROM page_layouts").all().map(mapPageLayout);
  const pageLayouts: Record<string, { title: string; isCustom: boolean; status: string; data: PageCustomization }> = {};
  for (const p of pageRows) {
    if (p.status === "published" || !p.is_custom) {
      pageLayouts[p.page_path] = {
        title: p.title,
        isCustom: p.is_custom,
        status: p.status,
        data: p.published,
      };
    }
  }

  return {
    updatedAt: new Date().toISOString(),
    site,
    vision,
    missions,
    certifications,
    maklonTerms,
    productList: products,
    brandLines,
    articles,
    gallery,
    generalFaqs: allFaqs.filter((f) => f.group_type === "umum").map((f) => ({ q: f.question, a: f.answer })),
    faqs: allFaqs.filter((f) => f.group_type === "maklon").map((f) => ({ q: f.question, a: f.answer })),
    jobs,
    analytics,
    seoGeo,
    pageLayouts,
  };
}
