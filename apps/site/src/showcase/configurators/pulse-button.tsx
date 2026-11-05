import { PulseButton } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ConfiguratorSpec, ConfigValues } from "../configurator";

type Variant = "elevated" | "filled" | "tonal" | "outlined" | "text";
type Size = "xs" | "sm" | "default" | "md" | "lg" | "xl";
type Color = "primary" | "danger";
type Shape = "pill" | "rounded" | "square";

function variantOf(v: ConfigValues): Variant {
  return typeof v.variant === "string" &&
    (["elevated", "filled", "tonal", "outlined", "text"] as const).includes(
      v.variant as Variant,
    )
    ? (v.variant as Variant)
    : "filled";
}

function sizeOf(v: ConfigValues): Size {
  return typeof v.size === "string" &&
    (["xs", "sm", "default", "md", "lg", "xl"] as const).includes(
      v.size as Size,
    )
    ? (v.size as Size)
    : "default";
}

function colorOf(v: ConfigValues): Color {
  return typeof v.color === "string" &&
    (["primary", "danger"] as const).includes(v.color as Color)
    ? (v.color as Color)
    : "primary";
}

function shapeOf(v: ConfigValues): Shape {
  return typeof v.shape === "string" &&
    (["pill", "rounded", "square"] as const).includes(v.shape as Shape)
    ? (v.shape as Shape)
    : "pill";
}

export function __edge_pulseButtonVariantOf(v: ConfigValues): Variant {
  return variantOf(v);
}

function propsOf(v: ConfigValues): string {
  const out: string[] = [];
  if (variantOf(v) !== "filled") out.push(`variant="${variantOf(v)}"`);
  if (sizeOf(v) !== "default") out.push(`size="${sizeOf(v)}"`);
  if (colorOf(v) !== "primary") out.push(`color="${colorOf(v)}"`);
  if (shapeOf(v) !== "pill") out.push(`shape="${shapeOf(v)}"`);
  if (v.withIcon === true) out.push(`icon={<Icon name="bolt" />}`);
  if (v.loading === true) out.push("loading");
  if (v.disabled === true) out.push("disabled");
  return out.length > 0 ? ` ${out.join(" ")}` : "";
}

export const PULSE_BUTTON_CONFIGURATOR: ConfiguratorSpec = {
  id: "pulse-button-knobs",
  title: "Playground",
  description:
    "Shape-locked M3 Expressive button with spring scale feedback on press.",
  controls: [
    {
      kind: "select",
      name: "variant",
      label: "Variant",
      options: ["filled", "tonal", "elevated", "outlined", "text"],
      default: "filled",
    },
    {
      kind: "select",
      name: "size",
      label: "Size",
      options: ["xs", "sm", "default", "md", "lg", "xl"],
      default: "default",
    },
    {
      kind: "select",
      name: "color",
      label: "Color",
      options: ["primary", "danger"],
      default: "primary",
    },
    {
      kind: "select",
      name: "shape",
      label: "Shape",
      options: ["pill", "rounded", "square"],
      default: "pill",
    },
    {
      kind: "boolean",
      name: "withIcon",
      label: "Icon",
      default: true,
    },
    {
      kind: "boolean",
      name: "loading",
      label: "Loading",
      default: false,
    },
    {
      kind: "boolean",
      name: "disabled",
      label: "Disabled",
      default: false,
    },
  ],
  render: (v) => (
    <PulseButton
      variant={variantOf(v)}
      size={sizeOf(v)}
      color={colorOf(v)}
      shape={shapeOf(v)}
      icon={v.withIcon === true ? <Icon name="bolt" /> : undefined}
      loading={v.loading === true}
      disabled={v.disabled === true}
    >
      Confirm
    </PulseButton>
  ),
  code: (v) => `<PulseButton${propsOf(v)}>Confirm</PulseButton>`,
};
