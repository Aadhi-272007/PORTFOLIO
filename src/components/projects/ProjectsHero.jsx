import { Fragment } from "react";
import { Github } from "lucide-react";
import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

const LINE_ONE = ["Ideas", "Into"];
const LINE_TWO = ["Intelligent"];
const LINE_THREE = ["Digital", "Products."];

export default function ProjectsHero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 sm:pt-44">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(61,123,255,0.2),transparent_55%),radial-gradient(ellipse_at_85%_15%,rgba(139,108,255,0.16),transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:linear-gradient(to_right,rgba(245,244,248,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,244,248,0.16)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
        aria-hidden="true"
      />
      <div className="shell relative">
        <Reveal dir="none">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#3D7BFF] to-[#8B6CFF]" aria-hidden="true" />
            Projects
          </p>
        </Reveal>

        <h1 className="mt-8 font-display text-[clamp(2.5rem,7vw,5.8rem)] leading-[0.95] tracking-tight text-foreground">
          <span className="block">
            {LINE_ONE.map((word, index) => (
              <Fragment key={word}>
                <span className="word" style={{ animationDelay: `${140 + index * 80}ms` }}>
                  {word}
                </span>{" "}
              </Fragment>
            ))}
          </span>
          <span className="mt-1 block">
            {LINE_TWO.map((word, index) => (
              <span key={word} className="word text-gradient" style={{ animationDelay: `${320 + index * 80}ms` }}>
                {word}
              </span>
            ))}
          </span>
          <span className="mt-1 block">
            {LINE_THREE.map((word, index) => (
              <Fragment key={word}>
                <span className="word" style={{ animationDelay: `${460 + index * 80}ms` }}>
                  {word}
                </span>{" "}
              </Fragment>
            ))}
          </span>
        </h1>

        <Reveal delay={220} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="lead max-w-xl">
            Explore the software, platforms and experiments I&apos;ve built. Every public
            repository on my GitHub account appears here automatically.
          </p>
        </Reveal>

        <Reveal delay={300} className="mt-7">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            github.com/{PROFILE.handle}
          </a>
        </Reveal>
      </div>
    </section>
  );
}