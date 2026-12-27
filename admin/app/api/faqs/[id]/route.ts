import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapFaq } from "@/lib/db";
import { notifyWebRevalidate } from "@/lib/revalidate";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT * FROM faqs WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "FAQ tidak ditemukan." }, { status: 404 });

  const body = await req.json().catch(() => null);
  const groupType = body?.group_type === "maklon" || body?.group_type === "umum" ? body.group_type : String(existing.group_type);
  const question = typeof body?.question === "string" ? body.question.trim() : String(existing.question);
  const answer = typeof body?.answer === "string" ? body.answer.trim() : String(existing.answer);
  const published = typeof body?.published === "boolean" ? (body.published ? 1 : 0) : Number(existing.published);

  db.prepare("UPDATE faqs SET group_type = ?, question = ?, answer = ?, published = ?, updated_at = datetime('now') WHERE id = ?").run(
    groupType,
    question,
    answer,
    published,
    numId
  );
  const item = mapFaq(db.prepare("SELECT * FROM faqs WHERE id = ?").get(numId)!);
  logActivity(session, "update", "faq", numId, `Memperbarui FAQ #${numId}`);
  await notifyWebRevalidate();
  return NextResponse.json({ item });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT question FROM faqs WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "FAQ tidak ditemukan." }, { status: 404 });

  db.prepare("DELETE FROM faqs WHERE id = ?").run(numId);
  logActivity(session, "delete", "faq", numId, `Menghapus FAQ "${String(existing.question).slice(0, 50)}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true });
}
