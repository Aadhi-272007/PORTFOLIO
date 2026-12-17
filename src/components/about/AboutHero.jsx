import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

const FACTS = [
  { k: "Degree", v: PROFILE.education },
  { k: "Institution", v: PROFILE.institution },
  { k: "Graduating", v: PROFILE.graduation },
];

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(61,123,255,0.18),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="shell relative">
        <Reveal dir="none">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#3D7BFF] to-[#8B6CFF]" aria-hidden="true" />
            About
          </p>
        </Reveal>

        <h1 className="mt-8 max-w-4xl font-display text-[clamp(2.4rem,6.4vw,5.4rem)] leading-[0.96] tracking-tight text-foreground">
          <Reveal as="span" dir="up" className="block">
            Hello, I&apos;m
          </Reveal>
          <Reveal as="span" dir="up" delay={110} className="block">
            <span className="text-gradient">Tharun Aadhithya S A.</span>
          </Reveal>
        </h1>

        <Reveal delay={200}>
          <p className="lead mt-8">
            I&apos;m an Artificial Intelligence and Machine Learning student interested in
            building practical software products, intelligent applications and scalable digital
            experiences.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
          {FACTS.map((fact, index) => (
            <Reveal key={fact.k} delay={index * 80}>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
                {fact.k}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{fact.v}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}