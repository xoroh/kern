import { BloomButton, BUTTON_EXPRESSIVE_SIZE_LADDER } from "@xoroh/kern";
import {
  T_LABEL,
  T_SECTION,
  T_SUB,
} from "../../domains/shared/systems/type-scale";

/**
 * Reusable expressive size ladder (D1022 template piece).
 *
 * One live row per M3 Expressive tier (XS/S/M/L/XL + Kern density steps),
 * with container height, icon size, and square-corner annotations sourced
 * from `BUTTON_EXPRESSIVE_SIZE_LADDER` — never hardcoded here.
 */
const ORDER = ["xs", "sm", "default", "md", "xl", "lg", "2xl", "3xl"] as const;

export function SizeLadder() {
  return (
    <section
      aria-label="Expressive size ladder"
      className="flex flex-col gap-3"
    >
      <h3 className={T_SECTION}>Expressive size ladder</h3>
      <p className={T_SUB}>
        XS/S/M/L/XL tiers plus Kern density steps. Heights, icon sizes, and
        square corners come from the token ladder; hover each button for the
        live state layer.
      </p>
      <div className="flex flex-col gap-2">
        {ORDER.map((size) => {
          const step =
            BUTTON_EXPRESSIVE_SIZE_LADDER[
              size as keyof typeof BUTTON_EXPRESSIVE_SIZE_LADDER
            ];
          return (
            <div
              key={size}
              className="flex flex-wrap items-center gap-4 border-b border-(--sys-color-outline-variant) pb-2"
            >
              <span className={`${T_LABEL} w-20`}>{size}</span>
              <BloomButton size={size} variant="filled">
                Bloom {step.heightPx}px
              </BloomButton>
              <BloomButton size={size} variant="tonal" shape="square">
                {step.squareCorner} corner
              </BloomButton>
              <span className={T_SUB}>
                M3 {step.m3Tier} · icon {step.iconPx}px · {step.typographyRole}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
