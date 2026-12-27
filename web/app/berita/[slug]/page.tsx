import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionTabs from "@/components/ui/SectionTabs";
import Panel from "@/components/ui/Panel";
import Pita from "@/components/ui/Pita";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import { Words } from "@/components/ui/Title";
import { articles } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  // Selaras dengan sitemap.ts: tahan indeks artikel hingga berita resmi dari perusahaan dipublikasikan.
  return a ? { title: a.title, description: a.text, robots: { index: false, follow: true }, openGraph: { type: "website", locale: "id_ID", siteName: "Besuki", images: [a.img] } } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <GsapPageMotion>
      <Panel className="bg-brown text-white">
        <div className="container-site pb-12 pt-32 md:pb-16 md:pt-44">
          <p className="font-bold text-amber-soft">{a.tag}, {a.date}</p>
          <h1 className="display words mt-4 max-w-[10.4em] lg:max-w-[9.4em] text-[clamp(2.4rem,6.4vw,5.75rem)]"><Words text={a.title} /></h1>
        </div>
        <div className="serrated-top relative h-64 overflow-hidden sm:h-96 md:h-[34rem]">
          <Image data-g-zoom src={a.img} alt={a.title} fill sizes="100vw" className="object-cover will-change-transform" priority />
        </div>
      </Panel>
      <SectionTabs section="Media" current="/berita" />
      <section className="bg-cream py-10 md:py-16">
        <article className="mx-auto w-full max-w-3xl px-5 md:px-0">
          <div data-g-stagger className="space-y-6 text-lg leading-relaxed text-ink/85 md:text-xl [&>p:first-child]:text-2xl [&>p:first-child]:font-bold [&>p:first-child]:leading-snug [&>p:first-child]:text-navy md:[&>p:first-child]:text-3xl">
            {a.body.map((p) => <p key={p} data-g-item className="will-change-transform">{p}</p>)}
          </div>
          <Link href="/berita" className="mt-12 inline-block border-b-2 border-amber pb-1 font-extrabold uppercase tracking-wide text-navy hover:text-cobalt">
            Kembali ke semua berita
          </Link>
        </article>
      </section>

      <Pita seed={a.slug} shape="miring" tone="amber" from="bg-cream" to="bg-mist" words={["Kabar dari Besuki", a.tag, "Ampel, Boyolali", "Sejak 1984"]} />

      <section className="bg-mist pb-14 pt-6 md:pb-20">
        <div className="container-site">
          <h2 className="display text-3xl text-navy md:text-4xl">Berita lainnya</h2>
          <ul data-g-stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} data-g-item className="will-change-transform">
                <div className="h-full rounded-[1.75rem]">
                  <Link href={`/berita/${r.slug}`} className="group flex h-full flex-col rounded-[1.75rem] bg-cream p-4 transition-transform duration-300 hover:-translate-y-1">
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-[1.25rem]">
                      <Image src={r.img} alt={r.title} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                    </span>
                    <span className="mt-3 text-sm text-muted">{r.date}</span>
                    <span className="display mt-2 text-xl text-navy group-hover:text-cobalt">{r.title}</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </GsapPageMotion>
  );
}
