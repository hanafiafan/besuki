"use client";

import { useEffect, useState } from "react";
import { BackToSettingHub, BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";
import type { FaqRecord, MaklonTermItem } from "@/lib/types";

export default function FaqMaklonPage() {
  const [tab, setTab] = useState<"faq" | "syarat">("faq");
  const [faqs, setFaqs] = useState<FaqRecord[]>([]);
  const [terms, setTerms] = useState<MaklonTermItem[]>([]);
  const [newFaq, setNewFaq] = useState({ group_type: "umum" as "umum" | "maklon", question: "", answer: "" });
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  async function reloadAll() {
    const [fRes, sRes] = await Promise.all([fetch("/api/faqs"), fetch("/api/settings")]);
    const fData = await fRes.json();
    const sData = await sRes.json();
    setFaqs(fData.items ?? []);
    setTerms(sData.maklonTerms ?? []);
  }

  useEffect(() => {
    let active = true;
    Promise.all([fetch("/api/faqs").then((r) => r.json()), fetch("/api/settings").then((r) => r.json())])
      .then(([fData, sData]) => {
        if (!active) return;
        setFaqs(fData.items ?? []);
        setTerms(sData.maklonTerms ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function addFaq(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/faqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newFaq),
    });
    if (!res.ok) {
      setToast({ msg: "Pertanyaan dan jawaban wajib diisi.", tone: "error" });
      return;
    }
    setNewFaq({ group_type: "umum", question: "", answer: "" });
    await reloadAll();
    setToast({ msg: "Pertanyaan baru berhasil ditambahkan!" });
  }

  async function updateFaq(f: FaqRecord, patch: Partial<FaqRecord>) {
    await fetch(`/api/faqs/${f.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    await reloadAll();
    setToast({ msg: "Tanya jawab diperbarui." });
  }

  async function deleteFaq(f: FaqRecord) {
    if (!confirm("Yakin ingin menghapus pertanyaan ini?")) return;
    await fetch(`/api/faqs/${f.id}`, { method: "DELETE" });
    await reloadAll();
    setToast({ msg: "Pertanyaan dihapus." });
  }

  async function saveTerms(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "maklonTerms", value: terms.filter((t) => t.label.trim() && t.value.trim()) }),
    });
    if (res.ok) setToast({ msg: "Syarat kerja sama maklon disimpan!" });
  }

  return (
    <div className="space-y-6">
      <BackToSettingHub />

      <BesukiPageHeader
        badge="Panduan Calon Pembeli & Mitra"
        title="Tanya jawab & syarat maklon"
        subtitle="Ubah jawaban atas pertanyaan yang sering diajukan pengunjung serta penjelasan syarat kerja sama maklon."
        tone="amber"
        webPath="/faq"
      />

      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setTab("faq")}
          className={`rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${
            tab === "faq" ? "bg-navy text-white" : "border-2 border-navy/15 bg-white text-navy hover:bg-mist"
          }`}
        >
          1. Daftar Tanya Jawab ({faqs.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("syarat")}
          className={`rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${
            tab === "syarat" ? "bg-navy text-white" : "border-2 border-navy/15 bg-white text-navy hover:bg-mist"
          }`}
        >
          2. Syarat Kerja Sama Maklon ({terms.length})
        </button>
      </div>

      {tab === "faq" ? (
        <div className="space-y-6">
          <form onSubmit={addFaq} className="card-label p-6 space-y-4">
            <h2 className="display text-2xl text-navy">Tambah pertanyaan &amp; jawaban baru</h2>
            <div className="grid gap-3 md:grid-cols-[13rem_1fr]">
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Kelompok</label>
                <select
                  value={newFaq.group_type}
                  onChange={(e) => setNewFaq((p) => ({ ...p, group_type: e.target.value as "umum" | "maklon" }))}
                  className="input-base py-2.5 text-sm"
                >
                  <option value="umum">Pertanyaan Umum</option>
                  <option value="maklon">Pertanyaan Maklon</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Pertanyaan Pengunjung</label>
                <input
                  required
                  value={newFaq.question}
                  onChange={(e) => setNewFaq((p) => ({ ...p, question: e.target.value }))}
                  placeholder="Contoh: Apakah bisa memesan sampel terlebih dahulu?"
                  className="input-base py-2.5 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Jawaban Kami</label>
              <textarea
                required
                rows={2}
                value={newFaq.answer}
                onChange={(e) => setNewFaq((p) => ({ ...p, answer: e.target.value }))}
                placeholder="Tulis jawaban yang ramah dan jelas..."
                className="input-base text-sm"
              />
            </div>
            <div className="flex justify-end">
              <button type="submit" className="btn-primary">
                + Tambahkan ke Daftar FAQ
              </button>
            </div>
          </form>

          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.id} className="card-besuki p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-mist px-3 py-1 text-xs font-extrabold uppercase text-cobalt">
                    {f.group_type === "maklon" ? "Khusus Maklon" : "Pertanyaan Umum"}
                  </span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => updateFaq(f, { published: !f.published })} className="btn-secondary py-1.5 px-3.5 text-xs">
                      {f.published ? "Sembunyikan" : "Tampilkan"}
                    </button>
                    <button type="button" onClick={() => deleteFaq(f)} className="btn-danger py-1.5 px-3.5 text-xs">
                      Hapus
                    </button>
                  </div>
                </div>
                <input
                  defaultValue={f.question}
                  onBlur={(e) => e.target.value.trim() !== f.question && updateFaq(f, { question: e.target.value.trim() })}
                  className="input-base py-2.5 font-extrabold text-navy"
                />
                <textarea
                  rows={2}
                  defaultValue={f.answer}
                  onBlur={(e) => e.target.value.trim() !== f.answer && updateFaq(f, { answer: e.target.value.trim() })}
                  className="input-base text-sm text-ink/85"
                />
                <p className="text-xs text-muted">Tips: Setelah mengubah tulisan di atas, cukup klik di luar kotak dan perubahan otomatis tersimpan.</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <form onSubmit={saveTerms} className="card-label p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="display text-3xl text-navy">Syarat kerja sama maklon</h2>
              <p className="text-sm text-muted">Ditampilkan di halaman Maklon untuk calon mitra usaha.</p>
            </div>
            <button type="button" onClick={() => setTerms((t) => [...t, { label: "", value: "" }])} className="btn-amber text-xs">
              + Tambah Poin Syarat
            </button>
          </div>

          <div className="space-y-4">
            {terms.map((t, idx) => (
              <div key={idx} className="grid gap-3 rounded-2xl border-2 border-navy/15 bg-cream/60 p-4 md:grid-cols-[14rem_1fr_auto]">
                <input
                  value={t.label}
                  placeholder="Judul poin (mis. MOQ)"
                  onChange={(e) => setTerms((prev) => prev.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)))}
                  className="input-base py-2.5 text-sm font-extrabold"
                />
                <textarea
                  rows={2}
                  value={t.value}
                  placeholder="Penjelasan syarat..."
                  onChange={(e) => setTerms((prev) => prev.map((x, i) => (i === idx ? { ...x, value: e.target.value } : x)))}
                  className="input-base py-2.5 text-sm"
                />
                <button type="button" onClick={() => setTerms((prev) => prev.filter((_, i) => i !== idx))} className="btn-danger self-start py-2 px-3.5 text-xs">
                  Hapus
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-end border-t-2 border-navy/15 pt-5">
            <button type="submit" className="btn-primary text-base px-8 py-3.5">
              Simpan Syarat Maklon
            </button>
          </div>
        </form>
      )}

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
