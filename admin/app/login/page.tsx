"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BesukiSeal } from "@/components/BesukiVisuals";

const BELT_A = ["/brand/product-abon-sapi.jpg", "/brand/factory-hygienic.jpg", "/brand/csr-spices.jpg"];
const BELT_B = ["/brand/maklon-packaging.jpg", "/brand/packaging-lineup.jpg", "/brand/product-abon-ayam.jpg"];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@besukijaya.co.id");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function doLogin(eEmail: string, ePassword: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: eEmail, password: ePassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || "Email atau kata sandi belum cocok. Periksa kembali lalu coba lagi.");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Belum tersambung ke server lokal. Muat ulang halaman lalu coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    doLogin(email, password);
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.08fr_1fr] bg-cream">
      {/* Sisi Kiri: Identitas visual Besuki */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-cobalt px-6 py-9 text-white sm:px-10 lg:px-14 lg:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[18%] -top-[12%] flex h-[130%] w-[76%] -rotate-[11deg] gap-4 opacity-25 sm:opacity-35"
        >
          {[BELT_A, BELT_B].map((col, c) => (
            <div key={c} className={`flex-1 overflow-hidden ${c === 1 ? "pt-12" : ""}`}>
              <div className={`belt flex flex-col gap-4 ${c === 1 ? "belt-rev" : ""}`} style={{ ["--belt" as string]: `${38 + c * 8}s` }}>
                {[...col, ...col].map((src, i) => (
                  <div key={i} className="aspect-square shrink-0 overflow-hidden rounded-2xl shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="size-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,var(--color-cobalt)_44%,rgb(36_71_181/0.88)_70%,rgb(36_71_181/0.48)_100%)]"
        />

        <div className="relative z-10 flex items-center justify-between gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-besuki.svg" alt="CV Besuki Jaya Hanuris Sejahtera" className="h-8 w-auto brightness-0 invert sm:h-9" />
          <span className="rounded-md bg-amber px-3 py-1 text-xs font-bold text-navy-deep">
            Panel CMS
          </span>
        </div>

        <div className="relative z-10 my-10 max-w-lg lg:my-14">
          <div className="mb-5 hidden sm:block">
            <BesukiSeal className="size-20 text-amber" />
          </div>
          <h1 className="display text-[clamp(2.4rem,5.2vw,4.2rem)] leading-[1.03]">
            Dapur kelola website Besuki.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/88">
            Kelola pesan maklon, perbarui konten halaman langsung dari layar, pantau analitik iklan, dan jaga data resmi perusahaan dalam satu ruang kerja.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-white/20 pt-4 text-xs font-medium text-white/80">
          <span>CV Besuki Jaya Hanuris Sejahtera</span>
          <span>Ampel, Boyolali · Sejak 1984</span>
        </div>
      </section>

      {/* Sisi Kanan: Form masuk bersih */}
      <section className="serrated-left relative flex items-center justify-center bg-cream px-5 py-10 sm:px-8 lg:px-12">
        <div className="w-full max-w-[26rem]">
          <div className="card-label p-7 sm:p-8">
            <p className="text-xs font-semibold text-cobalt">Akses tim internal</p>
            <h2 className="display mt-1.5 text-3xl text-navy">Masuk ke panel</h2>
            <p className="mt-1.5 text-sm text-muted">
              Gunakan email dan kata sandi akun pengelola Besuki Anda.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-navy">
                  Alamat email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-base"
                  placeholder="nama@besukijaya.co.id"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-bold text-navy">
                    Kata sandi
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    className="text-xs font-semibold text-cobalt hover:underline cursor-pointer"
                  >
                    {showPw ? "Sembunyikan" : "Tampilkan"}
                  </button>
                </div>
                <input
                  id="password"
                  type={showPw ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="input-base"
                />
              </div>

              {error && (
                <div role="alert" className="rounded-xl border border-brick/35 bg-brick-soft px-3.5 py-2.5 text-sm font-semibold text-brick">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary mt-1 w-full py-3 text-[15px]"
              >
                {loading ? "Memverifikasi..." : "Masuk ke panel"}
              </button>
            </form>

            {/* Bantuan cepat mode lokal */}
            <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-dashed border-line-strong bg-paper px-4 py-3">
              <div>
                <p className="text-xs font-bold text-navy">Mode pratinjau localhost</p>
                <p className="text-xs text-muted">Masuk otomatis dengan akun admin lokal.</p>
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setEmail("admin@besukijaya.co.id");
                  setPassword("BesukiAdmin2026!");
                  doLogin("admin@besukijaya.co.id", "BesukiAdmin2026!");
                }}
                className="btn-amber shrink-0 py-1.5 px-3.5 text-xs"
              >
                Masuk cepat
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
