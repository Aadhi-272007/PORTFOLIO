import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

const FACTS = [
  { label: "Degree", value: PROFILE.education },
  { label: "Institution", value: PROFILE.institution },
  { label: "Expected graduation", value: PROFILE.graduation },
];

export default function AboutStrip() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#0a0b11] py-24 sm:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal dir="left">
          <div className="relative mx-auto w-full max-w-[340px]">
            <div
              className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(139,108,255,0.24),transparent_65%)] blur-2xl"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.1]">
              <Image
                src={PROFILE.photo}
                alt={`Portrait of ${PROFILE.name}`}
                className="h-full w-full object-cover object-[center_25%]"
                fittingType="fill"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0b11]/70 to-transparent" />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05] text-foreground">
              Hello, I&apos;m <span className="text-gradient">{PROFILE.name}</span>.
            </h2>
            <p className="lead mt-6">
              An Artificial Intelligence and Machine Learning student interested in building
              practical software products, intelligent applications and scalable digital
              experiences.
            </p>
          </Reveal>

          <div className="mt-10 space-y-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.06]">
            {FACTS.map((fact, index) => (
              <Reveal
                key={fact.label}
                delay={index * 70}
                className="flex flex-col gap-1 bg-[#0b0c12] px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-foreground">
                  {fact.label}
                </span>
                <span className="text-sm text-foreground">{fact.value}</span>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160} className="mt-9">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors duration-300 hover:text-[#a9c1ff]"
            >
              More about me
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}