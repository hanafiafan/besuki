import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSetting, logActivity, setSetting } from "@/lib/db";
import { initialAnalytics, initialCertifications, initialMaklonTerms, initialMissions, initialSeoGeo, initialSite, initialVision } from "@/lib/seed-data";
import { notifyWebRevalidate } from "@/lib/revalidate";

const ALLOWED_KEYS = new Set(["site", "vision", "missions", "certifications", "maklonTerms", "analytics", "seoGeo"]);

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  return NextResponse.json({
    site: getSetting("site", initialSite),
    vision: getSetting("vision", initialVision),
    missions: getSetting("missions", initialMissions),
    certifications: getSetting("certifications", initialCertifications),
    maklonTerms: getSetting("maklonTerms", initialMaklonTerms),
    analytics: getSetting("analytics", initialAnalytics),
    seoGeo: getSetting("seoGeo", initialSeoGeo),
  });
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const key = String(body?.key ?? "");
  if (!ALLOWED_KEYS.has(key) || body?.value === undefined) {
    return NextResponse.json({ message: "Bagian pengaturan tidak dikenali." }, { status: 400 });
  }

  setSetting(key, body.value);
  logActivity(session, "update", "settings", key, `Memperbarui pengaturan "${key}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true, message: "Perubahan disimpan." });
}
