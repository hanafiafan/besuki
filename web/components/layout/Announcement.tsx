import Link from "next/link";

export default function Announcement() {
  return (
    <aside aria-label="Pengumuman" className="bg-navy-deep px-4 py-2.5 text-center text-sm font-semibold text-white">
      Menerima pesanan maklon abon sapi dan abon ayam.{" "}
      <Link href="/maklon/penawaran" className="whitespace-nowrap underline underline-offset-4 hover:text-amber">Minta penawaran</Link>
    </aside>
  );
}
