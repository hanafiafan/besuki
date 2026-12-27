import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapBrand } from "@/lib/db";
import { notifyWebRevalidate } from "@/lib/revalidate";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db.prepare("SELECT * FROM brand_lines ORDER BY sort_order ASC, id ASC").all().map(mapBrand);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const meat = String(body?.meat ?? "Abon sapi").trim();
  const variants = String(body?.variants ?? "").trim();
  const productSlug = String(body?.product_slug ?? "abon-sapi").trim();
  const active = body?.active === false ? 0 : 1;

  if (!name) return NextResponse.json({ message: "Nama merek wajib diisi." }, { status: 422 });

  const db = getDb();
  const maxOrder = Number(db.prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM brand_lines").get()?.m ?? 0);
  const res = db
    .prepare("INSERT INTO brand_lines (name, meat, variants, product_slug, sort_order, active) VALUES (?, ?, ?, ?, ?, ?)")
    .run(name, meat, variants, productSlug, maxOrder + 1, active);
  const id = Number(res.lastInsertRowid);
  const item = mapBrand(db.prepare("SELECT * FROM brand_lines WHERE id = ?").get(id)!);
  logActivity(session, "create", "brand", id, `Menambahkan lini merek "${name}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ item }, { status: 201 });
}
