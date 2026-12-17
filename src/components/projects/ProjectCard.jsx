import { ArrowUpRight, ExternalLink, GitFork, Github, Star } from "lucide-react";
import { Image } from "@/components/ui/image";
import ProjectVisual from "@/components/projects/ProjectVisual";
import { CATEGORY_SHORT } from "@/lib/github-categories";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ProjectCard({ project }) {
  const topics = (project.topics || []).slice(0, 3);
  const updated = formatDate(project.updatedAt);

  return (
    <article className="card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06]">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Preview of ${project.title}`}
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            fittingType="fill"
            loading="lazy"
          />
        ) : (
          <ProjectVisual category={project.category} title={project.title} />
        )}
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#07080D]/75 px-3 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/75 backdrop-blur">
          {CATEGORY_SHORT[project.category] || "Other"}
        </span>
        {project.archived && (
          <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-[#07080D]/75 px-3 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/60 backdrop-blur">
            Archived
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight text-foreground transition-colors duration-300 group-hover:text-white">
            {project.title}
          </h3>
          {project.source === "github" && (
            <Github className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/60" aria-hidden="true" />
          )}
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description || "No description provided on GitHub yet."}
        </p>

        {topics.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li
                key={topic}
                className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-foreground/65"
              >
                {topic}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.07] pt-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
          {project.language && (
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3D7BFF]" aria-hidden="true" />
              {project.language}
            </span>
          )}
          {project.source === "github" && (
            <>
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3" aria-hidden="true" />
                {project.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="h-3 w-3" aria-hidden="true" />
                {project.forks}
              </span>
            </>
          )}
          {updated && <span className="text-muted-foreground/70">Updated {updated}</span>}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-heading text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:text-[#a9c1ff]"
            >
              View repository
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-heading text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#a9c1ff] transition-colors duration-300 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live demo
            </a>
          )}
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noreferrer noopener"
              title="Website listed with this project. Not verified as a working deployment."
              className="inline-flex items-center gap-1.5 font-heading text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Project site
            </a>
          )}
        </div>
      </div>
    </article>
  );
}