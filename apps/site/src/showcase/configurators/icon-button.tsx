import {
  IconButton,
  type IconButtonProps,
  type IconButtonVariant,
} from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ConfiguratorSpec, ConfigValues } from "../configurator";

type IconButtonSize = NonNullable<IconButtonProps["size"]>;
type IconButtonShape = NonNullable<IconButtonProps["shape"]>;
type IconButtonWidth = NonNullable<IconButtonProps["width"]>;

const VARIANTS = ["standard", "filled", "tonal", "outlined"] as const;
const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const SHAPES = ["pill", "square"] as const;
const WIDTHS = ["default", "narrow", "wide"] as const;

function variantOf(v: ConfigValues): IconButtonVariant {
  return typeof v.variant === "string" &&
    (VARIANTS as readonly string[]).includes(v.variant)
    ? (v.variant as IconButtonVariant)
    : "standard";
}

function sizeOf(v: ConfigValues): IconButtonSize {
  return typeof v.size === "string" &&
    (SIZES as readonly string[]).includes(v.size)
    ? (v.size as IconButtonSize)
    : "sm";
}

function shapeOf(v: ConfigValues): IconButtonShape {
  return typeof v.shape === "string" &&
    (SHAPES as readonly string[]).includes(v.shape)
    ? (v.shape as IconButtonShape)
    : "pill";
}

function widthOf(v: ConfigValues): IconButtonWidth {
  return typeof v.width === "string" &&
    (WIDTHS as readonly string[]).includes(v.width)
    ? (v.width as IconButtonWidth)
    : "default";
}

export function __edge_variantOf(v: ConfigValues): IconButtonVariant {
  return variantOf(v);
}

function propsOf(v: ConfigValues): string {
  const out: string[] = [`label="Bookmark"`];
  if (variantOf(v) !== "standard") out.push(`variant="${variantOf(v)}"`);
  if (sizeOf(v) !== "sm") out.push(`size="${sizeOf(v)}"`);
  if (shapeOf(v) !== "pill") out.push(`shape="${shapeOf(v)}"`);
  if (widthOf(v) !== "default") out.push(`width="${widthOf(v)}"`);
  if (v.morph === false) out.push(`morph={false}`);
  if (v.toggle === true) out.push("toggle");
  if (v.loading === true) out.push("loading");
  if (v.disabled === true) out.push("disabled");
  out.push(`icon={<Icon name="bookmark" />}`);
  return ` ${out.join(" ")}`;
}

export const ICON_BUTTON_CONFIGURATOR: ConfiguratorSpec = {
  id: "icon-button-knobs",
  title: "Playground",
  description:
    "Four M3 surface treatments across five expressive sizes, two shapes, three widths, toggle mode, and press ripple.",
  controls: [
    {
      kind: "select",
      name: "variant",
      label: "Variant",
      options: [...VARIANTS],
      default: "standard",
    },
    {
      kind: "select",
      name: "size",
      label: "Size",
      options: [...SIZES],
      default: "sm",
    },
    {
      kind: "select",
      name: "shape",
      label: "Shape",
      options: [...SHAPES],
      default: "pill",
    },
    {
      kind: "select",
      name: "width",
      label: "Width",
      options: [...WIDTHS],
      default: "default",
    },
    {
      kind: "boolean",
      name: "morph",
      label: "Corner morph",
      default: true,
    },
    {
      kind: "boolean",
      name: "toggle",
      label: "Toggle",
      default: false,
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
    <IconButton
      key={`${variantOf(v)}-${sizeOf(v)}-${shapeOf(v)}-${widthOf(v)}-${v.morph !== false}-${v.toggle === true}`}
      variant={variantOf(v)}
      size={sizeOf(v)}
      shape={shapeOf(v)}
      width={widthOf(v)}
      morph={v.morph !== false}
      toggle={v.toggle === true}
      loading={v.loading === true}
      disabled={v.disabled === true}
      icon={<Icon name="bookmark" />}
      selectedIcon={<Icon name="bookmark" filled />}
      label="Bookmark"
    />
  ),
  code: (v) => `<IconButton${propsOf(v)} />`,
};
