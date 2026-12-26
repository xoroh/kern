import { ExtendedFab } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ExampleSpec } from "../example";

/**
 * Extended FAB examples — the labelled floating action button.
 *
 * The label is not decoration: it is the accessible name, and it stays the
 * accessible name when the FAB collapses to its icon. That is the one
 * behaviour worth showing, because it is the failure mode of every hand-rolled
 * icon-only button.
 *
 * WEB composition. The native extended fab is a React Native pressable with
 * the same label-and-icon contract; the mobile page carries its own live demo.
 */
export const EXTENDED_FAB_EXAMPLES: ExampleSpec[] = [
  {
    id: "extended-fab-labelled-action",
    title: "Labelled & collapsed states",
    description:
      "Displays an icon and visible text label for the primary screen action, and collapses smoothly to a 56dp icon-only FAB on scroll while preserving its accessible name.",
    render: () => (
      <>
        <ExtendedFab label="Compose" icon={<Icon name="edit" />} />
        <ExtendedFab
          label="Compose"
          icon={<Icon name="edit" />}
          color="secondary"
          value={false}
        />
      </>
    ),
    code: `<ExtendedFab label="Compose" icon={<Icon name="edit" />} />
<ExtendedFab label="Compose" icon={<Icon name="edit" />} color="secondary" value={false} />`,
  },
];
