import { BloomButton } from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import type { ExampleSpec } from "../example";

/**
 * BloomButton examples — shape-stable expressive press feedback (D1022).
 *
 * Unlike the M3 Expressive morph buttons, the silhouette never changes:
 * feedback comes from spring scale + radial bloom + icon nudge. Supports
 * determinate loading via `loadingValue`.
 */
export const BLOOM_BUTTON_EXAMPLES: ExampleSpec[] = [
  {
    id: "bloom-button-press-feedback",
    title: "Press feedback without shape change",
    description:
      "The pill/square silhouette stays locked on press and toggle; the M3 spatial-fast spring scales to 0.97 and the effects-default bloom washes the state layer.",
    render: () => (
      <>
        <BloomButton variant="filled">Confirm order</BloomButton>
        <BloomButton variant="tonal" shape="square">
          Square lock
        </BloomButton>
        <BloomButton variant="outlined" icon={<Icon name="bolt" />}>
          Expressive bloom
        </BloomButton>
      </>
    ),
    code: `<BloomButton variant="filled">Confirm order</BloomButton>
<BloomButton variant="tonal" shape="square">Square lock</BloomButton>
<BloomButton variant="outlined" icon={<Icon name="bolt" />}>
  Expressive bloom
</BloomButton>`,
  },
  {
    id: "bloom-button-determinate",
    title: "Determinate loading",
    description:
      "Pass `loadingValue` (0–1) for known progress; omit it for the loop. Determinate renders the M3 circular arc.",
    render: () => (
      <>
        <BloomButton variant="filled" loading loadingValue={0.5}>
          Uploading
        </BloomButton>
        <BloomButton variant="tonal" loading>
          Thinking
        </BloomButton>
      </>
    ),
    code: `<BloomButton variant="filled" loading loadingValue={0.5}>
  Uploading
</BloomButton>`,
  },
];
