import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Title from "@/components/ui/Title";
import { stepDetails } from "@/lib/data";

// Delapan tahap terbaca sekaligus di layar lebar; di ponsel menjadi daftar berurutan. Rincian per peran ada di /maklon/alur-kerja.
export default function MaklonWorkflowStage() {
  return (
    <Panel className="bg-amber py-16 text-navy-deep md:py-20">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title size="xl" className="max-w-[16ch]">Delapan tahap sampai ke gudang Anda</Title>
          <PillButton href="/maklon/alur-kerja" variant="white">Rincian tiap tahap</PillButton>
        </div>
        <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-y-12">
          {stepDetails.map((s, i) => (
            <li key={s.code} className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t-[3px] border-navy-deep py-5 lg:block lg:py-0 lg:pt-4">
              <span aria-hidden="true" className="display text-6xl lg:text-7xl">{i + 1}</span>
              <div>
                <h3 className="display text-2xl lg:mt-4 lg:text-3xl">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-deep/85">{s.we}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Panel>
  );
}
