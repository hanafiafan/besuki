import Link from "next/link";
import { ArrowCircle, BesukiPageHeader } from "@/components/BesukiVisuals";

const HUB_ITEMS = [
  {
    href: "/profil",
    badge: "Kontak & Identitas",
    title: "Alamat, Nomor WA & Visi-Misi",
    desc: "Ubah nomor WhatsApp admin, email resmi, alamat pabrik di Besuki, serta kalimat visi dan misi perusahaan.",
    tone: "bg-cobalt text-white",
    arrow: "amber" as const,
  },
  {
    href: "/profil?tab=legalitas",
    badge: "Izin Resmi",
    title: "Nomor BPOM, Halal & NIB",
    desc: "Perbarui daftar nomor izin edar BPOM RI MD, Sertifikat Halal BPJPH, P-IRT, dan masa berlakunya.",
    tone: "bg-navy text-white",
    arrow: "amber" as const,
  },
  {
    href: "/faq",
    badge: "Bantuan Pengunjung",
    title: "Tanya Jawab & Syarat Maklon",
    desc: "Atur daftar pertanyaan yang sering ditanyakan calon pembeli serta syarat kerja sama maklon (OEM).",
    tone: "bg-amber text-navy-deep",
    arrow: "navy" as const,
  },
  {
    href: "/lowongan",
    badge: "Karier & Magang",
    title: "Info Lowongan Kerja",
    desc: "Buka pengumuman rekrutmen karyawan baru atau tutup kembali saat posisi sudah terisi.",
    tone: "bg-brown text-white",
    arrow: "white" as const,
  },
  {
    href: "/galeri",
    badge: "Dokumentasi",
    title: "Foto Galeri Website",
    desc: "Pasang foto baru atau ganti foto sementara dengan foto asli kegiatan dapur dan produk Besuki.",
    tone: "bg-white text-navy border-2 border-navy/15",
    arrow: "cobalt" as const,
  },
  {
    href: "/pengaturan",
    badge: "Keamanan & Tim",
    title: "Akun Pengelola & Kata Sandi",
    desc: "Ganti kata sandi Anda, tambahkan akun staf baru, atau lihat catatan siapa saja yang baru mengubah isi web.",
    tone: "bg-white text-navy border-2 border-navy/15",
    arrow: "cobalt" as const,
  },
];

export default function SettingHubPage() {
  return (
    <div className="space-y-6">
      <BesukiPageHeader
        badge="Pusat Pengaturan"
        title="Pengaturan isi website"
        subtitle="Pilih bagian informasi perusahaan yang ingin Anda perbarui. Semua menu disusun berdasarkan halaman aslinya di website."
        tone="navy"
        webPath="/"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {HUB_ITEMS.map((item) => (
          <Link
            key={item.href + item.title}
            href={item.href}
            className={`group flex flex-col justify-between rounded-[2rem] p-7 shadow-sm transition-transform duration-300 hover:-translate-y-1 ${item.tone}`}
          >
            <div>
              <span className="inline-block rounded-full bg-black/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
                {item.badge}
              </span>
              <h2 className="display mt-4 text-3xl">{item.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed opacity-85">{item.desc}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-current/15 pt-4 text-xs font-extrabold uppercase tracking-wider">
              <span>Buka Pengaturan</span>
              <ArrowCircle tone={item.arrow} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
