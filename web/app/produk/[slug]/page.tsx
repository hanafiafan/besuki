import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import CtaPanel from "@/components/ui/CtaPanel";
import Panel from "@/components/ui/Panel";
import PillButton, { ArrowIcon } from "@/components/ui/PillButton";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Pita from "@/components/ui/Pita";
import Title from "@/components/ui/Title";
import { packaging, productList, waLink } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return productList.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = productList.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.text, openGraph: { type: "website", locale: "id_ID", siteName: "Besuki", images: [p.img] } } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = productList.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = productList.filter((x) => x.slug !== p.slug);
  const ask = waLink(`Halo Besuki, saya ingin bertanya tentang ${p.name}.`) || `/hubungi-kami?subjek=Pertanyaan%20produk&produk=${p.slug}`;
  const siteBase = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id").replace(/\/$/, "");
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.text,
    image: [`${siteBase}${p.img}`],
    category: "Pangan Olahan Daging (Abon)",
    brand: { "@type": "Brand", name: "Besuki" },
    manufacturer: { "@type": "Organization", name: "CV Besuki Jaya Hanuris Sejahtera" },
    additionalProperty: p.facts.map((f) => ({
      "@type": "PropertyValue",
      name: f.label,
      value: f.value,
    })),
  };

  return (
    <GsapPageMotion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd).replace(/</g, "\\u003c") }} />
      <PageHero title={p.name} lead={p.text} bg="navy" images={[p.img, "/img/generated/abon-frying-fibers.jpg", "/img/generated/packaging-lineup.jpg"]} />
      <SectionTabs section="Produk" current={`/produk/${p.slug}`} />
      <Panel sticky className="bg-mist">
        <div className="container-site grid gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-16">
          <div data-g-portal className="relative aspect-square overflow-hidden rounded-[2rem] will-change-[clip-path] md:sticky md:top-28">
            <Image data-g-img src={p.img} alt={p.name} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover will-change-transform" priority />
          </div>
          <div data-g-right className="flex flex-col justify-center will-change-transform">
            {p.long.map((t) => <p key={t} className="mb-5 max-w-[58ch] text-base leading-relaxed text-muted sm:text-lg md:text-xl">{t}</p>)}
            <dl className="mt-4 border-t border-navy/20">
              {p.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-1 gap-1 border-b border-navy/20 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-muted sm:text-base">{f.label}</dt>
                  <dd className="min-w-0 font-bold text-navy [overflow-wrap:anywhere]">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted">Komposisi lengkap dan berat bersih tercantum pada kemasan.</p>
            <PillButton href={ask} variant="cobalt" className="mt-8 self-start">Tanyakan produk ini</PillButton>
          </div>
        </div>
      </Panel>

      <Pita seed={p.slug} shape={p.slug === "abon-sapi" ? "gelombang" : "miring"} tone="brick" from="bg-mist" to="bg-cream" words={p.slug === "abon-sapi" ? ["Super 99", "Super Asli", "Crispy Super Top", "Cap Podang", "Cap Rajawali"] : ["99 Super", "Original", "Pedas", "Lembut", "Ringan", "Gurih"]} />

      <Panel className="bg-cream pb-16 pt-8 text-navy-deep">
        <div className="container-site">
          {/* bg-cream pada kartu: mix-blend perlu latar di dalam lapisannya sendiri begitu kartu bergerak. */}
          <Title size="xl">Pilihan kemasan</Title>
          <ul data-g-fan className="mt-8 grid grid-cols-3 gap-4 md:gap-8">
            {packaging.map((k) => (
              <li key={k.name} data-g-card className="group bg-cream text-center">
                <span className="relative mx-auto block aspect-square w-full max-w-80 bg-cream transition-transform duration-700 ease-out-expo group-hover:-translate-y-3 group-hover:-rotate-3">
                  <Image src={k.img} alt="" fill sizes="(min-width: 768px) 20rem, 33vw" className="object-cover mix-blend-multiply brightness-[1.14] [mask:radial-gradient(closest-side,#000_82%,#0000)]" />
                </span>
                <span className="display block text-2xl md:text-4xl">{k.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      {others.map((o) => (
        <Link key={o.slug} href={`/produk/${o.slug}`} className="group relative block overflow-hidden bg-cobalt text-white focus-visible:-outline-offset-4">
          <span className="grid md:grid-cols-2">
            <span className="container-site flex flex-col justify-center gap-5 py-14 md:mx-0 md:py-24 md:pl-[max(var(--gutter),calc((100vw-1400px)/2+var(--gutter)))]">
              <span className="font-bold">Coba juga</span>
              <span className="display text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.86] transition-transform duration-700 ease-out-expo group-hover:translate-x-4">{o.name}</span>
              <span className="max-w-[46ch] leading-relaxed text-white/90">{o.text}</span>
              <span className="grid size-14 place-items-center rounded-full bg-amber text-navy-deep transition-transform duration-500 ease-out-expo group-hover:translate-x-3"><ArrowIcon className="size-6" /></span>
            </span>
            <span className="serrated relative min-h-72 overflow-hidden"><Image src={o.img} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105" /></span>
          </span>
        </Link>
      ))}

      <CtaPanel bg="navy" title={`Mau ${p.name.toLowerCase()} dengan merek Anda?`} text="Resep, tekstur, dan kemasannya bisa disesuaikan. Mulai dari sampel dulu." href="/maklon/penawaran" label="Minta penawaran" />
    </GsapPageMotion>
  );
}
