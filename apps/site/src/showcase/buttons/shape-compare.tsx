import { BloomButton, Button } from "@xoroh/kern";
import { T_SECTION, T_SUB } from "../../domains/shared/systems/type-scale";

/**
 * Reusable shape comparison (D1022 template piece).
 *
 * Round (pill) vs stepped (`rounded`, Kern extension) vs M3 Expressive square:
 * `Button` morphs square corners on press/select; `BloomButton` keeps the
 * silhouette locked (`data-shape-stable="true"`) while the bloom + spring
 * carry the feedback.
 */
export function ShapeCompare() {
  return (
    <section aria-label="Shape comparison" className="flex flex-col gap-3">
      <h3 className={T_SECTION}>Shape: morph vs locked</h3>
      <p className={T_SUB}>
        Press and hold each button: Button (square) steps its corner down on
        press; BloomButton (square) never moves its corners — only the scale and
        bloom respond.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="filled" shape="square">
          Button square (morphs)
        </Button>
        <BloomButton variant="filled" shape="square">
          Bloom square (locked)
        </BloomButton>
        <BloomButton variant="tonal" shape="rounded">
          Bloom rounded (Kern ext)
        </BloomButton>
        <BloomButton variant="outlined" shape="pill">
          Bloom pill
        </BloomButton>
      </div>
    </section>
  );
}
