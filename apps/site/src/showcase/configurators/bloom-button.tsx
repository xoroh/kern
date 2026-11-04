import { BloomButton } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ConfiguratorSpec, ConfigValues } from "../configurator";

/**
 * BloomButton configurator — shape-stable expressive matrix (D1022).
 *
 * Same axes as Button/PulseButton (5 variants, 9 sizes, primary/danger,
 * pill/rounded/square, block, loading + determinate value, disabled,
 * toggle) without any corner morph.
 */
type Variant = "elevated" | "filled" | "tonal" | "outlined" | "text";
type Size =
  | "xs"
  | "sm"
  | "default"
  | "md"
  | "xl"
  | "lg"
  | "2xl"
  | "3xl"
  | "icon";
type Shape = "pill" | "rounded" | "square";

function variantOf(v: ConfigValues): Variant {
  const s = String(v.variant);
  return (
    ["elevated", "filled", "tonal", "outlined", "text"] as const
  ).includes(s as Variant)
    ? (s as Variant)
    : "filled";
}

function sizeOf(v: ConfigValues): Size {
  const s = String(v.size);
  return (
    ["xs", "sm", "default", "md", "xl", "lg", "2xl", "3xl", "icon"] as const
  ).includes(s as Size)
    ? (s as Size)
    : "default";
}

export const BLOOM_BUTTON_CONFIGURATOR: ConfiguratorSpec = {
  component: "BloomButton",
  controls: [
    {
      key: "variant",
      label: "Variant",
      type: "select",
      options: ["elevated", "filled", "tonal", "outlined", "text"],
      defaultValue: "filled",
    },
    {
      key: "size",
      label: "Size",
      type: "select",
      options: ["xs", "sm", "default", "md", "xl", "lg", "2xl", "3xl", "icon"],
      defaultValue: "default",
    },
    {
      key: "color",
      label: "Color",
      type: "select",
      options: ["primary", "danger"],
      defaultValue: "primary",
    },
    {
      key: "shape",
      label: "Shape",
      type: "select",
      options: ["pill", "rounded", "square"],
      defaultValue: "pill",
    },
    { key: "loading", label: "Loading", type: "boolean", defaultValue: false },
    {
      key: "disabled",
      label: "Disabled",
      type: "boolean",
      defaultValue: false,
    },
    { key: "toggle", label: "Toggle", type: "boolean", defaultValue: false },
  ],
  render: (v: ConfigValues) => (
    <BloomButton
      variant={variantOf(v)}
      size={sizeOf(v)}
      color={String(v.color) === "danger" ? "danger" : "primary"}
      shape={
        (["pill", "rounded", "square"] as const).includes(
          String(v.shape) as Shape,
        )
          ? (String(v.shape) as Shape)
          : "pill"
      }
      loading={Boolean(v.loading)}
      disabled={Boolean(v.disabled)}
      toggle={Boolean(v.toggle)}
      icon={<Icon name="bolt" />}
    >
      Bloom
    </BloomButton>
  ),
  code: (v: ConfigValues) =>
    `<BloomButton variant="${variantOf(v)}" size="${sizeOf(v)}"${v.loading ? " loading" : ""}${v.disabled ? " disabled" : ""}${v.toggle ? " toggle" : ""}>\n  Bloom\n</BloomButton>`,
};
