import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapProduct } from "@/lib/db";
import { notifyWebRevalidate, slugify } from "@/lib/revalidate";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db.prepare("SELECT * FROM products ORDER BY sort_order ASC, id ASC").all().map(mapProduct);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const slug = slugify(String(body?.slug || name));
  const groupLabel = String(body?.group_label ?? "Abon · BPOM RI MD").trim();
  const img = String(body?.img ?? "/img/generated/product-abon-sapi.jpg").trim();
  const summary = String(body?.summary ?? "").trim();
  const description = Array.isArray(body?.description)
    ? body.description.map((p: unknown) => String(p).trim()).filter(Boolean)
    : [];
  const facts = Array.isArray(body?.facts)
    ? body.facts.filter((f: { label?: string; value?: string }) => f?.label && f?.value)
    : [];
  const published = body?.published === false ? 0 : 1;

  if (!name || !slug || !summary) {
    return NextResponse.json({ message: "Nama, slug, dan ringkasan produk wajib diisi." }, { status: 422 });
  }

  const db = getDb();
  const maxOrder = Number(db.prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM products").get()?.m ?? 0);
  try {
    const res = db
      .prepare("INSERT INTO products (slug, name, group_label, img, summary, description_json, facts_json, sort_order, published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .run(slug, name, groupLabel, img, summary, JSON.stringify(description), JSON.stringify(facts), maxOrder + 1, published);
    const id = Number(res.lastInsertRowid);
    const item = mapProduct(db.prepare("SELECT * FROM products WHERE id = ?").get(id)!);
    logActivity(session, "create", "product", id, `Menambahkan produk "${name}"`);
    await notifyWebRevalidate();
    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Slug produk sudah ada." }, { status: 409 });
  }
}
