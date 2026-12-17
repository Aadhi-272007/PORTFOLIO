import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, RefreshCw } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import Reveal from "@/components/ui-kit/Reveal";
import SectionHeading from "@/components/ui-kit/SectionHeading";
import { pickFeatured } from "@/lib/projects";
import { PROFILE } from "@/lib/site";

function formatFetched(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  });
}

export default function SelectedWork({ repos = [], manual = [], meta, loading, error, onRefresh }) {
  const featured = pickFeatured({ repos, manual, limit: 6 });
  const showSkeleton = loading && featured.length === 0;

  return (
    <section className="relative py-24 sm:py-32">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Projects worth opening."
            description="A collection of applications, platforms and engineering experiments, pulled live from my GitHub account."
          />
        </Reveal>

        <Reveal delay={80} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            github.com/{PROFILE.handle}
          </span>
          {meta?.count ? (
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground/70">
              {meta.count} public repositories
              {meta.fetched_at ? ` · synced ${formatFetched(meta.fetched_at)}` : ""}
            </span>
          ) : null}
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
              Refresh
            </button>
          )}
        </Reveal>

        {error && (
          <div
            role="status"
            className="mt-8 rounded-xl border border-[#f0b955]/25 bg-[#f0b955]/[0.06] p-4 text-sm leading-relaxed text-[#f5d9a3]"
          >
            {error.message}
            {featured.length > 0
              ? " Showing the last saved list, which may not include your newest repositories."
              : " No cached list is available yet."}{" "}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-white/30 underline-offset-4"
            >
              Open GitHub directly
            </a>
            .
          </div>
        )}

        {showSkeleton ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="h-[380px] rounded-2xl border border-white/[0.07] bg-white/[0.02] skeleton"
              />
            ))}
          </div>
        ) : featured.length > 0 ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, index) => (
              <Reveal key={project.key} delay={index * 70} dir="up">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-12 max-w-xl text-sm leading-relaxed text-muted-foreground">
            No projects are available to show right now. Open{" "}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground underline decoration-white/30 underline-offset-4"
            >
              GitHub
            </a>{" "}
            to browse the repositories directly.
          </p>
        )}

        <Reveal delay={120} className="mt-14 flex justify-center">
          <Link to="/projects" className="btn btn-solid">
            Explore all projects
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}