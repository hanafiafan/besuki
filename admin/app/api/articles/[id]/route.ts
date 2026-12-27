import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapArticle } from "@/lib/db";
import { notifyWebRevalidate, slugify } from "@/lib/revalidate";

const VALID_TAGS = new Set(["Berita", "Kegiatan", "CSR"]);
type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT * FROM articles WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Berita tidak ditemukan." }, { status: 404 });

  const body = await req.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : String(existing.title);
  const slug = typeof body?.slug === "string" ? slugify(body.slug) : String(existing.slug);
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

  if (title.length < 4 || !slug || excerpt.length < 10 || paragraphs.length === 0) {
    return NextResponse.json({ message: "Judul, slug, ringkasan, dan isi berita wajib diisi." }, { status: 422 });
  }

  try {
    db.prepare(
      "UPDATE articles SET slug = ?, title = ?, date_label = ?, tag = ?, img = ?, excerpt = ?, body_json = ?, status = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(slug, title, dateLabel, tag, img, excerpt, JSON.stringify(paragraphs), status, numId);
    const item = mapArticle(db.prepare("SELECT * FROM articles WHERE id = ?").get(numId)!);
    logActivity(session, "update", "article", numId, `Memperbarui berita "${title}" (${status})`);
    await notifyWebRevalidate();
    return NextResponse.json({ item });
  } catch {
    return NextResponse.json({ message: "Slug sudah dipakai berita lain." }, { status: 409 });
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT title FROM articles WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Berita tidak ditemukan." }, { status: 404 });

  db.prepare("DELETE FROM articles WHERE id = ?").run(numId);
  logActivity(session, "delete", "article", numId, `Menghapus berita "${String(existing.title)}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true });
}
