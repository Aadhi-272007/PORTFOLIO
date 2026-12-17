import { useEffect, useRef, useState } from "react";

/**
 * Scroll-triggered reveal. dir: "up" | "left" | "right" | "clip" | "none".
 * Falls back to visible when IntersectionObserver is unavailable.
 */
export default function Reveal({
  children,
  delay = 0,
  dir = "up",
  as: Tag = "div",
  className = "",
  ...rest
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    let fallbackTimer;
    const reveal = () => {
      setShown(true);
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) reveal();
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    fallbackTimer = window.setTimeout(reveal, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      data-dir={dir}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}