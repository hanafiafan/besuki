import { NextResponse } from "next/server";
import { generateRawApiToken, VALID_SCOPES } from "@/lib/api-auth";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapApiToken } from "@/lib/db";
import type { ApiTokenScope } from "@/lib/types";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db.prepare("SELECT * FROM api_tokens ORDER BY id DESC").all().map(mapApiToken);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  if (name.length < 2) {
    return NextResponse.json({ message: "Beri nama token (mis. Claude AI atau ChatGPT)." }, { status: 422 });
  }

  const rawScopes = Array.isArray(body?.scopes) ? body.scopes : ["read"];
  const scopes = Array.from(
    new Set(["read", ...rawScopes.filter((s: unknown) => VALID_SCOPES.includes(s as ApiTokenScope))])
  ) as ApiTokenScope[];

  const days = Number(body?.expiresInDays ?? 0);
  const expiresAt =
    days > 0
      ? new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString().replace("T", " ").slice(0, 19)
      : null;

  const { raw, prefix, hash } = generateRawApiToken();
  const db = getDb();
  const res = db
    .prepare(
      "INSERT INTO api_tokens (name, token_prefix, token_hash, scopes_json, active, expires_at, created_by) VALUES (?, ?, ?, ?, 1, ?, ?)"
    )
    .run(name.slice(0, 80), prefix, hash, JSON.stringify(scopes), expiresAt, session.name);

  const id = Number(res.lastInsertRowid);
  const item = mapApiToken(db.prepare("SELECT * FROM api_tokens WHERE id = ?").get(id)!);
  logActivity(session, "create", "api_token", id, `Membuat token API "${name}" (izin: ${scopes.join(", ")})`);

  return NextResponse.json({ item, rawToken: raw }, { status: 201 });
}
