import { NextResponse } from "next/server";
import { getSession, SESSION_COOKIE } from "@/lib/auth";
import { logActivity } from "@/lib/db";

export async function POST() {
  const session = await getSession();
  if (session) {
    logActivity(session, "logout", "auth", session.id, "Keluar dari panel admin");
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  return res;
}
