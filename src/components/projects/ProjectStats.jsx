import Counter from "@/components/ui-kit/Counter";
import Reveal from "@/components/ui-kit/Reveal";

export default function ProjectStats({ stats, loading }) {
  const items = [
    { to: stats.repositories, label: "Public repositories", suffix: "" },
    { to: stats.stars, label: "Stars", suffix: "" },
    { to: stats.forks, label: "Forks", suffix: "" },
    { to: stats.languages, label: "Languages & tools", suffix: "" },
    { to: stats.recentlyUpdated, label: "Updated in 90 days", suffix: "" },
  ];

  return (
    <section aria-label="Repository statistics" className="pb-4">
      <div className="shell">
        <div className="grid grid-cols-2 gap-8 border-y border-white/[0.08] py-10 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item, index) => (
            <Reveal key={item.label} delay={index * 70}>
              <p className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-none tracking-tight text-foreground">
                {loading ? (
                  <span className="inline-block h-8 w-16 rounded skeleton" aria-hidden="true" />
                ) : (
                  <Counter to={item.to} suffix={item.suffix} />
                )}
              </p>
              <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground">
                {item.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}