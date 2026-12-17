import Reveal from "@/components/ui-kit/Reveal";
import SectionHeading from "@/components/ui-kit/SectionHeading";

const GROUPS = [
  {
    label: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML & CSS"],
  },
  {
    label: "AI & data",
    items: ["TensorFlow", "PyTorch", "scikit-learn", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    label: "Web & backend",
    items: ["React", "Node.js", "Express", "REST APIs", "JWT auth", "Tailwind"],
  },
  {
    label: "Data & tools",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Git", "GitHub", "Linux"],
  },
];

export default function Capabilities() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#8B6CFF]/[0.07] blur-[130px]"
        aria-hidden="true"
      />
      <div className="shell relative">
        <Reveal>
          <SectionHeading
            eyebrow="Toolkit"
            title="What I work with."
            description="The languages, frameworks and tools that appear in my actual projects, not a wish list."
          />
        </Reveal>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((group, index) => (
            <Reveal key={group.label} delay={index * 80}>
              <p className="eyebrow mb-5 text-[#a9c1ff]/90">{group.label}</p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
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