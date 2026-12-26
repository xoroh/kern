import { Button } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ConfiguratorSpec, ConfigValues } from "../configurator";

/**
 * Button playground — the M3 Expressive common button.
 *
 * Every axis the Button owns: the five M3 styles (elevated/filled/tonal/
 * outlined/text), the five M3 Expressive sizes (xs/sm/md/lg/xl), the two M3
 * shapes (pill/square), the `morph` switch (press corner morph on/off — the
 * ripple always plays), plus icon, toggle, loading and disabled.
 */
type Variant = "elevated" | "filled" | "tonal" | "outlined" | "text";
type Size = "xs" | "sm" | "md" | "lg" | "xl";
type Color = "primary" | "danger";
type Shape = "pill" | "square";

const VARIANTS = ["filled", "tonal", "elevated", "outlined", "text"] as const;
const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

function pick<T extends string>(
  value: unknown,
  options: readonly T[],
  fallback: T,
): T {
  const s = String(value);
  return options.includes(s as T) ? (s as T) : fallback;
}

const variantOf = (v: ConfigValues): Variant =>
  pick(v.variant, VARIANTS, "filled");
const sizeOf = (v: ConfigValues): Size => pick(v.size, SIZES, "sm");
const colorOf = (v: ConfigValues): Color =>
  pick(v.color, ["primary", "danger"] as const, "primary");
const shapeOf = (v: ConfigValues): Shape =>
  pick(v.shape, ["pill", "square"] as const, "pill");
/** M3 defines no toggle text button. */
const toggleOf = (v: ConfigValues): boolean =>
  v.toggle === true && variantOf(v) !== "text";

function propsOf(v: ConfigValues): string {
  const out: string[] = [];
  if (variantOf(v) !== "filled") out.push(`variant="${variantOf(v)}"`);
  if (sizeOf(v) !== "sm") out.push(`size="${sizeOf(v)}"`);
  if (colorOf(v) !== "primary") out.push(`color="${colorOf(v)}"`);
  if (shapeOf(v) !== "pill") out.push(`shape="${shapeOf(v)}"`);
  if (v.morph === false) out.push("morph={false}");
  if (v.icon === true) out.push(`icon={<Icon name="add" />}`);
  if (toggleOf(v)) out.push("toggle");
  if (v.loading === true) out.push("loading");
  if (v.disabled === true) out.push("disabled");
  return out.length > 0 ? ` ${out.join(" ")}` : "";
}

export const BUTTON_CONFIGURATOR: ConfiguratorSpec = {
  id: "button-knobs",
  title: "Playground",
  description:
    "Press it: the ripple grows from where you touch. Turn morph off for the classic fixed silhouette.",
  controls: [
    {
      kind: "select",
      name: "variant",
      label: "Style",
      options: [...VARIANTS],
      default: "filled",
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
      options: ["pill", "square"],
      default: "pill",
    },
    {
      kind: "select",
      name: "color",
      label: "Color",
      options: ["primary", "danger"],
      default: "primary",
    },
    { kind: "boolean", name: "morph", label: "Shape morph", default: true },
    { kind: "boolean", name: "icon", label: "Leading icon", default: false },
    { kind: "boolean", name: "toggle", label: "Toggle", default: false },
    { kind: "boolean", name: "loading", label: "Loading", default: false },
    { kind: "boolean", name: "disabled", label: "Disabled", default: false },
  ],
  render: (v) => (
    <Button
      variant={variantOf(v)}
      size={sizeOf(v)}
      color={colorOf(v)}
      shape={shapeOf(v)}
      morph={v.morph !== false}
      icon={v.icon === true ? <Icon name="add" /> : undefined}
      toggle={toggleOf(v)}
      loading={v.loading === true}
      disabled={v.disabled === true}
    >
      Button
    </Button>
  ),
  code: (v) => `<Button${propsOf(v)}>Button</Button>`,
};
