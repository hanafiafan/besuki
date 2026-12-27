import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb, mapLog } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const db = getDb();
  const items = db.prepare("SELECT * FROM activity_logs ORDER BY id DESC LIMIT 100").all().map(mapLog);
  return NextResponse.json({ items });
}
