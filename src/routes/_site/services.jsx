import { createFileRoute } from "@tanstack/react-router";
import ServicesHero from "@/components/services/ServicesHero";
import ServiceExplorer from "@/components/services/ServiceExplorer";
import ProcessFlow from "@/components/services/ProcessFlow";
import Capabilities from "@/components/services/Capabilities";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/services")({
  head: () => ({
    meta: [
      { title: "Services & capabilities | Tharun Aadhithya" },
      {
        name: "description",
        content:
          "Web application development, AI-powered applications, prototyping, automation, dashboards and fintech software: the areas Tharun Aadhithya builds in.",
      },
      { property: "og:title", content: "Services & capabilities | Tharun Aadhithya" },
      {
        property: "og:description",
        content: "Capabilities, not promises: what I build and what each area includes.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceExplorer />
      <ProcessFlow />
      <Capabilities />
      <CtaBand
        eyebrow="Collaborate"
        title="Need something built"
        highlight="properly?"
        description="Tell me about the problem and I will tell you honestly whether I am the right person for it."
        primaryLabel="Start a conversation"
      />
    </>
  );
}