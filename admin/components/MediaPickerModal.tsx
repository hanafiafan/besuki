"use client";

import { useEffect, useState } from "react";
import type { MediaRecord } from "@/lib/types";
import { resolvePreviewImage } from "@/lib/revalidate";

const BUILTIN_IMAGES = [
  { url: "/img/generated/product-abon-sapi.jpg", label: "Abon Sapi" },
  { url: "/img/generated/product-abon-ayam.jpg", label: "Abon Ayam" },
  { url: "/img/generated/factory-hygienic.jpg", label: "Dapur Produksi" },
  { url: "/img/generated/heritage-braising.jpg", label: "Perebusan Daging" },
  { url: "/img/generated/abon-frying-fibers.jpg", label: "Serat Abon Renyah" },
  { url: "/img/generated/packaging-lineup.jpg", label: "Pilihan Kemasan" },
  { url: "/img/generated/maklon-packaging.jpg", label: "Kemasan Maklon" },
  { url: "/img/generated/maklon-sampel.jpg", label: "Sesi Cicip Sampel" },
  { url: "/img/generated/qc-moisture-lab.jpg", label: "Pemeriksaan Mutu" },
  { url: "/img/generated/qc-team.jpg", label: "Tim Dapur & QC" },
  { url: "/img/generated/csr-spices.jpg", label: "Rempah Segar" },
  { url: "/img/generated/news-distribution.jpg", label: "Gudang & Kiriman" },
];

export function MediaPickerModal({
  open,
  onClose,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
}) {
  const [uploads, setUploads] = useState<MediaRecord[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch("/api/media")
      .then((r) => r.json())
      .then((d) => {
        if (active) setUploads(d.items ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [open]);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("alt", file.name.replace(/\.[^.]+$/, ""));
    try {
      const res = await fetch("/api/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Foto belum berhasil diunggah.");
      } else {
        setUploads((prev) => [data.item, ...prev]);
        onSelect(data.item.url);
        onClose();
      }
    } catch {
      setError("Koneksi terputus saat mengunggah foto.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-xs" onClick={onClose}>
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border-3 border-navy-deep bg-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-navy px-6 py-5 text-white">
          <div>
            <h2 className="display text-3xl">Pilih atau unggah foto</h2>
            <p className="mt-0.5 text-sm text-white/80">Klik salah satu foto di bawah, atau ambil foto baru dari komputer/HP Anda.</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full bg-white/15 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-white/25 cursor-pointer">
            Tutup ✕
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-cobalt/45 bg-white p-5">
            <div>
              <p className="text-base font-extrabold text-navy">Ambil foto baru dari komputer atau HP</p>
              <p className="text-sm text-muted">Bisa foto JPG, PNG, atau WebP (maksimal 5 MB). Setelah diunggah otomatis terpilih.</p>
            </div>
            <label className="btn-amber">
              {uploading ? "Sedang mengunggah..." : "+ Pilih Foto dari Perangkat"}
              <input type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" className="hidden" onChange={handleUpload} disabled={uploading} />
            </label>
          </div>

          {error && (
            <p className="rounded-2xl bg-brick-soft px-4 py-3 text-sm font-bold text-brick">{error}</p>
          )}

          {uploads.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-navy">
                Foto yang pernah Anda unggah ({uploads.length})
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {uploads.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onSelect(m.url);
                      onClose();
                    }}
                    className="group overflow-hidden rounded-2xl border-2 border-navy/15 bg-white text-left transition hover:-translate-y-0.5 hover:border-cobalt cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.url} alt={m.alt || m.original_name} className="aspect-[4/3] w-full object-cover" />
                    <span className="block truncate px-3 py-2 text-xs font-bold text-navy group-hover:text-cobalt">
                      {m.original_name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-navy">
              Koleksi foto yang sudah ada di website
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {BUILTIN_IMAGES.map((img) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => {
                    onSelect(img.url);
                    onClose();
                  }}
                  className="group overflow-hidden rounded-2xl border-2 border-navy/15 bg-white text-left transition hover:-translate-y-0.5 hover:border-cobalt cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={resolvePreviewImage(img.url)} alt={img.label} className="aspect-[4/3] w-full object-cover bg-mist" />
                  <span className="block truncate px-3 py-2 text-xs font-bold text-navy group-hover:text-cobalt">
                    {img.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
