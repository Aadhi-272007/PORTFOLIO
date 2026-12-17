import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github } from "lucide-react";
import Magnetic from "@/components/ui-kit/Magnetic";
import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

export default function CtaBand({
  eyebrow = "Next step",
  title,
  highlight,
  description,
  primaryLabel = "Start a conversation",
}) {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(61,123,255,0.2),transparent_58%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(245,244,248,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,244,248,0.18)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="shell relative text-center">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mx-auto mt-7 max-w-3xl font-display text-[clamp(2.2rem,5.6vw,4.6rem)] leading-[0.98] tracking-tight text-foreground">
            {title}
            <br />
            <span className="text-gradient">{highlight}</span>
          </h2>
          {description && <p className="lead mx-auto mt-7 text-center">{description}</p>}
        </Reveal>
        <Reveal delay={140} className="mt-11 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <Link to="/contact" className="btn btn-solid">
              {primaryLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Magnetic>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-ghost"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub profile
          </a>
        </Reveal>
      </div>
    </section>
  );
}