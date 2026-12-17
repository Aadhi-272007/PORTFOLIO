import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Github, Menu, X } from "lucide-react";
import Logo from "@/components/site/Logo";
import { NAV, PROFILE } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-white/[0.07] bg-[#07080D]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-active={isActive(item.to) ? "true" : "false"}
              aria-current={isActive(item.to) ? "page" : undefined}
              className="nav-link font-heading text-[0.7rem] font-medium uppercase tracking-[0.18em] text-foreground/70 transition-colors duration-300 hover:text-foreground data-[active=true]:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.12] text-muted-foreground transition-all duration-400 hover:-translate-y-0.5 hover:border-[#3D7BFF]/60 hover:text-foreground"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link to="/contact" className="btn btn-solid !min-h-[42px] !px-6 !text-[0.66rem]">
            Get in touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.12] text-foreground transition-colors duration-300 hover:border-white/30 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`overflow-hidden border-t border-white/[0.07] bg-[#07080D]/97 backdrop-blur-xl transition-[max-height,opacity] duration-500 ease-out ${
            open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav aria-label="Mobile" className="shell flex flex-col gap-1 py-6">
            {NAV.map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.to) ? "page" : undefined}
                style={{ transitionDelay: `${index * 40}ms` }}
                className={`border-b border-white/[0.06] py-4 font-display text-2xl tracking-tight transition-colors duration-300 ${
                  isActive(item.to) ? "text-foreground" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-ghost flex-1 !min-h-[46px]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-ghost flex-1 !min-h-[46px]"
              >
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}