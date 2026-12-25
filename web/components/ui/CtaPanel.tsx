import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import Seal from "@/components/ui/Seal";
import Title from "@/components/ui/Title";

export default function CtaPanel({
  title, text, href, label, bg = "amber",
}: { title: string; text: string; href: string; label: string; bg?: "amber" | "navy" }) {
  const dark = bg === "navy";
  return (
    <Panel className={dark ? "bg-navy text-white" : "bg-amber text-navy-deep"}>
      <div data-cta className="container-site grid items-center gap-8 py-12 md:grid-cols-[1.4fr_1fr] md:py-16">
        <div>
          <Title size="xl" className="max-w-[20ch]">{title}</Title>
          <Reveal as="p" delay={180} className="mt-4 max-w-lg text-base opacity-90 md:text-lg">{text}</Reveal>
        </div>
        <Reveal delay={260} className="flex items-center gap-5 md:justify-self-end">
          <Seal className={`hidden size-20 sm:grid md:size-24 ${dark ? "text-cobalt" : "text-navy-deep"}`} />
          <PillButton href={href} variant={dark ? "amber" : "white"}>{label}</PillButton>
        </Reveal>
      </div>
    </Panel>
  );
}
