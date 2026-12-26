import { Button, ButtonGroup } from "@xoroh/kern";
import type { ExampleSpec } from "../example";

/**
 * Button group examples — the joined row.
 *
 * The group is LAYOUT: it is a `role="group"` wrapper that takes no focus and
 * answers no key. The buttons inside it are the tab stops. So the example has
 * to show the join — connected (one control) against standard (individuals) —
 * because that is the only decision the group makes.
 *
 * WEB composition. The native button group is a React Native view with the
 * same two variants; the mobile page carries its own live demo.
 */
export const BUTTON_GROUP_EXAMPLES: ExampleSpec[] = [
  {
    id: "button-group-joined-row",
    title: "Connected & standard button groups",
    description:
      '`variant="connected"` joins adjacent buttons with a 2dp inner gap and shared outer pill corners; `variant="standard"` spaces related actions evenly.',
    render: () => (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <ButtonGroup variant="connected" aria-label="Text style">
          <Button variant="tonal">Bold</Button>
          <Button variant="filled">Italic</Button>
          <Button variant="tonal">Underline</Button>
        </ButtonGroup>
        <ButtonGroup variant="standard" aria-label="Alignment">
          <Button variant="outlined">Left</Button>
          <Button variant="outlined">Center</Button>
        </ButtonGroup>
      </div>
    ),
    code: `<ButtonGroup variant="connected" aria-label="Text style">
  <Button variant="tonal">Bold</Button>
  <Button variant="filled">Italic</Button>
  <Button variant="tonal">Underline</Button>
</ButtonGroup>`,
  },
];
