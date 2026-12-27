import { NextResponse } from "next/server";
import { authenticateApiRequest, corsApiHeaders, type ApiActor } from "@/lib/api-auth";
import { getDb, getPublicContentSnapshot, logActivity, mapArticle, mapFaq, mapInquiry, setSetting } from "@/lib/db";
import { notifyWebRevalidate, slugify } from "@/lib/revalidate";
import { computeFivePillarAudit } from "@/lib/seo-audit";
import type { ApiTokenScope, CustomBlock, PageCustomization } from "@/lib/types";

interface McpToolDef {
  name: string;
  description: string;
  requiredScope: ApiTokenScope;
  inputSchema: Record<string, unknown>;
}

const MCP_TOOLS: McpToolDef[] = [
  {
    name: "besuki_get_overview",
    description: "Ambil ringkasan lengkap status CMS Besuki, statistik pesan maklon, kunjungan, dan skor 5 pilar SEO/AEO/GEO/AIO/SXO.",
    requiredScope: "read",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "besuki_get_all_content",
    description: "Ambil seluruh konten publik website CV Besuki Jaya Hanuris Sejahtera (profil, produk, merek, berita, galeri, FAQ, lowongan).",
    requiredScope: "read",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "besuki_list_inquiries",
    description: "Lihat daftar pesan masuk dan permintaan penawaran maklon dari calon mitra.",
    requiredScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["semua", "baru", "diproses", "selesai", "arsip"] },
        q: { type: "string", description: "Kata kunci pencarian nama/kontak/isi" },
      },
    },
  },
  {
    name: "besuki_update_inquiry",
    description: "Perbarui status tindak lanjut dan catatan internal tim pada pesan masuk / prospek maklon.",
    requiredScope: "write:inquiries",
    inputSchema: {
      type: "object",
      required: ["id"],
      properties: {
        id: { type: "number" },
        status: { type: "string", enum: ["baru", "diproses", "selesai", "arsip"] },
        notes: { type: "string" },
      },
    },
  },
  {
    name: "besuki_create_article",
    description: "Tulis draf atau langsung terbitkan berita/kegiatan baru ke website Besuki.",
    requiredScope: "write:content",
    inputSchema: {
      type: "object",
      required: ["title", "excerpt", "body"],
      properties: {
        title: { type: "string" },
        tag: { type: "string", enum: ["Berita", "Kegiatan", "CSR"] },
        excerpt: { type: "string" },
        body: { type: "array", items: { type: "string" }, description: "Daftar paragraf artikel" },
        status: { type: "string", enum: ["draft", "published"] },
      },
    },
  },
  {
    name: "besuki_create_faq",
    description: "Tambahkan tanya-jawab (FAQ) baru untuk kelompok Umum atau Maklon.",
    requiredScope: "write:content",
    inputSchema: {
      type: "object",
      required: ["question", "answer"],
      properties: {
        group_type: { type: "string", enum: ["umum", "maklon"] },
        question: { type: "string" },
        answer: { type: "string" },
      },
    },
  },
  {
    name: "besuki_create_landing_page",
    description: "Buat halaman landing baru (/p/<slug>) menggunakan blok visual bergaya Besuki (hero, split, cards, stats, banner, faq, cta).",
    requiredScope: "write:content",
    inputSchema: {
      type: "object",
      required: ["title"],
      properties: {
        title: { type: "string" },
        slug: { type: "string" },
        subtitle: { type: "string" },
        buttonLabel: { type: "string" },
        buttonHref: { type: "string" },
      },
    },
  },
  {
    name: "besuki_get_seo_audit",
    description: "Jalankan audit live 5 pilar (SEO, AEO, GEO, AIO, SXO) beserta daftar rekomendasi perbaikannya.",
    requiredScope: "read",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "besuki_update_setting",
    description: "Perbarui pengaturan situs (key: 'site' | 'vision' | 'missions' | 'certifications' | 'maklonTerms' | 'analytics' | 'seoGeo').",
    requiredScope: "write:settings",
    inputSchema: {
      type: "object",
      required: ["key", "value"],
      properties: {
        key: { type: "string", enum: ["site", "vision", "missions", "certifications", "maklonTerms", "analytics", "seoGeo"] },
        value: {},
      },
    },
  },
];

async function executeMcpTool(name: string, args: Record<string, unknown>, actor: ApiActor) {
  const db = getDb();

  switch (name) {
    case "besuki_get_overview": {
      const count = (sql: string) => Number(db.prepare(sql).get()?.c ?? 0);
      const audit = computeFivePillarAudit();
      return {
        inquiries_new: count("SELECT COUNT(*) as c FROM inquiries WHERE status = 'baru'"),
        inquiries_total: count("SELECT COUNT(*) as c FROM inquiries"),
        articles_published: count("SELECT COUNT(*) as c FROM articles WHERE status = 'published'"),
        products_published: count("SELECT COUNT(*) as c FROM products WHERE published = 1"),
        overall_optimization_score: audit.overallScore,
        pillar_scores: Object.fromEntries(audit.pillars.map((p) => [p.code, p.score])),
      };
    }
    case "besuki_get_all_content":
      return getPublicContentSnapshot();

    case "besuki_list_inquiries": {
      const status = String(args.status ?? "");
      const q = String(args.q ?? "").trim().toLowerCase();
      let items = db.prepare("SELECT * FROM inquiries ORDER BY id DESC").all().map(mapInquiry);
      if (status && status !== "semua") items = items.filter((i) => i.status === status);
      if (q) items = items.filter((i) => [i.nama, i.kontak, i.subjek, i.pesan, i.notes].some((f) => f.toLowerCase().includes(q)));
      return { total: items.length, items: items.slice(0, 30) };
    }

    case "besuki_update_inquiry": {
      const id = Number(args.id ?? 0);
      const existing = db.prepare("SELECT * FROM inquiries WHERE id = ?").get(id);
      if (!existing) throw new Error(`Pesan #${id} tidak ditemukan.`);
      const status = ["baru", "diproses", "selesai", "arsip"].includes(String(args.status)) ? String(args.status) : String(existing.status);
      const notes = typeof args.notes === "string" ? args.notes.slice(0, 2000) : String(existing.notes ?? "");
      db.prepare("UPDATE inquiries SET status = ?, notes = ?, updated_at = datetime('now') WHERE id = ?").run(status, notes, id);
      logActivity({ id: actor.id, name: actor.name }, "update", "inquiry", id, `MCP mengubah pesan #${id} -> ${status}`);
      return mapInquiry(db.prepare("SELECT * FROM inquiries WHERE id = ?").get(id)!);
    }

    case "besuki_create_article": {
      const title = String(args.title ?? "").trim();
      const slug = slugify(title);
      const tag = ["Berita", "Kegiatan", "CSR"].includes(String(args.tag)) ? String(args.tag) : "Berita";
      const excerpt = String(args.excerpt ?? "").trim();
      const bodyArr = Array.isArray(args.body) ? args.body.map(String).filter(Boolean) : [String(args.body ?? "")].filter(Boolean);
      const status = args.status === "published" ? "published" : "draft";
      const dateLabel = new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
      if (!title || !excerpt || bodyArr.length === 0) throw new Error("title, excerpt, dan body wajib diisi.");
      const res = db
        .prepare("INSERT INTO articles (slug, title, date_label, tag, img, excerpt, body_json, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
        .run(slug, title, dateLabel, tag, "/img/generated/factory-hygienic.jpg", excerpt, JSON.stringify(bodyArr), status);
      const id = Number(res.lastInsertRowid);
      logActivity({ id: actor.id, name: actor.name }, "create", "article", id, `MCP membuat berita "${title}" (${status})`);
      await notifyWebRevalidate();
      return mapArticle(db.prepare("SELECT * FROM articles WHERE id = ?").get(id)!);
    }

    case "besuki_create_faq": {
      const groupType = args.group_type === "maklon" ? "maklon" : "umum";
      const question = String(args.question ?? "").trim();
      const answer = String(args.answer ?? "").trim();
      if (!question || !answer) throw new Error("question dan answer wajib diisi.");
      const maxOrder = Number(db.prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM faqs").get()?.m ?? 0);
      const res = db
        .prepare("INSERT INTO faqs (group_type, question, answer, sort_order, published) VALUES (?, ?, ?, ?, 1)")
        .run(groupType, question, answer, maxOrder + 1);
      const id = Number(res.lastInsertRowid);
      logActivity({ id: actor.id, name: actor.name }, "create", "faq", id, `MCP menambah FAQ: ${question.slice(0, 45)}`);
      await notifyWebRevalidate();
      return mapFaq(db.prepare("SELECT * FROM faqs WHERE id = ?").get(id)!);
    }

    case "besuki_create_landing_page": {
      const title = String(args.title ?? "").trim();
      const slug = slugify(String(args.slug || title));
      if (!title || !slug) throw new Error("title halaman wajib diisi.");
      const pagePath = `/p/${slug}`;
      const blocks: CustomBlock[] = [
        {
          id: `blk-${slug}-hero`,
          type: "hero",
          position: "top",
          bg: "cobalt",
          badge: "Informasi Resmi Besuki",
          title,
          subtitle: String(args.subtitle ?? "Diproduksi oleh CV Besuki Jaya Hanuris Sejahtera sejak 1984 (BPOM RI MD & Halal BPJPH)."),
          buttonLabel: String(args.buttonLabel ?? "Konsultasi via WhatsApp"),
          buttonHref: String(args.buttonHref ?? "/maklon/penawaran"),
        },
      ];
      const payload: PageCustomization = { elements: {}, sectionOrder: [], hiddenSections: [], customBlocks: blocks };
      const jsonStr = JSON.stringify(payload);
      db.prepare(
        "INSERT INTO page_layouts (page_path, title, is_custom, status, draft_json, published_json) VALUES (?, ?, 1, 'published', ?, ?)"
      ).run(pagePath, title, jsonStr, jsonStr);
      logActivity({ id: actor.id, name: actor.name }, "create", "page", pagePath, `MCP membuat halaman "${title}" (${pagePath})`);
      await notifyWebRevalidate();
      return { path: pagePath, title };
    }

    case "besuki_get_seo_audit":
      return computeFivePillarAudit();

    case "besuki_update_setting": {
      const key = String(args.key ?? "");
      const allowed = ["site", "vision", "missions", "certifications", "maklonTerms", "analytics", "seoGeo"];
      if (!allowed.includes(key) || args.value === undefined) throw new Error("Key pengaturan tidak valid.");
      setSetting(key, args.value);
      logActivity({ id: actor.id, name: actor.name }, "update", "settings", key, `MCP memperbarui pengaturan "${key}"`);
      await notifyWebRevalidate();
      return { ok: true, key };
    }

    default:
      throw new Error(`Tool MCP "${name}" tidak dikenali.`);
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsApiHeaders() });
}

export async function GET() {
  return NextResponse.json(
    {
      protocol: "Model Context Protocol (Streamable HTTP JSON-RPC 2.0)",
      server: "besuki-cms-mcp",
      version: "1.0.0",
      tools_count: MCP_TOOLS.length,
      tools: MCP_TOOLS.map((t) => ({ name: t.name, requiredScope: t.requiredScope, description: t.description })),
    },
    { headers: corsApiHeaders() }
  );
}

export async function POST(req: Request) {
  const auth = await authenticateApiRequest(req, "read");
  if (!auth.ok) return auth.response;

  const rpc = await req.json().catch(() => null);
  const id = rpc?.id ?? null;
  const method = String(rpc?.method ?? "");

  if (method === "initialize") {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-03-26",
          capabilities: { tools: {} },
          serverInfo: { name: "besuki-cms-mcp", version: "1.0.0" },
        },
      },
      { headers: corsApiHeaders() }
    );
  }

  if (method === "notifications/initialized" || method === "ping") {
    return NextResponse.json({ jsonrpc: "2.0", id, result: {} }, { headers: corsApiHeaders() });
  }

  if (method === "tools/list") {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        result: {
          tools: MCP_TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })),
        },
      },
      { headers: corsApiHeaders() }
    );
  }

  if (method === "tools/call") {
    const toolName = String(rpc?.params?.name ?? "");
    const toolArgs = (rpc?.params?.arguments && typeof rpc.params.arguments === "object" ? rpc.params.arguments : {}) as Record<string, unknown>;
    const toolDef = MCP_TOOLS.find((t) => t.name === toolName);
    if (!toolDef) {
      return NextResponse.json(
        { jsonrpc: "2.0", id, error: { code: -32601, message: `Tool "${toolName}" tidak ditemukan.` } },
        { status: 404, headers: corsApiHeaders() }
      );
    }

    if (!auth.actor.scopes.includes(toolDef.requiredScope)) {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: `Token tidak memiliki scope "${toolDef.requiredScope}" untuk menjalankan ${toolName}.` }],
          },
        },
        { headers: corsApiHeaders() }
      );
    }

    try {
      const output = await executeMcpTool(toolName, toolArgs, auth.actor);
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(output, null, 2) }],
          },
        },
        { headers: corsApiHeaders() }
      );
    } catch (err) {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: err instanceof Error ? err.message : "Gagal menjalankan tool." }],
          },
        },
        { headers: corsApiHeaders() }
      );
    }
  }

  return NextResponse.json(
    { jsonrpc: "2.0", id, error: { code: -32600, message: `Method JSON-RPC "${method}" tidak didukung.` } },
    { status: 400, headers: corsApiHeaders() }
  );
}
