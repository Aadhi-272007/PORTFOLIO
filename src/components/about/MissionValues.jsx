import { Check } from "lucide-react";
import Reveal from "@/components/ui-kit/Reveal";

const INTERESTS = [
  "Artificial Intelligence and Machine Learning",
  "Full-stack development",
  "Financial technology",
  "Enterprise applications",
  "Automation and productivity",
  "Java and software engineering",
];

const APPROACH = [
  "Solving real-world problems rather than demonstrating technology",
  "Building useful software people can actually finish using",
  "Writing maintainable code that survives the next change",
  "Exploring emerging technologies with small, honest experiments",
  "Improving through iteration instead of guessing",
];

export default function MissionValues() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#0a0b11] py-24 sm:py-32">
      <div className="shell relative grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">Areas of interest</p>
          </Reveal>
          <ul className="mt-8 border-y border-white/[0.08]">
            {INTERESTS.map((interest, index) => (
              <Reveal
                key={interest}
                as="li"
                delay={index * 60}
                className="flex items-center justify-between gap-6 border-b border-white/[0.08] py-4 last:border-b-0"
              >
                <span className="text-sm text-foreground/85">{interest}</span>
                <span className="font-mono text-[0.55rem] tracking-[0.18em] text-muted-foreground/40">
                  0{index + 1}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow">Development philosophy</p>
            <h2 className="mt-5 font-display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.08] text-foreground">
              Build with purpose.
              <br />
              Engineer with precision.
              <br />
              <span className="text-gradient">Improve continuously.</span>
            </h2>
          </Reveal>

          <ul className="mt-9 space-y-4">
            {APPROACH.map((item, index) => (
              <Reveal key={item} as="li" delay={index * 60} className="flex items-start gap-3">
                <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#3D7BFF]" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}