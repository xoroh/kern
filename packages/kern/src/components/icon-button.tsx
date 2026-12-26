import { cva, type VariantProps } from "class-variance-authority";
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useId,
  useState,
} from "react";
import { assignRef } from "../utils/assignRef";
import { cn } from "../utils/cn";
import { attachRipple } from "../utils/ripple";
import { CircularProgress } from "./circular-progress";
import { FOCUS_RING_CLASS } from "./focus-ring";

const ICON_BUTTON_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

/** M3 Expressive icon button square corners per size (XS 12 / S 12 / M 16 / L 28 / XL 28). */
const ICON_BUTTON_SQUARE = {
  xs: "rounded-(--sys-shape-corner-medium)",
  sm: "rounded-(--sys-shape-corner-medium)",
  md: "rounded-(--sys-shape-corner-large)",
  lg: "rounded-(--sys-shape-corner-extra-large)",
  xl: "rounded-(--sys-shape-corner-extra-large)",
} as const;

/** M3 Expressive pressed corners per size (XS 8 / S 8 / M 12 / L 16 / XL 16). */
const ICON_BUTTON_PRESSED = {
  xs: "active:rounded-(--sys-shape-corner-small)",
  sm: "active:rounded-(--sys-shape-corner-small)",
  md: "active:rounded-(--sys-shape-corner-medium)",
  lg: "active:rounded-(--sys-shape-corner-large)",
  xl: "active:rounded-(--sys-shape-corner-large)",
} as const;

const ICON_BUTTON_DEFAULT_WIDTH = {
  xs: "size-8",
  sm: "size-10",
  md: "size-14",
  lg: "size-24",
  xl: "size-34",
} as const;

/** M3 Expressive narrow widths per size (XS 28 / S 32 / M 48 / L 64 / XL 104). */
const ICON_BUTTON_NARROW = {
  xs: "h-8 w-7",
  sm: "h-10 w-8",
  md: "h-14 w-12",
  lg: "h-24 w-16",
  xl: "h-34 w-26",
} as const;

/** M3 Expressive wide widths per size (XS 40 / S 52 / M 72 / L 128 / XL 184). */
const ICON_BUTTON_WIDE = {
  xs: "h-8 w-10",
  sm: "h-10 w-13",
  md: "h-14 w-18",
  lg: "h-24 w-32",
  xl: "h-34 w-46",
} as const;

/**
 * M3 Expressive icon button. Hover/focus use the flat `before:` state layer;
 * the press state is the `<Ripple />`. Disabled paints the M3 split: 12%
 * on-surface container, 38% on-surface icon.
 */
const iconButtonVariants = cva(
  `kern-icon-button group relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--sys-shape-corner-full) outline-none transition-[width,height,color,background-color,border-color,border-radius] duration-200 ease-(--sys-motion-easing-standard) select-none ${FOCUS_RING_CLASS} disabled:pointer-events-none disabled:text-(--sys-color-on-surface)/38 aria-disabled:pointer-events-none aria-disabled:text-(--sys-color-on-surface)/38 after:absolute after:content-[''] before:absolute before:inset-0 before:rounded-[inherit] before:content-[''] before:opacity-0 before:transition-opacity before:duration-150 hover:before:opacity-[var(--sys-state-hover)] focus-visible:before:opacity-[var(--sys-state-focus)] active:before:opacity-[var(--sys-state-press)] data-[rippling]:active:before:opacity-0 disabled:before:opacity-0 aria-disabled:before:opacity-0 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
  {
    variants: {
      variant: {
        standard:
          "text-(--sys-color-on-surface-variant) before:bg-(--sys-color-on-surface-variant)",
        filled:
          "bg-(--sys-color-primary) text-(--sys-color-on-primary) before:bg-(--sys-color-on-primary) disabled:bg-(--sys-color-on-surface)/12 aria-disabled:bg-(--sys-color-on-surface)/12",
        tonal:
          "bg-(--sys-color-secondary-container) text-(--sys-color-on-secondary-container) before:bg-(--sys-color-on-secondary-container) disabled:bg-(--sys-color-on-surface)/12 aria-disabled:bg-(--sys-color-on-surface)/12",
        outlined:
          "border border-(--sys-color-outline-variant) text-(--sys-color-on-surface-variant) before:bg-(--sys-color-on-surface-variant) disabled:border-(--sys-color-on-surface)/12 aria-disabled:border-(--sys-color-on-surface)/12",
      },
      /** M3 Expressive sizes: XS 32 · S 40 (default) · M 56 · L 96 · XL 136. */
      size: {
        xs: "after:-inset-2 [&_svg]:size-5",
        sm: "after:-inset-2 [&_svg]:size-6",
        md: "[&_svg]:size-6",
        lg: "[&_svg]:size-8",
        xl: "[&_svg]:size-10",
      },
      shape: {
        pill: "",
        square: "",
      },
      width: {
        narrow: "",
        default: "",
        wide: "",
      },
      morph: {
        true: "",
        false: "",
      },
      selected: {
        true: "",
        false: "",
      },
      toggle: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "standard",
        selected: true,
        class: "text-(--sys-color-primary) before:bg-(--sys-color-primary)",
      },
      {
        variant: "filled",
        selected: true,
        class: "bg-(--sys-color-primary) text-(--sys-color-on-primary)",
      },
      {
        variant: "filled",
        toggle: true,
        selected: false,
        class:
          "bg-(--sys-color-surface-container-highest) text-(--sys-color-primary) before:bg-(--sys-color-primary)",
      },
      {
        variant: "tonal",
        selected: true,
        class:
          "bg-(--sys-color-secondary-container) text-(--sys-color-on-secondary-container) before:bg-(--sys-color-on-secondary-container)",
      },
      {
        variant: "tonal",
        toggle: true,
        selected: false,
        class:
          "bg-(--sys-color-surface-container-highest) text-(--sys-color-on-surface-variant) before:bg-(--sys-color-on-surface-variant)",
      },
      {
        variant: "outlined",
        selected: true,
        class:
          "bg-(--sys-color-inverse-surface) text-(--sys-color-inverse-on-surface) border-transparent before:bg-(--sys-color-inverse-on-surface)",
      },
      ...ICON_BUTTON_SIZES.map((size) => ({
        width: "default" as const,
        size,
        class: ICON_BUTTON_DEFAULT_WIDTH[size],
      })),
      ...ICON_BUTTON_SIZES.map((size) => ({
        width: "narrow" as const,
        size,
        class: ICON_BUTTON_NARROW[size],
      })),
      ...ICON_BUTTON_SIZES.map((size) => ({
        width: "wide" as const,
        size,
        class: ICON_BUTTON_WIDE[size],
      })),
      ...ICON_BUTTON_SIZES.map((size) => ({
        shape: "square" as const,
        size,
        class: ICON_BUTTON_SQUARE[size],
      })),
      ...ICON_BUTTON_SIZES.map((size) => ({
        morph: true as const,
        size,
        class: ICON_BUTTON_PRESSED[size],
      })),
      ...ICON_BUTTON_SIZES.map((size) => ({
        morph: true as const,
        toggle: true as const,
        selected: true as const,
        shape: "pill" as const,
        size,
        class: ICON_BUTTON_SQUARE[size],
      })),
      {
        morph: true,
        toggle: true,
        selected: true,
        shape: "square",
        class: "rounded-(--sys-shape-corner-full)",
      },
    ],
    defaultVariants: {
      variant: "standard",
      size: "sm",
      shape: "pill",
      width: "default",
      morph: true,
      selected: false,
      toggle: false,
    },
  },
);

export type IconButtonVariant = NonNullable<
  VariantProps<typeof iconButtonVariants>["variant"]
>;
export type IconButtonSize = NonNullable<
  VariantProps<typeof iconButtonVariants>["size"]
>;
export type IconButtonShape = NonNullable<
  VariantProps<typeof iconButtonVariants>["shape"]
>;
export type IconButtonWidth = NonNullable<
  VariantProps<typeof iconButtonVariants>["width"]
>;

export type IconButtonProps = Omit<
  ComponentPropsWithRef<"button">,
  "children" | "value" | "defaultValue"
> &
  VariantProps<typeof iconButtonVariants> & {
    /** Icon glyph. Sized by `size` (20/24/24/32/40px). */
    icon: ReactNode;
    /** Optional alternate icon swapped in when `toggle` is selected (M3 filled glyph). */
    selectedIcon?: ReactNode;
    /**
     * Accessible name AND tooltip text. Optional ONLY in the type so a missing
     * name is caught by the runtime warning rather than silenced by `""`.
     */
    label?: string;
    /**
     * Alternate accessible name and tooltip text when `toggle` is selected
     * (e.g. "Remove from favorites" vs "Add to favorites").
     */
    selectedLabel?: string;

    /** Enables two-state toggle behaviour (`aria-pressed`). */
    toggle?: boolean;
    /** Controlled pressed state (only when `toggle` is set). */
    pressed?: boolean;
    /** Uncontrolled initial pressed state (only when `toggle` is set). */
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
    /** Shows the embedded progress indicator and blocks interaction. */
    loading?: boolean;
    /**
     * Soft-disabled: paints the disabled treatment but stays focusable, so the
     * control remains discoverable in toolbars.
     */
    softDisabled?: boolean;
    /** Mirrors the icon horizontally in RTL contexts (`rtl:scale-x-[-1]`). */
    flipIcon?: boolean;
  };

export function IconButton({
  variant,
  size,
  shape,
  width,
  morph,
  selected,
  icon,
  selectedIcon,
  label,
  selectedLabel,
  toggle = false,
  pressed,
  defaultPressed = false,
  onPressedChange,
  loading = false,
  softDisabled = false,
  flipIcon = false,
  disabled = false,
  type = "button",
  className,
  ref,
  ...props
}: IconButtonProps) {
  const tooltipId = useId();
  const controlled = pressed !== undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultPressed);
  const isPressed = toggle ? (controlled ? pressed : uncontrolled) : false;

  if (
    process.env.NODE_ENV !== "production" &&
    !label &&
    !props["aria-label"] &&
    !props["aria-labelledby"]
  ) {
    console.warn(
      "IconButton: `label` is missing. An icon button has no visible text, so `label` is required for both the accessible name and the tooltip.",
    );
  }

  const toggleState = () => {
    if (!controlled) setUncontrolled(!isPressed);
    onPressedChange?.(!isPressed);
  };

  const blocked = disabled || loading || softDisabled;
  const activeIcon = toggle && isPressed && selectedIcon ? selectedIcon : icon;

  return (
    <button
      type={type}
      data-slot="icon-button"
      data-variant={variant}
      data-selected={isPressed || undefined}
      data-loading={loading || undefined}
      aria-label={isPressed && selectedLabel ? selectedLabel : label}
      aria-pressed={toggle ? isPressed : undefined}
      aria-disabled={blocked || undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading || undefined}
      className={cn(
        iconButtonVariants({
          variant,
          size,
          shape,
          width,
          morph,
          selected: isPressed,
          toggle,
        }),
        className,
      )}
      ref={(node) => {
        attachRipple(node);
        assignRef(ref, node);
      }}
      {...props}
      onClick={(event) => {
        if (softDisabled || loading) {
          event.preventDefault();
          return;
        }
        if (toggle) toggleState();
        props.onClick?.(event);
      }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex items-center justify-center",
          flipIcon && "rtl:scale-x-[-1]",
        )}
      >
        {loading ? (
          <CircularProgress size="sm" label="Loading" aria-hidden="true" />
        ) : (
          activeIcon
        )}
      </span>
      {label ? (
        <span
          id={tooltipId}
          role="tooltip"
          data-slot="icon-button-tooltip"
          className="pointer-events-none absolute start-1/2 top-[calc(100%+6px)] z-10 -translate-x-1/2 scale-95 rounded-(--sys-shape-corner-extra-small) bg-(--sys-color-inverse-surface) px-2 py-1 text-xs whitespace-nowrap text-(--sys-color-inverse-on-surface) opacity-0 transition-opacity delay-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {isPressed && selectedLabel ? selectedLabel : label}
        </span>
      ) : null}
    </button>
  );
}

export { iconButtonVariants };
