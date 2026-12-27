import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapProduct } from "@/lib/db";
import { notifyWebRevalidate, slugify } from "@/lib/revalidate";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Produk tidak ditemukan." }, { status: 404 });

  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : String(existing.name);
  const slug = typeof body?.slug === "string" ? slugify(body.slug) : String(existing.slug);
  const groupLabel = typeof body?.group_label === "string" ? body.group_label.trim() : String(existing.group_label);
  const img = typeof body?.img === "string" && body.img.trim() ? body.img.trim() : String(existing.img);
  const summary = typeof body?.summary === "string" ? body.summary.trim() : String(existing.summary);
  const description = Array.isArray(body?.description) ? body.description : JSON.parse(String(existing.description_json));
  const facts = Array.isArray(body?.facts) ? body.facts : JSON.parse(String(existing.facts_json));
  const published = typeof body?.published === "boolean" ? (body.published ? 1 : 0) : Number(existing.published);

  try {
    db.prepare(
      "UPDATE products SET slug = ?, name = ?, group_label = ?, img = ?, summary = ?, description_json = ?, facts_json = ?, published = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(slug, name, groupLabel, img, summary, JSON.stringify(description), JSON.stringify(facts), published, numId);
    const item = mapProduct(db.prepare("SELECT * FROM products WHERE id = ?").get(numId)!);
    logActivity(session, "update", "product", numId, `Memperbarui produk "${name}"`);
    await notifyWebRevalidate();
    return NextResponse.json({ item });
  } catch {
    return NextResponse.json({ message: "Slug produk sudah dipakai produk lain." }, { status: 409 });
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT name FROM products WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Produk tidak ditemukan." }, { status: 404 });

  db.prepare("DELETE FROM products WHERE id = ?").run(numId);
  logActivity(session, "delete", "product", numId, `Menghapus produk "${String(existing.name)}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true });
}
