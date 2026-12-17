import { RefreshCw, Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES } from "@/lib/github-categories";
import { SORT_OPTIONS } from "@/lib/projects";

function Field({ label, children }) {
  return (
    <label className="flex min-w-0 flex-col gap-2">
      <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

const selectClass =
  "h-11 w-full appearance-none rounded-lg border border-white/[0.12] bg-[#0b0c12] px-3 pr-8 font-heading text-[0.72rem] uppercase tracking-[0.1em] text-foreground/85 transition-colors duration-300 hover:border-white/25 focus:border-[#3D7BFF] focus:outline-none";

export default function ProjectsToolbar({
  search,
  onSearch,
  category,
  onCategory,
  language,
  onLanguage,
  languages,
  sort,
  onSort,
  categoryCounts,
  total,
  visibleCount,
  onClear,
  onRefresh,
  refreshing,
  hasFilters,
}) {
  return (
    <section aria-label="Project filters" className="py-10">
      <div className="shell">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <label className="relative flex-1">
              <span className="sr-only">Search projects</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => onSearch(event.target.value)}
                placeholder="Search by name, description, topic or language"
                className="h-12 w-full rounded-lg border border-white/[0.12] bg-[#0b0c12] pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors duration-300 hover:border-white/25 focus:border-[#3D7BFF] focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:w-auto">
              <Field label="Category">
                <select
                  value={category}
                  onChange={(event) => onCategory(event.target.value)}
                  className={selectClass}
                >
                  <option value="all">All ({total})</option>
                  {CATEGORIES.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.short} ({categoryCounts[item.key] || 0})
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Language">
                <select
                  value={language}
                  onChange={(event) => onLanguage(event.target.value)}
                  className={selectClass}
                >
                  <option value="all">All languages</option>
                  {languages.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Sort by">
                <select
                  value={sort}
                  onChange={(event) => onSort(event.target.value)}
                  className={selectClass}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
            <p className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Showing {visibleCount} of {total}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {hasFilters && (
                <button
                  type="button"
                  onClick={onClear}
                  className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  Clear filters
                </button>
              )}
              <button
                type="button"
                onClick={onRefresh}
                className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
              >
                <RefreshCw className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`} aria-hidden="true" />
                {refreshing ? "Refreshing" : "Refresh"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}