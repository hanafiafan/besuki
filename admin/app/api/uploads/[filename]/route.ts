import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getUploadDir } from "@/lib/storage";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

type Ctx = { params: Promise<{ filename: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { filename } = await params;
  const safe = path.basename(filename);
  const filePath = path.join(getUploadDir(), safe);
  if (!fs.existsSync(filePath)) {
    return new NextResponse("Not found", { status: 404 });
  }
  const ext = path.extname(safe).toLowerCase();
  const contentType = MIME_BY_EXT[ext] || "application/octet-stream";
  const data = fs.readFileSync(filePath);
  return new NextResponse(data, {
    headers: {
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
