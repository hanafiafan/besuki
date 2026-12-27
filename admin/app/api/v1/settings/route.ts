import { NextResponse } from "next/server";
import { authenticateApiRequest, corsApiHeaders } from "@/lib/api-auth";
import { getSetting, logActivity, setSetting } from "@/lib/db";
import { initialAnalytics, initialCertifications, initialMaklonTerms, initialMissions, initialSeoGeo, initialSite, initialVision } from "@/lib/seed-data";
import { notifyWebRevalidate } from "@/lib/revalidate";

const ALLOWED_KEYS = new Set(["site", "vision", "missions", "certifications", "maklonTerms", "analytics", "seoGeo"]);

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsApiHeaders() });
}

export async function GET(req: Request) {
  const auth = await authenticateApiRequest(req, "read");
  if (!auth.ok) return auth.response;

  return NextResponse.json(
    {
      site: getSetting("site", initialSite),
      vision: getSetting("vision", initialVision),
      missions: getSetting("missions", initialMissions),
      certifications: getSetting("certifications", initialCertifications),
      maklonTerms: getSetting("maklonTerms", initialMaklonTerms),
      analytics: getSetting("analytics", initialAnalytics),
      seoGeo: getSetting("seoGeo", initialSeoGeo),
    },
    { headers: corsApiHeaders() }
  );
}

export async function PUT(req: Request) {
  const auth = await authenticateApiRequest(req, "write:settings");
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const key = String(body?.key ?? "");
  if (!ALLOWED_KEYS.has(key) || body?.value === undefined) {
    return NextResponse.json(
      { error: "invalid_key", message: `Key harus salah satu dari: ${Array.from(ALLOWED_KEYS).join(", ")}` },
      { status: 422, headers: corsApiHeaders() }
    );
  }

  setSetting(key, body.value);
  logActivity({ id: auth.actor.id, name: auth.actor.name }, "update", "settings", key, `API memperbarui pengaturan "${key}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true, key }, { headers: corsApiHeaders() });
}
