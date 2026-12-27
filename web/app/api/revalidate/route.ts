import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const expected = process.env.CMS_REVALIDATE_SECRET?.trim();
  if (expected) {
    const provided = req.headers.get("x-revalidate-secret")?.trim();
    if (provided !== expected) {
      return NextResponse.json({ message: "Tidak diizinkan." }, { status: 401 });
    }
  }
  revalidateTag("cms", "max");
  return NextResponse.json({ revalidated: true, at: new Date().toISOString() });
}
