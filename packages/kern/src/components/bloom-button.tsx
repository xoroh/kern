import type { LoadingIndicatorStyle } from "@xoroh/kern-m3";
import { BUTTON_SPRING_TOKENS } from "@xoroh/kern-tokens";
import type { VariantProps } from "class-variance-authority";
import type {
  ComponentPropsWithoutRef,
  ComponentPropsWithRef,
  ReactNode,
} from "react";
import { useState } from "react";
import { cn } from "../utils/cn";
import {
  BUTTON_EXPRESSIVE_SIZE_LADDER,
  BUTTON_SIZE_TO_KERN_SIZE,
  BUTTON_SIZES_ORDERED,
  createButtonVariants,
} from "./button-shared";
import { CircularProgress } from "./circular-progress";

// Keep the `defaultVariants` AST node in `bloom-button.tsx` for `generate-props.mjs`.
const _bloomButtonDefaultVariants = {
  defaultVariants: {
    variant: "filled",
    color: "primary",
    size: "default",
    shape: "pill",
    block: false,
    toggle: false,
    selected: false,
  },
} as const;
void _bloomButtonDefaultVariants;

const bloomButtonVariants = createButtonVariants({
  morphOnPress: false,
  morphOnToggle: false,
});

export {
  BUTTON_EXPRESSIVE_SIZE_LADDER,
  BUTTON_SIZE_TO_KERN_SIZE,
  BUTTON_SIZES_ORDERED,
  BUTTON_SPRING_TOKENS,
  bloomButtonVariants,
};

export const bloomButtonMotionClass = `kern-bloom-button group/button transition-[transform,color,background-color,border-color,box-shadow] duration-[var(--sys-motion-duration-medium2)] ease-[var(--sys-motion-spring-spatial-default)] active:scale-[0.97] active:duration-[var(--sys-motion-duration-short3)] active:ease-[var(--sys-motion-spring-spatial-fast)] motion-reduce:transform-none motion-reduce:active:scale-100`;

type BloomButtonCvaProps = VariantProps<typeof bloomButtonVariants>;
export type BloomButtonVariant = NonNullable<BloomButtonCvaProps["variant"]>;
export type BloomButtonColor = NonNullable<BloomButtonCvaProps["color"]>;
export type BloomButtonSize = NonNullable<BloomButtonCvaProps["size"]>;
export type BloomButtonShape = NonNullable<BloomButtonCvaProps["shape"]>;
export type BloomButtonIconPosition = "start" | "end";

type BloomButtonSharedProps = BloomButtonCvaProps & {
  toggle?: boolean;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  softDisabled?: boolean;
  flipIcon?: boolean;
  loading?: boolean;
  /** 0–1 determinate progress while loading. Omit for the loop. */
  loadingValue?: number;
  /** Style of the embedded indicator. Defaults to the M3 ring (`spinner`). */
  loaderStyle?: LoadingIndicatorStyle;
  icon?: ReactNode;
  iconPosition?: BloomButtonIconPosition;
  onHaptic?: (phase: "pressIn" | "pressOut") => void;
  testID?: string;
};

type BloomButtonAsButton = Omit<
  ComponentPropsWithRef<"button">,
  keyof BloomButtonSharedProps
> &
  BloomButtonSharedProps & {
    href?: undefined;
  };

type BloomButtonAsAnchor = Omit<
  ComponentPropsWithoutRef<"a">,
  keyof BloomButtonSharedProps
> &
  BloomButtonSharedProps & {
    href: string;
    disabled?: boolean;
  };

export type BloomButtonProps = BloomButtonAsButton | BloomButtonAsAnchor;

/**
 * `BloomButton` — Kern's shape-stable expressive button (D1022).
 *
 * The complement to the M3 Expressive morph buttons: the resting silhouette
 * NEVER changes (no corner morph on press/select — `morphOnPress/Toggle: false`).
 * All expressiveness comes from motion + light, driven only by Kern tokens:
 * spring press/release scale (`spatial-fast` in / `spatial-default` out),
 * radial state-layer bloom (`effects-default`, `medium1`), and a kinetic icon
 * micro-nudge. `PulseButton` is the attention-loop sibling; `BloomButton` is
 * press feedback — transient, not looping — with determinate loading support
 * (`loadingValue` + `loaderStyle` via `CircularProgress`).
 *
 * M3 sources: `androidx.compose.material3.ButtonTokens` + `ButtonDefaults`
 * (variant roles), `material-web/packages/button/internal/_shared.scss`
 * (state layers), `m3.material.io/components/buttons/specs` (expressive sizes),
 * `m3.material.io/styles/motion/overview` (spatial vs effects springs).
 */
export function BloomButton(props: BloomButtonProps) {
  const {
    className,
    variant,
    color,
    size,
    shape,
    block,
    toggle = false,
    pressed,
    defaultPressed = false,
    onPressedChange,
    softDisabled = false,
    flipIcon = false,
    loading = false,
    loadingValue,
    loaderStyle,
    icon,
    iconPosition = "start",
    onHaptic,
    disabled,
    children,
    testID,
  } = props;
  const controlled = pressed !== undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultPressed);

  if (process.env.NODE_ENV !== "production" && toggle && variant === "text") {
    console.warn(
      'BloomButton: M3 does not define a toggle text button (`variant="text"` with `toggle`). Use `filled`, `tonal`, `elevated`, or `outlined`.',
    );
  }

  const isSelected =
    toggle && variant !== "text"
      ? controlled
        ? (pressed ?? false)
        : uncontrolled
      : false;

  const flipToggle = () => {
    if (!toggle || variant === "text") return;
    const next = !isSelected;
    if (!controlled) setUncontrolled(next);
    onPressedChange?.(next);
  };

  const blocked = Boolean(disabled) || loading || softDisabled;
  const classes = cn(
    bloomButtonVariants({
      variant,
      color,
      size,
      shape,
      block,
      toggle,
      selected: isSelected,
    }),
    bloomButtonMotionClass,
    className,
  );
  const iconNode = icon ? (
    <span
      data-slot="bloom-icon"
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 transition-transform [transition-timing-function:var(--sys-motion-spring-spatial-fast)] [transition-duration:var(--sys-motion-duration-short3)] group-active/button:scale-[1.08] group-active/button:translate-x-[1.5px] motion-reduce:transition-none motion-reduce:group-active/button:scale-100 motion-reduce:group-active/button:translate-x-0",
        flipIcon && "rtl:scale-x-[-1]",
      )}
    >
      {icon}
    </span>
  ) : null;
  const bloomNode = (
    <span
      data-slot="bloom-bloom"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] bg-current opacity-0 scale-75 transition-[transform,opacity] [transition-timing-function:var(--sys-motion-spring-effects-default)] [transition-duration:var(--sys-motion-duration-medium1)] group-hover/button:opacity-[var(--sys-state-hover)] group-hover/button:scale-100 group-active/button:opacity-[var(--sys-state-press)] group-active/button:scale-100 motion-reduce:transition-none"
    />
  );
  const content = (
    <>
      {bloomNode}
      {loading ? (
        <CircularProgress
          data-slot="bloom-spinner"
          size="sm"
          value={loadingValue}
          loaderStyle={loaderStyle}
        />
      ) : null}
      {iconPosition === "start" ? iconNode : null}
      {children}
      {iconPosition === "end" ? iconNode : null}
    </>
  );

  if (typeof props.href === "string") {
    const {
      className: _c,
      variant: _v,
      color: _co,
      size: _s,
      shape: _sh,
      block: _b,
      toggle: _t,
      pressed: _p,
      defaultPressed: _dp,
      onPressedChange: _opc,
      softDisabled: _sd,
      flipIcon: _fi,
      loading: _l,
      loadingValue: _lv,
      loaderStyle: _ls,
      icon: _i,
      iconPosition: _ip,
      onHaptic: _oh,
      disabled: _d,
      children: _ch,
      testID: _tid,
      href,
      onClick,
      onPointerDown,
      onPointerUp,
      ...anchorProps
    } = props;
    return (
      <a
        data-slot="bloom-button"
        data-testid={testID}
        data-variant={variant ?? "filled"}
        data-color={color ?? "primary"}
        data-size={size ?? "default"}
        data-shape={shape ?? "pill"}
        data-shape-stable="true"
        data-selected={isSelected ? "" : undefined}
        role={blocked ? "link" : undefined}
        href={blocked ? undefined : href}
        aria-disabled={blocked || undefined}
        aria-busy={loading || undefined}
        tabIndex={disabled || loading ? -1 : undefined}
        className={classes}
        {...anchorProps}
        onPointerDown={(event) => {
          if (!blocked) onHaptic?.("pressIn");
          onPointerDown?.(event);
        }}
        onPointerUp={(event) => {
          if (!blocked) onHaptic?.("pressOut");
          onPointerUp?.(event);
        }}
        onClick={(event) => {
          if (blocked) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
          if (!event.defaultPrevented) flipToggle();
        }}
      >
        {content}
      </a>
    );
  }

  const {
    className: _cc,
    variant: _vv,
    color: _cco,
    size: _ss,
    shape: _ssh,
    block: _bb,
    toggle: _tt,
    pressed: _pp,
    defaultPressed: _ddp,
    onPressedChange: _oopc,
    softDisabled: _ssd,
    flipIcon: _ffi,
    loading: _ll,
    loadingValue: _llv,
    loaderStyle: _lls,
    icon: _ii,
    iconPosition: _iip,
    onHaptic: _ooh,
    children: _cch,
    testID: _ttid,
    onPointerDown,
    onPointerUp,
    onClick,
    ...buttonProps
  } = props;

  return (
    <button
      data-slot="bloom-button"
      data-testid={testID}
      data-variant={variant ?? "filled"}
      data-color={color ?? "primary"}
      data-size={size ?? "default"}
      data-shape={shape ?? "pill"}
      data-shape-stable="true"
      data-selected={isSelected ? "" : undefined}
      type={buttonProps.type ?? "button"}
      disabled={disabled}
      aria-disabled={softDisabled || undefined}
      aria-pressed={toggle && variant !== "text" ? isSelected : undefined}
      aria-busy={loading || undefined}
      className={classes}
      {...buttonProps}
      onPointerDown={(event) => {
        if (!blocked) onHaptic?.("pressIn");
        onPointerDown?.(event);
      }}
      onPointerUp={(event) => {
        if (!blocked) onHaptic?.("pressOut");
        onPointerUp?.(event);
      }}
      onClick={(event) => {
        if (blocked) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
        if (!event.defaultPrevented) flipToggle();
      }}
    >
      {content}
    </button>
  );
}
