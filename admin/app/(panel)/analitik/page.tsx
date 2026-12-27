"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";
import type { AnalyticsConfig } from "@/lib/types";

type Summary = {
  pageViews7d: number;
  waClicks7d: number;
  formSubmits7d: number;
  inquiriesTotal: number;
};

type TopPage = { path: string; hits: number };

export default function AnalyticsPage() {
  const [config, setConfig] = useState<AnalyticsConfig | null>(null);
  const [summary, setSummary] = useState<Summary>({ pageViews7d: 0, waClicks7d: 0, formSubmits7d: 0, inquiriesTotal: 0 });
  const [topPages, setTopPages] = useState<TopPage[]>([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/analytics")
      .then((r) => r.json())
      .then((d) => {
        if (!active) return;
        setConfig(d.config);
        if (d.summary) setSummary(d.summary);
        if (d.topPages) setTopPages(d.topPages);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!config) return;
    setSaving(true);
    const res = await fetch("/api/analytics", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) {
      setToast({ msg: data.message || "Gagal menyimpan pengaturan analitik.", tone: "error" });
      return;
    }
    setConfig(data.config);
    setToast({ msg: "Kode analitik & pixel berhasil dipasang ke website!" });
  }

  return (
    <div className="space-y-6">
      <BesukiPageHeader
        badge="Advanced · Pemasaran & Data Pengunjung"
        title="Analitik, Tag Manager & Pixel Iklan"
        subtitle="Cukup tempelkan kode ID dari Google, Instagram/Facebook, atau TikTok di bawah — tidak perlu mengedit file koding website sama sekali."
        tone="cobalt"
        webPath="/"
        action={
          <Link href="/optimasi" className="btn-amber">
            Cek Skor SEO &amp; AI →
          </Link>
        }
      />

      {/* Ringkasan Pantauan Internal Bawaan Website */}
      <section className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="card-besuki p-4.5">
          <p className="text-xs font-semibold text-muted">Halaman dibuka (7 hari)</p>
          <p className="display mt-2 text-3xl text-navy">{summary.pageViews7d}</p>
          <p className="mt-1 text-xs text-muted">Kunjungan tercatat otomatis</p>
        </div>
        <div className="card-besuki p-4.5">
          <p className="text-xs font-semibold text-muted">Klik tombol WhatsApp</p>
          <p className="display mt-2 text-3xl text-pine">{summary.waClicks7d}</p>
          <p className="mt-1 text-xs text-muted">7 hari terakhir</p>
        </div>
        <div className="card-besuki p-4.5">
          <p className="text-xs font-semibold text-muted">Kirim formulir web</p>
          <p className="display mt-2 text-3xl text-cobalt">{summary.formSubmits7d}</p>
          <p className="mt-1 text-xs text-muted">Penawaran &amp; kontak</p>
        </div>
        <div className="card-besuki p-4.5">
          <p className="text-xs font-semibold text-muted">Total pesan tersimpan</p>
          <p className="display mt-2 text-3xl text-brown">{summary.inquiriesTotal}</p>
          <p className="mt-1 text-xs text-muted">Di menu Pesan masuk</p>
        </div>
      </section>

      {topPages.length > 0 && (
        <section className="card-besuki p-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-navy">Halaman yang paling sering dilihat pengunjung</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {topPages.map((p) => (
              <span key={p.path} className="rounded-full bg-mist px-3.5 py-1.5 text-xs font-bold text-navy">
                {p.path} <strong className="ml-1 text-cobalt">({p.hits}x)</strong>
              </span>
            ))}
          </div>
        </section>
      )}

      {!config ? (
        <div className="card-besuki p-8 text-sm font-semibold text-muted">Memuat pengaturan analitik...</div>
      ) : (
        <form onSubmit={save} className="space-y-6">
          {/* Sakelar Utama & Pelacak Klik Otomatis */}
          <section className="card-label p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="display text-3xl text-navy">Sakelar pelacak otomatis</h2>
                <p className="mt-1 text-sm text-muted">
                  Saat dinyalakan, setiap klik tombol WhatsApp dan pengiriman formulir otomatis dikirim ke Google Analytics, Tag Manager, Meta Pixel, dan TikTok Pixel yang Anda isi.
                </p>
              </div>
              <label className="inline-flex items-center gap-2.5 rounded-full bg-mist px-5 py-2.5 text-sm font-extrabold text-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.enabled}
                  onChange={(e) => setConfig({ ...config, enabled: e.target.checked })}
                  className="size-5 accent-cobalt"
                />
                {config.enabled ? "Pelacakan Aktif ✓" : "Pelacakan Dimatikan"}
              </label>
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <label className="flex items-start gap-3 rounded-2xl border-2 border-navy/12 bg-cream/65 p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.trackWhatsAppClicks}
                  onChange={(e) => setConfig({ ...config, trackWhatsAppClicks: e.target.checked })}
                  className="mt-0.5 size-5 accent-cobalt"
                />
                <div>
                  <span className="block font-extrabold text-navy">Hitung klik tombol WhatsApp</span>
                  <span className="text-xs text-muted">Mencatat event konversi &ldquo;Contact / Lead&rdquo; setiap kali pengunjung menekan tombol WhatsApp.</span>
                </div>
              </label>
              <label className="flex items-start gap-3 rounded-2xl border-2 border-navy/12 bg-cream/65 p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.trackFormSubmits}
                  onChange={(e) => setConfig({ ...config, trackFormSubmits: e.target.checked })}
                  className="mt-0.5 size-5 accent-cobalt"
                />
                <div>
                  <span className="block font-extrabold text-navy">Hitung pengiriman formulir penawaran</span>
                  <span className="text-xs text-muted">Mencatat event &ldquo;Generate Lead / SubmitForm&rdquo; saat calon mitra mengirim permintaan maklon.</span>
                </div>
              </label>
            </div>
          </section>

          {/* Kartu-Kartu Platform Analitik & Iklan */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* 1. Google Tag Manager */}
            <section className="card-besuki p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-mist px-3 py-1 text-xs font-extrabold text-cobalt">Google</span>
                <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${config.gtmId ? "bg-pine-soft text-pine" : "bg-cream text-muted"}`}>
                  {config.gtmId ? "Terpasang ✓" : "Belum diisi"}
                </span>
              </div>
              <h3 className="display text-2xl text-navy">Google Tag Manager (GTM)</h3>
              <p className="text-sm text-muted">
                Wadah utama dari Google untuk mengelola berbagai tag iklan dari satu dashboard tanpa menyentuh website lagi.
              </p>
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Kode Container GTM</label>
                <input
                  value={config.gtmId}
                  onChange={(e) => setConfig({ ...config, gtmId: e.target.value.toUpperCase() })}
                  placeholder="Contoh: GTM-ABC1234"
                  className="input-base font-mono text-sm"
                />
              </div>
            </section>

            {/* 2. Google Analytics 4 */}
            <section className="card-besuki p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-mist px-3 py-1 text-xs font-extrabold text-cobalt">Google</span>
                <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${config.ga4Id ? "bg-pine-soft text-pine" : "bg-cream text-muted"}`}>
                  {config.ga4Id ? "Terpasang ✓" : "Belum diisi"}
                </span>
              </div>
              <h3 className="display text-2xl text-navy">Google Analytics 4 (GA4)</h3>
              <p className="text-sm text-muted">
                Menampilkan laporan jumlah pengunjung harian, asal kota, perangkat (HP/komputer), dan halaman terlaris.
              </p>
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Measurement ID (Awali G-)</label>
                <input
                  value={config.ga4Id}
                  onChange={(e) => setConfig({ ...config, ga4Id: e.target.value.toUpperCase() })}
                  placeholder="Contoh: G-12345ABCDE"
                  className="input-base font-mono text-sm"
                />
              </div>
            </section>

            {/* 3. Meta Pixel (Instagram & Facebook) */}
            <section className="card-besuki p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-mist px-3 py-1 text-xs font-extrabold text-cobalt">Instagram &amp; Facebook</span>
                <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${config.metaPixelId ? "bg-pine-soft text-pine" : "bg-cream text-muted"}`}>
                  {config.metaPixelId ? "Terpasang ✓" : "Belum diisi"}
                </span>
              </div>
              <h3 className="display text-2xl text-navy">Meta Pixel</h3>
              <p className="text-sm text-muted">
                Penting bila Besuki memasang iklan di Instagram atau Facebook agar iklan otomatis mencari calon mitra maklon serupa.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Nomor ID Meta Pixel</label>
                  <input
                    value={config.metaPixelId}
                    onChange={(e) => setConfig({ ...config, metaPixelId: e.target.value })}
                    placeholder="Contoh: 123456789012345"
                    className="input-base font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Verifikasi Domain (Opsional)</label>
                  <input
                    value={config.metaDomainVerification}
                    onChange={(e) => setConfig({ ...config, metaDomainVerification: e.target.value })}
                    placeholder="Kode verifikasi Meta"
                    className="input-base font-mono text-sm"
                  />
                </div>
              </div>
            </section>

            {/* 4. TikTok Pixel */}
            <section className="card-besuki p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-mist px-3 py-1 text-xs font-extrabold text-cobalt">TikTok Ads</span>
                <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${config.tiktokPixelId ? "bg-pine-soft text-pine" : "bg-cream text-muted"}`}>
                  {config.tiktokPixelId ? "Terpasang ✓" : "Belum diisi"}
                </span>
              </div>
              <h3 className="display text-2xl text-navy">TikTok Pixel</h3>
              <p className="text-sm text-muted">
                Menghubungkan website dengan promosi video akun resmi TikTok <strong>@abonbesukijaya</strong> untuk melacak hasil pesanan.
              </p>
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Kode ID TikTok Pixel</label>
                <input
                  value={config.tiktokPixelId}
                  onChange={(e) => setConfig({ ...config, tiktokPixelId: e.target.value })}
                  placeholder="Contoh: C12345ABCDEFG"
                  className="input-base font-mono text-sm"
                />
              </div>
            </section>

            {/* 5. Microsoft Clarity */}
            <section className="card-besuki p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-amber-soft px-3 py-1 text-xs font-extrabold text-navy-deep">Peta Klik &amp; Rekaman</span>
                <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${config.clarityId ? "bg-pine-soft text-pine" : "bg-cream text-muted"}`}>
                  {config.clarityId ? "Terpasang ✓" : "Belum diisi"}
                </span>
              </div>
              <h3 className="display text-2xl text-navy">Microsoft Clarity (Gratis)</h3>
              <p className="text-sm text-muted">
                Alat gratis untuk melihat peta panas (bagian mana yang paling banyak diklik) dan rekaman cara pengunjung menjelajahi website.
              </p>
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Project ID Clarity</label>
                <input
                  value={config.clarityId}
                  onChange={(e) => setConfig({ ...config, clarityId: e.target.value })}
                  placeholder="Contoh: k9abcd1234"
                  className="input-base font-mono text-sm"
                />
              </div>
            </section>

            {/* 6. Google Search Console & Bing Webmaster */}
            <section className="card-besuki p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-amber-soft px-3 py-1 text-xs font-extrabold text-navy-deep">Pendaftaran Mesin Pencari</span>
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${
                    config.googleSiteVerification || config.bingSiteVerification ? "bg-pine-soft text-pine" : "bg-cream text-muted"
                  }`}
                >
                  {config.googleSiteVerification || config.bingSiteVerification ? "Terpasang ✓" : "Belum diisi"}
                </span>
              </div>
              <h3 className="display text-2xl text-navy">Verifikasi Google &amp; Bing</h3>
              <p className="text-sm text-muted">
                Tempelkan kode verifikasi &ldquo;HTML Tag&rdquo; dari Google Search Console atau Bing agar kata kunci pencarian dapat dipantau.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Google Search Console</label>
                  <input
                    value={config.googleSiteVerification}
                    onChange={(e) => setConfig({ ...config, googleSiteVerification: e.target.value })}
                    placeholder="Kode content=..."
                    className="input-base font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Bing Webmaster</label>
                  <input
                    value={config.bingSiteVerification}
                    onChange={(e) => setConfig({ ...config, bingSiteVerification: e.target.value })}
                    placeholder="Kode msvalidate..."
                    className="input-base font-mono text-sm"
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="btn-primary px-6 py-2.5">
              {saving ? "Menyimpan..." : "Simpan & pasang ke website"}
            </button>
          </div>
        </form>
      )}

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
