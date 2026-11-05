/**
 * Individual Button Family Member Page (`/components/buttons/$component`).
 *
 * Groups every button in the Kern Button family under `/components/buttons/<slug>`
 * (e.g. `/components/buttons/button`, `/components/buttons/pulse-button`,
 * `/components/buttons/icon-button`, `/components/buttons/split-button`,
 * `/components/buttons/button-group`, `/components/buttons/segmented-button`,
 * `/components/buttons/fab`, `/components/buttons/extended-fab`,
 * `/components/buttons/fab-menu`, `/components/buttons/loading-button`).
 *
 * Keeps Web / React Native switching in place via `?tab=web|mobile` and scopes
 * prev/next navigation to the Buttons family members.
 */
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { docForExport, getDoc, type Platform } from "../../../content";
import { FamilyPage } from "../../../domains/components/family-page";
import { routeHead } from "../../../domains/shared/systems/seo";
import { COMPONENTS } from "../../../generated/manifest";
import {
  BUTTONS_FAMILY,
  familyMemberSlugs,
  isButtonFamilySlug,
} from "../../../systems/component-families";
import { CURRENT_SYSTEM_ID, systemById } from "../../../systems/design-systems";
import { isCoreFamily } from "../../../systems/tier-nav";

export const Route = createFileRoute("/components/buttons/$component")({
  validateSearch: (search: Record<string, unknown>): { tab?: Platform } => ({
    tab:
      search.tab === "web" || search.tab === "mobile"
        ? (search.tab as Platform)
        : undefined,
  }),
  beforeLoad: ({ params }): undefined => {
    const slug = params.component;
    if (getDoc("web", slug) ?? getDoc("mobile", slug)) {
      if (isButtonFamilySlug(slug)) {
        return undefined;
      }
      if (isCoreFamily(slug)) {
        throw redirect({
          to: "/core/$family",
          params: { family: slug },
          statusCode: 301,
        });
      }
      throw redirect({
        to: "/components/$system/$component",
        params: { system: CURRENT_SYSTEM_ID, component: slug },
        statusCode: 301,
      });
    }
    for (const platform of ["web", "mobile"] as const) {
      for (const row of COMPONENTS.filter(
        (c) => c.platform === platform && c.name === slug,
      )) {
        const doc = docForExport(platform, row.export);
        if (doc && doc.slug !== slug) {
          if (isButtonFamilySlug(doc.slug)) {
            throw redirect({
              to: "/components/buttons/$component",
              params: { component: doc.slug },
              statusCode: 301,
            });
          }
          if (isCoreFamily(doc.slug)) {
            throw redirect({
              to: "/core/$family",
              params: { family: doc.slug },
              statusCode: 301,
            });
          }
          throw redirect({
            to: "/components/$system/$component",
            params: { system: CURRENT_SYSTEM_ID, component: doc.slug },
            statusCode: 301,
          });
        }
      }
    }
    throw notFound();
  },
  head: ({ params }) => {
    const doc =
      getDoc("web", params.component) ?? getDoc("mobile", params.component);
    return routeHead(
      doc ? `${doc.name} · Buttons` : `${params.component} · Buttons`,
      doc?.oneLiner ??
        "M3 Expressive button component — live playground, minimal copyable code, token specs, and accessibility.",
    );
  },
  component: ButtonFamilyMemberRoute,
});

function ButtonFamilyMemberRoute() {
  const { component } = Route.useParams();
  const { tab } = Route.useSearch();
  const label =
    systemById(BUTTONS_FAMILY.systemId)?.short ??
    BUTTONS_FAMILY.systemId.toUpperCase();
  return (
    <FamilyPage
      slug={component}
      requestedTab={tab}
      door={{ label: BUTTONS_FAMILY.title, href: BUTTONS_FAMILY.href }}
      familyBase="components/buttons"
      siblingBase={BUTTONS_FAMILY.href}
      siblingSlugs={familyMemberSlugs(BUTTONS_FAMILY)}
      systemLabel={label}
    />
  );
}
