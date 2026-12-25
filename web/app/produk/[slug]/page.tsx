import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton, { ArrowIcon } from "@/components/ui/PillButton";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import TiltCard from "@/components/ui/TiltCard";
import Title from "@/components/ui/Title";
import { packaging, productList, waLink } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return productList.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = productList.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.text } : {};
}

async function ProductDetail({ params }: Props) {
  const { slug } = await params;
  const p = productList.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = productList.filter((x) => x.slug !== p.slug);
  const ask = waLink(`Halo Besuki, saya ingin bertanya tentang ${p.name}.`) || `/hubungi-kami?subjek=Pertanyaan%20produk&produk=${p.slug}`;

  return (
    <GsapPageMotion>
      <PageHero title={p.name} lead={p.text} bg="navy" images={[p.img, "/img/generated/abon-frying-fibers.jpg", "/img/generated/packaging-lineup.jpg"]} />
      <SectionTabs section="Produk" current={`/produk/${p.slug}`} />
      <Panel className="bg-mist">
        <div className="mx-auto grid max-w-[1400px] gap-10 p-6 md:p-12 lg:grid-cols-2 lg:gap-16 lg:p-14">
          <div data-g-portal className="relative aspect-square overflow-hidden rounded-[2rem] will-change-[clip-path]">
            <Image data-g-img src={p.img} alt={p.name} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover will-change-transform" priority />
          </div>
          <div data-g-right className="flex min-w-0 flex-col justify-center will-change-transform">
            {p.long.map((t) => <p key={t} className="mb-5 max-w-[58ch] text-base leading-relaxed text-muted sm:text-lg md:text-xl">{t}</p>)}
            <dl className="mt-4 border-t border-navy/20">
              {p.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-1 gap-1 border-b border-navy/20 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-muted sm:text-base">{f.label}</dt>
                  <dd className="min-w-0 break-words font-bold text-navy">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted">Komposisi lengkap dan berat bersih tercantum pada kemasan.</p>
            <PillButton href={ask} variant="cobalt" className="mt-8 self-start">Tanyakan produk ini</PillButton>
          </div>
        </div>
      </Panel>

      <Panel className="bg-amber px-6 py-14 text-navy-deep md:px-14">
        <div className="mx-auto max-w-[1400px]">
          <Title size="xl">Pilihan kemasan</Title>
          <ul data-g-fan className="mt-8 grid grid-cols-3 gap-4 md:gap-8">
            {packaging.map((k) => (
              <li key={k.name} data-g-card className="text-center will-change-transform">
                <TiltCard intensity={8} className="mx-auto w-full max-w-52 rounded-full">
                  <span className="relative mx-auto block aspect-square w-full overflow-hidden rounded-full border-4 border-navy-deep bg-white transition-transform duration-500 ease-out-expo hover:-rotate-6 hover:scale-105">
                    <Image src={k.img} alt="" fill sizes="208px" className="object-cover" />
                  </span>
                </TiltCard>
                <span className="mt-3 block text-sm font-extrabold uppercase tracking-wide sm:text-base">{k.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      <section aria-labelledby="lain" className="bg-cream px-4 py-10 md:px-12 md:py-14">
        <div className="mx-auto max-w-[1400px]">
          <Title id="lain" size="xl" className="text-navy">Produk lainnya</Title>
          <ul data-g-stagger className={`mt-8 grid gap-4 md:gap-8 ${others.length === 1 ? "max-w-2xl" : "md:grid-cols-2"}`}>
            {others.map((o) => (
              <li key={o.slug} data-g-item className="will-change-transform">
                <TiltCard className="rounded-[2rem]">
                  <Link href={`/produk/${o.slug}`} data-cursor="LIHAT" className="group flex items-center gap-5 rounded-[2rem] bg-mist p-4 transition-transform duration-300 hover:-translate-y-1">
                    <span className="relative size-24 shrink-0 overflow-hidden rounded-[1.25rem] sm:size-28"><Image src={o.img} alt="" fill sizes="112px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110" /></span>
                    <span className="flex-1"><span className="display block text-2xl sm:text-3xl">{o.name}</span><span className="text-sm text-muted sm:text-base">{o.text}</span></span>
                    <span className="mr-2 grid size-11 shrink-0 place-items-center rounded-full bg-cobalt text-white transition-transform duration-300 group-hover:translate-x-1 sm:size-12"><ArrowIcon /></span>
                  </Link>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </GsapPageMotion>
  );
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}
