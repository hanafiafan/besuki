import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { SessionUser, UserRole } from "./types";

export const SESSION_COOKIE = "besuki_cms_session";
const SESSION_TTL_SEC = 60 * 60 * 24 * 7; // 7 hari

function getSecret(): string {
  const secret = process.env.CMS_SESSION_SECRET?.trim();
  if (process.env.NODE_ENV === "production") {
    if (!secret || secret.length < 24 || secret.includes("ganti-dengan-rahasia")) {
      throw new Error("CMS_SESSION_SECRET wajib diset (minimal 24 karakter acak) di lingkungan produksi.");
    }
    return secret;
  }
  return secret || "besuki-dev-session-secret-local-2026-change-in-prod";
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hashHex] = stored.split(":");
  if (!salt || !hashHex) return false;
  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hashHex, "hex");
  if (candidate.length !== expected.length) return false;
  return timingSafeEqual(candidate, expected);
}

interface TokenPayload {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  exp: number;
}

export function createSessionToken(user: SessionUser): string {
  const payload: TokenPayload = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SEC,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = createHmac("sha256", getSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionUser | null {
  if (!token) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expectedSig = createHmac("sha256", getSecret()).update(encoded).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as TokenPayload;
    if (!parsed || typeof parsed.id !== "number" || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return { id: parsed.id, name: parsed.name, email: parsed.email, role: parsed.role };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

// Pembatasan percobaan login sederhana per IP (10 kali / 15 menit).
const loginAttempts = new Map<string, number[]>();
export function isLoginRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  if (loginAttempts.size > 2000) loginAttempts.clear();
  const recent = (loginAttempts.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  loginAttempts.set(ip, recent);
  return recent.length > 10;
}
