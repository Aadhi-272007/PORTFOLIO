import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Image } from "@/components/ui/image";
import Ambient from "@/components/ui-kit/Ambient";
import Magnetic from "@/components/ui-kit/Magnetic";
import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

const LINE_ONE = ["Building", "Intelligent", "Products."];
const LINE_TWO = ["Engineering", "Real", "Solutions."];

const FACTS = [
  { k: "B.Tech", v: "AI & Machine Learning" },
  { k: "REC", v: "Rajalakshmi Engineering College" },
  { k: "2029", v: "Expected graduation" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-36 lg:min-h-[100svh] lg:pb-24 lg:pt-40">
      <Ambient />

      <div className="shell relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div>
          <Reveal dir="none" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3D7BFF] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3D7BFF]" />
              </span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-foreground/80">
                AI &amp; ML student · Class of 2029
              </span>
            </span>
            <span className="eyebrow">Software developer</span>
          </Reveal>

          <p className="mt-8 font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[#a9c1ff]">
            {PROFILE.name}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.4rem,6.2vw,5.4rem)] leading-[0.96] tracking-tight text-foreground">
            <span className="block">
              {LINE_ONE.map((word, index) => (
                <Fragment key={word}>
                  <span className="word" style={{ animationDelay: `${160 + index * 80}ms` }}>
                    {word}
                  </span>{" "}
                </Fragment>
              ))}
            </span>
            <span className="mt-1 block">
              {LINE_TWO.map((word, index) => (
                <Fragment key={word}>
                  <span
                    className={index === 0 ? "word" : "word text-gradient"}
                    style={{ animationDelay: `${420 + index * 80}ms` }}
                  >
                    {word}
                  </span>{" "}
                </Fragment>
              ))}
            </span>
          </h1>

          <Reveal delay={620} className="mt-8">
            <p className="lead">{PROFILE.intro}</p>
          </Reveal>

          <Reveal delay={700} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link to="/projects" className="btn btn-solid">
                Explore my projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic strength={6}>
              <Link to="/about" className="btn btn-ghost">
                About me
              </Link>
            </Magnetic>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 px-2 py-3 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub profile
            </a>
          </Reveal>

          <Reveal delay={780} className="mt-10 flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.12] text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3D7BFF]/60 hover:text-foreground"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.12] text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3D7BFF]/60 hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="h-px w-10 bg-white/15" aria-hidden="true" />
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-foreground">
              Chennai, India
            </span>
          </Reveal>

          <Reveal delay={860} className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/[0.08] pt-7">
            {FACTS.map((item) => (
              <div key={item.k}>
                <p className="font-display text-lg text-foreground">{item.k}</p>
                <p className="mt-1 text-[0.66rem] uppercase leading-snug tracking-[0.12em] text-muted-foreground">
                  {item.v}
                </p>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal dir="none" delay={240} className="relative mx-auto w-full max-w-[430px]">
          <div
            className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(61,123,255,0.3),transparent_62%)] blur-2xl pulse-glow"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-white/[0.12] bg-[#0b0d14]">
            <Image
              src={PROFILE.photo}
              alt={`${PROFILE.name}, AI and Machine Learning student at Rajalakshmi Engineering College`}
              className="h-full w-full object-cover object-[center_28%]"
              fittingType="fill"
              loading="eager"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/8 to-transparent" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
              <div>
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-white/50">
                  AI · Full-stack · FinTech
                </p>
                <p className="mt-1.5 font-display text-base text-white">
                  Tharun Aadhithya S A
                </p>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-white/70">
                Portfolio
              </span>
            </div>
          </div>

          <div className="glass float-y absolute -left-4 top-10 hidden rounded-2xl px-4 py-3 sm:block">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
              Studying
            </p>
            <p className="mt-1.5 font-display text-sm text-foreground">
              Artificial Intelligence
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}