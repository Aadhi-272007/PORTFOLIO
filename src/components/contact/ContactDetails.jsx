import { Clock, Github, Linkedin, MapPin, Send } from "lucide-react";
import Reveal from "@/components/ui-kit/Reveal";
import { PROFILE } from "@/lib/site";

const CHANNELS = [
  {
    Icon: Github,
    label: "GitHub",
    value: `github.com/${PROFILE.handle}`,
    href: PROFILE.github,
  },
  {
    Icon: Linkedin,
    label: "LinkedIn",
    value: "Tharun Aadhithya S A",
    href: PROFILE.linkedin,
  },
  {
    Icon: MapPin,
    label: "Based in",
    value: PROFILE.location,
  },
  {
    Icon: Clock,
    label: "Response time",
    value: "Usually within a few days",
  },
];

export default function ContactDetails() {
  return (
    <div>
      <Reveal>
        <h2 className="h3 text-foreground">Where to find me</h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          GitHub is where the work lives, LinkedIn is where the professional version of me
          lives. The form is the fastest way to reach me from this site.
        </p>
      </Reveal>

      <div className="mt-10 space-y-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.05]">
        {CHANNELS.map(({ Icon, label, value, href }, index) => (
          <Reveal
            key={label}
            delay={index * 70}
            className="group flex items-start gap-4 bg-[#0b0c12] p-6 transition-colors duration-500 hover:bg-[#101220]"
          >
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-[#a9c1ff] transition-colors duration-500 group-hover:border-[#3D7BFF]/60 group-hover:text-white">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
                {label}
              </p>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1.5 inline-block text-sm text-foreground transition-colors duration-300 hover:text-[#a9c1ff]"
                >
                  {value}
                </a>
              ) : (
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">{value}</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200} className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
        <p className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
          <Send className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#a9c1ff]" aria-hidden="true" />
          Messages sent through the form are saved to this site&apos;s inbox, which I read
          myself. There is no public email address listed here, so the form or LinkedIn are
          the reliable routes.
        </p>
      </Reveal>
    </div>
  );
}