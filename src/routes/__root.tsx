import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { ThemeProvider } from "@/lib/theme";
import { I18nProvider } from "@/lib/i18n";
import { ScrollReveal } from "@/components/scroll-reveal";
import { siteConfig } from "@/config/site";

const themeInitScript = `(function(){try{var t=localStorage.getItem('archivio-theme')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

function NotFoundComponent() {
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

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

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
  head: ({ matches }) => {
    // Absolute URL of the page being rendered, for og:url and the canonical link.
    const path = matches[matches.length - 1]?.pathname ?? "/";
    const pageUrl = `${siteConfig.siteUrl}${path === "/" ? "/" : path.replace(/\/$/, "")}`;
    const ogAlt = `${siteConfig.name}: handcrafted plugins for ${siteConfig.product.name}`;
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: `${siteConfig.name} — Plugin Gallery` },
        {
          name: "description",
          content: `Estensioni artigianali open-source per ${siteConfig.product.name}.`,
        },
        { name: "author", content: siteConfig.githubUser },
        { name: "theme-color", content: "#295EE3" },
        { property: "og:title", content: `${siteConfig.name} — Plugin Gallery` },
        { name: "twitter:title", content: `${siteConfig.name} — Plugin Gallery` },
        {
          property: "og:description",
          content: `Estensioni artigianali open-source per ${siteConfig.product.name}.`,
        },
        {
          name: "twitter:description",
          content: `Estensioni artigianali open-source per ${siteConfig.product.name}.`,
        },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: siteConfig.name },
        { property: "og:locale", content: "en_US" },
        { property: "og:url", content: pageUrl },
        { property: "og:image", content: siteConfig.ogImage },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: ogAlt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: siteConfig.ogImage },
        { name: "twitter:image:alt", content: ogAlt },
      ],
      links: [
        { rel: "canonical", href: pageUrl },
        { rel: "stylesheet", href: appCss },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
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

  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <ThemeProvider>
          <ScrollReveal />
          <Outlet />
        </ThemeProvider>
      </I18nProvider>
    </QueryClientProvider>
  );
}
