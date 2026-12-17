import { Link } from "@tanstack/react-router";
import { ArrowUp, Github, Linkedin } from "lucide-react";
import Logo from "@/components/site/Logo";
import { useAuth } from "@/lib/AuthContext";
import { NAV, PROFILE } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#0a0b11]">
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[#3D7BFF]/[0.08] blur-[120px]"
        aria-hidden="true"
      />
      <div className="shell relative py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {PROFILE.positioning}. Building practical software products and
              intelligent applications.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.12] text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3D7BFF]/60 hover:text-foreground"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.12] text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3D7BFF]/60 hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="space-y-3">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-5">Elsewhere</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors duration-300 hover:text-foreground"
                >
                  github.com/{PROFILE.handle}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors duration-300 hover:text-foreground"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition-colors duration-300 hover:text-foreground"
                >
                  Contact
                </Link>
              </li>
              {isAdmin && (
                <>
                  <li>
                    <Link
                      to="/admin/projects"
                      className="transition-colors duration-300 hover:text-foreground"
                    >
                      Manage projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/admin/inbox"
                      className="transition-colors duration-300 hover:text-foreground"
                    >
                      Inbox
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-7 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground/70">
            © {year} {PROFILE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground/70">
              {PROFILE.location}
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              Back to top
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}