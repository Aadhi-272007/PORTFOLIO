import { ArrowUpRight, Eye, EyeOff, Pencil, Star, Trash2 } from "lucide-react";
import { CATEGORY_SHORT } from "@/lib/github-categories";

export default function ProjectAdminCard({ project, onEdit, onToggle, onDelete, busy }) {
  return (
    <article className="rounded-xl border border-white/[0.08] bg-[#0b0c12] p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate font-display text-lg text-foreground">{project.title}</h3>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#3D7BFF]/40 bg-[#3D7BFF]/10 px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#a9c1ff]">
                <Star className="h-2.5 w-2.5" aria-hidden="true" />
                Featured
              </span>
            )}
            {project.visible === false && (
              <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted-foreground">
                Hidden
              </span>
            )}
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground/70">
            <span>{CATEGORY_SHORT[project.category] || "Other"}</span>
            <span>Order {project.order || 0}</span>
            {(project.tech_tags || []).length > 0 && (
              <span className="truncate">{(project.tech_tags || []).slice(0, 3).join(" · ")}</span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4">
        <button
          type="button"
          onClick={() => onEdit(project)}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-foreground/80 transition-colors hover:border-white/30 hover:text-foreground disabled:opacity-50"
        >
          <Pencil className="h-3 w-3" aria-hidden="true" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onToggle(project, "featured")}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-foreground/80 transition-colors hover:border-white/30 hover:text-foreground disabled:opacity-50"
        >
          <Star className="h-3 w-3" aria-hidden="true" />
          {project.featured ? "Unfeature" : "Feature"}
        </button>
        <button
          type="button"
          onClick={() => onToggle(project, "visible")}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-foreground/80 transition-colors hover:border-white/30 hover:text-foreground disabled:opacity-50"
        >
          {project.visible === false ? (
            <Eye className="h-3 w-3" aria-hidden="true" />
          ) : (
            <EyeOff className="h-3 w-3" aria-hidden="true" />
          )}
          {project.visible === false ? "Show" : "Hide"}
        </button>
        {project.repo_url && (
          <a
            href={project.repo_url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-foreground/80 transition-colors hover:border-white/30 hover:text-foreground"
          >
            Repo
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
        <button
          type="button"
          onClick={() => onDelete(project)}
          disabled={busy}
          className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-[#f0556b]/30 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#ff9aa7] transition-colors hover:border-[#f0556b]/60 hover:text-[#ffb3bd] disabled:opacity-50"
        >
          <Trash2 className="h-3 w-3" aria-hidden="true" />
          Delete
        </button>
      </div>
    </article>
  );
}