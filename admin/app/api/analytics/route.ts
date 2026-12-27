import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, getSetting, logActivity, setSetting } from "@/lib/db";
import { initialAnalytics } from "@/lib/seed-data";
import { notifyWebRevalidate } from "@/lib/revalidate";
import type { AnalyticsConfig } from "@/lib/types";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const config = getSetting<AnalyticsConfig>("analytics", initialAnalytics);

  const count = (sql: string) => Number(db.prepare(sql).get()?.c ?? 0);
  const summary = {
    pageViews7d: count("SELECT COUNT(*) as c FROM analytics_events WHERE event_type = 'page_view' AND created_at >= datetime('now', '-7 days')"),
    waClicks7d: count("SELECT COUNT(*) as c FROM analytics_events WHERE event_type = 'whatsapp_click' AND created_at >= datetime('now', '-7 days')"),
    formSubmits7d: count("SELECT COUNT(*) as c FROM analytics_events WHERE event_type = 'form_submit' AND created_at >= datetime('now', '-7 days')"),
    inquiriesTotal: count("SELECT COUNT(*) as c FROM inquiries"),
  };

  const topPages = db
    .prepare(
      "SELECT page_path, COUNT(*) as hits FROM analytics_events WHERE event_type = 'page_view' GROUP BY page_path ORDER BY hits DESC LIMIT 6"
    )
    .all()
    .map((r) => ({ path: String(r.page_path), hits: Number(r.hits) }));

  return NextResponse.json({ config, summary, topPages });
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const cleanId = (v: unknown, max = 64) => String(v ?? "").trim().replace(/[<>"'`\s]/g, "").slice(0, max);

  const next: AnalyticsConfig = {
    enabled: body?.enabled !== false,
    gtmId: cleanId(body?.gtmId, 24),
    ga4Id: cleanId(body?.ga4Id, 24),
    metaPixelId: cleanId(body?.metaPixelId, 32),
    metaDomainVerification: cleanId(body?.metaDomainVerification, 80),
    tiktokPixelId: cleanId(body?.tiktokPixelId, 32),
    clarityId: cleanId(body?.clarityId, 24),
    googleSiteVerification: cleanId(body?.googleSiteVerification, 100),
    bingSiteVerification: cleanId(body?.bingSiteVerification, 100),
    trackWhatsAppClicks: body?.trackWhatsAppClicks !== false,
    trackFormSubmits: body?.trackFormSubmits !== false,
  };

  setSetting("analytics", next);
  const activeTools = [
    next.gtmId && "GTM",
    next.ga4Id && "GA4",
    next.metaPixelId && "Meta Pixel",
    next.tiktokPixelId && "TikTok Pixel",
    next.clarityId && "Clarity",
  ].filter(Boolean);
  logActivity(session, "update", "analytics", "pixels", `Memperbarui analitik (${activeTools.length ? activeTools.join(", ") : "pelacak internal"})`);
  await notifyWebRevalidate();

  return NextResponse.json({ config: next, message: "Pengaturan analitik & pixel disimpan." });
}
