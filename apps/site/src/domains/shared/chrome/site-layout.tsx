import { useLocation } from "@tanstack/react-router";
import { lazy, type ReactNode, Suspense, useEffect, useState } from "react";
import { ComponentsSidebar } from "../../../components/chrome/components-sidebar";
import { DocsSidebar } from "../../../components/chrome/docs-sidebar";
import { OPEN_SEARCH_EVENT } from "../../../components/chrome/search-opener";
import { SiteHeader } from "../../../components/chrome/site-header";
import { preloadWebRegistries } from "../../../demos/lazy";
import {
  isSlashSearchKey,
  isToggleSearchKey,
} from "../../../systems/search/shortcut";
import { T_BODY_SM } from "../systems/type-scale";

const LazySearchPalette = lazy(() =>
  import("../../../components/chrome/search-palette").then((m) => ({
    default: m.SearchPalette,
  })),
);

/**
 * Palette mount — keeps the search index out of the entry chunk.
 *
 * The palette (and through it, the whole content corpus) loads on first
 * open intent (⌘K/Ctrl+K, `/`, header/drawer button) or on idle, whichever
 * comes first. `open` renders it already open (the arming event predates
 * the mount); `ready` preloads it closed. The real palette owns all keys
 * once mounted — this wrapper only arms.
 */
function SearchPaletteMount() {
  const [mode, setMode] = useState<"open" | "ready" | null>(null);
  useEffect(() => {
    const arm = (next: "open" | "ready") =>
      setMode((prev) => (prev === "open" ? prev : next));
    const onEvent = () => arm("open");
    const onKey = (e: KeyboardEvent) => {
      if (
        isToggleSearchKey(e) ||
        isSlashSearchKey(e, e.target as HTMLElement | null)
      ) {
        e.preventDefault();
        arm("open");
      }
    };
    window.addEventListener(OPEN_SEARCH_EVENT, onEvent);
    window.addEventListener("keydown", onKey);
    // Idle preload: the entry stays lean for LCP, and the chunk usually
    // arrives before anyone presses ⌘K. Intent (above) always wins.
    let timer: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;
    if ("requestIdleCallback" in window) {
      idleId = (
        window as unknown as {
          requestIdleCallback: (cb: () => void) => number;
        }
      ).requestIdleCallback(() => arm("ready"));
    } else {
      timer = globalThis.setTimeout(() => arm("ready"), 3000);
    }
    return () => {
      window.removeEventListener(OPEN_SEARCH_EVENT, onEvent);
      window.removeEventListener("keydown", onKey);
      if (idleId !== undefined) {
        (
          window as unknown as { cancelIdleCallback: (id: number) => void }
        ).cancelIdleCallback?.(idleId);
      }
      if (timer !== undefined) globalThis.clearTimeout(timer);
    };
  }, []);
  if (mode === null) return null;
  return (
    <Suspense fallback={null}>
      <LazySearchPalette initialOpen={mode === "open"} />
    </Suspense>
  );
}

/**
 * Docs-section paths render with the three-column layout: left sidebar tree,
 * centred content, right "On this page" TOC. Foundations is part of the Docs
 * tree (not a header tab), so /foundations/* joins the sidebar prefixes.
 * /docs/getting-started is a docs section page, so it renders with the
 * sidebar tree. Anything else renders full-width.
 */
const SIDEBAR_PREFIXES = [
  "/docs",
  "/components",
  "/core",
  "/foundations",
  "/primitives",
  "/styles",
  "/reference",
];

/**
 * SiteLayout — the app shell.
 *
 * Uses the DOCUMENT scroll model: the page grows naturally under the
 * viewport, `main` does not own a scroll container, and the browser's own
 * scrollbar, find, scroll-restoration and full-page capture all behave like
 * an ordinary document (the review's finding: an inner scroll container
 * breaks all four). The chrome is pinned with CSS sticky: header at top,
 * sidebar and TOC rails as sticky self-scrolling columns; `main` grows.
 *
 * Workbench routes opt OUT via `fullHeight`/`fullScreen`: the shell returns
 * to a pinned `h-dvh` layout, `main` gets `h-full overflow-hidden` and the
 * panes own their internal scrolling. `fullScreen` also omits the header so
 * the app owns the whole screen.
 */
export function SiteLayout({
  children,
  fullHeight = false,
  fullScreen = false,
}: {
  children: ReactNode;
  fullHeight?: boolean;
  fullScreen?: boolean;
}) {
  const { pathname } = useLocation();
  const isFullHeight = fullHeight || fullScreen;
  const withSidebar =
    !fullScreen &&
    SIDEBAR_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    );
  const isComponents =
    !fullScreen &&
    (pathname.startsWith("/components") || pathname.startsWith("/core"));

  useEffect(() => {
    if (!isComponents || typeof window === "undefined") return;
    if ("requestIdleCallback" in window) {
      const id = (
        window as unknown as {
          requestIdleCallback: (cb: () => void) => number;
        }
      ).requestIdleCallback(() => preloadWebRegistries());
      return () => {
        (
          window as unknown as { cancelIdleCallback?: (id: number) => void }
        ).cancelIdleCallback?.(id);
      };
    }
    const timer = globalThis.setTimeout(() => preloadWebRegistries(), 150);
    return () => globalThis.clearTimeout(timer);
  }, [isComponents]);

  return (
    <>
      <a
        href="#main"
        className={`sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-(--sys-shape-corner-full) focus:bg-(--sys-color-primary) focus:px-4 focus:py-2 ${T_BODY_SM} focus:text-(--sys-color-on-primary) focus:no-underline`}
      >
        Skip to content
      </a>
      {/* data-chrome marks the regions the search palette makes inert while
          it is open. The palette itself renders outside them (below), so
          insetting the page never traps the dialog it is trying to show. */}
      <div
        className={`site-shell flex bg-(--sys-color-surface-container-low) flex-col ${isFullHeight ? "h-dvh" : "min-h-dvh"}`}
        data-chrome="content"
      >
        <div className="flex min-w-0 flex-1 flex-col">
          {!fullScreen ? (
            <div
              className={`site-chrome shrink-0 ${isFullHeight ? "" : "sticky top-0 z-30"}`}
            >
              <SiteHeader />
            </div>
          ) : null}

          {/* Body row — items-start so the sticky rails can pin instead of
            stretching; min-h-0 only matters in the pinned full-height mode. */}
          <div
            className={`site-body flex ${isFullHeight ? "min-h-0 flex-1" : "items-start"}`}
          >
            {/* Left sidebar — sticky M3 Navigation Drawer container, viewport-height, its own scroll. */}
            {withSidebar ? (
              <aside
                className={`site-sidebar hidden w-64 shrink-0 overflow-hidden lg:block ${
                  isFullHeight
                    ? "overflow-hidden"
                    : "sticky top-[calc(var(--site-header-h)+48px)] max-h-[calc(100dvh-var(--site-header-h)-64px)] overflow-y-auto"
                }`}
              >
                <div
                  className={
                    isFullHeight ? "h-full overflow-y-auto p-3" : "p-3"
                  }
                >
                  {isComponents ? <ComponentsSidebar /> : <DocsSidebar />}
                </div>
              </aside>
            ) : null}

            {/* Main — grows naturally (document scroll); pinned + hidden
                overflow in the full-height workbench mode. */}
            <main
              id="main"
              className={`site-main flex min-w-0 flex-1 flex-col ${isFullHeight ? "h-full overflow-hidden" : ""} ${withSidebar ? "site-main-docs" : ""}`}
              tabIndex={-1}
            >
              {children}
            </main>
          </div>
        </div>
      </div>
      {/* SearchPalette is outside the shell — it is a modal overlay. */}
      <SearchPaletteMount />
    </>
  );
}
