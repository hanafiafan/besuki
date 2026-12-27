import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSetting, logActivity, setSetting } from "@/lib/db";
import { initialSeoGeo } from "@/lib/seed-data";
import { notifyWebRevalidate } from "@/lib/revalidate";
import { computeFivePillarAudit, type AuditCheck, type PillarReport } from "@/lib/seo-audit";
import type { SeoGeoConfig } from "@/lib/types";

export type { AuditCheck, PillarReport };

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });
  return NextResponse.json(computeFivePillarAudit());
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const current = getSetting<SeoGeoConfig>("seoGeo", initialSeoGeo);

  const next: SeoGeoConfig = {
    defaultTitle: typeof body?.defaultTitle === "string" ? body.defaultTitle.trim().slice(0, 120) : current.defaultTitle,
    defaultDescription: typeof body?.defaultDescription === "string" ? body.defaultDescription.trim().slice(0, 260) : current.defaultDescription,
    primaryKeywords: typeof body?.primaryKeywords === "string" ? body.primaryKeywords.trim().slice(0, 300) : current.primaryKeywords,
    allowAiCrawlers: typeof body?.allowAiCrawlers === "boolean" ? body.allowAiCrawlers : current.allowAiCrawlers,
    aiSummaryFacts: typeof body?.aiSummaryFacts === "string" ? body.aiSummaryFacts.trim().slice(0, 1500) : current.aiSummaryFacts,
    moqEstimate: typeof body?.moqEstimate === "string" ? body.moqEstimate.trim().slice(0, 180) : current.moqEstimate,
    productionLeadTime: typeof body?.productionLeadTime === "string" ? body.productionLeadTime.trim().slice(0, 180) : current.productionLeadTime,
    monthlyCapacity: typeof body?.monthlyCapacity === "string" ? body.monthlyCapacity.trim().slice(0, 180) : current.monthlyCapacity,
  };

  setSetting("seoGeo", next);
  logActivity(session, "update", "seoGeo", "config", "Memperbarui pengaturan SEO, AEO & lembar fakta AI (/llms.txt)");
  await notifyWebRevalidate();

  return NextResponse.json({ seoGeo: next, message: "Pengaturan pencarian & AI berhasil disimpan." });
}
