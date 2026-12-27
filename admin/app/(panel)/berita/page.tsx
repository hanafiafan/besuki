"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BesukiPageHeader, StepBadge } from "@/components/BesukiVisuals";
import { MediaPickerModal } from "@/components/MediaPickerModal";
import { Toast } from "@/components/Toast";
import { resolvePreviewImage, slugify } from "@/lib/revalidate";
import type { ArticleRecord } from "@/lib/types";

type DraftArticle = {
  id?: number;
  title: string;
  slug: string;
  date_label: string;
  tag: "Berita" | "Kegiatan" | "CSR";
  img: string;
  excerpt: string;
  bodyText: string;
  status: "draft" | "published";
};

function emptyDraft(): DraftArticle {
  return {
    title: "",
    slug: "",
    date_label: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" }),
    tag: "Berita",
    img: "/img/generated/factory-hygienic.jpg",
    excerpt: "",
    bodyText: "",
    status: "published",
  };
}

export default function ArticlesPage() {
  const searchParams = useSearchParams();
  const [items, setItems] = useState<ArticleRecord[]>([]);
  const [editing, setEditing] = useState<DraftArticle | null>(searchParams.get("new") ? emptyDraft() : null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  async function reload() {
    const res = await fetch("/api/articles");
    const data = await res.json();
    setItems(data.items ?? []);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/articles")
      .then((r) => r.json())
      .then((d) => {
        if (active) setItems(d.items ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function startEdit(a: ArticleRecord) {
    setEditing({
      id: a.id,
      title: a.title,
      slug: a.slug,
      date_label: a.date_label,
      tag: a.tag,
      img: a.img,
      excerpt: a.excerpt,
      bodyText: a.body.join("\n\n"),
      status: a.status,
    });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const payload = {
      title: editing.title,
      slug: editing.slug || slugify(editing.title),
      date_label: editing.date_label,
      tag: editing.tag,
      img: editing.img,
      excerpt: editing.excerpt,
      body: editing.bodyText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
      status: editing.status,
    };

    const url = editing.id ? `/api/articles/${editing.id}` : "/api/articles";
    const method = editing.id ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) {
      setToast({ msg: data.message || "Belum berhasil menyimpan berita.", tone: "error" });
      return;
    }
    await reload();
    setEditing(null);
    setToast({ msg: payload.status === "published" ? "Berita berhasil ditayangkan di website!" : "Berita disimpan sebagai draf." });
  }

  async function toggleStatus(a: ArticleRecord) {
    const next = a.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/articles/${a.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      await reload();
      setToast({ msg: next === "published" ? "Berita sekarang tampil di website." : "Berita disembunyikan sementara." });
    }
  }

  async function remove(a: ArticleRecord) {
    if (!confirm(`Yakin ingin menghapus berita "${a.title}"?`)) return;
    const res = await fetch(`/api/articles/${a.id}`, { method: "DELETE" });
    if (res.ok) {
      await reload();
      if (editing?.id === a.id) setEditing(null);
      setToast({ msg: "Berita dihapus." });
    }
  }

  return (
    <div className="space-y-6">
      <BesukiPageHeader
        badge="Kabar dari Besuki"
        title="Berita & kegiatan"
        subtitle="Tulis kabar perusahaan, kunjungan mitra, atau kegiatan warga dengan 4 langkah mudah."
        tone="brown"
        webPath="/berita"
        action={
          !editing ? (
            <button type="button" onClick={() => setEditing(emptyDraft())} className="btn-amber">
              + Tulis Berita Baru
            </button>
          ) : undefined
        }
      />

      {editing ? (
        <form onSubmit={save} className="card-label p-6 sm:p-9 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-navy/15 pb-4">
            <h2 className="display text-3xl text-navy">{editing.id ? "Ubah isi berita" : "Tulis berita baru"}</h2>
            <button type="button" onClick={() => setEditing(null)} className="btn-secondary">
              ← Kembali ke Daftar Berita
            </button>
          </div>

          {/* Langkah 1 */}
          <div className="space-y-4">
            <StepBadge num={1} title="Judul & jenis kabar" hint="Alamat halaman di website akan dibuat otomatis dari judul Anda." />
            <div className="grid gap-4 md:grid-cols-[1fr_14rem]">
              <div>
                <label className="mb-1.5 block text-sm font-extrabold text-navy">Judul Berita</label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setEditing((prev) => (prev ? { ...prev, title, slug: prev.id ? prev.slug : slugify(title) } : null));
                  }}
                  className="input-base"
                  placeholder="Contoh: Kunjungan Mitra Toko Oleh-Oleh Jawa Tengah ke Dapur Besuki"
                />
                {editing.title && (
                  <p className="mt-1.5 text-xs text-muted">
                    Alamat otomatis di web: <span className="font-semibold text-cobalt">/berita/{editing.slug || slugify(editing.title)}</span>
                  </p>
                )}
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-extrabold text-navy">Tanggal Ditampilkan</label>
                <input
                  value={editing.date_label}
                  onChange={(e) => setEditing((p) => (p ? { ...p, date_label: e.target.value } : null))}
                  className="input-base"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-extrabold text-navy">Pilih Jenis Kabar</label>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {(
                  [
                    ["Berita", "Berita Perusahaan", "Info umum, produksi, atau penghargaan"],
                    ["Kegiatan", "Kegiatan & Mitra", "Acara maklon, pameran, atau kunjungan"],
                    ["CSR", "Warga & Lingkungan", "Kegiatan sosial dan pemasok lokal Boyolali"],
                  ] as const
                ).map(([val, label, desc]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setEditing((p) => (p ? { ...p, tag: val } : null))}
                    className={`rounded-2xl border-2 p-3.5 text-left transition cursor-pointer ${
                      editing.tag === val
                        ? "border-cobalt bg-mist text-navy"
                        : "border-navy/15 bg-white hover:bg-cream/60"
                    }`}
                  >
                    <span className="block font-extrabold text-navy">{label}</span>
                    <span className="mt-0.5 block text-xs text-muted">{desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Langkah 2 */}
          <div className="space-y-4 border-t-2 border-navy/10 pt-6">
            <StepBadge num={2} title="Foto sampul berita" hint="Pilih foto yang menggambarkan kegiatan ini." />
            <div className="flex flex-col gap-4 rounded-2xl border-2 border-navy/15 bg-cream/60 p-4 sm:flex-row sm:items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolvePreviewImage(editing.img)}
                alt="Foto sampul berita"
                className="h-36 w-full rounded-2xl object-cover bg-mist sm:w-56"
              />
              <div className="space-y-2">
                <p className="font-extrabold text-navy">Ingin memakai foto lain?</p>
                <p className="text-sm text-muted">Klik tombol di bawah untuk mengunggah foto baru dari komputer/HP atau memilih foto yang sudah ada.</p>
                <button type="button" onClick={() => setPickerOpen(true)} className="btn-primary">
                  Pilih / Unggah Foto Sampul
                </button>
              </div>
            </div>
          </div>

          {/* Langkah 3 */}
          <div className="space-y-4 border-t-2 border-navy/10 pt-6">
            <StepBadge num={3} title="Tulis ceritanya" hint="Gunakan bahasa yang hangat dan jelas. Tekan Enter dua kali untuk membuat paragraf baru." />
            <div>
              <label className="mb-1.5 block text-sm font-extrabold text-navy">Kalimat Pembuka Singkat (1–2 kalimat)</label>
              <textarea
                required
                rows={2}
                value={editing.excerpt}
                onChange={(e) => setEditing((p) => (p ? { ...p, excerpt: e.target.value } : null))}
                className="input-base"
                placeholder="Kalimat singkat ini muncul di kartu depan sebelum pengunjung mengeklik judul berita."
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-extrabold text-navy">Cerita Lengkap</label>
              <textarea
                required
                rows={9}
                value={editing.bodyText}
                onChange={(e) => setEditing((p) => (p ? { ...p, bodyText: e.target.value } : null))}
                className="input-base leading-relaxed"
                placeholder={"Tulis paragraf pertama di sini...\n\nTekan Enter dua kali lalu lanjutkan paragraf kedua di sini..."}
              />
            </div>
          </div>

          {/* Langkah 4 */}
          <div className="space-y-4 border-t-2 border-navy/10 pt-6">
            <StepBadge num={4} title="Tayangkan atau simpan dulu?" />
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setEditing((p) => (p ? { ...p, status: "published" } : null))}
                className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                  editing.status === "published" ? "border-pine bg-pine-soft" : "border-navy/15 bg-white"
                }`}
              >
                <span className="block text-base font-extrabold text-navy">Langsung Tampilkan di Website ✓</span>
                <span className="mt-0.5 block text-xs text-muted">Pengunjung website bisa langsung membaca berita ini setelah disimpan.</span>
              </button>
              <button
                type="button"
                onClick={() => setEditing((p) => (p ? { ...p, status: "draft" } : null))}
                className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                  editing.status === "draft" ? "border-amber bg-amber-soft/50" : "border-navy/15 bg-white"
                }`}
              >
                <span className="block text-base font-extrabold text-navy">Simpan Dulu (Belum Tampil)</span>
                <span className="mt-0.5 block text-xs text-muted">Disimpan di ruang pengelola saja sampai Anda siap menayangkannya nanti.</span>
              </button>
            </div>

            <div className="flex justify-end pt-3">
              <button type="submit" disabled={saving} className="btn-primary text-base px-8 py-4">
                {saving
                  ? "Sedang menyimpan..."
                  : editing.status === "published"
                    ? "Simpan & Tayangkan Berita"
                    : "Simpan sebagai Draf"}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <article key={a.id} className="card-besuki flex flex-col justify-between overflow-hidden">
              <div>
                <div className="relative aspect-[16/10] bg-mist">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={resolvePreviewImage(a.img)} alt={a.title} className="size-full object-cover" />
                  <div className="absolute left-3 top-3 flex gap-1.5">
                    <span className="rounded-full bg-navy px-3 py-1 text-xs font-extrabold text-white">{a.tag}</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                        a.status === "published" ? "bg-pine text-white" : "bg-amber text-navy-deep"
                      }`}
                    >
                      {a.status === "published" ? "Tampil di Web" : "Disimpan (Draf)"}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold text-muted">{a.date_label}</p>
                  <h2 className="display mt-1.5 text-2xl text-navy">{a.title}</h2>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{a.excerpt}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-navy/10 bg-cream/45 px-5 py-3.5">
                <button type="button" onClick={() => startEdit(a)} className="btn-primary py-2 px-4 text-xs">
                  Ubah Isi
                </button>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => toggleStatus(a)} className="btn-secondary py-2 px-3 text-xs">
                    {a.status === "published" ? "Sembunyikan" : "Tayangkan"}
                  </button>
                  <button type="button" onClick={() => remove(a)} className="btn-danger py-2 px-3 text-xs">
                    Hapus
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <MediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(url) => setEditing((p) => (p ? { ...p, img: url } : null))}
      />
      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
