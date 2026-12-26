import {
  createRootRoute,
  HeadContent,
  Link,
  Scripts,
} from "@tanstack/react-router";

import { PortalHost } from "@xoroh/axis";
import "@fontsource-variable/inter/index.css";
import { Kicker } from "../components/chrome/kicker";
import { SiteLayout } from "../domains/shared/chrome/site-layout";
import { pageMeta, SITE_DESCRIPTION } from "../domains/shared/systems/seo";
import {
  T_BODY,
  T_LABEL_LG,
  T_PAGE,
} from "../domains/shared/systems/type-scale";
import { FOCUS_RING } from "../domains/shared/systems/ui";
import appCss from "../styles.css?url";

/**
 * First-paint theme init — the P0 flash fix.
 *
 * `useKernTheme` (packages/kern web-theme.ts) resolves the mode client-side
 * in an effect, so a dark/system-dark visitor's first paint is light until
 * React hydrates and the effect applies `.dark`. This inline blocking script
 * runs before first paint and applies the same decision the hook will reach:
 * the persisted `kern-tokens-mode` preference, else the OS setting — the
 * same `dark` class toggle `applyKernTheme` performs, plus `color-scheme`
 * so native controls (selects, checkboxes) paint their dark face too.
 *
 * It renders as a literal tag in the document shell (RootDocument below),
 * NOT through TanStack `head()` scripts: a `scripts` entry on the root
 * route perturbs the router's global match inference (an unrelated
 * $component beforeLoad then fails typecheck demanding a `never` return),
 * and shell placement is the honest semantics anyway — the init runs once
 * per document load, covering every mode-branched render (all pages, the
 * 404) while client-side navigations keep the already-resolved class.
 */
const THEME_INIT = `(function(){try{var s=localStorage.getItem("kern-tokens-mode");var m=s==="light"||s==="dark"?s:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var r=document.documentElement;r.classList.toggle("dark",m==="dark");r.style.colorScheme=m;r.dataset.kernTheme=r.dataset.kernTheme||"material-3";r.dataset.kernContrast=r.dataset.kernContrast||"standard";r.dataset.kernMotion=r.dataset.kernMotion||"standard";r.dataset.os=/mac|iphone|ipad|ipod/i.test(navigator.platform||navigator.userAgent||"")?"mac":"other";}catch(e){}})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      ...pageMeta("Kern by Xoroh", SITE_DESCRIPTION),
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Inter variable font CSS (imported above, plus the
      // @xoroh/kern-tokens theme chain) owns font delivery with
      // unicode-range subsets — no manual preload: importing the woff2
      // through the bundler (`?url`) breaks TanStack Start SSR
      // (runner tries to load the binary as a server module -> 500).
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
    ],
  }),
  shellComponent: RootDocument,
  // Without this the not-found path renders an empty document shell with a 200.
  notFoundComponent: NotFound,
});

function NotFound() {
  // The 404 keeps full site chrome (header tabs, footer, ⌘K) — a bare
  // chromeless page strands the reader with no way sideways. It renders
  // full-width: it is not a docs section, so no sidebar tree.
  return (
    <SiteLayout>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-(--sys-color-surface-container) p-8 text-center">
        <Kicker>404</Kicker>
        <h1 className={`m-0 ${T_PAGE} text-(--sys-color-on-surface)`}>
          No such page
        </h1>
        <p
          className={`m-0 max-w-[32rem] ${T_BODY} text-(--sys-color-on-surface-variant)`}
        >
          The component index is generated from the packages, so a page here
          means the export exists. This one does not.
        </p>
        <Link
          to="/components"
          className={`inline-flex min-h-12 items-center justify-center rounded-(--sys-shape-corner-full) bg-(--sys-color-primary) px-4 ${T_LABEL_LG} text-(--sys-color-on-primary) no-underline ${FOCUS_RING}`}
        >
          Browse components
        </Link>
      </div>
    </SiteLayout>
  );
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-kern-theme="material-3"
      data-kern-contrast="standard"
      data-kern-motion="standard"
      suppressHydrationWarning
    >
      <head>
        <HeadContent />
        {/* Blocking, before paint and before the bundle: see THEME_INIT. */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: THEME_INIT is a static inline constant, never user input
          dangerouslySetInnerHTML={{ __html: THEME_INIT }}
        />
      </head>
      <body>
        {/* ONE portal host for the whole site (Axis #73): native previews
            (react-native-web) that open Axis compound overlays paint through
            this host — with no mounted host their portals render nothing.
            Web components use Base UI portals into document.body and are
            unaffected. */}
        <PortalHost>{children}</PortalHost>

        <Scripts />
      </body>
    </html>
  );
}
