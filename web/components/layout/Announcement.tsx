import Link from "next/link";

export default function Announcement() {
  return (
    <p className="bg-navy-deep px-4 py-3 text-center text-sm font-semibold text-white">
      Terima pesanan maklon abon dan dendeng.{" "}
      <Link href="/hubungi-kami" className="underline underline-offset-4 hover:text-amber">Hubungi kami</Link>
    </p>
  );
}
