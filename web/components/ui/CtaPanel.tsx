import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";

export default function CtaPanel({
  title, text, href, label, bg = "amber",
}: { title: string; text: string; href: string; label: string; bg?: "amber" | "navy" }) {
  const dark = bg === "navy";
  return (
    <Panel className={`${dark ? "bg-navy text-white" : "bg-amber text-navy-deep"}`}>
      <Reveal className="grid items-center gap-8 p-8 md:grid-cols-[1.5fr_1fr] md:p-16">
        <div>
          <h2 className="display max-w-[14ch] text-[clamp(2.75rem,6vw,5.5rem)]">{title}</h2>
          <p className="mt-5 max-w-lg text-lg opacity-90">{text}</p>
        </div>
        <div className="md:justify-self-end">
          <PillButton href={href} variant={dark ? "amber" : "white"}>{label}</PillButton>
        </div>
      </Reveal>
    </Panel>
  );
}
