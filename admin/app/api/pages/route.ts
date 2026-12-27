import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { emptyCustomization, getDb, logActivity, mapPageLayout } from "@/lib/db";
import { BUILTIN_PAGES } from "@/lib/pages-catalog";
import { notifyWebRevalidate, slugify } from "@/lib/revalidate";
import type { PageCustomization } from "@/lib/types";

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const pagePath = searchParams.get("path");

  const db = getDb();
  if (pagePath) {
    const row = db.prepare("SELECT * FROM page_layouts WHERE page_path = ?").get(pagePath);
    if (row) {
      return NextResponse.json({ page: mapPageLayout(row) });
    }
    const builtin = BUILTIN_PAGES.find((b) => b.path === pagePath);
    return NextResponse.json({
      page: {
        id: 0,
        page_path: pagePath,
        title: builtin?.title || pagePath,
        is_custom: !builtin,
        status: "published",
        draft: emptyCustomization(),
        published: emptyCustomization(),
        updated_at: "",
      },
    });
  }

  const savedRows = db.prepare("SELECT * FROM page_layouts ORDER BY updated_at DESC").all().map(mapPageLayout);
  const byPath = new Map(savedRows.map((r) => [r.page_path, r]));

  const builtinList = BUILTIN_PAGES.map((b) => {
    const saved = byPath.get(b.path);
    const editCount = saved
      ? Object.keys(saved.published.elements).length + saved.published.customBlocks.length
      : 0;
    const hasDraftDiff = saved ? JSON.stringify(saved.draft) !== JSON.stringify(saved.published) : false;
    return {
      path: b.path,
      title: saved?.title || b.title,
      group: b.group,
      desc: b.desc,
      isCustom: false,
      status: saved?.status || "published",
      editCount,
      hasDraftDiff,
      updatedAt: saved?.updated_at || "",
    };
  });

  const customList = savedRows
    .filter((r) => r.is_custom)
    .map((r) => ({
      path: r.page_path,
      title: r.title,
      group: "Halaman Buatan Baru",
      desc: `Alamat halaman: ${r.page_path}`,
      isCustom: true,
      status: r.status,
      editCount: r.published.customBlocks.length + Object.keys(r.published.elements).length,
      hasDraftDiff: JSON.stringify(r.draft) !== JSON.stringify(r.published),
      updatedAt: r.updated_at,
    }));

  return NextResponse.json({ builtinPages: builtinList, customPages: customList });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const title = String(body?.title ?? "").trim();
  const rawSlug = slugify(String(body?.slug || title));
  if (!title || !rawSlug) {
    return NextResponse.json({ message: "Masukkan nama halaman baru terlebih dahulu." }, { status: 422 });
  }
  const pagePath = `/p/${rawSlug}`;

  const starterCustomization: PageCustomization = {
    elements: {},
    sectionOrder: [],
    hiddenSections: [],
    customBlocks: [
      {
        id: `blk-${Date.now()}`,
        type: "hero",
        position: "top",
        bg: "cobalt",
        badge: "Halaman Resmi Besuki",
        title,
        subtitle: "Klik langsung tulisan ini di kanvas untuk mengubahnya sesuai kebutuhan promosi atau informasi baru Besuki.",
        buttonLabel: "Konsultasi via WhatsApp",
        buttonHref: "/maklon/penawaran",
      },
      {
        id: `blk-${Date.now() + 1}`,
        type: "cards",
        position: "bottom",
        bg: "cream",
        badge: "Keunggulan",
        title: "Mengapa memilih dapur Besuki",
        items: [
          { title: "Sejak 1984", text: "Lebih dari 40 tahun keahlian mengolah abon sapi dan abon ayam di Boyolali." },
          { title: "BPOM & Halal BPJPH", text: "Izin edar lengkap dan proses berstandar CPPOB." },
          { title: "Siap Maklon (OEM)", text: "Resep, rasa, dan kemasan dapat disesuaikan dengan merek Anda." },
        ],
      },
    ],
  };

  const db = getDb();
  try {
    const jsonStr = JSON.stringify(starterCustomization);
    const res = db
      .prepare("INSERT INTO page_layouts (page_path, title, is_custom, status, draft_json, published_json) VALUES (?, ?, 1, 'published', ?, ?)")
      .run(pagePath, title, jsonStr, jsonStr);
    const id = Number(res.lastInsertRowid);
    logActivity(session, "create", "page", id, `Membuat halaman baru "${title}" (${pagePath})`);
    await notifyWebRevalidate();
    return NextResponse.json({ path: pagePath, title }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Alamat halaman tersebut sudah ada. Gunakan judul lain." }, { status: 409 });
  }
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const pagePath = String(body?.path ?? "").trim();
  if (!pagePath.startsWith("/")) {
    return NextResponse.json({ message: "Path halaman tidak valid." }, { status: 400 });
  }

  const mode = body?.mode === "draft" ? "draft" : body?.mode === "reset" ? "reset" : "publish";
  const db = getDb();
  const existingRow = db.prepare("SELECT * FROM page_layouts WHERE page_path = ?").get(pagePath);
  const builtin = BUILTIN_PAGES.find((b) => b.path === pagePath);
  const title = String(body?.title ?? existingRow?.title ?? builtin?.title ?? pagePath).trim();
  const isCustom = existingRow ? Boolean(existingRow.is_custom) : !builtin;

  if (mode === "reset") {
    const clean = JSON.stringify(emptyCustomization());
    if (existingRow && !isCustom) {
      db.prepare("DELETE FROM page_layouts WHERE page_path = ?").run(pagePath);
    } else if (existingRow) {
      db.prepare("UPDATE page_layouts SET draft_json = ?, published_json = ?, updated_at = datetime('now') WHERE page_path = ?").run(
        clean,
        clean,
        pagePath
      );
    }
    logActivity(session, "reset", "page", pagePath, `Mengembalikan tampilan halaman ${pagePath} ke pengaturan awal`);
    await notifyWebRevalidate();
    return NextResponse.json({ ok: true, page: { page_path: pagePath, title, draft: emptyCustomization(), published: emptyCustomization() } });
  }

  const incoming: PageCustomization = {
    elements: body?.data?.elements && typeof body.data.elements === "object" ? body.data.elements : {},
    sectionOrder: Array.isArray(body?.data?.sectionOrder) ? body.data.sectionOrder : [],
    hiddenSections: Array.isArray(body?.data?.hiddenSections) ? body.data.hiddenSections : [],
    customBlocks: Array.isArray(body?.data?.customBlocks) ? body.data.customBlocks : [],
  };
  const draftStr = JSON.stringify(incoming);
  const currentPublishedStr = existingRow ? String(existingRow.published_json) : draftStr;
  const nextPublishedStr = mode === "publish" ? draftStr : currentPublishedStr;
  const nextStatus = isCustom ? (body?.status === "draft" ? "draft" : "published") : "published";

  db.prepare(
    `INSERT INTO page_layouts (page_path, title, is_custom, status, draft_json, published_json, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(page_path) DO UPDATE SET
       title = excluded.title,
       status = excluded.status,
       draft_json = excluded.draft_json,
       published_json = excluded.published_json,
       updated_at = datetime('now')`
  ).run(pagePath, title, isCustom ? 1 : 0, nextStatus, draftStr, nextPublishedStr);

  const saved = mapPageLayout(db.prepare("SELECT * FROM page_layouts WHERE page_path = ?").get(pagePath)!);
  logActivity(
    session,
    mode === "publish" ? "publish" : "draft",
    "page",
    pagePath,
    `${mode === "publish" ? "Menerbitkan" : "Menyimpan draf"} perubahan visual halaman "${title}" (${pagePath})`
  );
  if (mode === "publish") {
    await notifyWebRevalidate();
  }

  return NextResponse.json({ ok: true, page: saved });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Harus masuk terlebih dahulu." }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const pagePath = String(searchParams.get("path") ?? "");
  const db = getDb();
  const row = db.prepare("SELECT * FROM page_layouts WHERE page_path = ?").get(pagePath);
  if (!row || !Boolean(row.is_custom)) {
    return NextResponse.json({ message: "Hanya halaman tambahan yang bisa dihapus." }, { status: 400 });
  }
  db.prepare("DELETE FROM page_layouts WHERE page_path = ?").run(pagePath);
  logActivity(session, "delete", "page", pagePath, `Menghapus halaman kustom ${pagePath}`);
  await notifyWebRevalidate();
  return NextResponse.json({ ok: true });
}
