import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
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

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = productList.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = productList.filter((x) => x.slug !== p.slug);
  const ask = waLink(`Halo Besuki, saya ingin bertanya tentang ${p.name}.`) || `/hubungi-kami?subjek=Pertanyaan%20produk&produk=${p.slug}`;

  return (
    <>
      <PageHero title={p.name} lead={p.text} bg="navy" images={[p.img, "/img/bahan.jpg", "/img/bumbu.jpg", "/img/dapur.jpg"]} />
      <SectionTabs section="Produk" current={`/produk/${p.slug}`} />
      <Panel className="bg-mist">
        <div className="grid gap-10 p-6 md:grid-cols-2 md:gap-16 md:p-14">
          <Reveal variant="left" className="relative aspect-square overflow-hidden rounded-[2rem]">
            <Image src={p.img} alt={p.name} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" priority />
          </Reveal>
          <Reveal variant="right" className="flex flex-col justify-center">
            {p.long.map((t) => <p key={t} className="mb-5 text-xl leading-relaxed text-muted">{t}</p>)}
            <dl className="mt-4 border-t border-navy/20">
              {p.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-navy/20 py-4">
                  <dt className="text-muted">{f.label}</dt>
                  <dd className="font-bold text-navy">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted">Komposisi lengkap dan berat bersih tercantum pada kemasan.</p>
            <PillButton href={ask} variant="cobalt" className="mt-8 self-start">Tanyakan produk ini</PillButton>
          </Reveal>
        </div>
      </Panel>

      <Panel className="bg-amber px-6 py-14 text-navy-deep md:px-14">
        <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">Pilihan kemasan</h2>
        <ul className="mt-8 grid grid-cols-3 gap-4 md:gap-8">
          {packaging.map((k, i) => (
            <Reveal as="li" key={k.name} variant="pop" delay={i * 120} className="text-center">
              <span className="relative mx-auto block aspect-square w-full max-w-52 overflow-hidden rounded-full border-4 border-navy-deep bg-white">
                <Image src={k.img} alt="" fill sizes="208px" className="object-cover" />
              </span>
              <span className="mt-3 block font-extrabold uppercase tracking-wide">{k.name}</span>
            </Reveal>
          ))}
        </ul>
      </Panel>

      <section aria-labelledby="lain" className="px-2">
        <h2 id="lain" className="display text-[clamp(2.5rem,5vw,4.5rem)] text-navy">Produk lainnya</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-8">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/produk/${o.slug}`} className="group flex items-center gap-5 rounded-[2rem] bg-mist p-4 transition-transform duration-300 hover:-translate-y-1">
                <span className="relative size-28 shrink-0 overflow-hidden rounded-[1.25rem]"><Image src={o.img} alt="" fill sizes="112px" className="object-cover" /></span>
                <span><span className="display block text-3xl">{o.name}</span><span className="text-muted">{o.text}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
