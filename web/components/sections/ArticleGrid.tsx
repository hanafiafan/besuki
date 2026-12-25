import Image from "next/image";
import Link from "next/link";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import type { articles } from "@/lib/data";

export default function ArticleGrid({ items }: { items: typeof articles }) {
  if (!items.length) {
    return <p className="rounded-[2rem] bg-mist p-10 text-lg text-muted">Belum ada artikel di kategori ini.</p>;
  }

  // Kategori dipilih lewat tab halaman (SectionTabs), jadi tidak ada saringan kedua di sini.
  const [featured, ...rest] = items;
  // Sisa dua kartu di baris terakhir meninggalkan lubang; dua kartu pertama dibuat lebih lebar.
  const wide = rest.length % 3 === 2 ? 2 : 0;

  return (
    <GsapPageMotion>
      <div className="space-y-8">
        {featured && (
          <div>
            <div className="rounded-[2rem]">
              <Link
                href={`/berita/${featured.slug}`}
               
                className="group grid overflow-hidden rounded-[2rem] border border-navy/10 bg-mist transition-transform duration-300 hover:-translate-y-1 md:grid-cols-[1.15fr_1fr]"
              >
                <span className="relative block aspect-[16/10] w-full overflow-hidden md:aspect-auto md:min-h-[20rem]">
                  <Image priority src={featured.img} alt={featured.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                </span>
                <span className="flex flex-col justify-center p-6 md:p-10">
                  <span className="flex items-center gap-3">
                    <span className="rounded-full bg-amber px-3 py-1 text-xs font-extrabold text-navy-deep">{featured.tag}</span>
                    <span className="text-xs font-semibold text-muted">{featured.date}</span>
                  </span>
                  <span className="display mt-4 text-3xl text-navy group-hover:text-cobalt md:text-4xl">{featured.title}</span>
                  <span className="mt-3 text-sm leading-relaxed text-muted md:text-base">{featured.text}</span>
                  <span className="mt-6 text-xs font-extrabold uppercase tracking-wider text-cobalt">Baca selengkapnya</span>
                </span>
              </Link>
            </div>
          </div>
        )}

        {rest.length > 0 && (
          <ul data-g-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {rest.map((a, i) => (
              <li key={a.slug} data-g-item className={`will-change-transform ${i < wide ? "lg:col-span-3" : "lg:col-span-2"}`}>
                <div className="h-full rounded-[2rem]">
                  <Link href={`/berita/${a.slug}`} className="group flex h-full flex-col rounded-[2rem] border border-navy/10 bg-mist p-4 transition-transform duration-300 hover:-translate-y-1.5">
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                      <Image src={a.img} alt={a.title} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                    </span>
                    <span className="mt-4 flex items-center gap-2.5">
                      <span className="rounded-full bg-amber px-3 py-1 text-xs font-extrabold text-navy-deep">{a.tag}</span>
                      <span className="text-xs text-muted">{a.date}</span>
                    </span>
                    <span className="display mt-3 text-2xl text-navy group-hover:text-cobalt">{a.title}</span>
                    <span className="mt-2 line-clamp-3 text-sm text-muted">{a.text}</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </GsapPageMotion>
  );
}
