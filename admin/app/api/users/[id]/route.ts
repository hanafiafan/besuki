import { NextResponse } from "next/server";
import { getSession, hashPassword } from "@/lib/auth";
import { getDb, logActivity } from "@/lib/db";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ message: "Hanya admin yang bisa mengubah akun." }, { status: 403 });

  const { id } = await params;
  const numId = Number(id);
  const db = getDb();
  const existing = db.prepare("SELECT * FROM users WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Akun tidak ditemukan." }, { status: 404 });

  const body = await req.json().catch(() => null);
  const role = body?.role === "admin" || body?.role === "editor" ? body.role : String(existing.role);
  const active = typeof body?.active === "boolean" ? (body.active ? 1 : 0) : Number(existing.active);
  if (numId === session.id && active === 0) {
    return NextResponse.json({ message: "Akun yang sedang digunakan tidak bisa dinonaktifkan." }, { status: 400 });
  }

  if (typeof body?.password === "string" && body.password.length >= 8) {
    db.prepare("UPDATE users SET role = ?, active = ?, password_hash = ? WHERE id = ?").run(
      role,
      active,
      hashPassword(body.password),
      numId
    );
  } else {
    db.prepare("UPDATE users SET role = ?, active = ? WHERE id = ?").run(role, active, numId);
  }

  logActivity(session, "update", "user", numId, `Memperbarui akun ${String(existing.email)} (${role}, aktif=${Boolean(active)})`);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ message: "Hanya admin yang bisa menghapus akun." }, { status: 403 });

  const { id } = await params;
  const numId = Number(id);
  if (numId === session.id) {
    return NextResponse.json({ message: "Akun sendiri tidak dapat dihapus." }, { status: 400 });
  }
  const db = getDb();
  const existing = db.prepare("SELECT email FROM users WHERE id = ?").get(numId);
  if (!existing) return NextResponse.json({ message: "Akun tidak ditemukan." }, { status: 404 });

  db.prepare("DELETE FROM users WHERE id = ?").run(numId);
  logActivity(session, "delete", "user", numId, `Menghapus akun ${String(existing.email)}`);
  return NextResponse.json({ ok: true });
}
