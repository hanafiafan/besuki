import Image from "next/image";
import Panel from "@/components/ui/Panel";

const bgs = {
  cobalt: "bg-cobalt text-white",
  navy: "bg-navy text-white",
  brown: "bg-brown text-white",
  amber: "bg-amber text-navy-deep",
};

// Panel judul untuk halaman dalam. Pil header melayang di atasnya, jadi padding atas besar.
export default function PageHero({
  title, lead, bg = "cobalt", images = [],
}: { title: string; lead?: string; bg?: keyof typeof bgs; images?: string[] }) {
  return (
    <Panel className={`flex min-h-[26rem] items-end md:min-h-[32rem] ${bgs[bg]}`}>
      {images.length > 0 && (
        <div aria-hidden="true" className="rise absolute -right-[14%] -top-[8%] hidden w-[46%] -rotate-[11deg] md:block">
          <div className="grid grid-cols-2 gap-5 [&>*:nth-child(even)]:translate-y-12">
            {images.slice(0, 4).map((src, i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded-[1.5rem] shadow-[0_24px_40px_-16px_rgb(10_18_48/0.6)]">
                <Image src={src} alt="" fill sizes="20vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="relative z-10 p-7 pt-40 md:p-16 md:pt-48">
        <h1 className="display rise max-w-[12ch] text-[clamp(3.25rem,8vw,7rem)]">{title}</h1>
        {lead && <p className="rise rise-2 mt-6 max-w-xl text-lg leading-relaxed opacity-90 md:text-xl">{lead}</p>}
      </div>
    </Panel>
  );
}
