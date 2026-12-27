import { NextResponse } from "next/server";
import { authenticateApiRequest, corsApiHeaders } from "@/lib/api-auth";
import { getDb } from "@/lib/db";
import { computeFivePillarAudit } from "@/lib/seo-audit";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsApiHeaders() });
}

export async function GET(req: Request) {
  const auth = await authenticateApiRequest(req, "read");
  if (!auth.ok) return auth.response;

  const db = getDb();
  const count = (sql: string) => Number(db.prepare(sql).get()?.c ?? 0);
  const audit = computeFivePillarAudit();

  return NextResponse.json(
    {
      system: "Besuki CMS & AI API v1",
      company: "CV Besuki Jaya Hanuris Sejahtera",
      authenticated_as: auth.actor,
      stats: {
        inquiries_new: count("SELECT COUNT(*) as c FROM inquiries WHERE status = 'baru'"),
        inquiries_total: count("SELECT COUNT(*) as c FROM inquiries"),
        products_published: count("SELECT COUNT(*) as c FROM products WHERE published = 1"),
        brands_active: count("SELECT COUNT(*) as c FROM brand_lines WHERE active = 1"),
        articles_published: count("SELECT COUNT(*) as c FROM articles WHERE status = 'published'"),
        articles_draft: count("SELECT COUNT(*) as c FROM articles WHERE status = 'draft'"),
        gallery_published: count("SELECT COUNT(*) as c FROM gallery_items WHERE published = 1"),
        faqs_published: count("SELECT COUNT(*) as c FROM faqs WHERE published = 1"),
        jobs_open: count("SELECT COUNT(*) as c FROM jobs WHERE status = 'published'"),
        custom_pages: count("SELECT COUNT(*) as c FROM page_layouts WHERE is_custom = 1"),
        page_views_7d: count("SELECT COUNT(*) as c FROM analytics_events WHERE event_type = 'page_view' AND created_at >= datetime('now', '-7 days')"),
        whatsapp_clicks_7d: count("SELECT COUNT(*) as c FROM analytics_events WHERE event_type = 'whatsapp_click' AND created_at >= datetime('now', '-7 days')"),
      },
      optimization_scores: {
        overall: audit.overallScore,
        pillars: Object.fromEntries(audit.pillars.map((p) => [p.id, p.score])),
      },
      endpoints: {
        overview: "/api/v1/overview",
        content: "/api/v1/content",
        inquiries: "/api/v1/inquiries",
        articles: "/api/v1/articles",
        products: "/api/v1/products",
        faqs: "/api/v1/faqs",
        pages: "/api/v1/pages",
        settings: "/api/v1/settings",
        openapi_spec: "/api/v1/openapi.json",
        mcp_server: "/api/v1/mcp",
      },
    },
    { headers: corsApiHeaders() }
  );
}
