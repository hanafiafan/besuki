import Link from "next/link";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import { companyMetrics, governancePillars } from "@/lib/data";

export default function CompanyOverview() {
  return (
    <Panel className="bg-mist p-6 md:p-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-cobalt">Profil Korporasi BJHS</p>
          <h2 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.75rem)] text-navy">
            Standar Mutu, Tata Kelola &amp; Karier
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            CV Besuki Jaya Hanuris Sejahtera memadukan tradisi kuliner Dukuh Besuki dengan tata kelola manufaktur modern, pengendalian risiko pangan, dan pemberdayaan talenta lokal Boyolali.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <PillButton href="/tentang#tata-kelola" variant="cobalt">Tata Kelola &amp; CSR</PillButton>
            <Link href="/karier" className="inline-flex items-center rounded-full border-2 border-navy px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-navy transition-colors hover:bg-navy hover:text-white">
              Lowongan Karier &rarr;
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {companyMetrics.map((m) => (
            <div key={m.label} className="rounded-[1.5rem] bg-white p-5">
              <strong className="display block text-3xl text-cobalt">{m.value}</strong>
              <span className="mt-1 block text-sm font-extrabold text-navy">{m.label}</span>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 border-t border-navy/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {governancePillars.map((g) => (
          <div key={g.title} className="rounded-2xl bg-white/75 p-5">
            <h3 className="display text-lg text-navy">{g.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{g.desc}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
