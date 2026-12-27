"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";
import type { PillarReport } from "@/app/api/seo-audit/route";
import type { SeoGeoConfig } from "@/lib/types";

function scoreTone(score: number) {
  if (score >= 85) return { ring: "bg-pine text-white", bar: "bg-pine", label: "Sangat Baik" };
  if (score >= 65) return { ring: "bg-amber text-navy-deep", bar: "bg-amber", label: "Cukup Baik" };
  return { ring: "bg-brick text-white", bar: "bg-brick", label: "Perlu Dilengkapi" };
}

export default function OptimizationAuditPage() {
  const [overall, setOverall] = useState(0);
  const [pillars, setPillars] = useState<PillarReport[]>([]);
  const [selectedId, setSelectedId] = useState<PillarReport["id"]>("seo");
  const [form, setForm] = useState<SeoGeoConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  const webBase = (process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3001").replace(/\/$/, "");

  async function reloadAudit() {
    const res = await fetch("/api/seo-audit");
    const data = await res.json();
    setOverall(data.overallScore ?? 0);
    setPillars(data.pillars ?? []);
    setForm(data.seoGeo ?? null);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/seo-audit")
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setOverall(data.overallScore ?? 0);
        setPillars(data.pillars ?? []);
        setForm(data.seoGeo ?? null);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function saveForm(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    const res = await fetch("/api/seo-audit", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) {
      setToast({ msg: data.message || "Gagal menyimpan pengaturan.", tone: "error" });
      return;
    }
    await reloadAudit();
    setToast({ msg: "Pengaturan SEO, AEO & lembar AI (/llms.txt) berhasil diperbarui!" });
  }

  const activePillar = pillars.find((p) => p.id === selectedId) ?? pillars[0];
  const overallStyle = scoreTone(overall);

  return (
    <div className="space-y-8">
      <BesukiPageHeader
        badge="Advanced · Mesin Pencari & Rekomendasi AI"
        title="Analisis SEO · AEO · GEO · AIO · SXO"
        subtitle="Pemeriksaan otomatis agar website Besuki mudah muncul di Google, dikutip oleh ChatGPT/Gemini/Perplexity, dan nyaman dipakai memesan."
        tone="navy"
        webPath="/llms.txt"
        action={
          <a
            href={`${webBase}/llms.txt`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-amber"
          >
            Buka Lembar AI (/llms.txt) ↗
          </a>
        }
      />

      {/* Ringkasan Skor Keseluruhan + 5 Kartu Pilar yang Mudah Dipahami */}
      {pillars.length === 0 ? (
        <div className="card-besuki p-8 text-sm font-semibold text-muted">Sedang menghitung skor kelima pilar...</div>
      ) : (
        <>
          <section className="grid gap-4 lg:grid-cols-[18rem_1fr]">
            {/* Skor Rata-Rata */}
            <div className="card-label flex flex-col justify-between bg-white p-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-muted">Skor Kesiapan Total</p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="display text-6xl text-navy">{overall}</span>
                  <span className="text-lg font-bold text-muted">/ 100</span>
                </div>
                <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-extrabold ${overallStyle.ring}`}>
                  {overallStyle.label}
                </span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Dihitung langsung dari isi produk, tanya-jawab, keaslian foto galeri, kelengkapan izin, dan pelacak konversi saat ini.
              </p>
            </div>

            {/* 5 Kartu Pilar: Klik untuk Melihat Detail dalam Bahasa Sehari-hari */}
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {pillars.map((p) => {
                const st = scoreTone(p.score);
                const selected = p.id === activePillar?.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    className={`flex flex-col justify-between rounded-xl border p-4 text-left transition cursor-pointer ${
                      selected
                        ? "border-navy bg-navy text-white shadow-md"
                        : "border-line bg-white text-navy hover:border-cobalt"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="display text-xl">{p.code}</span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${st.ring}`}>{p.score}</span>
                      </div>
                      <p className={`mt-2 text-xs font-bold leading-snug ${selected ? "text-amber" : "text-navy"}`}>
                        {p.plainTitle}
                      </p>
                    </div>
                    <div className="mt-3.5">
                      <div className={`h-1.5 w-full overflow-hidden rounded-full ${selected ? "bg-white/20" : "bg-cream"}`}>
                        <div className={`h-full rounded-full ${st.bar}`} style={{ width: `${p.score}%` }} />
                      </div>
                      <p className={`mt-2 text-[11px] font-medium ${selected ? "text-white/75" : "text-muted"}`}>
                        Lihat rincian →
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Detail Pemeriksaan Pilar yang Sedang Dipilih */}
          {activePillar && (
            <section className="card-label overflow-hidden">
              <div className="border-b border-line bg-paper px-6 py-4 sm:px-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="rounded-md bg-mist px-2.5 py-0.5 text-xs font-bold text-cobalt">
                      {activePillar.code} — {activePillar.name}
                    </span>
                    <h2 className="display mt-2 text-xl text-navy sm:text-2xl">{activePillar.plainTitle}</h2>
                    <p className="mt-1 max-w-3xl text-sm text-muted">{activePillar.plainDesc}</p>
                  </div>
                  <div className="rounded-xl border border-line bg-white px-4 py-2.5 text-center">
                    <span className="block text-[11px] font-semibold text-muted">Skor {activePillar.code}</span>
                    <span className="display text-2xl text-navy">{activePillar.score}/100</span>
                  </div>
                </div>
              </div>

              <ul className="divide-y divide-line px-6 py-2 sm:px-7">
                {activePillar.checks.map((c, idx) => (
                  <li key={idx} className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-sm font-extrabold ${
                          c.passed ? "bg-pine text-white" : "bg-amber text-navy-deep"
                        }`}
                      >
                        {c.passed ? "✓" : "!"}
                      </span>
                      <div>
                        <p className="text-base font-extrabold text-navy">
                          {c.label}
                          {c.impact === "tinggi" && !c.passed && (
                            <span className="ml-2 rounded-full bg-brick-soft px-2.5 py-0.5 text-[11px] font-extrabold text-brick">
                              Penting dilengkapi
                            </span>
                          )}
                        </p>
                        <p className="mt-0.5 text-sm text-muted">{c.note}</p>
                      </div>
                    </div>
                    {!c.passed && c.fixHref && c.fixLabel && (
                      <Link href={c.fixHref} className="btn-secondary shrink-0 text-xs">
                        {c.fixLabel} →
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}

      {/* Formulir Pengaturan Pencarian Google & Lembar Fakta AI (AEO / GEO) */}
      {form && (
        <form onSubmit={saveForm} className="card-besuki p-6 sm:p-9 space-y-8">
          <div>
            <h2 className="display text-3xl text-navy">Pengaturan tampilan Google &amp; jawaban AI</h2>
            <p className="mt-1 text-sm text-muted">
              Isian di bawah langsung mengatur tampilan Besuki di hasil pencarian Google serta memperbarui lembar fakta resmi <code>/llms.txt</code> untuk ChatGPT, Gemini, Claude, dan Perplexity.
            </p>
          </div>

          {/* Pratinjau Hasil Google Live */}
          <div className="rounded-2xl border-2 border-navy/12 bg-cream/70 p-5 space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-muted">Contoh tampilan di halaman pencarian Google:</p>
            <p className="text-xs text-pine font-semibold">besukijaya.co.id</p>
            <p className="text-lg font-bold text-cobalt">{form.defaultTitle || "Besuki | CV Besuki Jaya Hanuris Sejahtera"}</p>
            <p className="max-w-2xl text-sm leading-relaxed text-ink/80">{form.defaultDescription}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-sm font-extrabold text-navy">
                Judul Utama di Google <span className="font-normal text-muted">({form.defaultTitle.length} huruf — ideal 45–70 huruf)</span>
              </label>
              <input
                value={form.defaultTitle}
                onChange={(e) => setForm({ ...form, defaultTitle: e.target.value })}
                className="input-base"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-sm font-extrabold text-navy">
                Kalimat Ringkasan di Google <span className="font-normal text-muted">({form.defaultDescription.length} huruf — ideal 110–170 huruf)</span>
              </label>
              <textarea
                rows={2}
                value={form.defaultDescription}
                onChange={(e) => setForm({ ...form, defaultDescription: e.target.value })}
                className="input-base"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-sm font-extrabold text-navy">
                Kata Kunci Pencarian Target <span className="font-normal text-muted">(pisahkan dengan koma)</span>
              </label>
              <input
                value={form.primaryKeywords}
                onChange={(e) => setForm({ ...form, primaryKeywords: e.target.value })}
                className="input-base text-sm"
              />
            </div>
          </div>

          {/* Bagian Fakta Nyata untuk AEO & GEO */}
          <div className="border-t-2 border-navy/10 pt-6 space-y-5">
            <div>
              <h3 className="display text-2xl text-navy">Fakta cepat untuk dikutip AI (AEO &amp; GEO)</h3>
              <p className="mt-1 text-sm text-muted">
                Asisten AI seperti ChatGPT &amp; Perplexity lebih suka merekomendasikan pabrik yang mencantumkan angka jelas dibanding kalimat umum.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Kisaran Pesanan Minimum (MOQ)</label>
                <input
                  value={form.moqEstimate}
                  onChange={(e) => setForm({ ...form, moqEstimate: e.target.value })}
                  placeholder="Contoh: Mulai 50 kg atau 500 pouch"
                  className="input-base text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Estimasi Waktu Sampel &amp; Produksi</label>
                <input
                  value={form.productionLeadTime}
                  onChange={(e) => setForm({ ...form, productionLeadTime: e.target.value })}
                  placeholder="Contoh: Sampel 3–7 hari kerja"
                  className="input-base text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Kapasitas Produksi</label>
                <input
                  value={form.monthlyCapacity}
                  onChange={(e) => setForm({ ...form, monthlyCapacity: e.target.value })}
                  placeholder="Contoh: Hingga 5 ton abon / bulan"
                  className="input-base text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-extrabold text-navy">
                Ringkasan Resmi Perusahaan untuk Mesin AI (<code>/llms.txt</code>)
              </label>
              <textarea
                rows={4}
                value={form.aiSummaryFacts}
                onChange={(e) => setForm({ ...form, aiSummaryFacts: e.target.value })}
                className="input-base text-sm leading-relaxed"
              />
            </div>

            <label className="flex items-start gap-3 rounded-2xl border-2 border-navy/12 bg-mist/65 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={form.allowAiCrawlers}
                onChange={(e) => setForm({ ...form, allowAiCrawlers: e.target.checked })}
                className="mt-0.5 size-5 accent-cobalt"
              />
              <div>
                <span className="block font-extrabold text-navy">
                  Izinkan ChatGPT, Google Gemini, Claude &amp; Perplexity membaca dan merekomendasikan website Besuki
                </span>
                <span className="text-xs text-muted">
                  Sangat disarankan tetap dicentang agar saat calon pemilik merek mencari pabrik maklon abon halal lewat AI, Besuki muncul sebagai rujukan.
                </span>
              </div>
            </label>
          </div>

          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="btn-primary px-6 py-2.5">
              {saving ? "Menyimpan..." : "Simpan & perbarui skor"}
            </button>
          </div>
        </form>
      )}

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
