import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapBrand } from "@/lib/db";
import { notifyWebRevalidate } from "@/lib/revalidate";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT * FROM brand_lines WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Merek tidak ditemukan." }, { status: 404 });

  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : String(existing.name);
  const meat = typeof body?.meat === "string" ? body.meat.trim() : String(existing.meat);
  const variants = typeof body?.variants === "string" ? body.variants.trim() : String(existing.variants ?? "");
  const productSlug = typeof body?.product_slug === "string" ? body.product_slug.trim() : String(existing.product_slug);
  const active = typeof body?.active === "boolean" ? (body.active ? 1 : 0) : Number(existing.active);

  db.prepare(
    "UPDATE brand_lines SET name = ?, meat = ?, variants = ?, product_slug = ?, active = ?, updated_at = datetime('now') WHERE id = ?"
  ).run(name, meat, variants, productSlug, active, numId);
  const item = mapBrand(db.prepare("SELECT * FROM brand_lines WHERE id = ?").get(numId)!);
  logActivity(session, "update", "brand", numId, `Memperbarui merek "${name}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ item });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT name FROM brand_lines WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Merek tidak ditemukan." }, { status: 404 });

  db.prepare("DELETE FROM brand_lines WHERE id = ?").run(numId);
  logActivity(session, "delete", "brand", numId, `Menghapus merek "${String(existing.name)}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true });
}
