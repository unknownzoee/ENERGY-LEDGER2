
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";

import { reportLovableError } from "../lib/lovable-error-reporting";

import { AuthProvider } from "@/lib/auth/AuthProvider";
import { LedgerProvider } from "@/lib/ledger/store";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

// =====================================================
// 1. ROOT COMPONENT DIAGNOSTICS
// =====================================================

const rootComponentChecks = [
  {
    name: "QueryClientProvider",
    available: QueryClientProvider !== undefined,
  },
  {
    name: "Outlet",
    available: Outlet !== undefined,
  },
  {
    name: "Link",
    available: Link !== undefined,
  },
  {
    name: "HeadContent",
    available: HeadContent !== undefined,
  },
  {
    name: "Scripts",
    available: Scripts !== undefined,
  },
  {
    name: "AuthProvider",
    available: AuthProvider !== undefined,
  },
  {
    name: "LedgerProvider",
    available: LedgerProvider !== undefined,
  },
  {
    name: "Toaster",
    available: Toaster !== undefined,
  },
  {
    name: "TooltipProvider",
    available: TooltipProvider !== undefined,
  },
];

console.log("ENERGY LEDGER - COMPONENT DIAGNOSTICS");
console.table(rootComponentChecks);

// =====================================================
// 2. NOT FOUND COMPONENT
// =====================================================

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">
          404
        </h1>

        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          The page you are looking for does not exist or has been moved.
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

// =====================================================
// 3. ERROR COMPONENT
// =====================================================

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  useEffect(() => {
    const errorMessage =
      error instanceof Error ? error.message : String(error);

    console.error("ENERGY LEDGER - ROOT ERROR");
    console.error("Error message:", errorMessage);
    console.error("Full error:", error);

    reportLovableError(error, {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page did not load
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Please try again or return to the homepage.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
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

// =====================================================
// 4. ROOT ROUTE CONFIGURATION
// =====================================================

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Energy Ledger",
      },
      {
        name: "description",
        content:
          "Pencatatan dan verifikasi konsumsi listrik dengan simulasi blockchain.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:site",
        content: "@Lovable",
      },
    ],

    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        type: "image/x-icon",
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Sora:wght@400;500;600;700&display=swap",
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// =====================================================
// 5. ROOT SHELL
// =====================================================

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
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

// =====================================================
// 6. ROOT COMPONENT
// =====================================================

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    console.log("ENERGY LEDGER ROOT INITIALIZED");
    console.log("QueryClient:", queryClient);
    console.log("AuthProvider:", typeof AuthProvider);
    console.log("LedgerProvider:", typeof LedgerProvider);
    console.log("TooltipProvider:", typeof TooltipProvider);
    console.log("Toaster:", typeof Toaster);
  }, [queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LedgerProvider>
          <TooltipProvider delayDuration={200}>
            <Outlet />

            <Toaster
              richColors
              position="top-right"
            />
          </TooltipProvider>
        </LedgerProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
