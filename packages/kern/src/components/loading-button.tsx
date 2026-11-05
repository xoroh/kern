import type { LoadingIndicatorStyle } from "@xoroh/kern-m3";
import { Button, type ButtonButtonProps } from "./button";

export type LoadingButtonProps = Omit<
  ButtonButtonProps,
  "href" | "target" | "rel" | "download" | "loadingValue"
> & {
  /** Shows the embedded progress indicator and blocks interaction. */
  loading?: boolean;
  /** 0–1 determinate progress while loading. Omit for the loop. */
  value?: number;
  /** Style of the embedded indicator. Defaults to the M3 ring (`spinner`). */
  loaderStyle?: LoadingIndicatorStyle;
};

/**
 * LoadingButton — bridge onto `Button` with `loading`, `value`, and `loaderStyle`.
 *
 * All M3 Expressive button axes (`variant`, `color`, `size`, `shape`, `block`,
 * `softDisabled`, `icon`, `iconPosition`, `flipIcon`) are owned by `Button`.
 */
export function LoadingButton({
  loading = false,
  value,
  loaderStyle,
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      data-slot="loading-button"
      data-testid="loading-button"
      loading={loading}
      loadingValue={value}
      loaderStyle={loaderStyle}
      {...props}
    />
  );
}
