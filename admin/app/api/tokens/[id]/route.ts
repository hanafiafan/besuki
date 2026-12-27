import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapApiToken } from "@/lib/db";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT * FROM api_tokens WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Token tidak ditemukan." }, { status: 404 });

  const body = await req.json().catch(() => null);
  const active = typeof body?.active === "boolean" ? (body.active ? 1 : 0) : Number(existing.active);

  db.prepare("UPDATE api_tokens SET active = ? WHERE id = ?").run(active, numId);
  const item = mapApiToken(db.prepare("SELECT * FROM api_tokens WHERE id = ?").get(numId)!);
  logActivity(
    session,
    "update",
    "api_token",
    numId,
    `${active ? "Mengaktifkan" : "Menonaktifkan"} token API "${item.name}"`
  );
  return NextResponse.json({ item });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT name FROM api_tokens WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Token tidak ditemukan." }, { status: 404 });

  db.prepare("DELETE FROM api_tokens WHERE id = ?").run(numId);
  logActivity(session, "delete", "api_token", numId, `Mencabut & menghapus token API "${String(existing.name)}"`);
  return NextResponse.json({ ok: true });
}
