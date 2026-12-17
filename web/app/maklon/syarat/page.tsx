import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import Reveal from "@/components/ui/Reveal";
import CtaPanel from "@/components/ui/CtaPanel";
import { maklonTerms, prepare } from "@/lib/data";

export const metadata: Metadata = { title: "Syarat Kerja Sama Maklon", description: "Ketentuan maklon Besuki dan data yang perlu Anda siapkan." };

export default function Page() {
  return (
    <>
      <PageHero title="Syarat kerja sama" lead="Ketentuan maklon dan data yang sebaiknya Anda siapkan." bg="brown" images={["/img/kemasan-2.jpg", "/img/kemasan-3.jpg"]} />
      <SectionTabs section="Maklon & Mitra" current="/maklon/syarat" />
      <Panel className="bg-cream">
        <div className="grid gap-12 p-8 md:grid-cols-2 md:p-16">
          <Reveal variant="left">
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-navy">Ketentuan</h2>
            <dl className="mt-8 border-t border-navy/20">
              {maklonTerms.map((t) => (
                <div key={t.label} className="border-b border-navy/20 py-5">
                  <dt className="font-bold text-navy">{t.label}</dt>
                  <dd className="mt-1 text-lg text-muted">{t.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal variant="right">
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-navy">Yang perlu disiapkan</h2>
            <ul className="mt-8 space-y-4">
              {prepare.map((p) => (
                <li key={p} className="flex gap-4 text-lg"><span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-cobalt text-sm font-extrabold text-white" aria-hidden="true">✓</span>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Panel>
      <CtaPanel title="Sudah punya datanya?" text="Kirim permintaan penawaran. Yang belum lengkap kita bahas bersama." href="/maklon/penawaran" label="Minta penawaran" />
    </>
  );
}
