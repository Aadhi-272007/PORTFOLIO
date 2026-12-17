import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

export default function GitHubCallout() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#0a0b11] py-24 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(61,123,255,0.16),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="shell relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <p className="eyebrow">Portfolio</p>
          <h2 className="mt-5 font-display text-[clamp(1.9rem,3.8vw,3.2rem)] leading-[1.05] text-foreground">
            The work is
            <br />
            <span className="text-gradient">public.</span>
          </h2>
          <p className="lead mt-6">
            Every repository I own is on GitHub, including the unfinished ones. That is the
            most accurate description of what I can build.
          </p>
        </Reveal>

        <Reveal delay={120} className="flex flex-wrap items-center gap-4 lg:justify-end">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-solid"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            Open GitHub
          </a>
          <Link to="/projects" className="btn btn-ghost">
            Browse projects
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}