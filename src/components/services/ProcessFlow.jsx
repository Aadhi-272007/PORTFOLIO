import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui-kit/SectionHeading";

const STEPS = [
  { title: "Understand", body: "Read the problem, the users and the constraints before choosing a stack." },
  { title: "Prototype", body: "Build the smallest version that answers the open question." },
  { title: "Build", body: "Turn the prototype into something structured, documented and maintainable." },
  { title: "Test", body: "Check the behaviour that matters, including what happens when data is wrong." },
  { title: "Ship", body: "Deploy it, watch it, and keep improving with what the real usage says." },
];

export default function ProcessFlow() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof window === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#0a0b11] py-24 sm:py-32">
      <div className="shell relative">
        <SectionHeading
          eyebrow="Approach"
          title="How a project moves."
          description="The same sequence on everything I build, whether it is a coursework system or a side project."
        />

        <div ref={ref} className="relative mt-20">
          <div
            className="absolute left-0 top-[22px] hidden h-px w-full origin-left bg-gradient-to-r from-[#3D7BFF] via-[#8B6CFF] to-transparent transition-transform duration-[1800ms] ease-out lg:block"
            style={{ transform: active ? "scaleX(1)" : "scaleX(0)" }}
            aria-hidden="true"
          />
          <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                style={{ transitionDelay: `${index * 130}ms` }}
                className={`relative transition-all duration-700 ease-out ${
                  active ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#0a0b11] font-mono text-[0.62rem] tracking-[0.1em] text-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-lg text-foreground">{step.title}</h3>
                <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}