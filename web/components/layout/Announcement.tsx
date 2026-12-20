import Link from "next/link";

export default function Announcement() {
  return (
    <p className="bg-navy-deep px-4 py-3 text-center text-xs font-semibold text-white sm:text-sm">
      Berpengalaman sejak 1984 · Bersertifikat BPOM RI MD, Halal BPJPH &amp; CPPOB · Terima Maklon (OEM &amp; White Label).{" "}
      <Link href="/hubungi-kami" className="underline underline-offset-4 hover:text-amber">Hubungi kami</Link>
    </p>
  );
}
