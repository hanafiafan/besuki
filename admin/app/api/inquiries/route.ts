import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, mapInquiry } from "@/lib/db";

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "";
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  const db = getDb();
  let items = db.prepare("SELECT * FROM inquiries ORDER BY id DESC").all().map(mapInquiry);
  if (status && status !== "semua") {
    items = items.filter((i) => i.status === status);
  }
  if (q) {
    items = items.filter((i) =>
      [i.nama, i.kontak, i.subjek, i.pesan, i.notes].some((f) => f.toLowerCase().includes(q))
    );
  }
  return NextResponse.json({ items });
}
