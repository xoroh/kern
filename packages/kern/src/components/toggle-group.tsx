import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { ComponentProps } from "react";
import { assignRef } from "../utils/assignRef";
import { cnState } from "../utils/cnState";
import { attachRipple } from "../utils/ripple";
import { FOCUS_RING_CLASS } from "./focus-ring";

export type ToggleGroupRootProps<Value extends string = string> =
  ComponentProps<typeof ToggleGroupPrimitive<Value>>;
export type ToggleGroupItemProps<Value extends string = string> =
  ComponentProps<typeof TogglePrimitive<Value>>;

export function ToggleGroupRoot<Value extends string = string>({
  className,
  ...props
}: ToggleGroupRootProps<Value>) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      className={cnState(
        "kern-toggle-group flex items-center gap-1 rounded-(--sys-shape-corner-full) bg-(--sys-color-surface-tonal) p-1",
        className,
      )}
      {...props}
    />
  );
}

export function ToggleGroupItem<Value extends string = string>({
  className,
  ref,
  ...props
}: ToggleGroupItemProps<Value>) {
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      ref={(node: HTMLButtonElement | null) => {
        attachRipple(node);
        assignRef(ref, node);
      }}
      className={cnState(
        "kern-toggle-group-item relative flex h-10 min-w-10 cursor-pointer items-center justify-center gap-1.5 rounded-(--sys-shape-corner-full) px-3 text-sm leading-5 font-medium tracking-[0.1px] text-(--sys-color-on-surface) transition-[color,background-color,border-color] duration-200 ease-(--sys-motion-easing-standard) outline-none select-none " +
          FOCUS_RING_CLASS +
          " disabled:pointer-events-none disabled:text-(--sys-color-on-surface)/38 aria-disabled:pointer-events-none aria-disabled:text-(--sys-color-on-surface)/38 before:absolute before:inset-0 before:rounded-[inherit] before:content-[''] before:opacity-0 before:transition-opacity before:duration-150 before:bg-(--sys-color-on-surface) hover:before:opacity-[var(--sys-state-hover)] focus-visible:before:opacity-[var(--sys-state-focus)] active:before:opacity-[var(--sys-state-press)] data-[rippling]:active:before:opacity-0 disabled:before:opacity-0 data-pressed:bg-(--sys-color-secondary-container) data-pressed:text-(--sys-color-on-secondary-container) data-pressed:before:bg-(--sys-color-on-secondary-container) disabled:data-pressed:bg-(--sys-color-on-surface)/12 disabled:data-pressed:text-(--sys-color-on-surface)/38",
        className,
      )}
      {...props}
    />
  );
}

/** Exclusive or multi-select segmented control built from Toggle buttons. */
export const ToggleGroup = {
  Root: ToggleGroupRoot,
  Item: ToggleGroupItem,
};
