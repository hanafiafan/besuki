"use client";

import { useEffect, useState } from "react";
import { BackToSettingHub, BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";
import type { JobRecord } from "@/lib/types";

type DraftJob = {
  id?: number;
  title: string;
  dept: string;
  type: string;
  loc: string;
  summary: string;
  status: "draft" | "published" | "closed";
};

const emptyJob = (): DraftJob => ({
  title: "",
  dept: "Produksi",
  type: "Penuh waktu",
  loc: "Ampel, Boyolali",
  summary: "",
  status: "published",
});

export default function JobsPage() {
  const [items, setItems] = useState<JobRecord[]>([]);
  const [editing, setEditing] = useState<DraftJob | null>(null);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  async function reload() {
    const res = await fetch("/api/jobs");
    const data = await res.json();
    setItems(data.items ?? []);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/jobs")
      .then((r) => r.json())
      .then((d) => {
        if (active) setItems(d.items ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const res = await fetch(editing.id ? `/api/jobs/${editing.id}` : "/api/jobs", {
      method: editing.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setToast({ msg: data.message || "Gagal menyimpan lowongan.", tone: "error" });
      return;
    }
    await reload();
    setEditing(null);
    setToast({ msg: "Informasi lowongan berhasil disimpan!" });
  }

  async function remove(job: JobRecord) {
    if (!confirm(`Yakin ingin menghapus lowongan "${job.title}"?`)) return;
    await fetch(`/api/jobs/${job.id}`, { method: "DELETE" });
    await reload();
    setToast({ msg: "Lowongan dihapus." });
  }

  return (
    <div className="space-y-6">
      <BackToSettingHub />

      <BesukiPageHeader
        badge="Rekrutmen & Magang"
        title="Info lowongan kerja"
        subtitle="Bila sedang tidak ada lowongan yang dibuka, halaman Karier di website otomatis menampilkan pesan penerimaan magang & database pelamar."
        tone="brown"
        webPath="/karier"
        action={
          !editing ? (
            <button type="button" onClick={() => setEditing(emptyJob())} className="btn-amber">
              + Buka Lowongan Baru
            </button>
          ) : undefined
        }
      />

      {editing ? (
        <form onSubmit={save} className="card-label p-6 sm:p-9 space-y-5">
          <div className="flex items-center justify-between border-b-2 border-navy/15 pb-4">
            <h2 className="display text-3xl text-navy">{editing.id ? "Ubah lowongan" : "Buka lowongan baru"}</h2>
            <button type="button" onClick={() => setEditing(null)} className="btn-secondary">
              Batal
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-extrabold text-navy">Nama Posisi Pekerjaan</label>
              <input
                required
                value={editing.title}
                onChange={(e) => setEditing((p) => (p ? { ...p, title: e.target.value } : null))}
                placeholder="Contoh: Staf Quality Control Pangan"
                className="input-base"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-extrabold text-navy">Bagian / Divisi</label>
              <input
                value={editing.dept}
                onChange={(e) => setEditing((p) => (p ? { ...p, dept: e.target.value } : null))}
                placeholder="Contoh: Produksi / QC / Pemasaran"
                className="input-base"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-extrabold text-navy">Jenis Kerja</label>
              <select value={editing.type} onChange={(e) => setEditing((p) => (p ? { ...p, type: e.target.value } : null))} className="input-base">
                <option value="Penuh waktu">Karyawan Penuh Waktu</option>
                <option value="Kontrak">Kontrak</option>
                <option value="Magang / PKL">Magang SMK / Mahasiswa</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-extrabold text-navy">Lokasi Kerja</label>
              <input value={editing.loc} onChange={(e) => setEditing((p) => (p ? { ...p, loc: e.target.value } : null))} className="input-base" />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-extrabold text-navy">Syarat &amp; Gambaran Tugas Singkat</label>
            <textarea
              required
              rows={4}
              value={editing.summary}
              onChange={(e) => setEditing((p) => (p ? { ...p, summary: e.target.value } : null))}
              placeholder="Tuliskan kualifikasi pendidikan, pengalaman, dan tugas utamanya..."
              className="input-base"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-navy/15 pt-5">
            <div>
              <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Status Lowongan</label>
              <select
                value={editing.status}
                onChange={(e) => setEditing((p) => (p ? { ...p, status: e.target.value as DraftJob["status"] } : null))}
                className="input-base py-2.5 text-sm w-64"
              >
                <option value="published">Dibuka (Tampil di Website)</option>
                <option value="draft">Simpan Dulu (Belum Tampil)</option>
                <option value="closed">Sudah Ditutup</option>
              </select>
            </div>
            <button type="submit" className="btn-primary text-base px-8 py-3.5">
              Simpan Lowongan
            </button>
          </div>
        </form>
      ) : items.length === 0 ? (
        <div className="card-label p-10 text-center space-y-4">
          <h2 className="display text-3xl text-navy">Saat ini belum ada lowongan yang dibuka</h2>
          <p className="mx-auto max-w-lg text-base text-muted">
            Di website utama saat ini otomatis tertulis <em>&ldquo;Belum ada lowongan aktif saat ini&rdquo;</em> beserta formulir pendaftaran magang. Klik tombol di bawah kapan pun Besuki membutuhkan karyawan baru.
          </p>
          <button type="button" onClick={() => setEditing(emptyJob())} className="btn-primary">
            + Buka Lowongan Pertama
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((j) => (
            <div key={j.id} className="card-besuki flex flex-wrap items-center justify-between gap-4 p-6">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="display text-2xl text-navy">{j.title}</h2>
                  <span className="rounded-full bg-mist px-3 py-0.5 text-xs font-extrabold text-cobalt">{j.dept}</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${
                      j.status === "published"
                        ? "bg-pine-soft text-pine"
                        : j.status === "closed"
                          ? "bg-brick-soft text-brick"
                          : "bg-amber-soft text-navy-deep"
                    }`}
                  >
                    {j.status === "published" ? "Sedang Dibuka" : j.status === "closed" ? "Sudah Ditutup" : "Belum Tampil"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink/85">{j.summary}</p>
                <p className="mt-1 text-xs font-semibold text-muted">{j.type} · Penempatan: {j.loc}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setEditing(j)} className="btn-secondary text-xs">
                  Ubah
                </button>
                <button type="button" onClick={() => remove(j)} className="btn-danger text-xs">
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
