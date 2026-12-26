import { SplitButton } from "@xoroh/kern";
import type { ExampleSpec } from "../example";

/**
 * Split button examples — one action, plus a menu of its siblings.
 *
 * The two halves are TWO controls with two names: the primary is a button
 * named by `label`, the overflow is a second one named by `menuLabel`. M3 is
 * explicit that a split button must not be one element with two hit regions,
 * because a single element can be announced as neither.
 */
export const SPLIT_BUTTON_EXAMPLES: ExampleSpec[] = [
  {
    id: "split-button-primary-and-overflow",
    title: "Primary action with secondary menu",
    description:
      "Pairs an immediate primary button with an attached menu trigger that rotates its chevron 180° and morphs to a pill while open.",
    render: () => (
      <SplitButton
        label="Save"
        menuLabel="More save options"
        onClick={() => {}}
        actions={[
          { key: "copy", label: "Save a copy" },
          { key: "draft", label: "Save as draft", separated: true },
        ]}
      />
    ),
    code: `<SplitButton
  label="Save"
  menuLabel="More save options"
  onClick={() => {}}
  actions={[
    { key: "copy", label: "Save a copy" },
    { key: "draft", label: "Save as draft", separated: true },
  ]}
/>`,
  },
];
