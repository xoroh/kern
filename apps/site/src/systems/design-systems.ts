/**
 * Material 3 system metadata for the Kern documentation site (ADR-022).
 *
 * Kern ships Material Design 3 exclusively so all effort goes into M3 depth
 * and quality. Additional design systems are deferred until genuinely needed.
 */

export type DesignSystem = {
  /** URL/folder slug ("m3"). */
  id: string;
  /** Full name ("Material 3"). */
  label: string;
  /** Short name for tight surfaces ("M3"). */
  short: string;
  /** Current system status. */
  status: "current";
  /** Where Material 3 foundations live. */
  foundationsHref: string;
  /** Where the component gallery lives. */
  componentsHref: string;
  /** One line for hub cards and nav hints. */
  blurb: string;
};

export const DESIGN_SYSTEMS: DesignSystem[] = [
  {
    id: "m3",
    label: "Material 3",
    short: "M3",
    status: "current",
    foundationsHref: "/foundations/m3",
    componentsHref: "/components",
    blurb:
      "Material Design 3 — tokens, themes, and web + native components shipped by Kern.",
  },
];

/** The Material 3 system id. */
export const CURRENT_SYSTEM_ID = "m3";

export function systemById(id: string): DesignSystem | undefined {
  return DESIGN_SYSTEMS.find((s) => s.id === id);
}
