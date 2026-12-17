"use client";

import { useState } from "react";
import { subjects } from "@/lib/data";

type State = { status: "idle" | "sending" | "ok" | "error"; message?: string };

const field = "w-full rounded-2xl border-2 border-transparent bg-white px-5 py-4 text-lg text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-cobalt";

export default function ContactForm({ defaultSubject = "", note = "" }: { defaultSubject?: string; note?: string }) {
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return setState({ status: "error", message: data.message ?? "Pesan belum terkirim. Coba lagi sebentar." });
      form.reset();
      setState({ status: "ok", message: data.message ?? "Pesan terkirim. Kami akan membalas secepatnya." });
    } catch {
      setState({ status: "error", message: "Tidak bisa menghubungi server. Periksa koneksi Anda, lalu coba lagi." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      {/* Jebakan untuk bot: pengunjung asli tidak melihat dan tidak mengisinya. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div>
        <label htmlFor="nama" className="mb-2 block font-bold">Nama</label>
        <input id="nama" name="nama" required minLength={2} maxLength={80} autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="kontak" className="mb-2 block font-bold">Email atau nomor WhatsApp</label>
        <input id="kontak" name="kontak" required minLength={5} maxLength={120} autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="subjek" className="mb-2 block font-bold">Topik</label>
        <select id="subjek" name="subjek" defaultValue={defaultSubject || subjects[0]} className={field}>
          {subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="pesan" className="mb-2 block font-bold">Pesan</label>
        <textarea id="pesan" name="pesan" required minLength={10} maxLength={2000} rows={6} defaultValue={note} className={field} />
      </div>
      <button
        type="submit"
        disabled={state.status === "sending"}
        className="rounded-full bg-cobalt px-9 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy disabled:opacity-60"
      >
        {state.status === "sending" ? "Mengirim..." : "Kirim pesan"}
      </button>
      <p role="status" aria-live="polite" className={`min-h-6 font-semibold ${state.status === "error" ? "text-brick" : "text-cobalt"}`}>
        {state.message}
      </p>
    </form>
  );
}
