import { cva } from "class-variance-authority";
import { FOCUS_RING_CLASS } from "./focus-ring";

/**
 * Shared M3 Expressive button style, size, colour, and shape system.
 *
 * Single source of truth for `Button` (and `LinkButton`, which renders
 * `Button`'s `href` branch) on Web (`@xoroh/kern`).
 *
 * Primary M3 Sources:
 * - `androidx.compose.material3.tokens.Button{XSmall,Small,Medium,Large,XLarge}Tokens`
 * - `androidx.compose.material3.ButtonDefaults` & `ToggleButtonDefaults`
 * - `material-components/material-web` `button/internal/*.scss`
 * - `https://m3.material.io/components/buttons/specs`
 */

/**
 * The M3 Expressive 5-size ladder — exactly the spec, nothing in between:
 *
 * | Kern key | M3 size | Height | Padding | Icon | Square corner | Pressed corner | Outline |
 * |----------|---------|--------|---------|------|---------------|----------------|---------|
 * | `xs`     | XSmall  | 32px   | 12px    | 20px | medium (12)   | small (8)      | 1px     |
 * | `sm`     | Small   | 40px   | 16px    | 20px | medium (12)   | small (8)      | 1px     |
 * | `md`     | Medium  | 56px   | 24px    | 24px | large (16)    | medium (12)    | 1px     |
 * | `lg`     | Large   | 96px   | 48px    | 32px | extra-large (28) | large (16)  | 2px     |
 * | `xl`     | XLarge  | 136px  | 64px    | 40px | extra-large (28) | large (16)  | 3px     |
 *
 * `sm` (Small, 40px) is the M3 default. Icon-only buttons are `IconButton`.
 */
export const BUTTON_EXPRESSIVE_SIZE_LADDER = {
  xs: {
    m3Size: "XSmall",
    heightPx: 32,
    paddingInlinePx: 12,
    gapPx: 4,
    iconPx: 20,
    typographyRole: "label-large",
    squareCorner: "medium",
    pressedCorner: "small",
    outlineWidthPx: 1,
  },
  sm: {
    m3Size: "Small",
    heightPx: 40,
    paddingInlinePx: 16,
    gapPx: 8,
    iconPx: 20,
    typographyRole: "label-large",
    squareCorner: "medium",
    pressedCorner: "small",
    outlineWidthPx: 1,
  },
  md: {
    m3Size: "Medium",
    heightPx: 56,
    paddingInlinePx: 24,
    gapPx: 8,
    iconPx: 24,
    typographyRole: "title-medium",
    squareCorner: "large",
    pressedCorner: "medium",
    outlineWidthPx: 1,
  },
  lg: {
    m3Size: "Large",
    heightPx: 96,
    paddingInlinePx: 48,
    gapPx: 12,
    iconPx: 32,
    typographyRole: "headline-small",
    squareCorner: "extra-large",
    pressedCorner: "large",
    outlineWidthPx: 2,
  },
  xl: {
    m3Size: "XLarge",
    heightPx: 136,
    paddingInlinePx: 64,
    gapPx: 16,
    iconPx: 40,
    typographyRole: "headline-large",
    squareCorner: "extra-large",
    pressedCorner: "large",
    outlineWidthPx: 3,
  },
} as const;

/** Ordered ascending list of button sizes. */
export const BUTTON_SIZES_ORDERED = ["xs", "sm", "md", "lg", "xl"] as const;

/** Button sizes mapped onto the 3-step `KernSize` density foundation. */
export const BUTTON_SIZE_TO_KERN_SIZE = {
  xs: "sm",
  sm: "md",
  md: "lg",
  lg: "lg",
  xl: "lg",
} as const;

/**
 * Base: flat `before:` state layer for hover (8%), focus (10%), and CSS/reduced-motion
 * active press (10%). When a pointer ripple is active (`data-rippling`), the flat
 * `:active` layer steps aside (`data-[rippling]:active:before:opacity-0`).
 */
export const buttonBaseClass = `kern-button relative inline-flex min-w-12 shrink-0 cursor-pointer items-center justify-center rounded-[var(--comp-button-container-shape,var(--sys-shape-corner-full))] font-medium tracking-[0.1px] whitespace-nowrap transition-[color,background-color,border-color,box-shadow,border-radius] duration-200 ease-(--sys-motion-easing-standard) outline-none select-none ${FOCUS_RING_CLASS} disabled:pointer-events-none disabled:cursor-not-allowed disabled:shadow-none aria-disabled:cursor-not-allowed aria-disabled:shadow-none after:absolute after:content-[''] before:absolute before:inset-0 before:rounded-[inherit] before:content-[''] before:opacity-0 before:transition-opacity before:duration-150 hover:before:opacity-[var(--sys-state-hover)] focus-visible:before:opacity-[var(--sys-state-focus)] active:before:opacity-[var(--sys-state-press)] data-[rippling]:active:before:opacity-0 disabled:before:opacity-0 aria-disabled:before:opacity-0 [&_svg]:shrink-0`;

export const buttonVariantClasses = {
  elevated:
    "bg-(--sys-color-surface-container-low) text-(--sys-color-primary) shadow-(--sys-elevation-level1) hover:shadow-(--sys-elevation-level2) active:shadow-(--sys-elevation-level1) before:bg-(--sys-color-primary) disabled:bg-(--sys-color-on-surface)/12 disabled:text-(--sys-color-on-surface)/38",
  filled:
    "bg-(--sys-color-primary) text-(--sys-color-on-primary) hover:shadow-(--sys-elevation-level1) active:shadow-none before:bg-(--sys-color-on-primary) disabled:bg-(--sys-color-on-surface)/12 disabled:text-(--sys-color-on-surface)/38",
  tonal:
    "bg-(--sys-color-secondary-container) text-(--sys-color-on-secondary-container) hover:shadow-(--sys-elevation-level1) active:shadow-none before:bg-(--sys-color-on-secondary-container) disabled:bg-(--sys-color-on-surface)/12 disabled:text-(--sys-color-on-surface)/38",
  outlined:
    "border border-(--sys-color-outline) text-(--sys-color-primary) before:bg-(--sys-color-primary) focus-visible:border-(--sys-color-primary) disabled:border-(--sys-color-on-surface)/12 disabled:bg-transparent disabled:text-(--sys-color-on-surface)/38",
  text: "text-(--sys-color-primary) before:bg-(--sys-color-primary) disabled:bg-transparent disabled:text-(--sys-color-on-surface)/38",
} as const;

/**
 * Geometry per size. `after:` extends the touch target to ≥48px on the two
 * small sizes (M3 minimum target); larger sizes already exceed it.
 */
export const buttonSizeBaseClasses = {
  xs: "h-8 gap-1 px-3 text-sm leading-5 after:-inset-2 [&_svg]:size-5",
  sm: "h-10 gap-2 px-4 text-sm leading-5 after:-inset-1 [&_svg]:size-5",
  md: "h-14 gap-2 px-6 text-base leading-6 [&_svg]:size-6",
  lg: "h-24 gap-3 px-12 text-2xl leading-8 font-normal [&_svg]:size-8",
  xl: "h-34 gap-4 px-16 text-[32px] leading-10 font-normal [&_svg]:size-10",
} as const;

/** M3 Expressive press corner morph (`Button` with `morph`, the default). */
export const buttonPressMorphClasses = {
  xs: "active:rounded-(--sys-shape-corner-small)",
  sm: "active:rounded-(--sys-shape-corner-small)",
  md: "active:rounded-(--sys-shape-corner-medium)",
  lg: "active:rounded-(--sys-shape-corner-large)",
  xl: "active:rounded-(--sys-shape-corner-large)",
} as const;

/** M3 Expressive square shape per size (XS 12 / S 12 / M 16 / L 28 / XL 28). */
const squareCornerBySize = {
  xs: "rounded-(--sys-shape-corner-medium)",
  sm: "rounded-(--sys-shape-corner-medium)",
  md: "rounded-(--sys-shape-corner-large)",
  lg: "rounded-(--sys-shape-corner-extra-large)",
  xl: "rounded-(--sys-shape-corner-extra-large)",
} as const;

const SIZES = BUTTON_SIZES_ORDERED;

export const buttonSharedCompoundVariants = [
  // Danger colour role across all 5 M3 variants
  {
    variant: "filled",
    color: "danger",
    class:
      "bg-(--sys-color-error) text-(--sys-color-on-error) before:bg-(--sys-color-on-error) disabled:bg-(--sys-color-on-surface)/12 disabled:text-(--sys-color-on-surface)/38",
  },
  {
    variant: "tonal",
    color: "danger",
    class:
      "bg-(--sys-color-error-container) text-(--sys-color-on-error-container) before:bg-(--sys-color-on-error-container) disabled:bg-(--sys-color-on-surface)/12 disabled:text-(--sys-color-on-surface)/38",
  },
  {
    variant: "elevated",
    color: "danger",
    class:
      "text-(--sys-color-error) before:bg-(--sys-color-error) disabled:bg-(--sys-color-on-surface)/12 disabled:text-(--sys-color-on-surface)/38",
  },
  {
    variant: "outlined",
    color: "danger",
    class:
      "border-(--sys-color-error) text-(--sys-color-error) before:bg-(--sys-color-error) disabled:border-(--sys-color-on-surface)/12 disabled:bg-transparent disabled:text-(--sys-color-on-surface)/38",
  },
  {
    variant: "text",
    color: "danger",
    class:
      "text-(--sys-color-error) before:bg-(--sys-color-error) disabled:bg-transparent disabled:text-(--sys-color-on-surface)/38",
  },
  // M3 text button: tighter horizontal padding per size
  { variant: "text", size: "xs", class: "px-3" },
  { variant: "text", size: "sm", class: "px-3" },
  { variant: "text", size: "md", class: "px-4" },
  { variant: "text", size: "lg", class: "px-8" },
  { variant: "text", size: "xl", class: "px-12" },
  // M3 Expressive outline width scaling on L (2px) and XL (3px)
  { variant: "outlined", size: "lg", class: "border-2" },
  { variant: "outlined", size: "xl", class: "border-[3px]" },
  // Square shape per size
  ...SIZES.map((size) => ({
    shape: "square" as const,
    size,
    class: squareCornerBySize[size],
  })),
  // M3 Expressive toggle colours (elevated, filled, tonal, outlined)
  {
    variant: "elevated",
    toggle: true,
    selected: true,
    class:
      "bg-(--sys-color-primary) text-(--sys-color-on-primary) before:bg-(--sys-color-on-primary)",
  },
  {
    variant: "filled",
    toggle: true,
    selected: false,
    class:
      "bg-(--sys-color-surface-container) text-(--sys-color-on-surface-variant) before:bg-(--sys-color-on-surface-variant)",
  },
  {
    variant: "tonal",
    toggle: true,
    selected: true,
    class:
      "bg-(--sys-color-secondary) text-(--sys-color-on-secondary) before:bg-(--sys-color-on-secondary)",
  },
  {
    variant: "outlined",
    toggle: true,
    selected: false,
    color: "primary",
    class: "text-(--sys-color-on-surface) before:bg-(--sys-color-on-surface)",
  },
  {
    variant: "outlined",
    toggle: true,
    selected: true,
    class:
      "border-transparent bg-(--sys-color-inverse-surface) text-(--sys-color-inverse-on-surface) before:bg-(--sys-color-inverse-on-surface)",
  },
] as const;

/** Toggle selected: round → square, square → round (M3 Expressive shape swap). */
export const buttonToggleMorphCompoundVariants = [
  ...SIZES.map((size) => ({
    toggle: true as const,
    selected: true as const,
    shape: "pill" as const,
    size,
    class: squareCornerBySize[size],
  })),
  {
    toggle: true as const,
    selected: true as const,
    shape: "square" as const,
    class:
      "rounded-[var(--comp-button-container-shape,var(--sys-shape-corner-full))]",
  },
] as const;

/**
 * Factory for the shared CVA button variants. The `morph` variant switches
 * the M3 Expressive shape motion (press corner tightening + toggle shape
 * swap) on or off; ripple and state layers are unaffected.
 */
export function createButtonVariants() {
  return cva(buttonBaseClass, {
    variants: {
      variant: buttonVariantClasses,
      color: {
        primary: "",
        danger: "",
      },
      size: buttonSizeBaseClasses,
      shape: {
        pill: "",
        square: "",
      },
      morph: {
        true: "",
        false: "",
      },
      block: {
        true: "w-full",
        false: "",
      },
      toggle: {
        true: "",
        false: "",
      },
      selected: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      ...buttonSharedCompoundVariants,
      ...SIZES.map((size) => ({
        morph: true as const,
        size,
        class: buttonPressMorphClasses[size],
      })),
      ...buttonToggleMorphCompoundVariants.map((v) => ({
        ...v,
        morph: true as const,
      })),
    ],
    defaultVariants: {
      variant: "filled",
      color: "primary",
      size: "sm",
      shape: "pill",
      morph: true,
      block: false,
      toggle: false,
      selected: false,
    },
  });
}
