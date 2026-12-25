import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import ArticleGrid from "@/components/sections/ArticleGrid";
import { articles, tagSlug } from "@/lib/data";

type Props = { params: Promise<{ tag: string }> };
const tags = Array.from(new Set(articles.map((a) => a.tag)));

export function generateStaticParams() {
  return tags.map((t) => ({ tag: tagSlug(t) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const t = tags.find((x) => tagSlug(x) === tag);
  return t ? { title: t, description: `Artikel dan kabar terbaru Besuki dalam kategori ${t}.` } : {};
}

async function CategoryArticles({ params }: Props) {
  const { tag } = await params;
  const t = tags.find((x) => tagSlug(x) === tag);
  if (!t) notFound();
  return (
    <>
      <PageHero title={t} lead={`Artikel dalam kategori ${t.toLowerCase()}.`} bg="brown" images={articles.filter((a) => a.tag === t).map((a) => a.img)} />
      <SectionTabs section="Media" current={`/berita/kategori/${tag}`} />
      <section className="bg-cream px-4 py-8 md:px-12 md:py-12">
        <div className="mx-auto max-w-[1400px]"><ArticleGrid items={articles.filter((a) => a.tag === t)} /></div>
      </section>
    </>
  );
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <CategoryArticles params={params} />
    </Suspense>
  );
}
