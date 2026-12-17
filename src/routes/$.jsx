import { createFileRoute, redirect } from "@tanstack/react-router";
import { NotFound } from "@/components/NotFound";

/**
 * Catch-all. Its only job is the legacy `/projects.html` address, which
 * forwards to the real Projects page; everything else is a 404 page.
 */
export const Route = createFileRoute("/$")({
  beforeLoad: ({ location }) => {
    if (location.pathname.replace(/\/+$/, "") === "/projects.html") {
      throw redirect({ to: "/projects", replace: true });
    }
  },
  component: NotFound,
});