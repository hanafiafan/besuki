import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getSession } from "./auth";
import { getDb, mapApiToken } from "./db";
import type { ApiTokenScope } from "./types";

export const VALID_SCOPES: ApiTokenScope[] = [
  "read",
  "write:content",
  "write:inquiries",
  "write:settings",
];

export function generateRawApiToken(): { raw: string; prefix: string; hash: string } {
  const secretPart = randomBytes(28).toString("base64url");
  const raw = `bsk_live_${secretPart}`;
  const prefix = `${raw.slice(0, 15)}...${raw.slice(-4)}`;
  const hash = hashApiToken(raw);
  return { raw, prefix, hash };
}

export function hashApiToken(raw: string): string {
  return createHash("sha256").update(raw).digest("hex");
}

export interface ApiActor {
  type: "token" | "session";
  id: number;
  name: string;
  scopes: ApiTokenScope[];
}

export function corsApiHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-API-Key",
  };
}

export async function authenticateApiRequest(
  req: Request,
  requiredScope: ApiTokenScope
): Promise<{ ok: true; actor: ApiActor } | { ok: false; response: NextResponse }> {
  const authHeader = req.headers.get("authorization") || "";
  const apiKeyHeader = req.headers.get("x-api-key") || "";

  let rawToken = "";
  if (authHeader.toLowerCase().startsWith("bearer ")) {
    rawToken = authHeader.slice(7).trim();
  } else if (apiKeyHeader.trim()) {
    rawToken = apiKeyHeader.trim();
  }

  // 1. Autentikasi menggunakan API Token (bsk_live_...)
  if (rawToken) {
    const db = getDb();
    const tokenHash = hashApiToken(rawToken);
    const row = db.prepare("SELECT * FROM api_tokens WHERE token_hash = ?").get(tokenHash);
    if (!row) {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "invalid_token", message: "Token API tidak dikenali atau sudah dihapus." },
          { status: 401, headers: corsApiHeaders() }
        ),
      };
    }

    const token = mapApiToken(row);
    if (!token.active) {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "token_disabled", message: "Token API ini sedang dinonaktifkan di panel admin." },
          { status: 403, headers: corsApiHeaders() }
        ),
      };
    }

    if (token.expires_at && new Date(token.expires_at + "Z").getTime() < Date.now()) {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "token_expired", message: "Masa berlaku token API ini telah habis." },
          { status: 401, headers: corsApiHeaders() }
        ),
      };
    }

    if (!token.scopes.includes(requiredScope)) {
      return {
        ok: false,
        response: NextResponse.json(
          {
            error: "insufficient_scope",
            message: `Token ini tidak memiliki izin "${requiredScope}". Izin aktif: ${token.scopes.join(", ")}.`,
            required_scope: requiredScope,
            active_scopes: token.scopes,
          },
          { status: 403, headers: corsApiHeaders() }
        ),
      };
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "lokal";
    db.prepare(
      "UPDATE api_tokens SET last_used_at = datetime('now'), last_used_ip = ?, usage_count = usage_count + 1 WHERE id = ?"
    ).run(ip, token.id);

    return {
      ok: true,
      actor: {
        type: "token",
        id: token.id,
        name: `AI Token (${token.name})`,
        scopes: token.scopes,
      },
    };
  }

  // 2. Fallback: sesi login browser admin (untuk Interactive API Playground di UI)
  const session = await getSession();
  if (session) {
    return {
      ok: true,
      actor: {
        type: "session",
        id: session.id,
        name: session.name,
        scopes: VALID_SCOPES,
      },
    };
  }

  return {
    ok: false,
    response: NextResponse.json(
      {
        error: "missing_authentication",
        message: "Sertakan header 'Authorization: Bearer bsk_live_...' atau 'X-API-Key: bsk_live_...'.",
      },
      { status: 401, headers: corsApiHeaders() }
    ),
  };
}
