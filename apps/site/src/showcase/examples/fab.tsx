import { Fab } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ExampleSpec } from "../example";

/**
 * Fab examples — the one primary action, sized to its emphasis.
 *
 * Size is the FAB's emphasis axis (`sm`, default, `md` here). An icon-only
 * FAB takes an accessible name — without it the loudest control on the
 * screen is silent. Sizes mirror the registry demo.
 */
export const FAB_EXAMPLES: ExampleSpec[] = [
  {
    id: "fab-compose",
    title: "FAB sizes & tonal palettes",
    description:
      "Standard (56dp), medium (80dp), and large (96dp) floating action buttons at Elevation Level 3 across M3 container palettes.",
    render: () => (
      <>
        <Fab size="icon" color="primary" aria-label="Create">
          <Icon name="add" />
        </Fab>
        <Fab size="md" color="secondary" aria-label="Edit">
          <Icon name="edit" />
        </Fab>
        <Fab size="large" color="tertiary" aria-label="Compose">
          <Icon name="add" />
        </Fab>
      </>
    ),
    code: `<Fab size="icon" color="primary" aria-label="Create">
  <Icon name="add" />
</Fab>
<Fab size="md" color="secondary" aria-label="Edit">
  <Icon name="edit" />
</Fab>
<Fab size="large" color="tertiary" aria-label="Compose">
  <Icon name="add" />
</Fab>`,
  },
];
