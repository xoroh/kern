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
  /** Content doc slug (e.g. "button", "pulse-button"). */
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
  category: "standard" | "grouped" | "floating" | "specialized";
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
    "All M3 Expressive action triggers in one family — standard, shape-locked, icon, split, grouped, segmented, and floating action buttons.",
  members: [
    {
      slug: "button",
      label: "Button",
      exportName: "Button",
      summary:
        "Regular M3 Expressive button (5 variants × 6 sizes × 2 colors, toggle, loading, and corner morph).",
      minimalCode: `<Button variant="filled" size="md">Save changes</Button>`,
      category: "standard",
    },
    {
      slug: "pulse-button",
      label: "PulseButton",
      exportName: "PulseButton",
      summary:
        "Shape-locked pill button with spring scale press feedback (no corner morph).",
      minimalCode: `<PulseButton variant="filled" size="md">Confirm</PulseButton>`,
      category: "standard",
    },
    {
      slug: "bloom-button",
      label: "BloomButton",
      exportName: "BloomButton",
      summary:
        "Shape-stable expressive button: spring press scale + radial bloom + determinate loading, silhouette never morphs.",
      minimalCode: `<BloomButton variant="filled" size="md">Confirm</BloomButton>`,
      category: "standard",
    },
    {
      slug: "icon-button",
      label: "IconButton",
      exportName: "IconButton",
      summary:
        "Compact icon-only action button (4 variants × 7 sizes × 3 widths, toggleable).",
      minimalCode: `<IconButton variant="standard" label="Bookmark" icon={<Icon name="bookmark" />} />`,
      category: "standard",
    },
    {
      slug: "split-button",
      label: "SplitButton",
      exportName: "SplitButton",
      summary:
        "Primary action paired with a trailing menu trigger that rotates 180° on open.",
      minimalCode: `<SplitButton label="Send" onClick={send} actions={[{ key: "schedule", label: "Schedule send" }]} />`,
      category: "grouped",
    },
    {
      slug: "button-group",
      label: "ButtonGroup",
      exportName: "ButtonGroup",
      summary:
        "Standard or connected M3 Expressive group container with adjacent inner-corner radius pairing.",
      minimalCode: `<ButtonGroup variant="connected"><Button variant="tonal">Day</Button><Button variant="filled">Week</Button></ButtonGroup>`,
      category: "grouped",
    },
    {
      slug: "segmented-button",
      label: "SegmentedButton",
      exportName: "SegmentedButton",
      summary:
        "Single-select or multi-select segmented pill control for switching views or filters.",
      minimalCode: `<SegmentedButton.Root aria-label="View"><SegmentedButton.Item value="day">Day</SegmentedButton.Item><SegmentedButton.Item value="week">Week</SegmentedButton.Item></SegmentedButton.Root>`,
      category: "grouped",
    },
    {
      slug: "fab",
      label: "Fab",
      exportName: "Fab",
      summary:
        "Floating action button for the screen's single primary constructive action (sm, default, md, large).",
      minimalCode: `<Fab aria-label="Create" iconOnly><Icon name="add" /></Fab>`,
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
        "Speed-dial FAB that morphs into a close button and reveals 2–6 related action items.",
      minimalCode: `<FabMenu label="Create" icon={<Icon name="add" />} actions={[{ key: "doc", label: "Document", icon: <Icon name="description" /> }]} />`,
      category: "floating",
    },
    {
      slug: "loading-button",
      label: "LoadingButton",
      exportName: "LoadingButton",
      summary:
        "Convenience wrapper around Button with `loading={true}` and determinate progress support.",
      minimalCode: `<LoadingButton loading>Saving…</LoadingButton>`,
      category: "specialized",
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
    "- **6 Sizes**: `xs` (32px), `sm` (36px), `default` (40px), `md` (48px), `lg` (56px), `xl` (96px).",
    "- **Colors**: `primary` (default) and `danger` (destructive).",
    "- **Shapes**: `pill` (default), `rounded`, `square`.",
    "- **Shape Contract**: `Button` morphs its corner radius on `:active` or `selected`. `PulseButton` stays pill-shaped (`rounded-full`) and uses spring scale (`active:scale-[0.97]`).",
    "- **Built-in Loading**: Pass `loading` directly to `<Button>`, `<PulseButton>`, or `<LoadingButton>` — width stays locked and double-clicks are prevented.",
  ];
  return lines.join("\n");
}
