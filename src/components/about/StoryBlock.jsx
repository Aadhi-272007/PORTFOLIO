import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

const PARAGRAPHS = [
  "I study Artificial Intelligence and Machine Learning at Rajalakshmi Engineering College in Chennai, and I spend most of my time outside coursework building software: web applications, Java systems, finance tools and small AI experiments.",
  "Most of what I know came from shipping something and then fixing what broke. That is why the work lives on GitHub: it should be inspectable, not just described.",
  "What interests me most is the point where a model stops being a notebook and becomes a product people can rely on, with the interface, the data and the failure states to match.",
];

export default function StoryBlock() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="shell grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        <Reveal dir="clip" className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08]">
            <Image
              src={PROFILE.photo}
              alt={`${PROFILE.name} on campus at Rajalakshmi Engineering College`}
              className="aspect-[4/5] w-full object-cover object-[center_22%]"
              fittingType="fill"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080D]/75 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-white/60">
              Chennai, India
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="h2 text-foreground">
              The short
              <br />
              version.
            </h2>
          </Reveal>
          <div className="mt-10 space-y-6">
            {PARAGRAPHS.map((text, index) => (
              <Reveal key={text} delay={index * 80}>
                <p className="text-[1.02rem] leading-relaxed text-muted-foreground">{text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-12 border-t border-white/[0.08] pt-8">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#a9c1ff]">
              Currently
            </p>
            <p className="mt-3 text-sm leading-relaxed text-foreground">
              {PROFILE.education} · {PROFILE.institution} · expected graduation{" "}
              {PROFILE.graduation}.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}