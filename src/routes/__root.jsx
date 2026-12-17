
import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import appCss from "@/index.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#07080D" },
      { title: "Tharun Aadhithya S A — AI & ML Student, Software Developer" },
      {
        name: "description",
        content:
          "Portfolio of Tharun Aadhithya S A, an AI & Machine Learning student and software developer building intelligent applications and practical software products.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Tharun Aadhithya S A" },
      { property: "og:title", content: "Tharun Aadhithya S A — AI & ML Student, Software Developer" },
      {
        property: "og:description",
        content:
          "Building intelligent products. Engineering real solutions. Projects, capabilities and GitHub work from Tharun Aadhithya S A.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:image",
        content:
          "https://db.app/api/apps/6b23e93450b74212e47178ee/files/mp/public/6b23e93450b74212e47178ee/234e2961b3e2af4dae8162e93abfb888_tharun-portrait.png",
      },
      {
        property: "og:image:alt",
        content: "Tharun Aadhithya S A, AI and Machine Learning student and software developer",
      },
      {
        name: "twitter:image",
        content:
          "https://db.app/api/apps/6b23e93450b74212e47178ee/files/mp/public/6b23e93450b74212e47178ee/234e2961b3e2af4dae8162e93abfb888_tharun-portrait.png",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <Toaster />
    </AuthProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Scripts />
      </body>
    </html>
  );
}