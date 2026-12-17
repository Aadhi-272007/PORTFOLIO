import { Brain, Code2, Landmark, LayoutDashboard, Workflow, Wrench } from "lucide-react";
import Reveal from "@/components/ui-kit/Reveal";
import SectionHeading from "@/components/ui-kit/SectionHeading";

const CAPABILITIES = [
  {
    Icon: Code2,
    title: "Web application development",
    body: "Product interfaces and the APIs behind them, built to be handed over rather than held together.",
    points: ["React interfaces", "Node and REST APIs", "Authentication and roles", "Responsive layouts"],
  },
  {
    Icon: Brain,
    title: "AI-powered application development",
    body: "Bringing models into real products: data preparation, inference, and interfaces that communicate uncertainty.",
    points: ["Model integration", "Data pipelines", "Evaluation of outputs", "Practical guardrails"],
  },
  {
    Icon: Wrench,
    title: "Software prototyping",
    body: "The fastest honest answer to whether an idea works, built as something you can click and test.",
    points: ["Rapid first versions", "Feasibility checks", "Clickable flows", "Iteration from feedback"],
  },
  {
    Icon: Workflow,
    title: "Business automation",
    body: "Removing repeated manual work with scripts and small internal tools that stay out of the way.",
    points: ["Task automation", "Data processing", "Report generation", "Integrations between tools"],
  },
  {
    Icon: LayoutDashboard,
    title: "Dashboard and management systems",
    body: "Records, permissions and reporting: the unglamorous software that organisations actually run on.",
    points: ["CRUD applications", "Role-based access", "Search and filtering", "Exports and reporting"],
  },
  {
    Icon: Landmark,
    title: "Financial technology applications",
    body: "Money flows and transaction logic where correctness, validation and auditability come first.",
    points: ["Transaction handling", "Payment workflows", "Ledger-style records", "Reconciliation views"],
  },
];

export default function ServiceExplorer() {
  return (
    <section className="py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Areas of practice"
            title="Six things I build, and what each one includes."
            description="Open a capability to see the parts of it I have worked with. No invented case studies attached."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {CAPABILITIES.map(({ Icon, title, body, points }, index) => (
            <Reveal
              key={title}
              delay={index * 70}
              className="card-lift group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.1] text-[#a9c1ff] transition-colors duration-500 group-hover:border-[#3D7BFF]/60 group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-lg leading-snug text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
              <ul className="mt-5 space-y-1.5 border-t border-white/[0.07] pt-4">
                {points.map((point) => (
                  <li
                    key={point}
                    className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-foreground/60"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}