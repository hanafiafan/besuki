import Image from "next/image";
import Link from "next/link";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import { getCmsContent } from "@/lib/cms";

// Satu kabar utama dan tiga kabar berikutnya. Sisanya ada di halaman berita.
export default async function News() {
  const { articles } = await getCmsContent();
  if (articles.length === 0) return null;
  const [lead, ...others] = articles;
  return (
    <Panel className="bg-brown py-16 text-white md:py-24">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title size="xl">Kabar dari Besuki</Title>
          <Link href="/berita" className="py-1 font-bold underline underline-offset-4 transition-colors hover:text-amber">Semua berita</Link>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <Link href={`/berita/${lead.slug}`} className="group block">
              <span className="relative block aspect-[16/10] overflow-hidden rounded-[2rem]">
                <Image src={lead.img} alt="" fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
              </span>
              <span className="mt-5 block text-sm text-white/80">{lead.date}</span>
              <span className="display mt-2 block max-w-[24ch] text-3xl transition-colors group-hover:text-amber md:text-4xl">{lead.title}</span>
              <span className="mt-3 block max-w-[60ch] leading-relaxed text-white/85">{lead.text}</span>
            </Link>
          </Reveal>
          <ul className="border-t border-white/30">
            {others.slice(0, 3).map((n) => (
              <li key={n.slug} className="border-b border-white/30">
                <Link href={`/berita/${n.slug}`} className="group grid grid-cols-[6rem_1fr] items-center gap-5 py-5 sm:grid-cols-[8.5rem_1fr]">
                  <span className="relative block aspect-square overflow-hidden rounded-2xl">
                    <Image src={n.img} alt="" fill sizes="136px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                  </span>
                  <span>
                    <span className="block text-sm text-white/80">{n.date}</span>
                    <span className="display mt-1.5 block text-xl transition-colors group-hover:text-amber sm:text-2xl">{n.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}
