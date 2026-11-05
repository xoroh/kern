import { FabMenu } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ConfiguratorSpec, ConfigValues } from "../configurator";

export function __edge_fabMenuWithDisabledOf(v: ConfigValues): boolean {
  return v.withDisabled === true;
}

export const FAB_MENU_CONFIGURATOR: ConfiguratorSpec = {
  id: "fab-menu-knobs",
  title: "Playground",
  description:
    "Floating action button that opens a speed-dial menu of related actions.",
  controls: [
    {
      kind: "boolean",
      name: "withDisabled",
      label: "Include disabled action",
      default: false,
    },
    {
      kind: "boolean",
      name: "defaultOpen",
      label: "Start open",
      default: false,
    },
  ],
  render: (v) => (
    <FabMenu
      key={`${v.withDisabled === true}-${v.defaultOpen === true}`}
      label="Create"
      icon={<Icon name="add" />}
      defaultOpen={v.defaultOpen === true}
      actions={[
        {
          key: "doc",
          label: "New document",
          icon: <Icon name="description" />,
        },
        {
          key: "folder",
          label: "New folder",
          icon: <Icon name="folder" />,
        },
        ...(v.withDisabled === true
          ? [
              {
                key: "archive",
                label: "Archive",
                disabled: true,
                separated: true,
              },
            ]
          : []),
      ]}
    />
  ),
  code: (v) =>
    `<FabMenu\n  label="Create"\n  icon={<Icon name="add" />}${v.defaultOpen === true ? "\n  defaultOpen" : ""}\n  actions={[\n    { key: "doc", label: "New document", icon: <Icon name="description" /> },\n    { key: "folder", label: "New folder", icon: <Icon name="folder" /> },${v.withDisabled === true ? '\n    { key: "archive", label: "Archive", disabled: true, separated: true },' : ""}\n  ]}\n/>`,
};
