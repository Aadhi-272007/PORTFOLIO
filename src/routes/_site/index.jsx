import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import SelectedWork from "@/components/home/SelectedWork";
import FocusAreas from "@/components/home/FocusAreas";
import HowIWork from "@/components/home/HowIWork";
import AboutStrip from "@/components/home/AboutStrip";
import CtaBand from "@/components/site/CtaBand";
import { useGitHubRepos } from "@/hooks/useGitHubRepos";
import { useManualProjects } from "@/hooks/useManualProjects";
import { PROFILE } from "@/lib/site";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Tharun Aadhithya S A — Building Intelligent Products" },
      {
        name: "description",
        content:
          "AI & Machine Learning student and software developer building intelligent applications, practical software products and technology-driven solutions.",
      },
      { property: "og:title", content: "Tharun Aadhithya S A — Building Intelligent Products" },
      {
        property: "og:description",
        content: PROFILE.intro,
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const github = useGitHubRepos();
  const manual = useManualProjects();

  return (
    <>
      <Hero />
      <TechMarquee />
      <SelectedWork
        repos={github.repos}
        manual={manual.projects}
        meta={github.meta}
        loading={github.loading}
        error={github.error}
        onRefresh={github.refresh}
      />
      <FocusAreas />
      <HowIWork />
      <AboutStrip />
      <CtaBand
        eyebrow="Let's build"
        title="Have an idea worth"
        highlight="engineering?"
        description="Tell me what you are working on. I reply to every serious message."
      />
    </>
  );
}