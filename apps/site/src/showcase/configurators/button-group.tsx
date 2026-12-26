import {
  Button,
  ButtonGroup,
  type ButtonGroupProps,
  type ButtonVariant,
} from "@xoroh/kern";
import type { ConfiguratorSpec, ConfigValues } from "../configurator";

type ButtonGroupVariant = NonNullable<ButtonGroupProps["variant"]>;

const GROUP_VARIANTS = ["connected", "standard"] as const;
const ITEM_VARIANTS = ["filled", "tonal", "outlined"] as const;

function variantOf(v: ConfigValues): ButtonGroupVariant {
  return typeof v.variant === "string" &&
    (GROUP_VARIANTS as readonly string[]).includes(v.variant)
    ? (v.variant as ButtonGroupVariant)
    : "connected";
}

function itemVariantOf(v: ConfigValues): ButtonVariant {
  return typeof v.itemVariant === "string" &&
    (ITEM_VARIANTS as readonly string[]).includes(v.itemVariant)
    ? (v.itemVariant as ButtonVariant)
    : "tonal";
}

export function __edge_buttonGroupVariantOf(
  v: ConfigValues,
): ButtonGroupVariant {
  return variantOf(v);
}

export const BUTTON_GROUP_CONFIGURATOR: ConfiguratorSpec = {
  id: "button-group-knobs",
  title: "Playground",
  description:
    "Connected (joined inner corners) or standard (spaced) M3 Expressive button group.",
  controls: [
    {
      kind: "select",
      name: "variant",
      label: "Group variant",
      options: [...GROUP_VARIANTS],
      default: "connected",
    },
    {
      kind: "select",
      name: "itemVariant",
      label: "Button variant",
      options: [...ITEM_VARIANTS],
      default: "tonal",
    },
  ],
  render: (v) => (
    <ButtonGroup variant={variantOf(v)} aria-label="View options">
      <Button variant={itemVariantOf(v)}>Day</Button>
      <Button variant={itemVariantOf(v)}>Week</Button>
      <Button variant={itemVariantOf(v)}>Month</Button>
    </ButtonGroup>
  ),
  code: (v) =>
    `<ButtonGroup variant="${variantOf(v)}" aria-label="View options">\n  <Button variant="${itemVariantOf(v)}">Day</Button>\n  <Button variant="${itemVariantOf(v)}">Week</Button>\n  <Button variant="${itemVariantOf(v)}">Month</Button>\n</ButtonGroup>`,
};
