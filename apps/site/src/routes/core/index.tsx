/**
 * /core — the Core tier index (D1003/D1004).
 *
 * Pure M3 primitives only: each card links to its family page at
 * `/core/<slug>`. Composite families and grouped component families (such
 * as Buttons at `/components/buttons`) live under `/components`; blocks at
 * `/blocks`.
 */
import { createFileRoute } from "@tanstack/react-router";
import {
  ComponentGallery,
  type GalleryPlatform,
  PlatformSwitcher,
  TierTabs,
} from "../../components/docs/component-gallery";
import { PageCard } from "../../domains/shared/chrome/page-card";
import { SiteLayout } from "../../domains/shared/chrome/site-layout";
import { routeHead } from "../../domains/shared/systems/seo";
import { T_BODY, T_PAGE } from "../../domains/shared/systems/type-scale";
import { INK, INK_SOFT } from "../../domains/shared/systems/ui";

export const Route = createFileRoute("/core/")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { platform?: GalleryPlatform } => ({
    platform:
      search.platform === "web" || search.platform === "mobile"
        ? search.platform
        : undefined,
  }),
  head: () =>
    routeHead(
      "Core",
      "The M3 primitives — fields, dialogs, navigation and the rest. Component families live under Components, complete pages under Blocks.",
    ),
  component: CoreIndex,
});

function CoreIndex() {
  const { platform } = Route.useSearch();
  return (
    <SiteLayout>
      <PageCard width="wide" gap={12}>
        <header className="flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <h1 className={`m-0 ${T_PAGE} ${INK}`}>Core</h1>
            <p className={`m-0 max-w-[62ch] ${T_BODY} ${INK_SOFT}`}>
              The M3 primitives — everything here is built directly from tokens
              and foundations, composing nothing. Component families and
              composites live under Components; complete, copy-ready pages live
              under Blocks.
            </p>
          </div>
          <TierTabs active="core" />
          <PlatformSwitcher platform={platform} base="/core" />
        </header>
        <ComponentGallery platform={platform} tier="core" />
      </PageCard>
    </SiteLayout>
  );
}
