import { Button } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ExampleSpec } from "../example";

/**
 * Button examples — concise, copyable M3 patterns.
 */
export const BUTTON_EXAMPLES: ExampleSpec[] = [
  {
    id: "variants",
    title: "Emphasis variants",
    description:
      "Five Material 3 emphasis levels from high-priority primary actions (`filled`) to low-emphasis inline actions (`text`).",
    render: () => (
      <>
        <Button variant="filled" icon={<Icon name="check" />}>
          Filled
        </Button>
        <Button variant="tonal">Tonal</Button>
        <Button variant="elevated">Elevated</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="text">Text</Button>
      </>
    ),
    code: `<Button variant="filled" icon={<Icon name="check" />}>Filled</Button>
<Button variant="tonal">Tonal</Button>
<Button variant="elevated">Elevated</Button>
<Button variant="outlined">Outlined</Button>
<Button variant="text">Text</Button>`,
  },
  {
    id: "sizes",
    title: "M3 Expressive size scale & shapes",
    description:
      "Five heights (`xs` 32dp to `xl` 136dp) and `pill` or `square` container geometry with tactile press-corner morphing.",
    render: () => (
      <>
        <Button size="xs">XS · 32dp</Button>
        <Button size="sm">SM · 40dp</Button>
        <Button size="md">MD · 56dp</Button>
        <Button size="md" shape="square" variant="tonal">
          Square
        </Button>
      </>
    ),
    code: `<Button size="xs">XS · 32dp</Button>
<Button size="sm">SM · 40dp</Button>
<Button size="md">MD · 56dp</Button>
<Button size="md" shape="square" variant="tonal">Square</Button>`,
  },
  {
    id: "error-actions",
    title: "Destructive & toggle states",
    description:
      'Use `color="danger"` across any emphasis variant for destructive actions, or `toggle` for stateful binary actions.',
    render: () => (
      <>
        <Button color="danger">Delete project</Button>
        <Button variant="tonal" color="danger">
          Remove member
        </Button>
        <Button variant="tonal" toggle defaultPressed>
          Saved
        </Button>
      </>
    ),
    code: `<Button color="danger">Delete project</Button>
<Button variant="tonal" color="danger">Remove member</Button>
<Button variant="tonal" toggle defaultPressed>Saved</Button>`,
  },
];
