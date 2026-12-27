import { NextResponse } from "next/server";
import { authenticateApiRequest, corsApiHeaders } from "@/lib/api-auth";
import { getDb, logActivity, mapArticle } from "@/lib/db";
import { notifyWebRevalidate, slugify } from "@/lib/revalidate";

const VALID_TAGS = new Set(["Berita", "Kegiatan", "CSR"]);

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsApiHeaders() });
}

export async function GET(req: Request) {
  const auth = await authenticateApiRequest(req, "read");
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "";
  const db = getDb();
  let items = db.prepare("SELECT * FROM articles ORDER BY id DESC").all().map(mapArticle);
  if (status === "published" || status === "draft") items = items.filter((a) => a.status === status);
  return NextResponse.json({ total: items.length, items }, { headers: corsApiHeaders() });
}

export async function POST(req: Request) {
  const auth = await authenticateApiRequest(req, "write:content");
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const title = String(body?.title ?? "").trim();
  const slug = slugify(String(body?.slug || title));
  const dateLabel =
    String(body?.date_label ?? "").trim() ||
    new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
  const tag = VALID_TAGS.has(String(body?.tag)) ? String(body.tag) : "Berita";
  const img = String(body?.img ?? "").trim() || "/img/generated/factory-hygienic.jpg";
  const excerpt = String(body?.excerpt ?? "").trim();
  const paragraphs = Array.isArray(body?.body)
    ? body.body.map((p: unknown) => String(p).trim()).filter(Boolean)
    : String(body?.body ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const status = body?.status === "published" ? "published" : "draft";

  if (title.length < 4 || !slug || excerpt.length < 10 || paragraphs.length === 0) {
    return NextResponse.json(
      { error: "validation_error", message: "Wajib menyertakan title, excerpt (min 10 karakter), dan body (array paragraf atau teks)." },
      { status: 422, headers: corsApiHeaders() }
    );
  }

  const db = getDb();
  try {
    const res = db
      .prepare("INSERT INTO articles (slug, title, date_label, tag, img, excerpt, body_json, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .run(slug, title, dateLabel, tag, img, excerpt, JSON.stringify(paragraphs), status);
    const id = Number(res.lastInsertRowid);
    const item = mapArticle(db.prepare("SELECT * FROM articles WHERE id = ?").get(id)!);
    logActivity({ id: auth.actor.id, name: auth.actor.name }, "create", "article", id, `API membuat berita "${title}" (${status})`);
    await notifyWebRevalidate();
    return NextResponse.json({ item }, { status: 201, headers: corsApiHeaders() });
  } catch {
    return NextResponse.json({ error: "conflict", message: "Slug berita sudah digunakan." }, { status: 409, headers: corsApiHeaders() });
  }
}

export async function PATCH(req: Request) {
  const auth = await authenticateApiRequest(req, "write:content");
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const db = getDb();
  const existing = body?.id
    ? db.prepare("SELECT * FROM articles WHERE id = ?").get(Number(body.id))
    : body?.slug
      ? db.prepare("SELECT * FROM articles WHERE slug = ?").get(String(body.slug))
      : undefined;

  if (!existing) {
    return NextResponse.json({ error: "not_found", message: "Berita tidak ditemukan (kirim id atau slug)." }, { status: 404, headers: corsApiHeaders() });
  }

  const numId = Number(existing.id);
  const title = typeof body?.title === "string" ? body.title.trim() : String(existing.title);
  const slug = typeof body?.new_slug === "string" ? slugify(body.new_slug) : String(existing.slug);
  const dateLabel = typeof body?.date_label === "string" ? body.date_label.trim() : String(existing.date_label);
  const tag = VALID_TAGS.has(String(body?.tag)) ? String(body.tag) : String(existing.tag);
  const img = typeof body?.img === "string" && body.img.trim() ? body.img.trim() : String(existing.img);
  const excerpt = typeof body?.excerpt === "string" ? body.excerpt.trim() : String(existing.excerpt);
  const paragraphs = Array.isArray(body?.body)
    ? body.body.map((p: unknown) => String(p).trim()).filter(Boolean)
    : typeof body?.body === "string"
      ? body.body.split(/\n\s*\n/).map((p: string) => p.trim()).filter(Boolean)
      : (JSON.parse(String(existing.body_json)) as string[]);
  const status = body?.status === "published" || body?.status === "draft" ? body.status : String(existing.status);

  db.prepare(
    "UPDATE articles SET slug = ?, title = ?, date_label = ?, tag = ?, img = ?, excerpt = ?, body_json = ?, status = ?, updated_at = datetime('now') WHERE id = ?"
  ).run(slug, title, dateLabel, tag, img, excerpt, JSON.stringify(paragraphs), status, numId);

  const item = mapArticle(db.prepare("SELECT * FROM articles WHERE id = ?").get(numId)!);
  logActivity({ id: auth.actor.id, name: auth.actor.name }, "update", "article", numId, `API memperbarui berita "${title}" (${status})`);
  await notifyWebRevalidate();
  return NextResponse.json({ item }, { headers: corsApiHeaders() });
}

export async function DELETE(req: Request) {
  const auth = await authenticateApiRequest(req, "write:content");
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id") || 0);
  const db = getDb();
  const existing = db.prepare("SELECT title FROM articles WHERE id = ?").get(id);
  if (!existing) {
    return NextResponse.json({ error: "not_found", message: "Berita tidak ditemukan." }, { status: 404, headers: corsApiHeaders() });
  }
  db.prepare("DELETE FROM articles WHERE id = ?").run(id);
  logActivity({ id: auth.actor.id, name: auth.actor.name }, "delete", "article", id, `API menghapus berita "${String(existing.title)}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true }, { headers: corsApiHeaders() });
}
