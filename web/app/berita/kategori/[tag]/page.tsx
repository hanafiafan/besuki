import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import Pita from "@/components/ui/Pita";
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
  return t ? { title: t, description: `Kumpulan artikel Besuki dalam kategori ${t}.`, robots: { index: false, follow: true } } : {};
}

export default async function Page({ params }: Props) {
  const { tag } = await params;
  const t = tags.find((x) => tagSlug(x) === tag);
  if (!t) notFound();
  return (
    <>
      <PageHero title={t} lead={`Artikel dalam kategori ${t.toLowerCase()}.`} bg="brown" pita={[t, "Kabar dari Besuki"]} />
      <SectionTabs section="Media" current={`/berita/kategori/${tag}`} />
      <section className="bg-cream py-8 md:py-12">
        <div className="container-site"><ArticleGrid items={articles.filter((a) => a.tag === t)} /></div>
      </section>
      <Pita seed={tag} shape="gelombang" tone="amber" from="bg-cream" to="bg-cobalt" words={[t, "Kabar dari Besuki", "Ampel, Boyolali"]} />
    </>
  );
}
