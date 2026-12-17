import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";
import SectionTabs from "@/components/ui/SectionTabs";
import CareerJobs from "@/components/sections/CareerJobs";
import ContactForm from "@/components/forms/ContactForm";
import { careerBenefits } from "@/lib/data";

export const metadata: Metadata = {
  title: "Karier & Lowongan",
  description: "Bergabung dengan tim manufaktur pangan CV Besuki Jaya Hanuris Sejahtera di Ampel, Boyolali.",
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Karier di Besuki"
        lead="Tumbuh bersama tim manufaktur pangan olahan di Dukuh Besuki, Boyolali. Kami menghargai ketelitian, integritas, dan semangat bertumbuh."
        bg="brown"
        images={["/img/generated/qc-team.jpg", "/img/generated/factory-hygienic.jpg"]}
      />
      <SectionTabs section="Kontak & Karir" current="/karier" />

      <Panel className="bg-cream p-6 md:p-14">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-widest text-cobalt">Mengapa Bergabung</p>
          <h2 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.75rem)] text-navy">Nilai &amp; Budaya Kerja</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {careerBenefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 80} className="rounded-[1.75rem] bg-white p-6">
              <span className="display text-3xl text-amber">0{i + 1}</span>
              <h3 className="display mt-3 text-xl text-navy">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </Panel>

      <Panel className="bg-mist p-6 md:p-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-cobalt">Peluang Terbuka</p>
            <h2 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.75rem)] text-navy">Lowongan Tersedia</h2>
          </div>
          <p className="max-w-md text-sm text-muted">Pilih departemen yang sesuai dengan keahlian Anda, lalu kirimkan minat Anda melalui formulir di bawah.</p>
        </div>
        <CareerJobs />
      </Panel>

      <Panel id="magang" className="bg-navy text-white">
        <div className="grid items-center gap-8 p-6 md:grid-cols-2 md:p-14">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem]">
            <Image src="/img/generated/qc-team.jpg" alt="Program magang dan laboratorium QC Besuki" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <span className="rounded-full bg-amber px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-navy-deep">Vokasi &amp; Kampus</span>
            <h2 className="display mt-4 text-[clamp(2.25rem,4.5vw,3.5rem)]">Program Magang &amp; PKL</h2>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              Besuki membuka pintu bagi siswa SMK (Tata Boga / APHP) dan mahasiswa (Teknologi Pangan, Manajemen, Komunikasi) untuk belajar langsung di lini produksi, laboratorium QC, hingga pemasaran digital.
            </p>
            <a href="#lamaran" className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-navy transition-colors hover:bg-amber">
              Ajukan Magang &rarr;
            </a>
          </div>
        </div>
      </Panel>

      <Panel id="lamaran" className="bg-white">
        <div className="grid gap-10 p-6 md:grid-cols-[1fr_1.3fr] md:p-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-cobalt">Kirim Lamaran</p>
            <h2 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.75rem)] text-navy">Formulir Minat Karier</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Tuliskan posisi yang Anda minati beserta ringkasan pengalaman kerja atau pendidikan Anda. Tim HR Besuki akan meninjau dan menghubungi kandidat yang sesuai.
            </p>
          </div>
          <ContactForm defaultSubject="Karier" note={"Posisi yang diminati:\nPengalaman / Pendidikan:\n"} />
        </div>
      </Panel>
    </>
  );
}
