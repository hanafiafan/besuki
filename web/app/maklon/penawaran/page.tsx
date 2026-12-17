import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import QuoteForm from "@/components/forms/QuoteForm";

export const metadata: Metadata = { title: "Minta Penawaran Maklon", description: "Isi kebutuhan maklon Anda dan Besuki akan membalas dengan penawaran." };

export default function Page() {
  return (
    <>
      <PageHero title="Minta penawaran" lead="Isi sebisa Anda. Kolom yang belum pasti boleh dikosongkan." bg="cobalt" images={["/img/maklon.jpg", "/img/produk-1.jpg"]} />
      <SectionTabs section="Maklon & Mitra" current="/maklon/penawaran" />
      <Panel className="bg-mist"><div className="p-6 md:p-14"><QuoteForm /></div></Panel>
    </>
  );
}
