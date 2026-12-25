import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Panel from "@/components/ui/Panel";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import TiltCard from "@/components/ui/TiltCard";
import { articles } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.text } : {};
}

async function ArticleDetail({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <GsapPageMotion>
      <Panel className="bg-brown pb-10 pt-36 text-white md:pt-48">
        <div className="mx-auto max-w-4xl px-6 md:px-0">
          <span className="rounded-full bg-amber px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-navy-deep sm:text-sm">{a.tag}</span>
          <h1 className="display rise mt-6 text-[clamp(2.25rem,6.5vw,5.25rem)]">{a.title}</h1>
          <p className="mt-5 text-white/80">{a.date}</p>
        </div>
      </Panel>
      <section className="bg-cream px-4 py-10 md:px-12 md:py-16">
        <article className="mx-auto w-full max-w-3xl">
          <div data-g-portal className="relative aspect-[16/9] overflow-hidden rounded-[2rem] will-change-[clip-path]">
            <Image data-g-img src={a.img} alt={a.title} fill sizes="(min-width: 768px) 48rem, 100vw" className="object-cover will-change-transform" priority />
          </div>
          <div data-g-stagger className="mt-10 space-y-6 text-lg leading-relaxed text-muted md:text-xl">
            {a.body.map((p) => <p key={p} data-g-item className="will-change-transform">{p}</p>)}
          </div>
          <Link href="/berita" className="mt-12 inline-block border-b-2 border-amber pb-1 font-extrabold uppercase tracking-wide text-navy hover:text-cobalt">
            &larr; Kembali ke berita
          </Link>
        </article>
      </section>

      <section className="border-t border-navy/10 bg-mist px-4 py-12 md:px-12 md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="display text-3xl text-navy md:text-4xl">Berita lainnya</h2>
          <ul data-g-stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} data-g-item className="will-change-transform">
                <TiltCard className="h-full rounded-[1.75rem]">
                  <Link href={`/berita/${r.slug}`} data-cursor="BACA" className="group flex h-full flex-col rounded-[1.75rem] bg-cream p-4 transition-transform duration-300 hover:-translate-y-1">
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-[1.25rem]">
                      <Image src={r.img} alt={r.title} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                    </span>
                    <span className="mt-3 text-xs font-extrabold uppercase tracking-wider text-cobalt">{r.tag} · {r.date}</span>
                    <span className="display mt-2 text-xl text-navy group-hover:text-cobalt">{r.title}</span>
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

export default function ArticlePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <ArticleDetail params={params} />
    </Suspense>
  );
}
