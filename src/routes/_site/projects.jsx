import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SearchX } from "lucide-react";
import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectStats from "@/components/projects/ProjectStats";
import ProjectsToolbar from "@/components/projects/ProjectsToolbar";
import ProjectSkeletons from "@/components/projects/ProjectSkeletons";
import ProjectCard from "@/components/projects/ProjectCard";
import Reveal from "@/components/ui-kit/Reveal";
import { useGitHubRepos } from "@/hooks/useGitHubRepos";
import { useManualProjects } from "@/hooks/useManualProjects";
import { CATEGORIES } from "@/lib/github-categories";
import { buildProjectList, projectStats, sortProjects } from "@/lib/projects";
import { PROFILE } from "@/lib/site";

export const Route = createFileRoute("/_site/projects")({
  head: () => ({
    meta: [
      { title: "Projects | Tharun Aadhithya" },
      {
        name: "description",
        content:
          "Every public repository from Aadhi-272007, with live statistics, search, category filters and sorting.",
      },
      { property: "og:title", content: "Projects | Tharun Aadhithya" },
      {
        property: "og:description",
        content: "Explore the software, platforms and experiments I've built.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const github = useGitHubRepos();
  const manual = useManualProjects();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [language, setLanguage] = useState("all");
  const [sort, setSort] = useState("updated");

  const allCards = useMemo(
    () => buildProjectList({ repos: github.repos, manual: manual.projects }),
    [github.repos, manual.projects]
  );

  const stats = useMemo(
    () => projectStats(github.repos, manual.projects),
    [github.repos, manual.projects]
  );

  const languages = useMemo(
    () =>
      Array.from(new Set(allCards.map((card) => card.language).filter(Boolean))).sort((a, b) =>
        a.localeCompare(b)
      ),
    [allCards]
  );

  const categoryCounts = useMemo(() => {
    const counts = {};
    CATEGORIES.forEach((item) => {
      counts[item.key] = 0;
    });
    allCards.forEach((card) => {
      const key = card.category || "other";
      counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
  }, [allCards]);

  const visibleCards = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = allCards.filter((card) => {
      if (category !== "all" && (card.category || "other") !== category) return false;
      if (language !== "all" && card.language !== language) return false;
      if (!query) return true;
      const haystack = [
        card.title,
        card.description,
        card.language,
        (card.topics || []).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
    return sortProjects(filtered, sort);
  }, [allCards, search, category, language, sort]);

  const hasFilters = search.trim() !== "" || category !== "all" || language !== "all";
  const showSkeletons = github.loading && allCards.length === 0;

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setLanguage("all");
    setSort("updated");
  };

  return (
    <>
      <ProjectsHero />
      <ProjectStats stats={stats} loading={github.loading && allCards.length === 0} />

      <ProjectsToolbar
        search={search}
        onSearch={setSearch}
        category={category}
        onCategory={setCategory}
        language={language}
        onLanguage={setLanguage}
        languages={languages}
        sort={sort}
        onSort={setSort}
        categoryCounts={categoryCounts}
        total={allCards.length}
        visibleCount={visibleCards.length}
        onClear={clearFilters}
        onRefresh={github.refresh}
        refreshing={github.loading}
        hasFilters={hasFilters}
      />

      <section className="pb-24 sm:pb-32">
        <div className="shell">
          {github.error && (
            <div
              role="status"
              className="mb-8 rounded-xl border border-[#f0b955]/25 bg-[#f0b955]/[0.06] p-4 text-sm leading-relaxed text-[#f5d9a3]"
            >
              {github.error.message}
              {github.repos.length > 0
                ? " The list below is the last saved copy, so it may be missing recent changes."
                : " No cached copy is available yet."}{" "}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer noopener"
                className="underline decoration-white/30 underline-offset-4"
              >
                Browse GitHub directly
              </a>
              .
            </div>
          )}

          {github.meta?.mismatch && (
            <div
              role="status"
              className="mb-8 rounded-xl border border-white/[0.14] bg-white/[0.03] p-4 text-sm leading-relaxed text-muted-foreground"
            >
              GitHub reports {github.meta.expected} public repositories but {github.meta.count}{" "}
              were returned by the API. The list below shows exactly what the API returned.
            </div>
          )}

          {showSkeletons ? (
            <ProjectSkeletons />
          ) : visibleCards.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleCards.map((project, index) => (
                <Reveal key={project.key} delay={Math.min(index, 6) * 50} dir="up">
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.02] px-6 py-20 text-center">
              <SearchX className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
              <h2 className="mt-5 font-display text-2xl text-foreground">No projects match</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {hasFilters
                  ? "Nothing matches this combination of search, category and language. Try clearing the filters."
                  : "No projects are available right now. Refresh to ask GitHub again."}
              </p>
              {hasFilters && (
                <button type="button" onClick={clearFilters} className="btn btn-ghost mt-7">
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}