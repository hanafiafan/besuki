import { NextResponse } from "next/server";
import { authenticateApiRequest, corsApiHeaders } from "@/lib/api-auth";
import { getDb, logActivity, mapFaq } from "@/lib/db";
import { notifyWebRevalidate } from "@/lib/revalidate";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsApiHeaders() });
}

export async function GET(req: Request) {
  const auth = await authenticateApiRequest(req, "read");
  if (!auth.ok) return auth.response;

  const db = getDb();
  const items = db.prepare("SELECT * FROM faqs ORDER BY group_type ASC, sort_order ASC, id ASC").all().map(mapFaq);
  return NextResponse.json({ total: items.length, items }, { headers: corsApiHeaders() });
}

export async function POST(req: Request) {
  const auth = await authenticateApiRequest(req, "write:content");
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const groupType = body?.group_type === "maklon" ? "maklon" : "umum";
  const question = String(body?.question ?? "").trim();
  const answer = String(body?.answer ?? "").trim();
  if (!question || !answer) {
    return NextResponse.json({ error: "validation_error", message: "Wajib menyertakan question dan answer." }, { status: 422, headers: corsApiHeaders() });
  }

  const db = getDb();
  const maxOrder = Number(db.prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM faqs").get()?.m ?? 0);
  const res = db
    .prepare("INSERT INTO faqs (group_type, question, answer, sort_order, published) VALUES (?, ?, ?, ?, 1)")
    .run(groupType, question, answer, maxOrder + 1);
  const id = Number(res.lastInsertRowid);
  const item = mapFaq(db.prepare("SELECT * FROM faqs WHERE id = ?").get(id)!);
  logActivity({ id: auth.actor.id, name: auth.actor.name }, "create", "faq", id, `API menambah FAQ: ${question.slice(0, 50)}`);
  await notifyWebRevalidate();
  return NextResponse.json({ item }, { status: 201, headers: corsApiHeaders() });
}

export async function DELETE(req: Request) {
  const auth = await authenticateApiRequest(req, "write:content");
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id") || 0);
  const db = getDb();
  const existing = db.prepare("SELECT question FROM faqs WHERE id = ?").get(id);
  if (!existing) return NextResponse.json({ error: "not_found", message: "FAQ tidak ditemukan." }, { status: 404, headers: corsApiHeaders() });

  db.prepare("DELETE FROM faqs WHERE id = ?").run(id);
  logActivity({ id: auth.actor.id, name: auth.actor.name }, "delete", "faq", id, `API menghapus FAQ #${id}`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true }, { headers: corsApiHeaders() });
}
