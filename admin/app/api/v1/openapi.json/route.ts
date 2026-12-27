import { NextResponse } from "next/server";
import { corsApiHeaders } from "@/lib/api-auth";

export async function GET(req: Request) {
  const origin = new URL(req.url).origin;

  const spec = {
    openapi: "3.1.0",
    info: {
      title: "Besuki CMS & Visual Builder AI API",
      version: "1.0.0",
      description:
        "REST API resmi CV Besuki Jaya Hanuris Sejahtera untuk menghubungkan asisten AI (ChatGPT Custom GPT, Claude, Antigravity, Hermes, Gemini) ke CMS, kotak pesan maklon, artikel berita, katalog produk, visual page builder, dan audit SEO/AEO/GEO/AIO/SXO.",
    },
    servers: [{ url: origin, description: "Server CMS Besuki Aktif" }],
    security: [{ BearerAuth: [] }, { ApiKeyAuth: [] }],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "bsk_live_...",
          description: "Gunakan header Authorization: Bearer bsk_live_xxxx",
        },
        ApiKeyAuth: {
          type: "apiKey",
          in: "header",
          name: "X-API-Key",
          description: "Alternatif header X-API-Key: bsk_live_xxxx",
        },
      },
    },
    paths: {
      "/api/v1/overview": {
        get: {
          operationId: "getOverview",
          summary: "Ringkasan sistem, statistik pesan/konten, dan skor 5 pilar SEO–SXO",
          responses: { "200": { description: "Ringkasan berhasil diambil" } },
        },
      },
      "/api/v1/content": {
        get: {
          operationId: "getAllContent",
          summary: "Ambil seluruh data publik website (profil, produk, merek, berita, galeri, FAQ, lowongan, layout halaman)",
          responses: { "200": { description: "Snapshot lengkap konten CMS" } },
        },
      },
      "/api/v1/inquiries": {
        get: {
          operationId: "listInquiries",
          summary: "Daftar pesan masuk & permintaan penawaran maklon",
          parameters: [
            { name: "status", in: "query", schema: { type: "string", enum: ["semua", "baru", "diproses", "selesai", "arsip"] } },
            { name: "q", in: "query", schema: { type: "string" }, description: "Kata kunci pencarian nama/kontak/isi" },
          ],
          responses: { "200": { description: "Daftar pesan masuk" } },
        },
        patch: {
          operationId: "updateInquiry",
          summary: "Ubah status tindak lanjut dan catatan internal pesan masuk (Scope: write:inquiries)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["id"],
                  properties: {
                    id: { type: "integer" },
                    status: { type: "string", enum: ["baru", "diproses", "selesai", "arsip"] },
                    notes: { type: "string" },
                  },
                },
              },
            },
          },
          responses: { "200": { description: "Pesan diperbarui" } },
        },
      },
      "/api/v1/articles": {
        get: {
          operationId: "listArticles",
          summary: "Daftar berita & kegiatan perusahaan",
          parameters: [{ name: "status", in: "query", schema: { type: "string", enum: ["published", "draft"] } }],
          responses: { "200": { description: "Daftar artikel" } },
        },
        post: {
          operationId: "createArticle",
          summary: "Tulis berita atau draf artikel baru (Scope: write:content)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "excerpt", "body"],
                  properties: {
                    title: { type: "string" },
                    tag: { type: "string", enum: ["Berita", "Kegiatan", "CSR"] },
                    date_label: { type: "string" },
                    img: { type: "string" },
                    excerpt: { type: "string" },
                    body: { type: "array", items: { type: "string" } },
                    status: { type: "string", enum: ["draft", "published"] },
                  },
                },
              },
            },
          },
          responses: { "201": { description: "Artikel dibuat" } },
        },
        patch: {
          operationId: "updateArticle",
          summary: "Perbarui artikel berdasarkan id atau slug (Scope: write:content)",
          responses: { "200": { description: "Artikel diperbarui" } },
        },
      },
      "/api/v1/products": {
        get: {
          operationId: "listProductsAndBrands",
          summary: "Daftar produk utama dan lini merek dapur Besuki",
          responses: { "200": { description: "Produk dan merek" } },
        },
        post: {
          operationId: "createProductOrBrand",
          summary: "Tambah produk utama atau lini merek baru (kirim entity='brand' untuk merek)",
          responses: { "201": { description: "Berhasil ditambahkan" } },
        },
        patch: {
          operationId: "updateProduct",
          summary: "Perbarui detail/fakta produk utama berdasarkan id atau slug",
          responses: { "200": { description: "Produk diperbarui" } },
        },
      },
      "/api/v1/faqs": {
        get: { operationId: "listFaqs", summary: "Daftar FAQ Umum & Maklon", responses: { "200": { description: "Daftar FAQ" } } },
        post: {
          operationId: "createFaq",
          summary: "Tambah FAQ baru (Scope: write:content)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["question", "answer"],
                  properties: {
                    group_type: { type: "string", enum: ["umum", "maklon"] },
                    question: { type: "string" },
                    answer: { type: "string" },
                  },
                },
              },
            },
          },
          responses: { "201": { description: "FAQ dibuat" } },
        },
      },
      "/api/v1/pages": {
        get: {
          operationId: "listOrGetPages",
          summary: "Daftar 18 halaman utama + halaman kustom, atau detail layout visual (?path=/)",
          parameters: [{ name: "path", in: "query", schema: { type: "string" } }],
          responses: { "200": { description: "Data halaman" } },
        },
        post: {
          operationId: "createCustomPage",
          summary: "Buat halaman baru /p/<slug> lengkap dengan blok visual bergaya Elementor (Scope: write:content)",
          responses: { "201": { description: "Halaman baru tayang" } },
        },
        put: {
          operationId: "updatePageVisualLayout",
          summary: "Ubah teks elemen, urutan seksi, atau sisipkan blok visual baru ke halaman mana pun (Scope: write:content)",
          responses: { "200": { description: "Layout visual diperbarui" } },
        },
      },
      "/api/v1/settings": {
        get: { operationId: "getSettings", summary: "Ambil profil, visi-misi, sertifikat, analitik, dan pengaturan SEO/GEO", responses: { "200": { description: "Data pengaturan" } } },
        put: {
          operationId: "updateSetting",
          summary: "Ubah bagian pengaturan (Scope: write:settings)",
          responses: { "200": { description: "Pengaturan disimpan" } },
        },
      },
      "/api/v1/seo-audit": {
        get: {
          operationId: "getSeoAeoGeoAioSxoAudit",
          summary: "Jalankan pemeriksaan skor 5 pilar SEO, AEO, GEO, AIO, dan SXO secara real-time",
          responses: { "200": { description: "Laporan audit 5 pilar" } },
        },
      },
    },
  };

  return NextResponse.json(spec, { headers: corsApiHeaders() });
}
