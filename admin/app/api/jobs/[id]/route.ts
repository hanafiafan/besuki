import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapJob } from "@/lib/db";
import { notifyWebRevalidate } from "@/lib/revalidate";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT * FROM jobs WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Lowongan tidak ditemukan." }, { status: 404 });

  const body = await req.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : String(existing.title);
  const dept = typeof body?.dept === "string" ? body.dept.trim() : String(existing.dept);
  const type = typeof body?.type === "string" ? body.type.trim() : String(existing.type);
  const loc = typeof body?.loc === "string" ? body.loc.trim() : String(existing.loc);
  const summary = typeof body?.summary === "string" ? body.summary.trim() : String(existing.summary);
  const status = body?.status === "published" || body?.status === "draft" || body?.status === "closed" ? body.status : String(existing.status);

  db.prepare("UPDATE jobs SET title = ?, dept = ?, type = ?, loc = ?, summary = ?, status = ?, updated_at = datetime('now') WHERE id = ?").run(
    title,
    dept,
    type,
    loc,
    summary,
    status,
    numId
  );
  const item = mapJob(db.prepare("SELECT * FROM jobs WHERE id = ?").get(numId)!);
  logActivity(session, "update", "job", numId, `Memperbarui lowongan "${title}" (${status})`);
  await notifyWebRevalidate();
  return NextResponse.json({ item });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT title FROM jobs WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Lowongan tidak ditemukan." }, { status: 404 });

  db.prepare("DELETE FROM jobs WHERE id = ?").run(numId);
  logActivity(session, "delete", "job", numId, `Menghapus lowongan "${String(existing.title)}"`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true });
}
