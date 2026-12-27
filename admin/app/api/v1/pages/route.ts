import { NextResponse } from "next/server";
import { authenticateApiRequest, corsApiHeaders } from "@/lib/api-auth";
import { emptyCustomization, getDb, logActivity, mapPageLayout } from "@/lib/db";
import { BUILTIN_PAGES } from "@/lib/pages-catalog";
import { notifyWebRevalidate, slugify } from "@/lib/revalidate";
import type { CustomBlock, PageCustomization } from "@/lib/types";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsApiHeaders() });
}

export async function GET(req: Request) {
  const auth = await authenticateApiRequest(req, "read");
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const path = searchParams.get("path");
  const db = getDb();

  if (path) {
    const row = db.prepare("SELECT * FROM page_layouts WHERE page_path = ?").get(path);
    if (row) return NextResponse.json({ page: mapPageLayout(row) }, { headers: corsApiHeaders() });
    const builtin = BUILTIN_PAGES.find((b) => b.path === path);
    return NextResponse.json(
      { page: { id: 0, page_path: path, title: builtin?.title || path, is_custom: !builtin, status: "published", draft: emptyCustomization(), published: emptyCustomization() } },
      { headers: corsApiHeaders() }
    );
  }

  const saved = db.prepare("SELECT * FROM page_layouts ORDER BY updated_at DESC").all().map(mapPageLayout);
  return NextResponse.json({ builtinPages: BUILTIN_PAGES, customizedPages: saved }, { headers: corsApiHeaders() });
}

export async function POST(req: Request) {
  const auth = await authenticateApiRequest(req, "write:content");
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const title = String(body?.title ?? "").trim();
  const slug = slugify(String(body?.slug || title));
  if (!title || !slug) {
    return NextResponse.json({ error: "validation_error", message: "Wajib menyertakan title untuk halaman baru." }, { status: 422, headers: corsApiHeaders() });
  }
  const pagePath = `/p/${slug}`;

  const blocks: CustomBlock[] = Array.isArray(body?.customBlocks) && body.customBlocks.length > 0
    ? body.customBlocks
    : [
        {
          id: `blk-${slug}-1`,
          type: "hero",
          position: "top",
          bg: "cobalt",
          badge: "Informasi Resmi Besuki",
          title,
          subtitle: String(body?.subtitle ?? "Diproduksi oleh CV Besuki Jaya Hanuris Sejahtera sejak 1984 dengan standar BPOM RI MD & Halal BPJPH."),
          buttonLabel: String(body?.buttonLabel ?? "Konsultasi Maklon"),
          buttonHref: String(body?.buttonHref ?? "/maklon/penawaran"),
        },
      ];

  const payload: PageCustomization = { elements: {}, sectionOrder: [], hiddenSections: [], customBlocks: blocks };
  const jsonStr = JSON.stringify(payload);
  const db = getDb();

  try {
    db.prepare(
      "INSERT INTO page_layouts (page_path, title, is_custom, status, draft_json, published_json) VALUES (?, ?, 1, 'published', ?, ?)"
    ).run(pagePath, title, jsonStr, jsonStr);
    logActivity({ id: auth.actor.id, name: auth.actor.name }, "create", "page", pagePath, `API membuat halaman baru "${title}" (${pagePath})`);
    await notifyWebRevalidate();
    return NextResponse.json({ path: pagePath, title, customBlocks: blocks }, { status: 201, headers: corsApiHeaders() });
  } catch {
    return NextResponse.json({ error: "conflict", message: "Halaman dengan slug tersebut sudah ada." }, { status: 409, headers: corsApiHeaders() });
  }
}

export async function PUT(req: Request) {
  const auth = await authenticateApiRequest(req, "write:content");
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const pagePath = String(body?.path ?? "").trim();
  if (!pagePath.startsWith("/")) {
    return NextResponse.json({ error: "validation_error", message: "Path halaman harus diawali '/'." }, { status: 422, headers: corsApiHeaders() });
  }

  const db = getDb();
  const existing = db.prepare("SELECT * FROM page_layouts WHERE page_path = ?").get(pagePath);
  const builtin = BUILTIN_PAGES.find((b) => b.path === pagePath);
  const title = String(body?.title ?? existing?.title ?? builtin?.title ?? pagePath);
  const isCustom = existing ? Boolean(existing.is_custom) : !builtin;

  const prevData = existing ? mapPageLayout(existing).published : emptyCustomization();
  const nextData: PageCustomization = {
    elements: body?.elements ? { ...prevData.elements, ...body.elements } : prevData.elements,
    sectionOrder: Array.isArray(body?.sectionOrder) ? body.sectionOrder : prevData.sectionOrder,
    hiddenSections: Array.isArray(body?.hiddenSections) ? body.hiddenSections : prevData.hiddenSections,
    customBlocks: Array.isArray(body?.customBlocks) ? body.customBlocks : prevData.customBlocks,
  };
  const jsonStr = JSON.stringify(nextData);

  db.prepare(
    `INSERT INTO page_layouts (page_path, title, is_custom, status, draft_json, published_json, updated_at)
     VALUES (?, ?, ?, 'published', ?, ?, datetime('now'))
     ON CONFLICT(page_path) DO UPDATE SET
       title = excluded.title,
       draft_json = excluded.draft_json,
       published_json = excluded.published_json,
       updated_at = datetime('now')`
  ).run(pagePath, title, isCustom ? 1 : 0, jsonStr, jsonStr);

  logActivity({ id: auth.actor.id, name: auth.actor.name }, "publish", "page", pagePath, `API memperbarui layout visual halaman ${pagePath}`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true, path: pagePath, data: nextData }, { headers: corsApiHeaders() });
}
