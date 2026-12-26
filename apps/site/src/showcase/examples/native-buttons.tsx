import { Icon } from "@xoroh/kern-icons";
import {
  Button,
  ButtonGroup,
  ExtendedFab,
  Fab,
  FabMenu,
  IconButton,
  SegmentedButton,
  SplitButton,
  Text,
  Toggle,
  ToggleGroup,
} from "@xoroh/kern-native";
import type { ExampleSpec } from "../example";

export const NATIVE_BUTTON_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-button-variants",
    title: "M3 Button variants & toggle morph",
    description:
      "Elevated, filled, tonal, outlined, and text variants with M3 Expressive shape morphing and toggle state.",
    package: "@xoroh/kern-native",
    render: () => (
      <>
        <Button variant="filled">Save changes</Button>
        <Button variant="tonal" toggle defaultPressed>
          Pinned
        </Button>
        <Button variant="outlined" shape="square">
          Cancel
        </Button>
      </>
    ),
    code: `<Button variant="filled">Save changes</Button>
<Button variant="tonal" toggle defaultPressed>
  Pinned
</Button>
<Button variant="outlined" shape="square">
  Cancel
</Button>`,
  },
];

export const NATIVE_ICON_BUTTON_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-icon-button-widths",
    title: "IconButton variants, widths, and toggle",
    description:
      "Standard, filled, tonal, and outlined icon buttons with M3 Expressive narrow, default, and wide container widths.",
    package: "@xoroh/kern-native",
    render: () => (
      <>
        <IconButton
          label="Bookmark narrow"
          variant="tonal"
          width="narrow"
          toggle
        >
          <Icon name="bookmark" size={20} />
        </IconButton>
        <IconButton
          label="Bookmark default"
          variant="filled"
          width="default"
          toggle
          defaultPressed
        >
          <Icon name="bookmark" size={20} />
        </IconButton>
        <IconButton
          label="Bookmark wide"
          variant="outlined"
          width="wide"
          toggle
        >
          <Icon name="bookmark" size={20} />
        </IconButton>
      </>
    ),
    code: `<IconButton label="Bookmark narrow" variant="tonal" width="narrow" toggle>
  <Icon name="bookmark" size={20} />
</IconButton>
<IconButton
  label="Bookmark default"
  variant="filled"
  width="default"
  toggle
  defaultPressed
>
  <Icon name="bookmark" size={20} />
</IconButton>
<IconButton label="Bookmark wide" variant="outlined" width="wide" toggle>
  <Icon name="bookmark" size={20} />
</IconButton>`,
  },
];

export const NATIVE_FAB_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-fab-sizes",
    title: "FAB sizes (56dp, 80dp, 96dp)",
    description:
      "Standard (56dp), medium (80dp), and large (96dp) floating action buttons.",
    package: "@xoroh/kern-native",
    render: () => (
      <>
        <Fab label="Compose" size="default">
          <Icon name="edit" size={24} />
        </Fab>
        <Fab label="Compose medium" size="medium" color="secondary">
          <Icon name="edit" size={28} />
        </Fab>
        <Fab label="Compose large" size="large" color="tertiary">
          <Icon name="edit" size={36} />
        </Fab>
      </>
    ),
    code: `<Fab label="Compose" size="default">
  <Icon name="edit" size={24} />
</Fab>
<Fab label="Compose medium" size="medium" color="secondary">
  <Icon name="edit" size={28} />
</Fab>
<Fab label="Compose large" size="large" color="tertiary">
  <Icon name="edit" size={36} />
</Fab>`,
  },
];

export const NATIVE_EXTENDED_FAB_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-extended-fab-basic",
    title: "Extended FAB",
    description:
      "Labelled primary floating action button that can collapse to an icon-only FAB on scroll.",
    package: "@xoroh/kern-native",
    render: () => (
      <ExtendedFab label="New event" icon={<Icon name="add" size={24} />} />
    ),
    code: `<ExtendedFab label="New event" icon={<Icon name="add" size={24} />} />`,
  },
];

export const NATIVE_FAB_MENU_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-fab-menu-basic",
    title: "FAB Menu",
    description:
      "Floating action button trigger that expands a menu of related speed-dial actions.",
    package: "@xoroh/kern-native",
    render: () => (
      <FabMenu
        label="Create"
        icon={<Icon name="add" size={24} />}
        actions={[
          { key: "doc", label: "Document" },
          { key: "sheet", label: "Spreadsheet" },
        ]}
      />
    ),
    code: `<FabMenu
  label="Create"
  icon={<Icon name="add" size={24} />}
  actions={[
    { key: "doc", label: "Document" },
    { key: "sheet", label: "Spreadsheet" },
  ]}
/>`,
  },
];

export const NATIVE_SPLIT_BUTTON_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-split-button-basic",
    title: "Split button",
    description:
      "Primary action paired with a trailing menu trigger for secondary variations.",
    package: "@xoroh/kern-native",
    render: () => (
      <SplitButton
        label="Send"
        actions={[
          { key: "schedule", label: "Schedule send" },
          { key: "draft", label: "Save draft" },
        ]}
      />
    ),
    code: `<SplitButton
  label="Send"
  actions={[
    { key: "schedule", label: "Schedule send" },
    { key: "draft", label: "Save draft" },
  ]}
/>`,
  },
];

export const NATIVE_SEGMENTED_BUTTON_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-segmented-button-basic",
    title: "Segmented button",
    description:
      "Single-select or multi-select segmented pill rail for switching views or filtering.",
    package: "@xoroh/kern-native",
    render: () => (
      <SegmentedButton
        defaultValue="day"
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
        ]}
      />
    ),
    code: `<SegmentedButton
  defaultValue="day"
  options={[
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
  ]}
/>`,
  },
];

export const NATIVE_BUTTON_GROUP_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-button-group-basic",
    title: "Button group",
    description:
      "Standard or connected button group container for adjacent actions.",
    package: "@xoroh/kern-native",
    render: () => (
      <ButtonGroup>
        <Button variant="tonal" toggle defaultPressed>
          Day
        </Button>
        <Button variant="tonal" toggle>
          Week
        </Button>
        <Button variant="tonal" toggle>
          Month
        </Button>
      </ButtonGroup>
    ),
    code: `<ButtonGroup>
  <Button variant="tonal" toggle defaultPressed>
    Day
  </Button>
  <Button variant="tonal" toggle>
    Week
  </Button>
  <Button variant="tonal" toggle>
    Month
  </Button>
</ButtonGroup>`,
  },
];

export const NATIVE_TOGGLE_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-toggle-basic",
    title: "Toggle button",
    description: "Two-state toggle button reporting selected state.",
    package: "@xoroh/kern-native",
    render: () => (
      <Toggle defaultPressed>
        <Text>Bold</Text>
      </Toggle>
    ),
    code: `<Toggle defaultPressed>
  <Text>Bold</Text>
</Toggle>`,
  },
];

export const NATIVE_TOGGLE_GROUP_EXAMPLES: ExampleSpec[] = [
  {
    id: "native-toggle-group-basic",
    title: "Toggle group",
    description: "Coordinated group of toggle buttons.",
    package: "@xoroh/kern-native",
    render: () => (
      <ToggleGroup
        defaultValue="left"
        options={[
          { value: "left", label: "Left" },
          { value: "center", label: "Center" },
          { value: "right", label: "Right" },
        ]}
      />
    ),
    code: `<ToggleGroup
  defaultValue="left"
  options={[
    { value: "left", label: "Left" },
    { value: "center", label: "Center" },
    { value: "right", label: "Right" },
  ]}
/>`,
  },
];
