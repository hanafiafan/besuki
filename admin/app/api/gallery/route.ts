import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapGallery } from "@/lib/db";
import { notifyWebRevalidate } from "@/lib/revalidate";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db.prepare("SELECT * FROM gallery_items ORDER BY sort_order ASC, id ASC").all().map(mapGallery);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const src = String(body?.src ?? "").trim();
  const alt = String(body?.alt ?? "").trim();
  const category = String(body?.category ?? "Produk").trim();
  if (!src || !alt) return NextResponse.json({ message: "URL foto dan keterangan wajib diisi." }, { status: 422 });

  const db = getDb();
  const maxOrder = Number(db.prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM gallery_items").get()?.m ?? 0);
  const res = db
    .prepare("INSERT INTO gallery_items (src, alt, category, sort_order, published) VALUES (?, ?, ?, ?, 1)")
    .run(src, alt, category, maxOrder + 1);
  const id = Number(res.lastInsertRowid);
  const item = mapGallery(db.prepare("SELECT * FROM gallery_items WHERE id = ?").get(id)!);
  logActivity(session, "create", "gallery", id, `Menambah foto galeri "${alt.slice(0, 50)}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ item }, { status: 201 });
}
