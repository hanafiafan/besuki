import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, logActivity, mapMedia } from "@/lib/db";
import { getUploadDir } from "@/lib/storage";

const ALLOWED_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/svg+xml": ".svg",
};
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db.prepare("SELECT * FROM media_files ORDER BY id DESC").all().map(mapMedia);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const formData = await req.formData().catch(() => null);
  const file = formData?.get("file");
  const alt = String(formData?.get("alt") ?? "").trim();

  if (!(file instanceof File)) {
    return NextResponse.json({ message: "Pilih berkas gambar terlebih dahulu." }, { status: 400 });
  }
  const ext = ALLOWED_MIME[file.type];
  if (!ext) {
    return NextResponse.json({ message: "Format gambar harus JPG, PNG, WebP, atau SVG." }, { status: 422 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ message: "Ukuran gambar maksimal 5 MB." }, { status: 422 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeBase = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "gambar";
  const filename = `${Date.now()}-${randomBytes(3).toString("hex")}-${safeBase}${ext}`;

  const uploadDir = getUploadDir();
  fs.writeFileSync(path.join(uploadDir, filename), buffer);

  const url = `/api/uploads/${filename}`;
  const db = getDb();
  const res = db
    .prepare("INSERT INTO media_files (filename, original_name, mime_type, size_bytes, url, alt, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(filename, file.name.slice(0, 140), file.type, file.size, url, alt.slice(0, 200), session.name);

  const id = Number(res.lastInsertRowid);
  const item = mapMedia(db.prepare("SELECT * FROM media_files WHERE id = ?").get(id)!);
  logActivity(session, "upload", "media", id, `Mengunggah ${file.name}`);

  return NextResponse.json({ item }, { status: 201 });
}
