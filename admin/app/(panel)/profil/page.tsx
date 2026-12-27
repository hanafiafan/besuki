"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BackToSettingHub, BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";
import type { CertificationItem, SiteInfo } from "@/lib/types";

function toWaInternational(displayPhone: string): string {
  const digits = displayPhone.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  if (digits.startsWith("62")) return digits;
  return digits;
}

export default function ProfileSettingsPage() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") === "legalitas" ? "legalitas" : "identitas";

  const [tab, setTab] = useState<"identitas" | "visi" | "legalitas">(initialTab);
  const [site, setSite] = useState<SiteInfo | null>(null);
  const [vision, setVision] = useState("");
  const [missions, setMissions] = useState<string[]>([]);
  const [certs, setCerts] = useState<CertificationItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (!active) return;
        setSite(d.site);
        setVision(d.vision ?? "");
        setMissions(d.missions ?? []);
        setCerts(d.certifications ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function saveKey(key: string, value: unknown) {
    setSaving(true);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    setSaving(false);
    if (!res.ok) {
      setToast({ msg: "Belum berhasil menyimpan perubahan.", tone: "error" });
      return;
    }
    setToast({ msg: "Perubahan berhasil disimpan!" });
  }

  return (
    <div className="space-y-6">
      <BackToSettingHub />

      <BesukiPageHeader
        badge="Data Resmi Perusahaan"
        title="Profil, kontak & izin resmi"
        subtitle="Ubah nomor WhatsApp, alamat pabrik, visi-misi, serta daftar nomor sertifikat BPOM dan Halal yang tampil di website."
        tone="cobalt"
        webPath="/tentang"
      />

      <div className="flex flex-wrap gap-2.5">
        {(
          [
            ["identitas", "1. Kontak & Alamat"],
            ["visi", "2. Visi & Misi"],
            ["legalitas", "3. Sertifikat BPOM & Halal"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${
              tab === id ? "bg-navy text-white shadow-sm" : "border-2 border-navy/15 bg-white text-navy hover:bg-mist"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {!site ? (
        <div className="card-besuki p-8 text-sm font-semibold text-muted">Sedang memuat data perusahaan...</div>
      ) : (
        <>
          {tab === "identitas" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveKey("site", site);
              }}
              className="card-label p-6 sm:p-9 space-y-6"
            >
              <div>
                <h2 className="display text-3xl text-navy">Nama, alamat &amp; nomor kontak</h2>
                <p className="mt-1 text-sm text-muted">Nomor WhatsApp dan email di sini dipakai untuk tombol konsultasi di seluruh halaman website.</p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-extrabold text-navy">Nama Resmi Perusahaan</label>
                  <input value={site.name} onChange={(e) => setSite({ ...site, name: e.target.value })} className="input-base" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-extrabold text-navy">Nama Panggilan / Singkatan</label>
                  <input value={site.shortName} onChange={(e) => setSite({ ...site, shortName: e.target.value })} className="input-base" />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-sm font-extrabold text-navy">Alamat Lengkap Pabrik &amp; Kantor</label>
                  <input value={site.address} onChange={(e) => setSite({ ...site, address: e.target.value })} className="input-base" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-extrabold text-navy">Nomor WhatsApp Resmi</label>
                  <input
                    value={site.phoneDisplay}
                    onChange={(e) => {
                      const val = e.target.value;
                      const intl = toWaInternational(val);
                      setSite({
                        ...site,
                        phoneDisplay: val,
                        whatsappDefault: intl || site.whatsappDefault,
                        phoneIntl: intl ? `+${intl.slice(0, 2)} ${val.replace(/^0/, "")}` : site.phoneIntl,
                      });
                    }}
                    placeholder="Contoh: 0851-2466-9498"
                    className="input-base"
                  />
                  <p className="mt-1 text-xs text-muted">Cukup tulis seperti biasa (0851...), tautan tombol WhatsApp disesuaikan otomatis.</p>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-extrabold text-navy">Alamat Email Resmi</label>
                  <input value={site.email} onChange={(e) => setSite({ ...site, email: e.target.value })} className="input-base" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-extrabold text-navy">Nomor Induk Berusaha (NIB)</label>
                  <input value={site.nibBjhs} onChange={(e) => setSite({ ...site, nibBjhs: e.target.value })} className="input-base" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-extrabold text-navy">Nomor Sertifikat Halal BPJPH</label>
                  <input value={site.halalNumber} onChange={(e) => setSite({ ...site, halalNumber: e.target.value })} className="input-base" />
                </div>
              </div>

              <div className="flex justify-end border-t-2 border-navy/15 pt-5">
                <button type="submit" disabled={saving} className="btn-primary text-base px-8 py-3.5">
                  {saving ? "Menyimpan..." : "Simpan Kontak & Alamat"}
                </button>
              </div>
            </form>
          )}

          {tab === "visi" && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await saveKey("vision", vision);
                await saveKey("missions", missions.filter((m) => m.trim()));
              }}
              className="card-label p-6 sm:p-9 space-y-6"
            >
              <div>
                <h2 className="display text-3xl text-navy">Visi &amp; misi perusahaan</h2>
                <p className="mt-1 text-sm text-muted">Tampil besar di halaman Tentang Besuki.</p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-extrabold text-navy">Kalimat Visi</label>
                <textarea rows={3} value={vision} onChange={(e) => setVision(e.target.value)} className="input-base" />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-sm font-extrabold text-navy">Daftar Misi Perusahaan</label>
                  <button type="button" onClick={() => setMissions((m) => [...m, ""])} className="btn-secondary text-xs">
                    + Tambah Baris Misi
                  </button>
                </div>
                {missions.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <span className="display grid size-8 shrink-0 place-items-center rounded-full bg-amber text-base text-navy-deep">
                      {idx + 1}
                    </span>
                    <input
                      value={m}
                      onChange={(e) => setMissions((prev) => prev.map((x, i) => (i === idx ? e.target.value : x)))}
                      className="input-base py-2.5 text-sm"
                    />
                    <button type="button" onClick={() => setMissions((prev) => prev.filter((_, i) => i !== idx))} className="btn-danger py-2 px-3.5 text-xs">
                      Hapus
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex justify-end border-t-2 border-navy/15 pt-5">
                <button type="submit" disabled={saving} className="btn-primary text-base px-8 py-3.5">
                  {saving ? "Menyimpan..." : "Simpan Visi & Misi"}
                </button>
              </div>
            </form>
          )}

          {tab === "legalitas" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveKey("certifications", certs.filter((c) => c.code.trim()));
              }}
              className="card-label p-6 sm:p-9 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="display text-3xl text-navy">Daftar sertifikat &amp; izin edar</h2>
                  <p className="mt-1 text-sm text-muted">Pastikan nomor izin, jenis kemasan terdaftar, dan tanggal berlaku sesuai sertifikat resmi.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCerts((c) => [...c, { category: "Izin Edar BPOM RI", code: "", detail: "" }])}
                  className="btn-amber text-xs"
                >
                  + Tambah Sertifikat Baru
                </button>
              </div>

              <div className="space-y-4">
                {certs.map((c, idx) => (
                  <div key={idx} className="rounded-2xl border-2 border-navy/15 bg-cream/65 p-5 space-y-3">
                    <div className="grid gap-3 md:grid-cols-[14rem_1fr_auto]">
                      <div>
                        <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Jenis Izin</label>
                        <input
                          value={c.category}
                          placeholder="Mis. Izin Edar BPOM RI"
                          onChange={(e) => setCerts((prev) => prev.map((x, i) => (i === idx ? { ...x, category: e.target.value } : x)))}
                          className="input-base py-2.5 text-sm font-bold"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Nomor Sertifikat / Izin</label>
                        <input
                          value={c.code}
                          placeholder="Mis. BPOM RI MD 021146000100785"
                          onChange={(e) => setCerts((prev) => prev.map((x, i) => (i === idx ? { ...x, code: e.target.value } : x)))}
                          className="input-base py-2.5 text-sm font-bold"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setCerts((prev) => prev.filter((_, i) => i !== idx))}
                        className="btn-danger self-end py-2.5 px-4 text-xs"
                      >
                        Hapus
                      </button>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Keterangan Produk &amp; Masa Berlaku</label>
                      <input
                        value={c.detail}
                        placeholder="Mis. Abon Sapi 99 Manis (Plastik PP 1000 g) — Berlaku s.d. 08 September 2030"
                        onChange={(e) => setCerts((prev) => prev.map((x, i) => (i === idx ? { ...x, detail: e.target.value } : x)))}
                        className="input-base py-2.5 text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end border-t-2 border-navy/15 pt-5">
                <button type="submit" disabled={saving} className="btn-primary text-base px-8 py-3.5">
                  {saving ? "Menyimpan..." : "Simpan Daftar Sertifikat"}
                </button>
              </div>
            </form>
          )}
        </>
      )}

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
