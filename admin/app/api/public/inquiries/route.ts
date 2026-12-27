import { NextResponse } from "next/server";
import { getDb, logActivity } from "@/lib/db";

export async function POST(req: Request) {
  const expectedSecret = process.env.INQUIRY_WEBHOOK_SECRET?.trim();
  if (expectedSecret) {
    const provided = req.headers.get("x-webhook-secret")?.trim();
    if (provided !== expectedSecret) {
      return NextResponse.json({ message: "Kunci webhook tidak valid." }, { status: 401 });
    }
  }

  const body = await req.json().catch(() => null);
  const nama = String(body?.nama ?? "").trim();
  const kontak = String(body?.kontak ?? "").trim();
  const subjek = String(body?.subjek ?? "Lainnya").trim();
  const pesan = String(body?.pesan ?? "").trim();
  const source = String(body?.source ?? "besuki-web").trim();

  if (nama.length < 2 || kontak.length < 5 || pesan.length < 10) {
    return NextResponse.json({ message: "Data formulir tidak lengkap." }, { status: 422 });
  }

  const db = getDb();
  const result = db
    .prepare("INSERT INTO inquiries (nama, kontak, subjek, pesan, source, status) VALUES (?, ?, ?, ?, ?, 'baru')")
    .run(nama.slice(0, 80), kontak.slice(0, 120), subjek.slice(0, 80), pesan.slice(0, 2500), source.slice(0, 40));

  const id = Number(result.lastInsertRowid);
  logActivity({ name: "Website Publik" }, "create", "inquiry", id, `Pesan baru (${subjek}) dari ${nama}`);

  return NextResponse.json({ id, message: "Pesan tersimpan di panel admin Besuki." }, { status: 201 });
}
