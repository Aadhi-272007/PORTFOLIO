import Reveal from "@/components/ui-kit/Reveal";
import SectionHeading from "@/components/ui-kit/SectionHeading";

const PRINCIPLES = [
  {
    title: "Solve real problems",
    body: "Start from something worth solving. Technology is the means, never the point.",
  },
  {
    title: "Build useful software",
    body: "A small tool that works beats a large system that almost does.",
  },
  {
    title: "Write maintainable code",
    body: "Readable names, clear structure and tests where they actually protect something.",
  },
  {
    title: "Improve continuously",
    body: "Every project gets shipped, reviewed and then made a little better.",
  },
];

export default function HowIWork() {
  return (
    <section className="py-24 sm:py-32">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="How I work"
            title="Build with purpose. Engineer with precision."
            description="The approach behind the projects: understand the problem, build the smallest complete version, then improve it with evidence."
          />
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2">
          {PRINCIPLES.map((principle, index) => (
            <Reveal
              key={principle.title}
              delay={index * 80}
              className="bg-[#0b0c12] p-7 transition-colors duration-500 hover:bg-[#101220]"
            >
              <span className="font-mono text-[0.6rem] tracking-[0.2em] text-[#a9c1ff]">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-display text-lg text-foreground">{principle.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {principle.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}