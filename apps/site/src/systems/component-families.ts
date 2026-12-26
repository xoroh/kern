/**
 * Scalable Component Family Registry.
 *
 * Groups related component pages into a cohesive M3 family hub under
 * `/components/<family>` with individual component pages at
 * `/components/<family>/<slug>`.
 *
 * Designed for:
 *   1. Minimalist human navigation — see the whole family at a glance on
 *      `/components/<family>` and switch between members in one click.
 *   2. LLM readability — compact, copy-ready Markdown cheat sheets and
 *      predictable URLs (`/components/buttons`, `/components/buttons/button`,
 *      `/components/buttons/pulse-button`, etc.).
 *   3. Multi-design-system scalability — each family declares its system id
 *      (defaulting to `CURRENT_SYSTEM_ID`, `"m3"`) without forcing `/m3` into
 *      the primary human/LLM URL.
 *   4. Future component families — adding `inputs`, `dialogs`, `navigation`,
 *      or `sheets` later is a single data entry in `COMPONENT_FAMILIES`.
 */
import { CURRENT_SYSTEM_ID } from "./design-systems";

export type ComponentFamilyMemberSpec = {
  /** Content doc slug (e.g. "button", "icon-button"). */
  slug: string;
  /** Short human label in the family switcher strip. */
  label: string;
  /** Primary export name in `@xoroh/kern` / `@xoroh/kern-native`. */
  exportName: string;
  /** Concise 1-line role description for humans and LLMs. */
  summary: string;
  /** Copy-ready minimal JSX snippet. */
  minimalCode: string;
  /** Group within the family hub. */
  category: "standard" | "grouped" | "floating";
};

export type ComponentFamilySpec = {
  /** URL segment under `/components/<id>`, e.g. "buttons". */
  id: string;
  /** Display title, e.g. "Buttons". */
  title: string;
  /** Design system id (from `design-systems.ts`). */
  systemId: string;
  /** Canonical hub route, e.g. "/components/buttons". */
  href: string;
  /** 1-line summary for cards, headers, and LLM indexes. */
  oneLiner: string;
  /** Ordered list of family members. */
  members: ComponentFamilyMemberSpec[];
};

export const BUTTONS_FAMILY: ComponentFamilySpec = {
  id: "buttons",
  title: "Buttons",
  systemId: CURRENT_SYSTEM_ID,
  href: "/components/buttons",
  oneLiner:
    "Material 3 Expressive buttons — common buttons, icon buttons, split buttons, connected groups, segmented buttons, and floating action buttons.",
  members: [
    {
      slug: "button",
      label: "Button",
      exportName: "Button",
      summary:
        "Common M3 button (5 variants × 5 sizes × 2 shapes, press ripple, optional corner morph, toggle, and loading).",
      minimalCode: `<Button variant="filled">Save</Button>`,
      category: "standard",
    },
    {
      slug: "icon-button",
      label: "IconButton",
      exportName: "IconButton",
      summary:
        "Compact icon-only M3 action button (4 variants × 5 sizes × 3 widths, press ripple, toggleable).",
      minimalCode: `<IconButton label="Edit" icon={<Icon name="edit" />} />`,
      category: "standard",
    },
    {
      slug: "split-button",
      label: "SplitButton",
      exportName: "SplitButton",
      summary:
        "Primary action paired with a trailing menu trigger that rotates 180° on open.",
      minimalCode: `<SplitButton label="Send" onClick={send} actions={items} />`,
      category: "grouped",
    },
    {
      slug: "button-group",
      label: "ButtonGroup",
      exportName: "ButtonGroup",
      summary:
        "Standard or connected M3 Expressive group container with adjacent inner-corner radius pairing.",
      minimalCode: `<ButtonGroup variant="connected">...</ButtonGroup>`,
      category: "grouped",
    },
    {
      slug: "segmented-button",
      label: "SegmentedButton",
      exportName: "SegmentedButton",
      summary:
        "Single-select or multi-select segmented pill control for switching views or filters.",
      minimalCode: `<SegmentedButton.Root defaultValue={["day"]}>...</SegmentedButton.Root>`,
      category: "grouped",
    },
    {
      slug: "fab",
      label: "Fab",
      exportName: "Fab",
      summary:
        "Floating action button for the screen's single primary constructive action (sm, default, md, large).",
      minimalCode: `<Fab aria-label="Create"><Icon name="add" /></Fab>`,
      category: "floating",
    },
    {
      slug: "extended-fab",
      label: "ExtendedFab",
      exportName: "ExtendedFab",
      summary:
        "Floating action button with an icon and visible text label (collapsible to icon-only).",
      minimalCode: `<ExtendedFab icon={<Icon name="edit" />} label="Compose" />`,
      category: "floating",
    },
    {
      slug: "fab-menu",
      label: "FabMenu",
      exportName: "FabMenu",
      summary:
        "Speed-dial FAB that rotates its trigger icon and reveals 2–6 related action items.",
      minimalCode: `<FabMenu label="Create" icon={<Icon name="add" />} actions={items} />`,
      category: "floating",
    },
  ],
};

export const COMPONENT_FAMILIES: ComponentFamilySpec[] = [BUTTONS_FAMILY];

const FAMILY_BY_ID = new Map<string, ComponentFamilySpec>(
  COMPONENT_FAMILIES.map((f) => [f.id, f]),
);

const FAMILY_BY_MEMBER_SLUG = new Map<string, ComponentFamilySpec>();
for (const family of COMPONENT_FAMILIES) {
  for (const member of family.members) {
    FAMILY_BY_MEMBER_SLUG.set(member.slug, family);
  }
}

/** Look up a component family by its URL id (e.g. "buttons"). */
export function componentFamilyById(
  id: string,
): ComponentFamilySpec | undefined {
  return FAMILY_BY_ID.get(id);
}

/** Return the component family a slug belongs to, if any. */
export function componentFamilyForSlug(
  slug: string,
): ComponentFamilySpec | undefined {
  return FAMILY_BY_MEMBER_SLUG.get(slug);
}

/** True when `slug` belongs to the Buttons family (`/components/buttons/<slug>`). */
export function isButtonFamilySlug(slug: string): boolean {
  return FAMILY_BY_MEMBER_SLUG.get(slug)?.id === "buttons";
}

/** Ordered member slugs for a family. */
export function familyMemberSlugs(family: ComponentFamilySpec): string[] {
  return family.members.map((m) => m.slug);
}

/**
 * Generate a compact, LLM-optimized Markdown specification for an entire
 * component family so an AI agent or developer can copy the whole family
 * contract in one click.
 */
export function llmMarkdownForFamily(family: ComponentFamilySpec): string {
  const exportsList = family.members.map((m) => m.exportName).join(", ");
  const lines: string[] = [
    `# Kern ${family.title} Family (${family.systemId.toUpperCase()})`,
    "",
    `> ${family.oneLiner}`,
    "",
    "## Install & Import",
    "",
    "```tsx",
    `// Web (React DOM)`,
    `import { ${exportsList} } from "@xoroh/kern";`,
    "",
    `// React Native (Expo / Mobile)`,
    `import { ${exportsList} } from "@xoroh/kern-native";`,
    "```",
    "",
    "## Family Members & Minimal Usage",
    "",
    "| Component | Page | When to use | Minimal JSX |",
    "| :--- | :--- | :--- | :--- |",
    ...family.members.map(
      (m) =>
        `| \`${m.exportName}\` | \`${family.href}/${m.slug}\` | ${m.summary} | \`${m.minimalCode}\` |`,
    ),
    "",
    "## Shared M3 Expressive Button Rules",
    "",
    "- **5 Variants**: `filled` (high emphasis), `tonal` (medium-high), `elevated` (separated surface), `outlined` (medium), `text` (low).",
    "- **5 Sizes**: `xs` (32px), `sm` (40px, default), `md` (56px), `lg` (96px), `xl` (136px).",
    "- **Colors**: `primary` (default) and `danger` (destructive).",
    "- **Shapes**: `pill` (default) and `square` (per-size M3 corner tokens).",
    "- **Press Feedback**: Expanding M3 ripple from the press origin plus state layers (8% hover, 10% focus/press). Corner morphing on press/toggle is enabled by default (`morph={true}`) and can be disabled with `morph={false}`.",
    "- **Built-in Loading**: Pass `loading` (and optional `loadingValue`) directly to `<Button>` or `<IconButton>`.",
  ];
  return lines.join("\n");
}
