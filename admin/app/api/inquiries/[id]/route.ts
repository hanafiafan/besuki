import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapInquiry } from "@/lib/db";

const VALID_STATUS = new Set(["baru", "diproses", "selesai", "arsip"]);
type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const body = await req.json().catch(() => null);
  const db = getDb();
  const existing = db.prepare("SELECT * FROM inquiries WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Pesan tidak ditemukan." }, { status: 404 });

  const status = VALID_STATUS.has(String(body?.status)) ? String(body.status) : String(existing.status);
  const notes = typeof body?.notes === "string" ? body.notes.slice(0, 2000) : String(existing.notes ?? "");

  db.prepare("UPDATE inquiries SET status = ?, notes = ?, updated_at = datetime('now') WHERE id = ?").run(status, notes, numId);
  const item = mapInquiry(db.prepare("SELECT * FROM inquiries WHERE id = ?").get(numId)!);
  logActivity(session, "update", "inquiry", numId, `Ubah status pesan ${item.nama} menjadi "${status}"`);
  return NextResponse.json({ item });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT nama FROM inquiries WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Pesan tidak ditemukan." }, { status: 404 });

  db.prepare("DELETE FROM inquiries WHERE id = ?").run(numId);
  logActivity(session, "delete", "inquiry", numId, `Menghapus pesan dari ${String(existing.nama)}`);
  return NextResponse.json({ ok: true });
}
