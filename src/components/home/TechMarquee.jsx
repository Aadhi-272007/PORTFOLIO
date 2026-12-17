import { STACK } from "@/lib/site";

export default function TechMarquee() {
  const items = [...STACK, ...STACK];

  return (
    <section aria-label="Technologies I work with" className="relative border-y border-white/[0.06] py-8">
      <div className="marquee-mask overflow-hidden">
        <ul className="marquee-track flex w-max items-center gap-10">
          {items.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex items-center gap-10 font-heading text-[0.72rem] font-medium uppercase tracking-[0.24em] text-muted-foreground/70"
            >
              <span className="whitespace-nowrap">{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#3D7BFF]/60" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}