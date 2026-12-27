import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity } from "@/lib/db";
import { getUploadDir } from "@/lib/storage";

type Ctx = { params: Promise<{ id: string }> };

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const row = db.prepare("SELECT filename, original_name FROM media_files WHERE id = ?").get(numId);
  if (!row) return NextResponse.json({ message: "Berkas tidak ditemukan." }, { status: 404 });

  const filePath = path.join(getUploadDir(), path.basename(String(row.filename)));
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

  db.prepare("DELETE FROM media_files WHERE id = ?").run(numId);
  logActivity(session, "delete", "media", numId, `Menghapus media ${String(row.original_name)}`);
  return NextResponse.json({ ok: true });
}
