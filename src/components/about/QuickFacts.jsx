import { GraduationCap, MapPin, Github, Target } from "lucide-react";
import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

const FACTS = [
  {
    Icon: GraduationCap,
    label: "Studying",
    value: PROFILE.education,
  },
  {
    Icon: MapPin,
    label: "Based in",
    value: PROFILE.location,
  },
  {
    Icon: Target,
    label: "Focus",
    value: "AI applications, full-stack products and fintech",
  },
  {
    Icon: Github,
    label: "Code",
    value: `github.com/${PROFILE.handle}`,
  },
];

export default function QuickFacts() {
  return (
    <section className="py-20 sm:py-24">
      <div className="shell">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map(({ Icon, label, value }, index) => (
            <Reveal
              key={label}
              delay={index * 80}
              className="bg-[#0b0c12] p-7 transition-colors duration-500 hover:bg-[#101220]"
            >
              <Icon className="h-5 w-5 text-[#a9c1ff]" aria-hidden="true" />
              <p className="mt-5 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
                {label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{value}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}