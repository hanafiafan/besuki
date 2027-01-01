import { NextResponse } from "next/server";
import { createSessionToken, isLoginRateLimited, SESSION_COOKIE, verifyPassword } from "@/lib/auth";
import { getDb, logActivity } from "@/lib/db";
import type { UserRole } from "@/lib/types";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "lokal";
  if (isLoginRateLimited(ip)) {
    return NextResponse.json({ message: "Terlalu banyak percobaan masuk. Coba lagi 15 menit lagi." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const email = String(body?.email ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "");
  if (!email || !password) {
    return NextResponse.json({ message: "Masukkan email dan kata sandi." }, { status: 400 });
  }

  const db = getDb();
  const row = db.prepare("SELECT id, name, email, password_hash, role, active FROM users WHERE lower(email) = ?").get(email);
  if (!row || !Boolean(row.active) || !verifyPassword(password, String(row.password_hash))) {
    return NextResponse.json({ message: "Email atau kata sandi tidak cocok." }, { status: 401 });
  }

  const user = {
    id: Number(row.id),
    name: String(row.name),
    email: String(row.email),
    role: (String(row.role) === "admin" ? "admin" : "editor") as UserRole,
  };

  db.prepare("UPDATE users SET last_login_at = datetime('now') WHERE id = ?").run(user.id);
  logActivity(user, "login", "auth", user.id, `Masuk dari ${ip}`);

  const token = createSessionToken(user);
  const res = NextResponse.json({ user });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_CMS_URL?.startsWith("http://localhost"),
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
