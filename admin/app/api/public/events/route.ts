import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

const ALLOWED_EVENTS = new Set(["page_view", "whatsapp_click", "form_submit", "coba_merek"]);

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3001",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const eventType = String(body?.type ?? "");
  if (!ALLOWED_EVENTS.has(eventType)) {
    return NextResponse.json({ ok: false }, { status: 400, headers: corsHeaders() });
  }
  const pagePath = String(body?.path ?? "/").slice(0, 160);
  const label = String(body?.label ?? "").slice(0, 160);

  const db = getDb();
  db.prepare("INSERT INTO analytics_events (event_type, page_path, label) VALUES (?, ?, ?)").run(eventType, pagePath, label);

  return NextResponse.json({ ok: true }, { headers: corsHeaders() });
}
