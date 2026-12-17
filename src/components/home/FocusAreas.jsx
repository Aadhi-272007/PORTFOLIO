import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Brain, Code2, Landmark, Workflow } from "lucide-react";
import Reveal from "@/components/ui-kit/Reveal";
import SectionHeading from "@/components/ui-kit/SectionHeading";

const AREAS = [
  {
    Icon: Brain,
    title: "AI & ML applications",
    body: "Models, data pipelines and interfaces that turn predictions into something people can actually use.",
  },
  {
    Icon: Code2,
    title: "Full-stack web",
    body: "React interfaces on Node and SQL, built with clear structure so the next change is easy.",
  },
  {
    Icon: Landmark,
    title: "Financial technology",
    body: "Banking logic, payment flows and dashboards where correctness matters more than decoration.",
  },
  {
    Icon: Workflow,
    title: "Automation & tooling",
    body: "Scripts and workflows that remove repeated work and keep small teams moving.",
  },
];

export default function FocusAreas() {
  return (
    <section className="relative border-y border-white/[0.06] bg-[#0a0b11] py-24 sm:py-32">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="What I build"
            title="Four areas I keep returning to."
            description="Not a list of promises, just the work I enjoy most and keep practising."
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2">
          {AREAS.map(({ Icon, title, body }, index) => (
            <Reveal
              key={title}
              delay={index * 80}
              className="group relative bg-[#0b0c12] p-8 transition-colors duration-500 hover:bg-[#101220] sm:p-10"
            >
              <div className="flex items-start justify-between gap-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.1] text-[#a9c1ff] transition-colors duration-500 group-hover:border-[#3D7BFF]/60 group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[0.6rem] tracking-[0.2em] text-muted-foreground/40">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-7 font-display text-xl text-foreground">{title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140} className="mt-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            See capabilities in detail
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}