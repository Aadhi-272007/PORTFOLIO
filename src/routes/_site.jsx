import { useEffect } from "react";
import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import CustomCursor from "@/components/ui-kit/CustomCursor";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-background">
      <CustomCursor />
      <Header />
      <main key={pathname} id="main" className="page-shell">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}