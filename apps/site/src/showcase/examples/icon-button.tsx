import { IconButton } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ExampleSpec } from "../example";

/**
 * IconButton examples — a button whose content is one glyph.
 *
 * The variant axis is EMPHASIS, never meaning: the same action in four
 * weights. `label` is the accessible name, and it is the prop that makes a
 * glyph-only button usable at all.
 */
export const ICON_BUTTON_EXAMPLES: ExampleSpec[] = [
  {
    id: "icon-button-variants",
    title: "Emphasis variants & toggle state",
    description:
      "Four Material 3 treatments (`standard`, `filled`, `tonal`, `outlined`) plus `narrow` / `default` / `wide` container widths and `toggle` selection.",
    render: () => (
      <>
        <IconButton
          label="Favorite"
          variant="filled"
          toggle
          defaultPressed
          icon={<Icon name="favorite" />}
          selectedIcon={<Icon name="favorite" filled />}
        />
        <IconButton label="Edit" variant="tonal" icon={<Icon name="edit" />} />
        <IconButton
          label="Share"
          variant="outlined"
          icon={<Icon name="share" />}
        />
        <IconButton
          label="Bookmark"
          variant="standard"
          icon={<Icon name="bookmark" />}
        />
      </>
    ),
    code: `<IconButton
  label="Favorite"
  variant="filled"
  toggle
  defaultPressed
  icon={<Icon name="favorite" />}
  selectedIcon={<Icon name="favorite" filled />}
/>
<IconButton label="Edit" variant="tonal" icon={<Icon name="edit" />} />
<IconButton label="Share" variant="outlined" icon={<Icon name="share" />} />
<IconButton label="Bookmark" variant="standard" icon={<Icon name="bookmark" />} />`,
  },
];
