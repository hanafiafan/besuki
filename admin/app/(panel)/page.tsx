import Link from "next/link";
import { Icon } from "@/components/Icons";
import { getSession } from "@/lib/auth";
import { getDb, mapInquiry, mapLog } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getSession();
  const db = getDb();
  const count = (sql: string) => Number(db.prepare(sql).get()?.c ?? 0);

  const stats = {
    inquiriesNew: count("SELECT COUNT(*) as c FROM inquiries WHERE status = 'baru'"),
    inquiriesTotal: count("SELECT COUNT(*) as c FROM inquiries"),
    articlesPublished: count("SELECT COUNT(*) as c FROM articles WHERE status = 'published'"),
    articlesDraft: count("SELECT COUNT(*) as c FROM articles WHERE status = 'draft'"),
    productsPublished: count("SELECT COUNT(*) as c FROM products WHERE published = 1"),
    brandsActive: count("SELECT COUNT(*) as c FROM brand_lines WHERE active = 1"),
    galleryPublished: count("SELECT COUNT(*) as c FROM gallery_items WHERE published = 1"),
    aiPhotoCount: count("SELECT COUNT(*) as c FROM gallery_items WHERE src LIKE '%/img/generated/%' AND published = 1"),
  };

  const recentInquiries = db
    .prepare("SELECT * FROM inquiries ORDER BY CASE status WHEN 'baru' THEN 0 WHEN 'diproses' THEN 1 ELSE 2 END, id DESC LIMIT 5")
    .all()
    .map(mapInquiry);

  const recentLogs = db.prepare("SELECT * FROM activity_logs ORDER BY id DESC LIMIT 5").all().map(mapLog);

  const quickActions = [
    {
      href: "/editor?path=/",
      title: "Visual Page Editor",
      desc: "Klik dan ubah teks, foto, atau susunan halaman langsung di layar.",
      icon: "edit" as const,
      accent: "bg-amber/20 text-navy-deep",
    },
    {
      href: "/produk",
      title: "Produk & merek",
      desc: `${stats.productsPublished} produk aktif dan ${stats.brandsActive} lini merek terdaftar.`,
      icon: "box" as const,
      accent: "bg-mist text-cobalt",
    },
    {
      href: "/analitik",
      title: "Analitik & pixel",
      desc: "Pantau kunjungan 7 hari, klik WhatsApp, GTM, GA4, Meta & TikTok.",
      icon: "chart" as const,
      accent: "bg-mist text-cobalt",
    },
    {
      href: "/optimasi",
      title: "Skor SEO & AI",
      desc: "Cek kesiapan Google, rekomendasi AI (/llms.txt), dan SXO.",
      icon: "gauge" as const,
      accent: "bg-pine-soft text-pine",
    },
    {
      href: "/api-ai",
      title: "Token API & AI",
      desc: "Kelola token akses untuk asisten AI dan endpoint MCP.",
      icon: "key" as const,
      accent: "bg-cream text-navy",
    },
    {
      href: "/profil",
      title: "Kontak & izin resmi",
      desc: "Perbarui nomor WhatsApp, alamat pabrik, BPOM, dan Halal.",
      icon: "building" as const,
      accent: "bg-cream text-navy",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Baris sapaan & aksi utama */}
      <section className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-muted">CV Besuki Jaya Hanuris Sejahtera</p>
          <h1 className="display mt-1 text-2xl text-navy sm:text-3xl">
            Halo, {session?.name || "Tim Besuki"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Semua perubahan yang disimpan di panel ini langsung tersambung ke website utama.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link href="/berita?new=1" className="btn-secondary">
            Tulis berita baru
          </Link>
          <Link href="/editor?path=/" className="btn-primary">
            <Icon name="edit" className="size-4" />
            <span>Buka visual editor</span>
          </Link>
        </div>
      </section>

      {/* Strip KPI 4 kolom ringkas */}
      <section aria-label="Ringkasan data" className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <Link href="/pesan" className="card-besuki group p-4.5 transition hover:border-cobalt">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>Pesan belum dibalas</span>
            <Icon name="inbox" className="size-4 text-cobalt" />
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="display text-3xl text-navy">{stats.inquiriesNew}</span>
            <span className="text-xs text-muted">dari {stats.inquiriesTotal} total</span>
          </div>
          <p className="mt-2 text-xs font-semibold text-cobalt group-hover:underline">Buka kotak masuk →</p>
        </Link>

        <Link href="/produk" className="card-besuki group p-4.5 transition hover:border-cobalt">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>Produk &amp; merek</span>
            <Icon name="box" className="size-4 text-navy" />
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="display text-3xl text-navy">{stats.productsPublished}</span>
            <span className="text-xs text-muted">produk · {stats.brandsActive} merek</span>
          </div>
          <p className="mt-2 text-xs font-semibold text-muted group-hover:text-cobalt">Kelola katalog →</p>
        </Link>

        <Link href="/berita" className="card-besuki group p-4.5 transition hover:border-cobalt">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>Berita tayang</span>
            <Icon name="news" className="size-4 text-brown" />
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="display text-3xl text-navy">{stats.articlesPublished}</span>
            <span className="text-xs text-muted">{stats.articlesDraft} draf</span>
          </div>
          <p className="mt-2 text-xs font-semibold text-muted group-hover:text-cobalt">Kelola artikel →</p>
        </Link>

        <Link href="/galeri" className="card-besuki group p-4.5 transition hover:border-cobalt">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>Foto galeri</span>
            <Icon name="image" className="size-4 text-pine" />
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="display text-3xl text-navy">{stats.galleryPublished}</span>
            <span className="text-xs text-muted">
              {stats.aiPhotoCount > 0 ? `${stats.aiPhotoCount} foto sementara` : "semua foto asli"}
            </span>
          </div>
          <p className="mt-2 text-xs font-semibold text-muted group-hover:text-cobalt">Kelola galeri →</p>
        </Link>
      </section>

      {/* Pengingat ramping bila masih ada foto ilustrasi sementara */}
      {stats.aiPhotoCount > 0 && (
        <section className="flex flex-col justify-between gap-3 rounded-xl border border-amber/60 bg-amber/12 px-4.5 py-3.5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-amber text-xs font-extrabold text-navy-deep">
              !
            </span>
            <p className="text-sm text-navy">
              Masih ada <strong>{stats.aiPhotoCount} foto ilustrasi sementara</strong> di Galeri. Ganti dengan foto asli dapur dan kemasan Besuki agar calon mitra maklon lebih percaya.
            </p>
          </div>
          <Link href="/galeri" className="btn-amber shrink-0 py-1.5 px-3.5 text-xs">
            Ganti foto galeri
          </Link>
        </section>
      )}

      {/* Area kerja utama 2 kolom */}
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Kiri: Pesan Masuk Terbaru */}
        <section className="card-label overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
            <div>
              <h2 className="text-base font-extrabold text-navy">Pesan masuk terbaru</h2>
              <p className="text-xs text-muted">Klik baris pesan untuk membaca lengkap dan membalas lewat WhatsApp.</p>
            </div>
            <Link href="/pesan" className="btn-secondary py-1.5 px-3 text-xs">
              Lihat semua
            </Link>
          </div>

          {recentInquiries.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-bold text-navy">Belum ada pesan masuk</p>
              <p className="mt-1 text-xs text-muted">
                Pesan dari formulir Hubungi Kami dan Penawaran Maklon akan otomatis tampil di sini.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {recentInquiries.map((inq) => (
                <li key={inq.id}>
                  <Link
                    href={`/pesan?id=${inq.id}`}
                    className="flex items-start justify-between gap-4 px-5 py-3.5 transition hover:bg-paper"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-navy">{inq.nama}</span>
                        <span className="rounded-md bg-mist px-2 py-0.5 text-[11px] font-semibold text-cobalt">
                          {inq.subjek}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-1 text-sm text-ink/75">{inq.pesan.replace(/\n/g, " · ")}</p>
                      <p className="mt-1 text-xs text-muted">
                        {inq.kontak} · {inq.created_at}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        inq.status === "baru"
                          ? "bg-amber text-navy-deep"
                          : inq.status === "diproses"
                            ? "bg-mist text-cobalt"
                            : "bg-pine-soft text-pine"
                      }`}
                    >
                      {inq.status === "baru" ? "Belum dibalas" : inq.status === "diproses" ? "Diproses" : "Selesai"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Kanan: Akses Cepat & Riwayat */}
        <div className="space-y-6">
          <section className="card-besuki p-5">
            <h2 className="text-base font-extrabold text-navy">Akses cepat</h2>
            <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {quickActions.map((a) => (
                <Link
                  key={a.href}
                  href={a.href}
                  className="group flex items-start gap-3 rounded-xl border border-line bg-paper/60 p-3 transition hover:border-cobalt hover:bg-white"
                >
                  <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${a.accent}`}>
                    <Icon name={a.icon} className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-navy group-hover:text-cobalt">{a.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-muted">{a.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="card-besuki p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-navy">Aktivitas terakhir</h2>
              <Link href="/pengaturan" className="text-xs font-bold text-cobalt hover:underline">
                Semua riwayat
              </Link>
            </div>
            {recentLogs.length === 0 ? (
              <p className="mt-3 text-xs text-muted">Belum ada catatan aktivitas.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line text-sm">
                {recentLogs.slice(0, 4).map((log) => (
                  <li key={log.id} className="py-2.5 first:pt-1 last:pb-0">
                    <p className="text-[13px] font-semibold text-ink">{log.detail}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {log.user_name} · {log.created_at}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
