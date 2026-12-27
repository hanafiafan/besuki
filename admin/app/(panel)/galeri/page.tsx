"use client";

import { useEffect, useState } from "react";
import { BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";
import { resolvePreviewImage } from "@/lib/revalidate";
import type { GalleryRecord } from "@/lib/types";

export default function GalleryMediaPage() {
  const [gallery, setGallery] = useState<GalleryRecord[]>([]);
  const [uploading, setUploading] = useState(false);
  const [newAlt, setNewAlt] = useState("");
  const [newCategory, setNewCategory] = useState("Fasilitas");
  const [filterCat, setFilterCat] = useState("Semua");
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  async function reload() {
    const gRes = await fetch("/api/gallery");
    const gData = await gRes.json();
    setGallery(gData.items ?? []);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/gallery")
      .then((r) => r.json())
      .then((gData) => {
        if (active) setGallery(gData.items ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function handleUploadToGallery(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const alt = newAlt.trim() || file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("alt", alt);

    try {
      const up = await fetch("/api/media", { method: "POST", body: fd });
      const upData = await up.json();
      if (!up.ok) {
        setToast({ msg: upData.message || "Gagal mengunggah foto.", tone: "error" });
        return;
      }
      await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src: upData.item.url, alt, category: newCategory }),
      });
      setNewAlt("");
      await reload();
      setToast({ msg: "Foto baru berhasil dipasang ke Galeri!" });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function replacePhoto(g: GalleryRecord, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("alt", g.alt);
    try {
      const up = await fetch("/api/media", { method: "POST", body: fd });
      const upData = await up.json();
      if (!up.ok) {
        setToast({ msg: upData.message || "Gagal mengganti foto.", tone: "error" });
        return;
      }
      await fetch(`/api/gallery/${g.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src: upData.item.url }),
      });
      await reload();
      setToast({ msg: "Foto berhasil diganti dengan foto asli Anda!" });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function updateCaption(g: GalleryRecord, alt: string) {
    await fetch(`/api/gallery/${g.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ alt }),
    });
    await reload();
    setToast({ msg: "Cerita foto disimpan." });
  }

  async function toggleGallery(g: GalleryRecord) {
    await fetch(`/api/gallery/${g.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !g.published }),
    });
    await reload();
    setToast({ msg: !g.published ? "Foto ditampilkan di website." : "Foto disembunyikan sementara." });
  }

  async function deleteGallery(g: GalleryRecord) {
    if (!confirm("Yakin ingin menghapus foto ini dari halaman Galeri?")) return;
    await fetch(`/api/gallery/${g.id}`, { method: "DELETE" });
    await reload();
    setToast({ msg: "Foto dihapus." });
  }

  const categories = ["Semua", "Produk", "Proses", "Fasilitas", "Kemasan", "Maklon"];
  const shown = filterCat === "Semua" ? gallery : gallery.filter((g) => g.category === filterCat);

  return (
    <div className="space-y-6">
      <BesukiPageHeader
        badge="Dokumentasi Dapur & Produk"
        title="Foto galeri website"
        subtitle="Tambahkan foto baru atau langsung klik tombol 'Ganti dengan Foto Asli' pada kartu foto yang masih memakai gambar sementara."
        tone="amber"
        webPath="/galeri"
      />

      {/* Kotak Tambah Foto Baru — Sangat Sederhana (Tulis keterangan -> Pilih foto -> Selesai) */}
      <section className="card-label p-6 sm:p-7">
        <h2 className="display text-2xl text-navy">Pasang foto baru ke galeri</h2>
        <p className="mt-1 text-sm text-muted">Isi keterangan singkat foto di bawah, lalu pilih berkas fotonya dari komputer atau HP Anda.</p>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_13rem_auto] md:items-end">
          <div>
            <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Ceritakan isi foto ini</label>
            <input
              value={newAlt}
              onChange={(e) => setNewAlt(e.target.value)}
              placeholder="Contoh: Tim dapur sedang mengemas Abon Sapi Super 99"
              className="input-base py-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Kelompok Foto</label>
            <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="input-base py-3 text-sm">
              <option value="Fasilitas">Dapur &amp; Fasilitas</option>
              <option value="Produk">Produk Abon</option>
              <option value="Proses">Proses Memasak</option>
              <option value="Kemasan">Kemasan</option>
              <option value="Maklon">Mitra Maklon</option>
            </select>
          </div>
          <label className="btn-primary py-3.5">
            {uploading ? "Mengunggah..." : "+ Pilih Foto & Pasang"}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" className="hidden" onChange={handleUploadToGallery} disabled={uploading} />
          </label>
        </div>
      </section>

      {/* Filter Kelompok */}
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilterCat(c)}
            className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${
              filterCat === c ? "bg-navy text-white" : "border-2 border-navy/15 bg-white text-navy hover:bg-mist"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Daftar Kartu Foto dengan Tombol 1-Klik "Ganti dengan Foto Asli" */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((g) => {
          const isTemporary = g.src.includes("/img/generated/");
          return (
            <article key={g.id} className="card-besuki flex flex-col justify-between overflow-hidden">
              <div className="relative aspect-[16/10] bg-mist">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resolvePreviewImage(g.src)} alt={g.alt} className="size-full object-cover" />
                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-navy/90 px-3 py-1 text-xs font-extrabold text-white">{g.category}</span>
                  {isTemporary ? (
                    <span className="rounded-full bg-amber px-3 py-1 text-xs font-extrabold text-navy-deep">
                      Ilustrasi sementara
                    </span>
                  ) : (
                    <span className="rounded-full bg-pine px-3 py-1 text-xs font-extrabold text-white">
                      Foto asli ✓
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-muted">Keterangan di bawah foto:</label>
                  <input
                    defaultValue={g.alt}
                    onBlur={(e) => {
                      if (e.target.value.trim() && e.target.value.trim() !== g.alt) {
                        updateCaption(g, e.target.value.trim());
                      }
                    }}
                    className="input-base py-2.5 text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <label className="btn-amber py-2 px-4 text-xs">
                    Ganti Foto Ini
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/svg+xml"
                      className="hidden"
                      onChange={(e) => replacePhoto(g, e)}
                      disabled={uploading}
                    />
                  </label>
                  <div className="flex gap-1.5">
                    <button type="button" onClick={() => toggleGallery(g)} className="btn-secondary py-2 px-3 text-xs">
                      {g.published ? "Sembunyikan" : "Tampilkan"}
                    </button>
                    <button type="button" onClick={() => deleteGallery(g)} className="btn-danger py-2 px-3 text-xs">
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
