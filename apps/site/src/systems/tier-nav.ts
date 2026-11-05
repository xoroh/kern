/**
 * Tier-aware family navigation (D1003/D1004).
 *
 * Canonical home rule:
 *   - Members of a grouped component family (such as the Buttons family)
 *     live at `/components/<family>/<slug>` (e.g. `/components/buttons/button`).
 *   - Other pure-core families live at `/core/<slug>`;
 *   - Composite families live at `/components/m3/<slug>`.
 *
 * All cross-links to family pages go through `familyHref` so the tier
 * and family split cannot drift.
 */
import { COMPONENTS } from "../generated/manifest";
import { componentFamilyForSlug } from "./component-families";

export type FamilyTierName = "core" | "component";

/** Max tier over every manifest row for the slug (both platforms). */
export function familyTierOfSlug(slug: string): FamilyTierName | null {
  if (componentFamilyForSlug(slug)) return "component";
  const rows = COMPONENTS.filter((c) => c.name === slug);
  if (rows.length === 0) return null;
  return rows.some((r) => r.tier === "component") ? "component" : "core";
}

/** True when the family's canonical home is /core/<slug>. */
export function isCoreFamily(slug: string): boolean {
  if (componentFamilyForSlug(slug)) return false;
  return familyTierOfSlug(slug) === "core";
}

/** Canonical URL for a family slug. */
export function familyHref(slug: string): string {
  const grouped = componentFamilyForSlug(slug);
  if (grouped) return `${grouped.href}/${slug}`;
  return isCoreFamily(slug) ? `/core/${slug}` : `/components/m3/${slug}`;
}

/** The pure-core subset of a family order (prev/next stay inside the tier). */
export function coreFamilySlugs(families: string[]): string[] {
  return families.filter((slug) => isCoreFamily(slug));
}
