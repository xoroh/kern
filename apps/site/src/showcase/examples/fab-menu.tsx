import { FabMenu } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ExampleSpec } from "../example";

/**
 * FabMenu examples — several related actions behind one floating button.
 *
 * The actions are DATA, so the menu owns the order, the dismissal and the
 * focus return. The trigger is named: an unnamed FAB announces as a bare
 * button, and the default name is the first action's label — a fallback,
 * not a plan.
 */
export const FAB_MENU_EXAMPLES: ExampleSpec[] = [
  {
    id: "fab-menu-actions",
    title: "Expandable speed-dial FAB menu",
    description:
      "Expands 2–6 related creation actions from a single floating trigger with keyboard focus management and automatic close-on-select.",
    render: () => (
      <FabMenu
        label="Create"
        icon={<Icon name="add" />}
        actions={[
          { key: "create", label: "New document", onSelect: () => {} },
          { key: "upload", label: "Upload file", onSelect: () => {} },
          { key: "archive", label: "Archive", disabled: true, separated: true },
        ]}
      />
    ),
    code: `<FabMenu
  label="Create"
  icon={<Icon name="add" />}
  actions={[
    { key: "create", label: "New document", onSelect: () => {} },
    { key: "upload", label: "Upload file", onSelect: () => {} },
    { key: "archive", label: "Archive", disabled: true, separated: true },
  ]}
/>`,
  },
];
