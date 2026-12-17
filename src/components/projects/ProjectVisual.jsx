import { Brain, Code2, Landmark, Workflow, Database, Smartphone } from "lucide-react";

const ICONS = { ai: Brain, web: Code2, fintech: Landmark, automation: Workflow, data: Database, mobile: Smartphone };

/**
 * Abstract technology visual used when a project has no real preview image.
 * Never pretends to be an application screenshot.
 */
export default function ProjectVisual({ category = "other", title = "" }) {
  const Icon = ICONS[category] || Code2;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b0d14]">
      <div
        className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(to_right,rgba(245,244,248,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,244,248,0.16)_1px,transparent_1px)] [background-size:38px_38px]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#3D7BFF]/25 blur-[70px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-[#8B6CFF]/25 blur-[70px]"
        aria-hidden="true"
      />
      <div className="relative flex h-full flex-col justify-between p-6">
        <Icon className="h-6 w-6 text-[#a9c1ff]" aria-hidden="true" />
        <div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-white/40">
            Repository
          </p>
          <p className="mt-2 line-clamp-2 font-display text-lg leading-tight text-white/85">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}