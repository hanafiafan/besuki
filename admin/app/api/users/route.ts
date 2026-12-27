import { NextResponse } from "next/server";
import { getSession, hashPassword } from "@/lib/auth";
import { getDb, logActivity } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db
    .prepare("SELECT id, name, email, role, active, created_at, last_login_at FROM users ORDER BY id ASC")
    .all()
    .map((r) => ({
      id: Number(r.id),
      name: String(r.name),
      email: String(r.email),
      role: String(r.role),
      active: Boolean(r.active),
      created_at: String(r.created_at ?? ""),
      last_login_at: r.last_login_at ? String(r.last_login_at) : null,
    }));
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ message: "Hanya admin yang bisa menambah akun." }, { status: 403 });

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "");
  const role = body?.role === "admin" ? "admin" : "editor";

  if (name.length < 2 || !email.includes("@") || password.length < 8) {
    return NextResponse.json({ message: "Nama, email valid, dan kata sandi (min. 8 karakter) wajib diisi." }, { status: 422 });
  }

  const db = getDb();
  try {
    const res = db
      .prepare("INSERT INTO users (name, email, password_hash, role, active) VALUES (?, ?, ?, ?, 1)")
      .run(name, email, hashPassword(password), role);
    const id = Number(res.lastInsertRowid);
    logActivity(session, "create", "user", id, `Menambah akun ${email} (${role})`);
    return NextResponse.json({ id, name, email, role, active: true }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Email sudah terdaftar." }, { status: 409 });
  }
}
