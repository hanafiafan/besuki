import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionTabs from "@/components/ui/SectionTabs";
import Panel from "@/components/ui/Panel";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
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

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <GsapPageMotion>
      <Panel className="bg-brown pb-10 pt-36 text-white md:pt-48">
        <div className="mx-auto max-w-3xl px-5 md:px-0">
          <span className="rounded-full bg-amber px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-navy-deep sm:text-sm">{a.tag}</span>
          <h1 className="display rise mt-6 text-[clamp(2.25rem,6.5vw,5.25rem)]">{a.title}</h1>
          <p className="mt-5 text-white/80">{a.date}</p>
        </div>
      </Panel>
      <SectionTabs section="Media" current="/berita" />
      <section className="bg-cream py-10 md:py-16">
        <article className="mx-auto w-full max-w-3xl px-5 md:px-0">
          <div data-g-portal className="relative aspect-[16/9] overflow-hidden rounded-[2rem] will-change-[clip-path]">
            <Image data-g-img src={a.img} alt={a.title} fill sizes="(min-width: 768px) 48rem, 100vw" className="object-cover will-change-transform" priority />
          </div>
          <div data-g-stagger className="mt-10 space-y-6 text-lg leading-relaxed text-ink/85 md:text-xl">
            {a.body.map((p) => <p key={p} data-g-item className="will-change-transform">{p}</p>)}
          </div>
          <Link href="/berita" className="mt-12 inline-block border-b-2 border-amber pb-1 font-extrabold uppercase tracking-wide text-navy hover:text-cobalt">
            Kembali ke semua berita
          </Link>
        </article>
      </section>

      <section className="border-t border-navy/10 bg-mist py-12 md:py-16">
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
