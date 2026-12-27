import { NextResponse } from "next/server";
import { getPublicContentSnapshot } from "@/lib/db";

export async function GET() {
  const data = getPublicContentSnapshot();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3000",
    },
  });
}
