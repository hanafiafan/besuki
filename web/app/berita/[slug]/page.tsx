import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Panel from "@/components/ui/Panel";
import { articles } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

// Artikel masih contoh: jangan diindeks mesin pencari sampai isinya asli.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.text, robots: { index: false, follow: true } } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <>
      <Panel className="bg-brown pb-10 pt-40 text-white md:pt-48">
        <div className="mx-auto max-w-4xl px-7 md:px-0">
          <span className="rounded-full bg-amber px-4 py-1.5 text-sm font-extrabold text-navy-deep">{a.tag}</span>
          <h1 className="display rise mt-6 text-[clamp(2.75rem,7vw,6rem)]">{a.title}</h1>
          <p className="mt-5 text-white/80">{a.date}</p>
        </div>
      </Panel>
      <article className="mx-auto w-full max-w-3xl">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem]">
          <Image src={a.img} alt="" fill sizes="(min-width: 768px) 48rem, 100vw" className="object-cover" priority />
        </div>
        <div className="mt-10 space-y-6 text-xl leading-relaxed text-muted">
          {a.body.map((p) => <p key={p}>{p}</p>)}
        </div>
        <Link href="/berita" className="mt-12 inline-block border-b-2 border-amber pb-1 font-extrabold uppercase tracking-wide text-navy hover:text-cobalt">Kembali ke berita</Link>
      </article>
    </>
  );
}
