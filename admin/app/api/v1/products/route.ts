import { NextResponse } from "next/server";
import { authenticateApiRequest, corsApiHeaders } from "@/lib/api-auth";
import { getDb, logActivity, mapBrand, mapProduct } from "@/lib/db";
import { notifyWebRevalidate, slugify } from "@/lib/revalidate";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsApiHeaders() });
}

export async function GET(req: Request) {
  const auth = await authenticateApiRequest(req, "read");
  if (!auth.ok) return auth.response;

  const db = getDb();
  const products = db.prepare("SELECT * FROM products ORDER BY sort_order ASC, id ASC").all().map(mapProduct);
  const brands = db.prepare("SELECT * FROM brand_lines ORDER BY sort_order ASC, id ASC").all().map(mapBrand);
  return NextResponse.json({ products, brands }, { headers: corsApiHeaders() });
}

export async function POST(req: Request) {
  const auth = await authenticateApiRequest(req, "write:content");
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const db = getDb();

  if (body?.entity === "brand") {
    const name = String(body?.name ?? "").trim();
    const meat = String(body?.meat ?? "Abon sapi").trim();
    const variants = String(body?.variants ?? "").trim();
    const productSlug = String(body?.product_slug ?? "abon-sapi").trim();
    if (!name) return NextResponse.json({ error: "validation_error", message: "Nama merek wajib diisi." }, { status: 422, headers: corsApiHeaders() });

    const maxOrder = Number(db.prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM brand_lines").get()?.m ?? 0);
    const res = db
      .prepare("INSERT INTO brand_lines (name, meat, variants, product_slug, sort_order, active) VALUES (?, ?, ?, ?, ?, 1)")
      .run(name, meat, variants, productSlug, maxOrder + 1);
    const id = Number(res.lastInsertRowid);
    const brand = mapBrand(db.prepare("SELECT * FROM brand_lines WHERE id = ?").get(id)!);
    logActivity({ id: auth.actor.id, name: auth.actor.name }, "create", "brand", id, `API menambah merek "${name}"`);
    await notifyWebRevalidate();
    return NextResponse.json({ brand }, { status: 201, headers: corsApiHeaders() });
  }

  const name = String(body?.name ?? "").trim();
  const slug = slugify(String(body?.slug || name));
  const groupLabel = String(body?.group_label ?? "Abon · BPOM RI MD").trim();
  const img = String(body?.img ?? "/img/generated/product-abon-sapi.jpg").trim();
  const summary = String(body?.summary ?? "").trim();
  const description = Array.isArray(body?.description) ? body.description.map(String) : [];
  const facts = Array.isArray(body?.facts) ? body.facts : [];

  if (!name || !slug || !summary) {
    return NextResponse.json({ error: "validation_error", message: "Wajib menyertakan name dan summary produk." }, { status: 422, headers: corsApiHeaders() });
  }

  const maxOrder = Number(db.prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM products").get()?.m ?? 0);
  try {
    const res = db
      .prepare("INSERT INTO products (slug, name, group_label, img, summary, description_json, facts_json, sort_order, published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)")
      .run(slug, name, groupLabel, img, summary, JSON.stringify(description), JSON.stringify(facts), maxOrder + 1);
    const id = Number(res.lastInsertRowid);
    const product = mapProduct(db.prepare("SELECT * FROM products WHERE id = ?").get(id)!);
    logActivity({ id: auth.actor.id, name: auth.actor.name }, "create", "product", id, `API menambah produk "${name}"`);
    await notifyWebRevalidate();
    return NextResponse.json({ product }, { status: 201, headers: corsApiHeaders() });
  } catch {
    return NextResponse.json({ error: "conflict", message: "Slug produk sudah ada." }, { status: 409, headers: corsApiHeaders() });
  }
}

export async function PATCH(req: Request) {
  const auth = await authenticateApiRequest(req, "write:content");
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const db = getDb();
  const existing = body?.id
    ? db.prepare("SELECT * FROM products WHERE id = ?").get(Number(body.id))
    : body?.slug
      ? db.prepare("SELECT * FROM products WHERE slug = ?").get(String(body.slug))
      : undefined;

  if (!existing) {
    return NextResponse.json({ error: "not_found", message: "Produk tidak ditemukan (kirim id atau slug)." }, { status: 404, headers: corsApiHeaders() });
  }

  const numId = Number(existing.id);
  const name = typeof body?.name === "string" ? body.name.trim() : String(existing.name);
  const groupLabel = typeof body?.group_label === "string" ? body.group_label.trim() : String(existing.group_label);
  const img = typeof body?.img === "string" && body.img.trim() ? body.img.trim() : String(existing.img);
  const summary = typeof body?.summary === "string" ? body.summary.trim() : String(existing.summary);
  const description = Array.isArray(body?.description) ? body.description : JSON.parse(String(existing.description_json));
  const facts = Array.isArray(body?.facts) ? body.facts : JSON.parse(String(existing.facts_json));
  const published = typeof body?.published === "boolean" ? (body.published ? 1 : 0) : Number(existing.published);

  db.prepare(
    "UPDATE products SET name = ?, group_label = ?, img = ?, summary = ?, description_json = ?, facts_json = ?, published = ?, updated_at = datetime('now') WHERE id = ?"
  ).run(name, groupLabel, img, summary, JSON.stringify(description), JSON.stringify(facts), published, numId);

  const product = mapProduct(db.prepare("SELECT * FROM products WHERE id = ?").get(numId)!);
  logActivity({ id: auth.actor.id, name: auth.actor.name }, "update", "product", numId, `API memperbarui produk "${name}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ product }, { headers: corsApiHeaders() });
}
