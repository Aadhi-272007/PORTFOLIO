import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 sm:pt-44">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(61,123,255,0.2),transparent_55%),radial-gradient(ellipse_at_85%_10%,rgba(139,108,255,0.12),transparent_50%)]"
        aria-hidden="true"
      />
      <div className="shell relative">
        <Reveal dir="none">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#3D7BFF] to-[#8B6CFF]" aria-hidden="true" />
            Contact
          </p>
        </Reveal>
        <h1 className="mt-8 max-w-4xl font-display text-[clamp(2.4rem,6.6vw,5.4rem)] leading-[0.96] tracking-tight text-foreground">
          <Reveal as="span" dir="up" className="block">
            Tell me what
          </Reveal>
          <Reveal as="span" dir="up" delay={110} className="block">
            you are{" "}
            <span className="text-gradient">building.</span>
          </Reveal>
        </h1>
        <Reveal delay={200}>
          <p className="lead mt-8">
            A project, a collaboration, a question about something I built, or a note about
            a bug you found. I read every message myself.
          </p>
        </Reveal>
        <Reveal delay={260} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
          <span>{PROFILE.location}</span>
          <span className="h-1 w-1 rounded-full bg-[#3D7BFF]" aria-hidden="true" />
          <span>{PROFILE.institution}</span>
        </Reveal>
      </div>
    </section>
  );
}