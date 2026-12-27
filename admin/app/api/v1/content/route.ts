import { NextResponse } from "next/server";
import { authenticateApiRequest, corsApiHeaders } from "@/lib/api-auth";
import { getPublicContentSnapshot } from "@/lib/db";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsApiHeaders() });
}

export async function GET(req: Request) {
  const auth = await authenticateApiRequest(req, "read");
  if (!auth.ok) return auth.response;

  return NextResponse.json(getPublicContentSnapshot(), { headers: corsApiHeaders() });
}
