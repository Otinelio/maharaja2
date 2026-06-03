import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { CartDrawer } from "../components/CartDrawer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-deep px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-gold">404</h1>
        <p className="mt-4 text-champagne/70 font-serif-elegant italic text-lg">Cette page n'existe pas dans notre palais.</p>
        <Link to="/" className="btn-gold mt-6">Retour à l'accueil</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-deep px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl text-gold tracking-widest">UNE ERREUR EST SURVENUE</h1>
        <p className="mt-3 text-champagne/70 text-sm">{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="btn-gold mt-6">Réessayer</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MAHARAJA Lomé — Lounge & Fine Dining" },
      { name: "description", content: "MAHARAJA — Restaurant indien gastronomique et lounge à Lomé. Voyagez par vos papilles." },
      { property: "og:title", content: "MAHARAJA Lomé — Lounge & Fine Dining" },
      { property: "og:description", content: "MAHARAJA — Restaurant indien gastronomique et lounge à Lomé. Voyagez par vos papilles." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "MAHARAJA Lomé — Lounge & Fine Dining" },
      { name: "twitter:description", content: "MAHARAJA — Restaurant indien gastronomique et lounge à Lomé. Voyagez par vos papilles." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6092cd9c-37c0-4edd-a8b5-fc08b2d0822c/id-preview-2fad40eb--1b6d44bb-eb50-4e4b-b987-55cb0e41b59c.lovable.app-1780432186378.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6092cd9c-37c0-4edd-a8b5-fc08b2d0822c/id-preview-2fad40eb--1b6d44bb-eb50-4e4b-b987-55cb0e41b59c.lovable.app-1780432186378.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Cinzel:wght@400;500;600;700;800&family=Lato:wght@300;400;700;900&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isStandalone = pathname.startsWith("/table") || pathname.startsWith("/reception") || pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      {!isStandalone && <Navbar />}
      <Outlet />
      {!isStandalone && <Footer />}
      {!isStandalone && <CartDrawer />}
    </QueryClientProvider>
  );
}
