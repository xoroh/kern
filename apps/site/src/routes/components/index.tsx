/**
 * /components — the Components tier index (D1003/D1004).
 *
 * Registry-driven (Q5.7/Q7.5): the cards come from the content registry and
 * the generated manifest, grouped by the M3 purpose each family serves, plus
 * top-level Component Family hubs (such as `/components/buttons`).
 */
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ComponentGallery,
  GalleryLede,
  type GalleryPlatform,
  PlatformSwitcher,
  TierTabs,
} from "../../components/docs/component-gallery";
import { PageCard } from "../../domains/shared/chrome/page-card";
import { SiteLayout } from "../../domains/shared/chrome/site-layout";
import { routeHead } from "../../domains/shared/systems/seo";
import {
  T_BODY_SM,
  T_KICKER,
  T_LABEL,
  T_LABEL_LG,
  T_PAGE,
} from "../../domains/shared/systems/type-scale";
import {
  CARD,
  FOCUS_RING,
  INK,
  INK_SOFT,
  TRANSITION,
} from "../../domains/shared/systems/ui";
import { COMPONENT_FAMILIES } from "../../systems/component-families";

export const Route = createFileRoute("/components/")({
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
      "Components",
      "Component families and composite components built from the M3 system — one page per family.",
    ),
  component: ComponentsGallery,
});

function ComponentsGallery() {
  const { platform } = Route.useSearch();
  return (
    <SiteLayout>
      <PageCard width="wide" gap={12}>
        <header className="flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <h1 className={`m-0 ${T_PAGE} ${INK}`}>Components</h1>
            <GalleryLede />
          </div>
          <TierTabs active="components" />
          <PlatformSwitcher platform={platform} />
        </header>

        <section
          aria-label="Component families"
          className="flex flex-col gap-4"
        >
          {COMPONENT_FAMILIES.map((family) => (
            <div
              key={family.id}
              className={`${CARD} flex flex-col justify-between gap-4 p-6`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span
                    className={`uppercase text-(--sys-color-primary) ${T_KICKER}`}
                  >
                    Component Family · {family.systemId.toUpperCase()}
                  </span>
                  <Link
                    to={family.href}
                    className={`${T_LABEL_LG} ${INK} no-underline hover:underline ${FOCUS_RING}`}
                  >
                    {family.title} Family ({family.members.length} components) →
                  </Link>
                  <p className={`m-0 max-w-[70ch] ${T_BODY_SM} ${INK_SOFT}`}>
                    {family.oneLiner}
                  </p>
                </div>
                <Link
                  to={family.href}
                  className={`rounded-full bg-(--sys-color-secondary-container) px-4 py-2 ${T_LABEL} text-(--sys-color-on-secondary-container) no-underline ${TRANSITION} ${FOCUS_RING}`}
                >
                  Open {family.title} Family
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {family.members.map((member) => (
                  <Link
                    key={member.slug}
                    to="/components/buttons/$component"
                    params={{ component: member.slug }}
                    className={`rounded-full bg-(--sys-color-surface) px-3 py-1 font-mono ${T_LABEL} ${INK} no-underline hover:bg-(--sys-color-secondary-container) hover:text-(--sys-color-on-secondary-container) ${TRANSITION} ${FOCUS_RING}`}
                  >
                    {member.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        <ComponentGallery platform={platform} tier="component" />
      </PageCard>
    </SiteLayout>
  );
}
