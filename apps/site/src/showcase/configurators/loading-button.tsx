import { LoadingButton } from "@xoroh/kern";
import type { ConfiguratorSpec, ConfigValues } from "../configurator";

const VARIANTS = ["filled", "tonal", "elevated", "outlined", "text"] as const;
type Variant = (typeof VARIANTS)[number];

function variantOf(v: ConfigValues): Variant {
  return typeof v.variant === "string" &&
    (VARIANTS as readonly string[]).includes(v.variant)
    ? (v.variant as Variant)
    : "filled";
}

export function __edge_loadingButtonVariantOf(v: ConfigValues): Variant {
  return variantOf(v);
}

function propsOf(v: ConfigValues): string {
  const out: string[] = [];
  if (v.loading !== false) out.push("loading");
  if (variantOf(v) !== "filled") out.push(`variant="${variantOf(v)}"`);
  if (v.determinate === true) out.push("value={0.65}");
  return out.length > 0 ? ` ${out.join(" ")}` : "";
}

export const LOADING_BUTTON_CONFIGURATOR: ConfiguratorSpec = {
  id: "loading-button-knobs",
  title: "Playground",
  description:
    "Button with built-in indeterminate or determinate progress indicator that locks its width while running.",
  controls: [
    {
      kind: "boolean",
      name: "loading",
      label: "Loading",
      default: true,
    },
    {
      kind: "select",
      name: "variant",
      label: "Variant",
      options: [...VARIANTS],
      default: "filled",
    },
    {
      kind: "boolean",
      name: "determinate",
      label: "Determinate (65%)",
      default: false,
    },
  ],
  render: (v) => (
    <LoadingButton
      loading={v.loading !== false}
      variant={variantOf(v)}
      value={v.determinate === true ? 0.65 : undefined}
    >
      Save changes
    </LoadingButton>
  ),
  code: (v) => `<LoadingButton${propsOf(v)}>Save changes</LoadingButton>`,
};
