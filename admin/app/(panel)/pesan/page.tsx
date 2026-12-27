"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";
import type { InquiryRecord, InquiryStatus } from "@/lib/types";

const STATUS_TABS: { value: string; label: string }[] = [
  { value: "semua", label: "Semua Pesan" },
  { value: "baru", label: "Belum Dibalas" },
  { value: "diproses", label: "Sedang Diurus" },
  { value: "selesai", label: "Sudah Selesai" },
  { value: "arsip", label: "Disimpan / Arsip" },
];

function statusLabel(s: InquiryStatus) {
  switch (s) {
    case "baru":
      return "Belum dibalas";
    case "diproses":
      return "Sedang diurus";
    case "selesai":
      return "Sudah selesai";
    default:
      return "Arsip";
  }
}

function buildWhatsAppReply(inq: InquiryRecord) {
  const digits = inq.kontak.replace(/\D/g, "");
  const phone = digits.startsWith("0") ? `62${digits.slice(1)}` : digits.startsWith("62") ? digits : "";
  const text = `Halo Kak ${inq.nama}, terima kasih sudah menghubungi CV Besuki Jaya Hanuris Sejahtera mengenai "${inq.subjek}". Pesan Anda sudah kami terima, ada yang bisa kami bantu lebih lanjut?`;
  return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : "";
}

export default function InquiriesPage() {
  const searchParams = useSearchParams();
  const initialId = Number(searchParams.get("id") || 0);

  const [items, setItems] = useState<InquiryRecord[]>([]);
  const [filter, setFilter] = useState("semua");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number>(initialId);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<InquiryStatus>("baru");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  function selectItem(item: InquiryRecord) {
    setSelectedId(item.id);
    setStatus(item.status);
    setNotes(item.notes);
  }

  async function reloadList(customQuery?: string) {
    setLoading(true);
    const params = new URLSearchParams();
    if (filter !== "semua") params.set("status", filter);
    const q = (customQuery ?? search).trim();
    if (q) params.set("q", q);
    const res = await fetch(`/api/inquiries?${params.toString()}`);
    const data = await res.json();
    const list = (data.items ?? []) as InquiryRecord[];
    setItems(list);
    setLoading(false);
    if (list.length > 0) {
      const current = list.find((i) => i.id === selectedId) ?? list[0];
      selectItem(current);
    }
  }

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams();
    if (filter !== "semua") params.set("status", filter);
    if (search.trim()) params.set("q", search.trim());
    fetch(`/api/inquiries?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        const list = (data.items ?? []) as InquiryRecord[];
        setItems(list);
        setLoading(false);
        if (list.length > 0) {
          const target = list.find((i) => i.id === selectedId) ?? list[0];
          setSelectedId(target.id);
          setStatus(target.status);
          setNotes(target.notes);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const selected = items.find((i) => i.id === selectedId) ?? null;
  const waHref = selected ? buildWhatsAppReply(selected) : "";

  async function saveUpdate(nextStatus?: InquiryStatus) {
    if (!selected) return;
    setSaving(true);
    const targetStatus = nextStatus ?? status;
    const res = await fetch(`/api/inquiries/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: targetStatus, notes }),
    });
    setSaving(false);
    if (!res.ok) {
      setToast({ msg: "Belum berhasil menyimpan perubahan.", tone: "error" });
      return;
    }
    const { item } = await res.json();
    setItems((prev) => prev.map((x) => (x.id === item.id ? item : x)));
    setStatus(item.status);
    setToast({ msg: `Pesan ditandai: ${statusLabel(item.status)}` });
  }

  async function deleteItem() {
    if (!selected || !confirm(`Yakin ingin menghapus pesan dari ${selected.nama}?`)) return;
    const res = await fetch(`/api/inquiries/${selected.id}`, { method: "DELETE" });
    if (!res.ok) {
      setToast({ msg: "Gagal menghapus pesan.", tone: "error" });
      return;
    }
    const remaining = items.filter((x) => x.id !== selected.id);
    setItems(remaining);
    if (remaining[0]) selectItem(remaining[0]);
    else setSelectedId(0);
    setToast({ msg: "Pesan dihapus." });
  }

  return (
    <div className="space-y-6">
      <BesukiPageHeader
        badge="Kotak Masuk Mitra & Pengunjung"
        title="Pesan & permintaan maklon"
        subtitle="Setiap orang yang mengisi formulir Hubungi Kami atau Minta Penawaran di website akan langsung masuk ke halaman ini."
        tone="navy"
        webPath="/maklon/penawaran"
      />

      {/* Baris Filter & Pencarian Mudah */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_TABS.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setFilter(s.value)}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                filter === s.value
                  ? "bg-navy text-white"
                  : "border border-line-strong bg-white text-navy hover:border-cobalt hover:text-cobalt"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            reloadList();
          }}
          className="flex gap-2"
        >
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama pengirim..."
            className="input-base py-2 text-sm w-52 sm:w-64"
          />
          <button type="submit" className="btn-secondary">
            Cari
          </button>
        </form>
      </div>

      <div className="grid gap-5 lg:grid-cols-[22rem_1fr]">
        {/* Daftar Pengirim di Kiri */}
        <div className="card-besuki overflow-hidden">
          <div className="border-b border-line bg-paper px-4 py-3 text-xs font-bold text-navy">
            Daftar pesan ({items.length})
          </div>
          {loading ? (
            <p className="p-6 text-sm text-muted">Memuat pesan...</p>
          ) : items.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-bold text-navy">Tidak ada pesan di bagian ini</p>
              <p className="mt-1 text-xs text-muted">Pilih &ldquo;Semua Pesan&rdquo; untuk melihat seluruh pesan.</p>
            </div>
          ) : (
            <ul className="max-h-[70vh] divide-y divide-line overflow-y-auto">
              {items.map((item) => {
                const active = item.id === selectedId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => selectItem(item)}
                      className={`w-full px-4 py-3.5 text-left transition cursor-pointer ${
                        active ? "bg-mist/70 border-l-[3px] border-l-cobalt" : "hover:bg-paper"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-bold text-navy">{item.nama}</span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            item.status === "baru"
                              ? "bg-amber text-navy-deep"
                              : item.status === "diproses"
                                ? "bg-white text-cobalt"
                                : "bg-pine-soft text-pine"
                          }`}
                        >
                          {statusLabel(item.status)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-cobalt">{item.subjek}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted">{item.pesan}</p>
                      <p className="mt-1.5 text-[11px] text-muted">{item.created_at}</p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Isi Surat & Tombol Balas di Kanan */}
        <div className="card-label p-6 sm:p-7">
          {!selected ? (
            <div className="py-12 text-center">
              <p className="display text-2xl text-navy">Pilih satu pesan di samping</p>
              <p className="mt-1.5 text-sm text-muted">Isi lengkap pesan dan tombol balas WhatsApp akan muncul di sini.</p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                <div>
                  <span className="inline-block rounded-md bg-mist px-2.5 py-0.5 text-xs font-bold text-cobalt">
                    {selected.subjek}
                  </span>
                  <h2 className="display mt-2 text-2xl text-navy sm:text-3xl">{selected.nama}</h2>
                  <p className="mt-1 text-sm text-muted">
                    Kontak: <strong className="text-navy">{selected.kontak}</strong>
                  </p>
                  <p className="text-xs text-muted">Dikirim pada {selected.created_at}</p>
                </div>

                {/* Tombol Aksi Utama: Balas Langsung */}
                <div className="flex flex-wrap gap-2">
                  {waHref ? (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        if (selected.status === "baru") saveUpdate("diproses");
                      }}
                      className="btn-amber"
                    >
                      Balas lewat WhatsApp ↗
                    </a>
                  ) : selected.kontak.includes("@") ? (
                    <a
                      href={`mailto:${selected.kontak}?subject=${encodeURIComponent(`Balasan ${selected.subjek} — CV Besuki Jaya Hanuris Sejahtera`)}`}
                      className="btn-primary"
                    >
                      Balas lewat Email ↗
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Kotak Isi Pesan */}
              <div>
                <p className="text-xs font-bold text-muted">Isi pesan dari {selected.nama}</p>
                <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-line bg-paper p-4 font-sans text-sm leading-relaxed text-ink">
                  {selected.pesan}
                </pre>
              </div>

              {/* Langkah Tindak Lanjut Mudah (1 Klik) */}
              <div className="rounded-xl border border-line bg-paper/70 p-4.5 space-y-4">
                <p className="text-xs font-bold text-navy">Status tindak lanjut</p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["baru", "Belum dibalas"],
                      ["diproses", "Sedang diurus"],
                      ["selesai", "Sudah selesai"],
                      ["arsip", "Arsip"],
                    ] as [InquiryStatus, string][]
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      disabled={saving}
                      onClick={() => saveUpdate(val)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                        status === val
                          ? "bg-navy text-white"
                          : "bg-white text-navy border border-line-strong hover:border-cobalt"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div>
                  <label htmlFor="inq-notes" className="mb-1.5 block text-sm font-extrabold text-navy">
                    Catatan internal tim Besuki <span className="font-normal text-muted">(hanya dilihat admin, tidak terkirim ke tamu)</span>
                  </label>
                  <textarea
                    id="inq-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Sudah ditelepon Pak Budi, minta dikirim sampel Abon Sapi Manis 250g hari Kamis."
                    className="input-base text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button type="button" onClick={deleteItem} className="btn-danger">
                    Hapus Pesan Ini
                  </button>
                  <button type="button" onClick={() => saveUpdate()} disabled={saving} className="btn-primary">
                    {saving ? "Menyimpan..." : "Simpan Catatan"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
