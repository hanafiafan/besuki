"use client";

import { useEffect, useState } from "react";
import { BackToSettingHub, BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";
import type { ActivityLogRecord } from "@/lib/types";

type UserRow = {
  id: number;
  name: string;
  email: string;
  role: string;
  active: boolean;
  created_at: string;
  last_login_at: string | null;
};

export default function SettingsLogsPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [logs, setLogs] = useState<ActivityLogRecord[]>([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", role: "editor" });
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  async function reloadAll() {
    const [uRes, lRes] = await Promise.all([fetch("/api/users"), fetch("/api/logs")]);
    const uData = await uRes.json();
    const lData = await lRes.json();
    setUsers(uData.items ?? []);
    setLogs(lData.items ?? []);
  }

  useEffect(() => {
    let active = true;
    Promise.all([fetch("/api/users").then((r) => r.json()), fetch("/api/logs").then((r) => r.json())])
      .then(([uData, lData]) => {
        if (!active) return;
        setUsers(uData.items ?? []);
        setLogs(lData.items ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function addUser(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setToast({ msg: data.message || "Gagal menambah akun.", tone: "error" });
      return;
    }
    setNewUser({ name: "", email: "", password: "", role: "editor" });
    await reloadAll();
    setToast({ msg: "Akun staf baru berhasil dibuat!" });
  }

  async function toggleUser(u: UserRow) {
    const res = await fetch(`/api/users/${u.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !u.active }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setToast({ msg: data.message || "Gagal mengubah status akun.", tone: "error" });
      return;
    }
    await reloadAll();
    setToast({ msg: "Status akun diperbarui." });
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pwForm),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setToast({ msg: data.message || "Kata sandi lama belum cocok.", tone: "error" });
      return;
    }
    setPwForm({ currentPassword: "", newPassword: "" });
    setToast({ msg: "Kata sandi Anda berhasil diganti!" });
  }

  return (
    <div className="space-y-6">
      <BackToSettingHub />

      <BesukiPageHeader
        badge="Keamanan & Riwayat"
        title="Akun pengelola & catatan aktivitas"
        subtitle="Ganti kata sandi Anda, tambahkan akun untuk rekan kerja, atau lihat catatan perubahan isi website."
        tone="navy"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Ganti sandi sendiri */}
        <form onSubmit={changePassword} className="card-label p-6 sm:p-7 space-y-4">
          <h2 className="display text-2xl text-navy">Ganti kata sandi saya</h2>
          <div>
            <label className="mb-1.5 block text-sm font-extrabold text-navy">Kata Sandi Saat Ini</label>
            <input
              type="password"
              required
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))}
              className="input-base"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-extrabold text-navy">Kata Sandi Baru (minimal 8 huruf/angka)</label>
            <input
              type="password"
              required
              minLength={8}
              value={pwForm.newPassword}
              onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
              className="input-base"
            />
          </div>
          <button type="submit" className="btn-primary">
            Simpan Kata Sandi Baru
          </button>
        </form>

        {/* Tambah pengguna */}
        <form onSubmit={addUser} className="card-besuki p-6 sm:p-7 space-y-4">
          <h2 className="display text-2xl text-navy">Tambah akun rekan tim</h2>
          <p className="text-sm text-muted">Pilih <strong>Staf Pengisi Konten</strong> untuk staf harian, atau <strong>Admin Penuh</strong> bila boleh menambah akun lain.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Nama Lengkap</label>
              <input required value={newUser.name} onChange={(e) => setNewUser((p) => ({ ...p, name: e.target.value }))} className="input-base py-2.5 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Hak Akses</label>
              <select value={newUser.role} onChange={(e) => setNewUser((p) => ({ ...p, role: e.target.value }))} className="input-base py-2.5 text-sm">
                <option value="editor">Staf Pengisi Konten</option>
                <option value="admin">Admin Penuh</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Email Masuk</label>
              <input type="email" required value={newUser.email} onChange={(e) => setNewUser((p) => ({ ...p, email: e.target.value }))} className="input-base py-2.5 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Kata Sandi Awal</label>
              <input type="password" required minLength={8} value={newUser.password} onChange={(e) => setNewUser((p) => ({ ...p, password: e.target.value }))} className="input-base py-2.5 text-sm" />
            </div>
          </div>
          <button type="submit" className="btn-amber">
            + Buat Akun Baru
          </button>
        </form>
      </div>

      {/* Daftar akun */}
      <section className="card-besuki overflow-hidden">
        <div className="border-b-2 border-navy/10 bg-mist/60 px-6 py-4">
          <h2 className="display text-2xl text-navy">Daftar akun tim Besuki ({users.length})</h2>
        </div>
        <ul className="divide-y-2 divide-navy/10">
          {users.map((u) => (
            <li key={u.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="text-base font-extrabold text-navy">
                  {u.name}{" "}
                  <span className="ml-2 rounded-full bg-mist px-3 py-0.5 text-xs font-extrabold text-cobalt">
                    {u.role === "admin" ? "Admin Penuh" : "Staf Konten"}
                  </span>
                </p>
                <p className="text-xs text-muted">
                  {u.email} · Terakhir masuk: {u.last_login_at || "Belum pernah"}
                </p>
              </div>
              <button type="button" onClick={() => toggleUser(u)} className="btn-secondary py-2 px-4 text-xs">
                {u.active ? "Nonaktifkan Akses" : "Aktifkan Kembali"}
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Log aktivitas */}
      <section className="card-besuki overflow-hidden">
        <div className="border-b-2 border-navy/10 bg-mist/60 px-6 py-4">
          <h2 className="display text-2xl text-navy">Catatan perubahan terakhir</h2>
        </div>
        <ul className="max-h-80 divide-y divide-navy/10 overflow-y-auto">
          {logs.map((l) => (
            <li key={l.id} className="flex flex-wrap items-center justify-between gap-2 px-6 py-3.5 text-sm">
              <div>
                <span className="font-extrabold text-navy">{l.user_name}</span> — {l.detail}
              </div>
              <span className="text-xs text-muted">{l.created_at}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Info Teknis Disembunyikan Rapi agar Orang Awam Tidak Bingung */}
      <details className="card-besuki p-5 text-sm">
        <summary className="cursor-pointer font-extrabold text-navy">
          Informasi teknis sambungan server (khusus tim IT / developer)
        </summary>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-cream p-3.5">
            <p className="text-xs font-bold text-muted">Alamat API Konten Publik</p>
            <code className="mt-1 block break-all font-mono text-xs text-navy">/api/public/content</code>
          </div>
          <div className="rounded-xl bg-cream p-3.5">
            <p className="text-xs font-bold text-muted">Alamat Webhook Penerima Formulir</p>
            <code className="mt-1 block break-all font-mono text-xs text-navy">/api/public/inquiries</code>
          </div>
        </div>
      </details>

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
