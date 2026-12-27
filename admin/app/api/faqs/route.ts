import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapFaq } from "@/lib/db";
import { notifyWebRevalidate } from "@/lib/revalidate";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db.prepare("SELECT * FROM faqs ORDER BY group_type ASC, sort_order ASC, id ASC").all().map(mapFaq);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const groupType = body?.group_type === "maklon" ? "maklon" : "umum";
  const question = String(body?.question ?? "").trim();
  const answer = String(body?.answer ?? "").trim();
  if (!question || !answer) return NextResponse.json({ message: "Pertanyaan dan jawaban wajib diisi." }, { status: 422 });

  const db = getDb();
  const maxOrder = Number(db.prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM faqs").get()?.m ?? 0);
  const res = db
    .prepare("INSERT INTO faqs (group_type, question, answer, sort_order, published) VALUES (?, ?, ?, ?, 1)")
    .run(groupType, question, answer, maxOrder + 1);
  const id = Number(res.lastInsertRowid);
  const item = mapFaq(db.prepare("SELECT * FROM faqs WHERE id = ?").get(id)!);
  logActivity(session, "create", "faq", id, `Menambah FAQ (${groupType}): ${question.slice(0, 50)}`);
  await notifyWebRevalidate();
  return NextResponse.json({ item }, { status: 201 });
}
