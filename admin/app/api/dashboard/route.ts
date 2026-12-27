import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, mapInquiry, mapLog } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const count = (sql: string) => Number(db.prepare(sql).get()?.c ?? 0);

  const stats = {
    inquiriesNew: count("SELECT COUNT(*) as c FROM inquiries WHERE status = 'baru'"),
    inquiriesTotal: count("SELECT COUNT(*) as c FROM inquiries"),
    articlesPublished: count("SELECT COUNT(*) as c FROM articles WHERE status = 'published'"),
    articlesDraft: count("SELECT COUNT(*) as c FROM articles WHERE status = 'draft'"),
    productsPublished: count("SELECT COUNT(*) as c FROM products WHERE published = 1"),
    brandsActive: count("SELECT COUNT(*) as c FROM brand_lines WHERE active = 1"),
    galleryPublished: count("SELECT COUNT(*) as c FROM gallery_items WHERE published = 1"),
    jobsOpen: count("SELECT COUNT(*) as c FROM jobs WHERE status = 'published'"),
    mediaCount: count("SELECT COUNT(*) as c FROM media_files"),
    aiPhotoCount: count("SELECT COUNT(*) as c FROM gallery_items WHERE src LIKE '%/img/generated/%' AND published = 1"),
  };

  const recentInquiries = db
    .prepare("SELECT * FROM inquiries ORDER BY CASE status WHEN 'baru' THEN 0 WHEN 'diproses' THEN 1 ELSE 2 END, id DESC LIMIT 6")
    .all()
    .map(mapInquiry);

  const recentLogs = db
    .prepare("SELECT * FROM activity_logs ORDER BY id DESC LIMIT 10")
    .all()
    .map(mapLog);

  return NextResponse.json({ stats, recentInquiries, recentLogs });
}
