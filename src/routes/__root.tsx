import { AnalyticsConsent } from "@/components/site/AnalyticsConsent";
import { trackEvent } from "@/lib/analytics";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import lovableCss from "../lovable.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Nav } from "@/components/site/Nav";
import { SiteFooter } from "@/components/lovable/SiteFooter";
import { NewsletterPopup } from "@/components/site/NewsletterPopup";
import { useSiteMotion } from "@/lib/motion";
import { CursorLight } from "@/components/site/CursorLight";
import { QuietHourBanner } from "@/components/site/QuietHour";
import { PortalProvider } from "@/components/site/Portal";

function NotFoundComponent() {
  useEffect(() => {
    trackEvent("page_not_found", { page_path: window.location.pathname });
  }, []);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Auradeck | For the work behind the work" },
      { name: "description", content: "Auradeck is an ecosystem for therapists: practice management, a professional community and professional development." },
      { name: "author", content: "Auradeck" },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Auradeck | For the work behind the work" },
      { property: "og:description", content: "An ecosystem for therapists. Technology. Connection. Growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
          ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: lovableCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
    // Vercel Web Analytics: cookieless page-view counting (no personal data, no consent banner needed).
    // The script only exists on Vercel; on localhost it 404s harmlessly. Page changes are tracked via history.
    scripts: [
      {
        children:
          "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};",
      },
      { src: "/_vercel/insights/script.js", defer: true },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const path = useRouterState({ select: (st) => st.location.pathname });
  useSiteMotion(path);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <PortalProvider>
        <QuietHourBanner />
        <Nav />
        <main id="main">
          <Outlet />
        </main>
        <SiteFooter />
        <NewsletterPopup />
        <AnalyticsConsent />
        <CursorLight />
      </PortalProvider>
    </QueryClientProvider>
  );
}
