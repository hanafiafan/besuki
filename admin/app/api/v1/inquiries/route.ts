import { NextResponse } from "next/server";
import { authenticateApiRequest, corsApiHeaders } from "@/lib/api-auth";
import { getDb, logActivity, mapInquiry } from "@/lib/db";

const VALID_STATUS = new Set(["baru", "diproses", "selesai", "arsip"]);

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsApiHeaders() });
}

export async function GET(req: Request) {
  const auth = await authenticateApiRequest(req, "read");
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "";
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const limit = Math.min(200, Math.max(1, Number(searchParams.get("limit") || 50)));

  const db = getDb();
  let items = db.prepare("SELECT * FROM inquiries ORDER BY id DESC").all().map(mapInquiry);
  if (status && status !== "semua") items = items.filter((i) => i.status === status);
  if (q) items = items.filter((i) => [i.nama, i.kontak, i.subjek, i.pesan, i.notes].some((f) => f.toLowerCase().includes(q)));

  return NextResponse.json({ total: items.length, items: items.slice(0, limit) }, { headers: corsApiHeaders() });
}

export async function PATCH(req: Request) {
  const auth = await authenticateApiRequest(req, "write:inquiries");
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const id = Number(body?.id ?? 0);
  if (!id) {
    return NextResponse.json({ error: "missing_id", message: "Sertakan 'id' pesan yang ingin diperbarui." }, { status: 422, headers: corsApiHeaders() });
  }

  const db = getDb();
  const existing = db.prepare("SELECT * FROM inquiries WHERE id = ?").get(id);
  if (!existing) {
    return NextResponse.json({ error: "not_found", message: "Pesan tidak ditemukan." }, { status: 404, headers: corsApiHeaders() });
  }

  const status = VALID_STATUS.has(String(body?.status)) ? String(body.status) : String(existing.status);
  const notes = typeof body?.notes === "string" ? body.notes.slice(0, 2000) : String(existing.notes ?? "");

  db.prepare("UPDATE inquiries SET status = ?, notes = ?, updated_at = datetime('now') WHERE id = ?").run(status, notes, id);
  const item = mapInquiry(db.prepare("SELECT * FROM inquiries WHERE id = ?").get(id)!);
  logActivity({ id: auth.actor.id, name: auth.actor.name }, "update", "inquiry", id, `API memperbarui pesan #${id} (${item.nama}) -> ${status}`);

  return NextResponse.json({ item }, { headers: corsApiHeaders() });
}
