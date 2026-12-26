import { SplitButton, type SplitButtonProps } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ConfiguratorSpec, ConfigValues } from "../configurator";

type SplitButtonSize = NonNullable<SplitButtonProps["size"]>;
type SplitButtonVariant = NonNullable<SplitButtonProps["variant"]>;

const VARIANTS = ["filled", "tonal", "outlined"] as const;
const SIZES = ["xs", "sm", "default", "md", "lg", "xl"] as const;

function variantOf(v: ConfigValues): SplitButtonVariant {
  return typeof v.variant === "string" &&
    (VARIANTS as readonly string[]).includes(v.variant)
    ? (v.variant as SplitButtonVariant)
    : "filled";
}

function sizeOf(v: ConfigValues): SplitButtonSize {
  return typeof v.size === "string" &&
    (SIZES as readonly string[]).includes(v.size)
    ? (v.size as SplitButtonSize)
    : "default";
}

export function __edge_splitButtonVariantOf(
  v: ConfigValues,
): SplitButtonVariant {
  return variantOf(v);
}

function propsOf(v: ConfigValues): string {
  const out: string[] = [`label="Send"`];
  if (variantOf(v) !== "filled") out.push(`variant="${variantOf(v)}"`);
  if (sizeOf(v) !== "default") out.push(`size="${sizeOf(v)}"`);
  if (v.withIcon === true) out.push(`icon={<Icon name="send" />}`);
  if (v.disabled === true) out.push("disabled");
  return ` ${out.join(" ")}`;
}

export const SPLIT_BUTTON_CONFIGURATOR: ConfiguratorSpec = {
  id: "split-button-knobs",
  title: "Playground",
  description:
    "Primary action paired with a trailing menu trigger that rotates 180° when opened.",
  controls: [
    {
      kind: "select",
      name: "variant",
      label: "Variant",
      options: [...VARIANTS],
      default: "filled",
    },
    {
      kind: "select",
      name: "size",
      label: "Size",
      options: [...SIZES],
      default: "default",
    },
    {
      kind: "boolean",
      name: "withIcon",
      label: "Icon",
      default: true,
    },
    {
      kind: "boolean",
      name: "disabled",
      label: "Disabled",
      default: false,
    },
  ],
  render: (v) => (
    <SplitButton
      label="Send"
      variant={variantOf(v)}
      size={sizeOf(v)}
      icon={v.withIcon === true ? <Icon name="send" /> : undefined}
      disabled={v.disabled === true}
      onClick={() => {}}
      actions={[
        { key: "schedule", label: "Schedule send" },
        { key: "draft", label: "Save draft" },
      ]}
    />
  ),
  code: (v) =>
    `<SplitButton${propsOf(v)}\n  actions={[\n    { key: "schedule", label: "Schedule send" },\n    { key: "draft", label: "Save draft" },\n  ]}\n/>`,
};
