import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import Reveal from "@/components/ui/Reveal";
import CtaPanel from "@/components/ui/CtaPanel";
import { facilities } from "@/lib/data";

export const metadata: Metadata = { title: "Fasilitas", description: "Dapur pengolahan, area pengemasan, dan gudang pengiriman Besuki di Boyolali." };

export default function Page() {
  return (
    <>
      <PageHero title="Fasilitas" lead="Dapur, area pengemasan, dan gudang di Dukuh Besuki." bg="navy" images={facilities.map((f) => f.img)} />
      <SectionTabs section="Tentang" current="/tentang/fasilitas" />
      <ul className="grid gap-6 md:gap-8">
        {facilities.map((f, i) => (
          <Reveal as="li" key={f.title} className={`grid overflow-hidden rounded-[2rem] bg-mist md:grid-cols-2 md:rounded-[2.5rem] ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="relative min-h-72 md:min-h-96"><Image src={f.img} alt={f.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
            <div className="flex flex-col justify-center p-8 md:p-14">
              <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-navy">{f.title}</h2>
              <p className="mt-5 max-w-md text-xl leading-relaxed text-muted">{f.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <CtaPanel bg="navy" title="Ingin berkunjung?" text="Hubungi kami lebih dulu agar kami bisa menyiapkan waktunya." href="/hubungi-kami" label="Hubungi kami" />
    </>
  );
}
