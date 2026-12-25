import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import { legalLabel, site } from "@/lib/data";
import { burst } from "@/lib/shapes";

const star = burst();

// Legalitas ditulis seperti label di belakang kemasan: tempat orang memang mencari nomor izin.
export default function CompanyOverview() {
  return (
    <Panel className="bg-mist py-16 md:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <Title size="xl" className="max-w-[12ch] text-navy">Baca label di belakangnya</Title>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">
            Setiap kemasan punya sisi yang jarang difoto: siapa pembuatnya, nomor izinnya, dan sampai kapan berlaku. Punya kami bisa Anda baca di sini, tanpa harus membalik kemasannya.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PillButton href="/tentang#legalitas" variant="cobalt">Lihat semua sertifikat</PillButton>
            <PillButton href="/tentang/proses-produksi" variant="outline">Lihat cara kami mengolah</PillButton>
          </div>
        </div>

        <Reveal variant="fold" className="relative mx-auto w-full max-w-[38rem]">
          <div aria-hidden="true" className="absolute -right-3 -top-10 z-10 grid size-28 rotate-12 place-items-center bg-brick text-center text-white md:-right-10 md:-top-12 md:size-36" style={{ clipPath: star }}>
            <span className="display text-2xl md:text-3xl">Sejak<br />{site.founded}</span>
          </div>
          <div className="border-[3px] border-navy-deep bg-white p-4 text-navy-deep shadow-[0_30px_60px_-30px_rgb(10_18_48/0.55)] sm:p-6 lg:-rotate-1">
            <h3 className="display text-[clamp(2.4rem,7vw,4rem)]">Informasi izin</h3>
            <p className="mt-2 text-sm font-semibold">Diproduksi oleh {site.name}</p>
            <p className="text-sm">{site.address}</p>
            <div aria-hidden="true" className="mt-3 h-3 bg-navy-deep" />
            <dl>
              {legalLabel.map((r) => (
                <div key={r.number} className="grid gap-x-6 border-b border-navy-deep py-2.5 sm:grid-cols-[1fr_auto] sm:items-baseline">
                  <dt><span className="font-extrabold">{r.name}</span> <span className="text-sm">{r.kind}</span></dt>
                  <dd className="sm:text-right"><span className="font-extrabold [overflow-wrap:anywhere]">{r.number}</span><span className="block text-sm">{r.note}</span></dd>
                </div>
              ))}
            </dl>
            <div aria-hidden="true" className="mt-3 h-1.5 bg-navy-deep" />
            <p className="mt-3 text-sm leading-snug">Cocokkan nomornya di <a href="https://cekbpom.pom.go.id" target="_blank" rel="noopener noreferrer" className="font-bold text-cobalt underline">cekbpom.pom.go.id</a> dan <a href="https://bpjph.halal.go.id" target="_blank" rel="noopener noreferrer" className="font-bold text-cobalt underline">bpjph.halal.go.id</a>.</p>
          </div>
        </Reveal>
      </div>
    </Panel>
  );
}
