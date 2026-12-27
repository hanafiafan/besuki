import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapGallery } from "@/lib/db";
import { notifyWebRevalidate } from "@/lib/revalidate";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT * FROM gallery_items WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Foto tidak ditemukan." }, { status: 404 });

  const body = await req.json().catch(() => null);
  const src = typeof body?.src === "string" && body.src.trim() ? body.src.trim() : String(existing.src);
  const alt = typeof body?.alt === "string" ? body.alt.trim() : String(existing.alt);
  const category = typeof body?.category === "string" ? body.category.trim() : String(existing.category);
  const published = typeof body?.published === "boolean" ? (body.published ? 1 : 0) : Number(existing.published);

  db.prepare("UPDATE gallery_items SET src = ?, alt = ?, category = ?, published = ? WHERE id = ?").run(src, alt, category, published, numId);
  const item = mapGallery(db.prepare("SELECT * FROM gallery_items WHERE id = ?").get(numId)!);
  logActivity(session, "update", "gallery", numId, `Memperbarui foto galeri #${numId}`);
  await notifyWebRevalidate();
  return NextResponse.json({ item });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT alt FROM gallery_items WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Foto tidak ditemukan." }, { status: 404 });

  db.prepare("DELETE FROM gallery_items WHERE id = ?").run(numId);
  logActivity(session, "delete", "gallery", numId, `Menghapus foto galeri "${String(existing.alt).slice(0, 50)}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true });
}
