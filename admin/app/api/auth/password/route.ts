import { NextResponse } from "next/server";
import { getSession, hashPassword, verifyPassword } from "@/lib/auth";
import { getDb, logActivity } from "@/lib/db";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const currentPassword = String(body?.currentPassword ?? "");
  const newPassword = String(body?.newPassword ?? "");
  if (newPassword.length < 8) {
    return NextResponse.json({ message: "Kata sandi baru minimal 8 karakter." }, { status: 422 });
  }

  const db = getDb();
  const row = db.prepare("SELECT password_hash FROM users WHERE id = ?").get(session.id);
  if (!row || !verifyPassword(currentPassword, String(row.password_hash))) {
    return NextResponse.json({ message: "Kata sandi saat ini tidak sesuai." }, { status: 400 });
  }

  db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hashPassword(newPassword), session.id);
  logActivity(session, "update", "password", session.id, "Mengganti kata sandi akun sendiri");
  return NextResponse.json({ message: "Kata sandi diperbarui." });
}
