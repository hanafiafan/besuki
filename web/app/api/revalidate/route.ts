import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const expected = process.env.CMS_REVALIDATE_SECRET?.trim();
  if (!expected) {
    return NextResponse.json({ message: "CMS_REVALIDATE_SECRET belum dikonfigurasi." }, { status: 503 });
  }

  const provided = req.headers.get("x-revalidate-secret")?.trim();
  if (!provided || provided !== expected) {
    return NextResponse.json({ message: "Tidak diizinkan." }, { status: 401 });
  }

  revalidateTag("cms", "max");
  return NextResponse.json({ revalidated: true, at: new Date().toISOString() });
}
