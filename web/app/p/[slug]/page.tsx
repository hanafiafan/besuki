import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CustomBlockView } from "@/components/visual-editor/CustomBlockView";
import { getCmsContent } from "@/lib/cms";

type Props = { params: Promise<{ slug: string }> };

async function CustomPageBody({ params }: Props) {
  const { slug } = await params;
  const { pageLayouts } = await getCmsContent();
  const entry = pageLayouts[`/p/${slug}`];

  if (!entry) notFound();

  const cmsPublicUrl = process.env.NEXT_PUBLIC_CMS_PUBLIC_URL || process.env.CMS_API_URL;

  return (
    <div data-custom-page={`/p/${slug}`} className="min-h-[40vh] bg-cream">
      {entry.data.customBlocks.length === 0 && (
        <section className="container-site py-28 text-center">
          <h1 className="display text-4xl text-navy">{entry.title}</h1>
          <p className="mt-2 text-muted">Tambahkan blok dari panel kiri Visual Page Editor untuk mengisi halaman ini.</p>
        </section>
      )}
      <noscript>
        {entry.data.customBlocks.map((b) => (
          <CustomBlockView key={b.id} block={b} cmsPublicUrl={cmsPublicUrl} />
        ))}
      </noscript>
    </div>
  );
}

export default function CustomCmsPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-[50vh] bg-cream" />}>
      <CustomPageBody params={params} />
    </Suspense>
  );
}
