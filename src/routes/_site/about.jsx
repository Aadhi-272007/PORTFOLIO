import { createFileRoute } from "@tanstack/react-router";
import AboutHero from "@/components/about/AboutHero";
import StoryBlock from "@/components/about/StoryBlock";
import MissionValues from "@/components/about/MissionValues";
import QuickFacts from "@/components/about/QuickFacts";
import GitHubCallout from "@/components/about/GitHubCallout";
import CtaBand from "@/components/site/CtaBand";
import { PROFILE } from "@/lib/site";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About | Tharun Aadhithya S A" },
      {
        name: "description",
        content:
          "AI & Machine Learning student at Rajalakshmi Engineering College, Chennai, building practical software products and intelligent applications.",
      },
      { property: "og:title", content: "About | Tharun Aadhithya S A" },
      {
        property: "og:description",
        content: `${PROFILE.education} · ${PROFILE.institution}`,
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <AboutHero />
      <StoryBlock />
      <MissionValues />
      <QuickFacts />
      <GitHubCallout />
      <CtaBand
        eyebrow="Say hello"
        title="Have a problem worth"
        highlight="solving?"
        description="I'm always interested in a good conversation about software, AI or an idea you cannot stop thinking about."
      />
    </>
  );
}