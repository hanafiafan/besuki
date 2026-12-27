import { NextResponse } from "next/server";
import { emptyCustomization, getDb, mapPageLayout } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const path = searchParams.get("path");
  const preview = searchParams.get("preview") === "1";

  const headers = {
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3001",
  };

  const db = getDb();
  if (path) {
    const row = db.prepare("SELECT * FROM page_layouts WHERE page_path = ?").get(path);
    if (!row) {
      return NextResponse.json({ exists: false, isCustom: false, data: emptyCustomization() }, { headers });
    }
    const mapped = mapPageLayout(row);
    return NextResponse.json(
      {
        exists: true,
        title: mapped.title,
        isCustom: mapped.is_custom,
        status: mapped.status,
        data: preview ? mapped.draft : mapped.published,
      },
      { headers }
    );
  }

  const all = db.prepare("SELECT * FROM page_layouts").all().map(mapPageLayout);
  return NextResponse.json(
    {
      pages: all.map((p) => ({
        path: p.page_path,
        title: p.title,
        isCustom: p.is_custom,
        status: p.status,
        data: preview ? p.draft : p.published,
      })),
    },
    { headers }
  );
}
