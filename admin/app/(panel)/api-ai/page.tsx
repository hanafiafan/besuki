"use client";

import { useEffect, useState } from "react";
import { BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";
import type { ApiTokenRecord, ApiTokenScope } from "@/lib/types";

const SCOPE_PRESETS: {
  id: string;
  title: string;
  desc: string;
  scopes: ApiTokenScope[];
}[] = [
  {
    id: "readonly",
    title: "Hanya Baca (Aman untuk Analisis)",
    desc: "AI bisa membaca pesan, produk, berita, dan skor SEO tanpa bisa mengubah isi website.",
    scopes: ["read"],
  },
  {
    id: "content",
    title: "Asisten Konten & Halaman",
    desc: "AI bisa menulis berita, menambah FAQ, mengubah produk, dan membuat halaman baru.",
    scopes: ["read", "write:content"],
  },
  {
    id: "cs",
    title: "Asisten CS & Prospek Maklon",
    desc: "AI bisa membaca pesan masuk dan memperbarui status tindak lanjut serta catatan tim.",
    scopes: ["read", "write:inquiries"],
  },
  {
    id: "full",
    title: "Akses Penuh AI",
    desc: "Izin lengkap membaca & mengelola konten, pesan masuk, halaman visual, dan pengaturan.",
    scopes: ["read", "write:content", "write:inquiries", "write:settings"],
  },
];

const ENDPOINT_DOCS = [
  {
    method: "GET",
    path: "/api/v1/overview",
    scope: "read",
    title: "Ringkasan Sistem & Skor 5 Pilar",
    desc: "Mengembalikan jumlah pesan belum dibalas, statistik produk/berita/kunjungan, dan skor SEO/AEO/GEO/AIO/SXO.",
    sample: "",
  },
  {
    method: "GET",
    path: "/api/v1/content",
    scope: "read",
    title: "Seluruh Konten Publik Website",
    desc: "Snapshot lengkap profil perusahaan, sertifikat BPOM/Halal, produk, 6 merek, berita, galeri, FAQ, lowongan, dan layout halaman.",
    sample: "",
  },
  {
    method: "GET",
    path: "/api/v1/inquiries?status=baru",
    scope: "read",
    title: "Daftar Pesan Masuk & Prospek Maklon",
    desc: "Filter dengan ?status=baru|diproses|selesai|arsip dan pencarian ?q=kata_kunci.",
    sample: "",
  },
  {
    method: "PATCH",
    path: "/api/v1/inquiries",
    scope: "write:inquiries",
    title: "Perbarui Status & Catatan Pesan Masuk",
    desc: "Mengubah status pesan prospek dan menambahkan catatan tindak lanjut.",
    sample: '{\n  "id": 1,\n  "status": "diproses",\n  "notes": "Sudah dihubungi asisten AI, jadwal kirim sampel Kamis."\n}',
  },
  {
    method: "GET / POST / PATCH / DELETE",
    path: "/api/v1/articles",
    scope: "read / write:content",
    title: "Kelola Artikel Berita & Kegiatan",
    desc: "Membaca daftar artikel atau menerbitkan artikel baru langsung dari AI.",
    sample: '{\n  "title": "Kunjungan Mitra Ritel Jawa Tengah ke Dapur Besuki",\n  "tag": "Kegiatan",\n  "excerpt": "Tim dapur Besuki menyambut calon mitra distribusi untuk meninjau lini perebusan 6 jam.",\n  "body": ["Paragraf pertama...", "Paragraf kedua..."],\n  "status": "draft"\n}',
  },
  {
    method: "GET / POST / PATCH",
    path: "/api/v1/products",
    scope: "read / write:content",
    title: "Kelola Produk Utama & Lini Merek",
    desc: "Ambil katalog produk & merek, ubah fakta komposisi/izin, atau tambah merek baru (entity: 'brand').",
    sample: '{\n  "slug": "abon-sapi",\n  "summary": "Abon sapi serat panjang renyah sejak 1984 — BPOM RI MD & Halal BPJPH."\n}',
  },
  {
    method: "GET / POST / DELETE",
    path: "/api/v1/faqs",
    scope: "read / write:content",
    title: "Kelola Tanya Jawab (FAQ Umum & Maklon)",
    desc: "Menambah tanya-jawab baru yang otomatis masuk ke skema FAQPage JSON-LD dan /llms.txt.",
    sample: '{\n  "group_type": "maklon",\n  "question": "Berapa lama pembuatan sampel maklon?",\n  "answer": "Pembuatan sampel R&D memakan waktu sekitar 3 hingga 7 hari kerja."\n}',
  },
  {
    method: "GET / POST / PUT",
    path: "/api/v1/pages",
    scope: "read / write:content",
    title: "Visual Page Builder & Halaman Baru (/p/[slug])",
    desc: "AI dapat membuat halaman landing baru lengkap dengan blok Hero/Cards/Stats/CTA atau memodifikasi teks elemen halaman.",
    sample: '{\n  "title": "Promo Maklon Kemasan Pouch UMKM",\n  "subtitle": "Mulai merek abon Anda sendiri dengan pendampingan resep dan standar BPOM & Halal."\n}',
  },
  {
    method: "GET / PUT",
    path: "/api/v1/settings",
    scope: "read / write:settings",
    title: "Pengaturan Profil, Sertifikat, Analitik & SEO/GEO",
    desc: "Membaca atau mengubah key: site | vision | missions | certifications | maklonTerms | analytics | seoGeo.",
    sample: '{\n  "key": "vision",\n  "value": "Menjadi pelopor produk abon paling terpercaya di Indonesia."\n}',
  },
  {
    method: "GET",
    path: "/api/v1/seo-audit",
    scope: "read",
    title: "Laporan Audit Live SEO · AEO · GEO · AIO · SXO",
    desc: "Mengembalikan rincian skor 0–100 dan daftar rekomendasi perbaikan nyata.",
    sample: "",
  },
  {
    method: "POST (JSON-RPC 2.0)",
    path: "/api/v1/mcp",
    scope: "sesuai tool",
    title: "Model Context Protocol (MCP) Streamable HTTP Server",
    desc: "9 tool AI siap pakai untuk Claude, Antigravity, Cursor, dan Hermes (initialize, tools/list, tools/call).",
    sample: '{\n  "jsonrpc": "2.0",\n  "id": 1,\n  "method": "tools/list"\n}',
  },
  {
    method: "GET",
    path: "/api/v1/openapi.json",
    scope: "publik",
    title: "Spesifikasi OpenAPI 3.1.0",
    desc: "Impor URL ini langsung ke ChatGPT Custom GPT Actions, Postman, atau Bruno.",
    sample: "",
  },
];

export default function ApiAndAiConnectionPage() {
  const [tokens, setTokens] = useState<ApiTokenRecord[]>([]);
  const [tokenName, setTokenName] = useState("");
  const [presetId, setPresetId] = useState("content");
  const [expiresInDays, setExpiresInDays] = useState(0);
  const [creating, setCreating] = useState(false);
  const [justCreatedToken, setJustCreatedToken] = useState<string | null>(null);

  const [guideTab, setGuideTab] = useState<"prompt" | "mcp" | "openapi" | "code">("prompt");
  const [testPath, setTestPath] = useState("/api/v1/overview");
  const [testOutput, setTestOutput] = useState<string>("");
  const [testing, setTesting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  const cmsBase = typeof window !== "undefined" ? window.location.origin : "http://localhost:3101";
  const displayToken = justCreatedToken || "bsk_live_TEMPEL_TOKEN_ANDA_DI_SINI";

  async function reloadTokens() {
    const res = await fetch("/api/tokens");
    const data = await res.json();
    setTokens(data.items ?? []);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/tokens")
      .then((r) => r.json())
      .then((data) => {
        if (active) setTokens(data.items ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function createToken(e: React.FormEvent) {
    e.preventDefault();
    if (!tokenName.trim()) return;
    setCreating(true);
    const preset = SCOPE_PRESETS.find((p) => p.id === presetId) ?? SCOPE_PRESETS[0];
    const res = await fetch("/api/tokens", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: tokenName.trim(),
        scopes: preset.scopes,
        expiresInDays,
      }),
    });
    const data = await res.json().catch(() => ({}));
    setCreating(false);
    if (!res.ok) {
      setToast({ msg: data.message || "Gagal membuat token.", tone: "error" });
      return;
    }
    setJustCreatedToken(data.rawToken);
    setTokenName("");
    await reloadTokens();
    setToast({ msg: "Token baru berhasil dibuat! Salin dan simpan sekarang." });
  }

  async function toggleToken(t: ApiTokenRecord) {
    await fetch(`/api/tokens/${t.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !t.active }),
    });
    await reloadTokens();
    setToast({ msg: !t.active ? "Token diaktifkan kembali." : "Token dijeda sementara." });
  }

  async function revokeToken(t: ApiTokenRecord) {
    if (!confirm(`Cabut dan hapus permanen token "${t.name}"? AI yang memakai token ini tidak akan bisa mengakses lagi.`)) return;
    await fetch(`/api/tokens/${t.id}`, { method: "DELETE" });
    await reloadTokens();
    setToast({ msg: "Token dicabut permanen." });
  }

  async function runPlayground() {
    setTesting(true);
    setTestOutput("Memanggil endpoint...");
    try {
      const headers: Record<string, string> = {};
      if (justCreatedToken) headers["Authorization"] = `Bearer ${justCreatedToken}`;
      const res = await fetch(testPath, { headers });
      const json = await res.json();
      setTestOutput(`HTTP ${res.status}\n\n${JSON.stringify(json, null, 2)}`);
    } catch {
      setTestOutput("Gagal menghubungi endpoint.");
    } finally {
      setTesting(false);
    }
  }

  function copyText(txt: string, label: string) {
    navigator.clipboard?.writeText(txt);
    setToast({ msg: `${label} disalin ke clipboard!` });
  }

  const aiPromptSnippet = `Kamu terhubung ke CMS CV Besuki Jaya Hanuris Sejahtera.
Base URL: ${cmsBase}
Header Autentikasi: Authorization: Bearer ${displayToken}
Spesifikasi OpenAPI: ${cmsBase}/api/v1/openapi.json
Endpoint MCP (JSON-RPC 2.0): POST ${cmsBase}/api/v1/mcp

Endpoint utama:
- GET ${cmsBase}/api/v1/overview (ringkasan statistik & skor SEO/AEO/GEO/AIO/SXO)
- GET ${cmsBase}/api/v1/inquiries?status=baru (daftar pesan masuk & prospek maklon)
- PATCH ${cmsBase}/api/v1/inquiries (body: { id, status, notes })
- GET/POST/PATCH ${cmsBase}/api/v1/articles (kelola berita & kegiatan)
- GET/POST/PATCH ${cmsBase}/api/v1/products (kelola produk & merek)
- GET/POST ${cmsBase}/api/v1/faqs (kelola tanya jawab)
- GET/POST/PUT ${cmsBase}/api/v1/pages (buat halaman baru /p/<slug> & visual blocks)`;

  const mcpSnippet = JSON.stringify(
    {
      mcpServers: {
        "besuki-cms": {
          type: "http",
          url: `${cmsBase}/api/v1/mcp`,
          headers: {
            Authorization: `Bearer ${displayToken}`,
          },
        },
      },
    },
    null,
    2
  );

  const codeSnippet = `# 1. cURL — Cek ringkasan & skor 5 pilar
curl -H "Authorization: Bearer ${displayToken}" \\
  "${cmsBase}/api/v1/overview"

# 2. cURL — Tulis draf berita baru lewat AI
curl -X POST "${cmsBase}/api/v1/articles" \\
  -H "Authorization: Bearer ${displayToken}" \\
  -H "Content-Type: application/json" \\
  -d '{"title":"Kabar Baru Dapur Besuki","tag":"Berita","excerpt":"Ringkasan singkat artikel minimal sepuluh huruf.","body":["Paragraf isi berita lengkap."],"status":"draft"}'

# 3. Python
import requests
r = requests.get("${cmsBase}/api/v1/inquiries?status=baru", headers={"Authorization": "Bearer ${displayToken}"})
print(r.json())`;

  return (
    <div className="space-y-8">
      <BesukiPageHeader
        badge="Advanced · Integrasi Asisten AI"
        title="Token API, MCP & Dokumentasi AI"
        subtitle="Buat kunci akses aman (Token) agar ChatGPT, Claude, Antigravity, atau Hermes bisa membaca prospek maklon, menulis berita, dan membuat halaman secara otomatis."
        tone="navy"
        action={
          <a
            href="/api/v1/openapi.json"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-amber"
          >
            Buka OpenAPI 3.1 JSON ↗
          </a>
        }
      />

      {/* Kotak Peringatan Kunci Baru (Hanya Ditampilkan Sekali!) */}
      {justCreatedToken && (
        <section className="card-label border-amber bg-navy p-6 text-white space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-amber px-3.5 py-1 text-xs font-extrabold uppercase text-navy-deep">
              Penting · Simpan Kunci Ini Sekarang
            </span>
            <button
              type="button"
              onClick={() => setJustCreatedToken(null)}
              className="text-xs font-bold text-white/75 hover:text-white cursor-pointer"
            >
              Tutup ✕
            </button>
          </div>
          <p className="text-sm text-white/90">
            Demi keamanan, kode lengkap token di bawah <strong>hanya ditampilkan satu kali ini saja</strong> (di database hanya disimpan sidik jarinya):
          </p>
          <div className="flex flex-col gap-3 rounded-2xl bg-navy-deep p-4 sm:flex-row sm:items-center sm:justify-between">
            <code className="break-all font-mono text-sm font-bold text-amber">{justCreatedToken}</code>
            <button
              type="button"
              onClick={() => copyText(justCreatedToken, "Token API")}
              className="btn-amber shrink-0 py-2 px-5 text-xs"
            >
              Salin Token
            </button>
          </div>
        </section>
      )}

      {/* BAGIAN 1: PEMBUAT TOKEN & DAFTAR TOKEN AKTIF */}
      <div className="grid gap-6 lg:grid-cols-[1.05fr_1.2fr]">
        <form onSubmit={createToken} className="card-label p-6 sm:p-7 space-y-5">
          <div>
            <h2 className="display text-3xl text-navy">1. Buat token akses AI baru</h2>
            <p className="mt-1 text-sm text-muted">Beri nama sesuai aplikasi AI yang akan memakainya agar mudah diawasi atau dicabut kapan saja.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1fr_11rem]">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Nama Pemakai Token</label>
              <input
                required
                value={tokenName}
                onChange={(e) => setTokenName(e.target.value)}
                placeholder="Contoh: Claude AI"
                className="input-base py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Masa Berlaku</label>
              <select
                value={expiresInDays}
                onChange={(e) => setExpiresInDays(Number(e.target.value))}
                className="input-base py-2.5 text-sm font-bold"
              >
                <option value={0}>Tanpa batas</option>
                <option value={30}>30 hari</option>
                <option value={90}>90 hari</option>
                <option value={365}>1 tahun</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase text-navy">Pilih Batas Izin AI</label>
            <div className="grid gap-2">
              {SCOPE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPresetId(p.id)}
                  className={`rounded-2xl border-2 p-3.5 text-left transition cursor-pointer ${
                    presetId === p.id ? "border-cobalt bg-mist" : "border-navy/12 bg-white hover:bg-cream/60"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-navy">{p.title}</span>
                    <span className="font-mono text-[11px] font-bold text-cobalt">{p.scopes.join(" · ")}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <button type="submit" disabled={creating || !tokenName.trim()} className="btn-primary w-full py-3.5">
            {creating ? "Sedang membuat..." : "+ Buat Token API Sekarang"}
          </button>
        </form>

        {/* Daftar Token yang Terdaftar */}
        <section className="card-besuki flex flex-col justify-between overflow-hidden">
          <div>
            <div className="border-b-2 border-navy/10 bg-mist/60 px-6 py-4">
              <h2 className="display text-2xl text-navy">Daftar token terdaftar ({tokens.length})</h2>
              <p className="text-xs text-muted">Setiap perubahan yang dilakukan AI tercatat otomatis di menu Catatan Aktivitas.</p>
            </div>

            {tokens.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted">
                Belum ada token API yang dibuat. Buat satu token di sebelah kiri untuk mulai menghubungkan AI.
              </div>
            ) : (
              <ul className="divide-y-2 divide-navy/10">
                {tokens.map((t) => (
                  <li key={t.id} className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-extrabold text-navy">{t.name}</h3>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                              t.active ? "bg-pine-soft text-pine" : "bg-amber-soft text-navy-deep"
                            }`}
                          >
                            {t.active ? "Aktif ✓" : "Dijeda"}
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-xs text-muted">{t.token_prefix}</p>
                      </div>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => toggleToken(t)} className="btn-secondary py-1.5 px-3 text-xs">
                          {t.active ? "Jeda" : "Aktifkan"}
                        </button>
                        <button type="button" onClick={() => revokeToken(t)} className="btn-danger py-1.5 px-3 text-xs">
                          Cabut
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {t.scopes.map((sc) => (
                        <span key={sc} className="rounded-md bg-cream px-2 py-0.5 font-mono text-[11px] font-bold text-navy">
                          {sc}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-muted">
                      Dipakai <strong>{t.usage_count}x</strong>
                      {t.last_used_at ? ` · Terakhir: ${t.last_used_at}` : " · Belum pernah dipakai"}
                      {t.expires_at ? ` · Kedaluwarsa: ${t.expires_at}` : " · Tanpa kedaluwarsa"}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* BAGIAN 2: KONFIGURASI SIAP SALIN UNTUK BERBAGAI AI */}
      <section className="card-label overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-cobalt px-6 py-5 text-white">
          <div>
            <h2 className="display text-3xl">2. Cara menyambungkan ke AI (tinggal salin)</h2>
            <p className="text-sm text-white/85">Pilih jenis AI yang Anda gunakan di bawah ini:</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["prompt", "Prompt Chat / Agent"],
                ["mcp", "Konfigurasi MCP"],
                ["openapi", "ChatGPT Actions"],
                ["code", "Contoh Kode (cURL / Python)"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setGuideTab(id)}
                className={`rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${
                  guideTab === id ? "bg-amber text-navy-deep" : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 space-y-4">
          {guideTab === "prompt" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-navy">
                  Salin instruksi ini ke Claude, Antigravity, Hermes, atau ChatGPT yang memiliki akses HTTP/terminal:
                </p>
                <button type="button" onClick={() => copyText(aiPromptSnippet, "Instruksi AI")} className="btn-primary py-2 px-4 text-xs">
                  Salin Instruksi AI
                </button>
              </div>
              <pre className="overflow-x-auto rounded-2xl bg-navy-deep p-5 font-mono text-xs leading-relaxed text-white">
                {aiPromptSnippet}
              </pre>
            </div>
          )}

          {guideTab === "mcp" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-navy">
                  Server MCP bawaan mendukung 9 tool AI langsung lewat Streamable HTTP JSON-RPC 2.0 di <code>/api/v1/mcp</code>:
                </p>
                <button type="button" onClick={() => copyText(mcpSnippet, "Konfigurasi MCP")} className="btn-primary py-2 px-4 text-xs">
                  Salin JSON MCP
                </button>
              </div>
              <pre className="overflow-x-auto rounded-2xl bg-navy-deep p-5 font-mono text-xs leading-relaxed text-amber">
                {mcpSnippet}
              </pre>
            </div>
          )}

          {guideTab === "openapi" && (
            <div className="space-y-3 text-sm">
              <p className="font-bold text-navy">Untuk ChatGPT Custom GPT (&ldquo;Create new Action&rdquo;):</p>
              <ol className="list-decimal pl-5 space-y-2 text-muted">
                <li>
                  Klik <strong>Import from URL</strong> lalu masukkan alamat skema OpenAPI 3.1 berikut:
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <code className="rounded-xl bg-cream px-3.5 py-2 font-mono text-xs font-bold text-navy">
                      {cmsBase}/api/v1/openapi.json
                    </code>
                    <button
                      type="button"
                      onClick={() => copyText(`${cmsBase}/api/v1/openapi.json`, "URL OpenAPI")}
                      className="btn-secondary py-1.5 px-3.5 text-xs"
                    >
                      Salin URL
                    </button>
                  </div>
                </li>
                <li>
                  Pada bagian <strong>Authentication</strong>, pilih <strong>API Key → Bearer</strong> (atau header <code>X-API-Key</code>) lalu tempelkan token <code>bsk_live_...</code> Anda.
                </li>
              </ol>
            </div>
          )}

          {guideTab === "code" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-navy">Contoh pemanggilan langsung dari terminal atau aplikasi:</p>
                <button type="button" onClick={() => copyText(codeSnippet, "Contoh Kode")} className="btn-primary py-2 px-4 text-xs">
                  Salin Contoh Kode
                </button>
              </div>
              <pre className="overflow-x-auto rounded-2xl bg-navy-deep p-5 font-mono text-xs leading-relaxed text-white">
                {codeSnippet}
              </pre>
            </div>
          )}
        </div>
      </section>

      {/* BAGIAN 3: LIVE API PLAYGROUND */}
      <section className="card-besuki p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="display text-2xl text-navy">3. Uji coba panggil API langsung</h2>
            <p className="text-sm text-muted">Pilih salah satu endpoint di bawah untuk melihat format balasan JSON aslinya saat ini.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={testPath}
              onChange={(e) => setTestPath(e.target.value)}
              className="input-base py-2 text-xs font-mono font-bold w-64"
            >
              <option value="/api/v1/overview">GET /api/v1/overview</option>
              <option value="/api/v1/inquiries">GET /api/v1/inquiries</option>
              <option value="/api/v1/articles">GET /api/v1/articles</option>
              <option value="/api/v1/products">GET /api/v1/products</option>
              <option value="/api/v1/faqs">GET /api/v1/faqs</option>
              <option value="/api/v1/pages">GET /api/v1/pages</option>
              <option value="/api/v1/seo-audit">GET /api/v1/seo-audit</option>
              <option value="/api/v1/mcp">GET /api/v1/mcp (Daftar Tool MCP)</option>
              <option value="/api/v1/openapi.json">GET /api/v1/openapi.json</option>
            </select>
            <button type="button" onClick={runPlayground} disabled={testing} className="btn-primary py-2 px-5 text-xs">
              {testing ? "Memanggil..." : "Jalankan Uji API →"}
            </button>
          </div>
        </div>

        {testOutput && (
          <pre className="max-h-80 overflow-auto rounded-2xl bg-navy-deep p-5 font-mono text-xs leading-relaxed text-amber">
            {testOutput}
          </pre>
        )}
      </section>

      {/* BAGIAN 4: DOKUMENTASI REFERENSI LENGKAP SELURUH ENDPOINT */}
      <section className="card-besuki overflow-hidden">
        <div className="border-b-2 border-navy/10 bg-mist/60 px-6 py-5">
          <h2 className="display text-3xl text-navy">4. Dokumentasi lengkap seluruh endpoint API v1</h2>
          <p className="mt-1 text-sm text-muted">
            Semua endpoint menerima header <code>Authorization: Bearer bsk_live_...</code> atau <code>X-API-Key: bsk_live_...</code> dan membalas dalam format <code>application/json</code>. Dokumen lengkap juga tersimpan di berkas <code>admin/docs/API-DAN-KONEKSI-AI.md</code>.
          </p>
        </div>

        <ul className="divide-y-2 divide-navy/10">
          {ENDPOINT_DOCS.map((ep) => (
            <li key={ep.path} className="p-6 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-navy px-3 py-1 font-mono text-xs font-extrabold text-amber">
                    {ep.method}
                  </span>
                  <code className="font-mono text-sm font-extrabold text-cobalt">{ep.path}</code>
                </div>
                <span className="rounded-full bg-cream px-3 py-0.5 font-mono text-xs font-bold text-navy">
                  Scope: {ep.scope}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-navy">{ep.title}</h3>
              <p className="text-sm text-muted">{ep.desc}</p>
              {ep.sample && (
                <details className="pt-1">
                  <summary className="cursor-pointer text-xs font-extrabold text-cobalt">
                    Lihat contoh JSON Body
                  </summary>
                  <pre className="mt-2 overflow-x-auto rounded-xl bg-navy-deep p-4 font-mono text-xs text-white">
                    {ep.sample}
                  </pre>
                </details>
              )}
            </li>
          ))}
        </ul>
      </section>

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
