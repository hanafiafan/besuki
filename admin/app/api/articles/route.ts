import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapArticle } from "@/lib/db";
import { notifyWebRevalidate, slugify } from "@/lib/revalidate";

const VALID_TAGS = new Set(["Berita", "Kegiatan", "CSR"]);

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db.prepare("SELECT * FROM articles ORDER BY id DESC").all().map(mapArticle);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const title = String(body?.title ?? "").trim();
  const slug = slugify(String(body?.slug || title));
  const dateLabel = String(body?.date_label ?? "").trim() || new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
  const tag = VALID_TAGS.has(String(body?.tag)) ? String(body.tag) : "Berita";
  const img = String(body?.img ?? "").trim() || "/img/generated/factory-hygienic.jpg";
  const excerpt = String(body?.excerpt ?? "").trim();
  const paragraphs = Array.isArray(body?.body)
    ? body.body.map((p: unknown) => String(p).trim()).filter(Boolean)
    : String(body?.body ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const status = body?.status === "published" ? "published" : "draft";

  if (title.length < 4 || !slug || excerpt.length < 10 || paragraphs.length === 0) {
    return NextResponse.json({ message: "Lengkapi judul, ringkasan, dan minimal satu paragraf isi." }, { status: 422 });
  }

  const db = getDb();
  try {
    const res = db
      .prepare("INSERT INTO articles (slug, title, date_label, tag, img, excerpt, body_json, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .run(slug, title, dateLabel, tag, img, excerpt, JSON.stringify(paragraphs), status);
    const id = Number(res.lastInsertRowid);
    const item = mapArticle(db.prepare("SELECT * FROM articles WHERE id = ?").get(id)!);
    logActivity(session, "create", "article", id, `Membuat berita "${title}" (${status})`);
    await notifyWebRevalidate();
    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Slug berita sudah digunakan. Ubah slug lalu simpan ulang." }, { status: 409 });
  }
}
