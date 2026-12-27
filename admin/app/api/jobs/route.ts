import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapJob } from "@/lib/db";
import { notifyWebRevalidate } from "@/lib/revalidate";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db.prepare("SELECT * FROM jobs ORDER BY id DESC").all().map(mapJob);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const title = String(body?.title ?? "").trim();
  const dept = String(body?.dept ?? "Produksi").trim();
  const type = String(body?.type ?? "Penuh waktu").trim();
  const loc = String(body?.loc ?? "Ampel, Boyolali").trim();
  const summary = String(body?.summary ?? "").trim();
  const status = body?.status === "published" || body?.status === "closed" ? body.status : "draft";

  if (!title || !summary) return NextResponse.json({ message: "Judul posisi dan ringkasan wajib diisi." }, { status: 422 });

  const db = getDb();
  const res = db
    .prepare("INSERT INTO jobs (title, dept, type, loc, summary, status) VALUES (?, ?, ?, ?, ?, ?)")
    .run(title, dept, type, loc, summary, status);
  const id = Number(res.lastInsertRowid);
  const item = mapJob(db.prepare("SELECT * FROM jobs WHERE id = ?").get(id)!);
  logActivity(session, "create", "job", id, `Menambah lowongan "${title}" (${status})`);
  await notifyWebRevalidate();
  return NextResponse.json({ item }, { status: 201 });
}
