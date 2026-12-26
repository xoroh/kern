import { ExtendedFab, type ExtendedFabProps } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ConfiguratorSpec, ConfigValues } from "../configurator";

type ExtendedFabSize = NonNullable<ExtendedFabProps["size"]>;

const SIZES = ["small", "medium", "large"] as const;

function sizeOf(v: ConfigValues): ExtendedFabSize {
  return typeof v.size === "string" &&
    (SIZES as readonly string[]).includes(v.size)
    ? (v.size as ExtendedFabSize)
    : "small";
}

export function __edge_extendedFabSizeOf(v: ConfigValues): ExtendedFabSize {
  return sizeOf(v);
}

function propsOf(v: ConfigValues): string {
  const out: string[] = [`label="Compose"`, `icon={<Icon name="edit" />}`];
  if (sizeOf(v) !== "small") out.push(`size="${sizeOf(v)}"`);
  if (v.collapsed === true) out.push(`value={true}`);
  return ` ${out.join(" ")}`;
}

export const EXTENDED_FAB_CONFIGURATOR: ConfiguratorSpec = {
  id: "extended-fab-knobs",
  title: "Playground",
  description:
    "Extended FAB with icon and label. Collapses to icon-only while preserving its accessible name.",
  controls: [
    {
      kind: "select",
      name: "size",
      label: "Size",
      options: [...SIZES],
      default: "small",
    },
    {
      kind: "boolean",
      name: "collapsed",
      label: "Collapsed (icon-only)",
      default: false,
    },
  ],
  render: (v) => (
    <ExtendedFab
      key={`${sizeOf(v)}-${v.collapsed === true}`}
      label="Compose"
      icon={<Icon name="edit" />}
      size={sizeOf(v)}
      value={v.collapsed === true}
    />
  ),
  code: (v) => `<ExtendedFab${propsOf(v)} />`,
};
