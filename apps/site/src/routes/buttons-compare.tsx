import { createFileRoute } from "@tanstack/react-router";
import { BloomButton, Button, PulseButton } from "@xoroh/kern";
import type { ReactNode } from "react";

export const Route = createFileRoute("/buttons-compare")({
  component: ButtonsCompare,
});

const col: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 12,
};
const row: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "140px repeat(3, minmax(0, 1fr))",
  gap: 16,
  alignItems: "center",
  padding: "12px 0",
  borderBottom: "1px solid var(--sys-color-outline-variant)",
};
const h: React.CSSProperties = { fontWeight: 700 };
const cell: React.CSSProperties = {
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
  alignItems: "center",
};

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={row}>
      <span style={h}>{label}</span>
      {children}
    </div>
  );
}

/**
 * Dev-check page: Button vs PulseButton vs BloomButton side by side.
 * Press and hold the square buttons — only `Button` morphs its corners.
 */
function ButtonsCompare() {
  return (
    <main style={{ padding: 32, maxWidth: 1200 }}>
      <h1>Button vs Pulse vs Bloom</h1>
      <p>
        <b>Button</b> = M3 Expressive, morphs round↔square on press/select.{" "}
        <b>PulseButton</b> = shape-locked, loop spinner, attention feel.{" "}
        <b>BloomButton</b> = shape-locked, determinate loading via
        `loadingValue`. Press-and-hold each square button to feel the
        difference.
      </p>
      <div style={row}>
        <span />
        <b>Button (morphs)</b>
        <b>PulseButton (locked)</b>
        <b>BloomButton (locked)</b>
      </div>
      <div style={col}>
        <Row label="filled">
          <span style={cell}>
            <Button variant="filled">Confirm</Button>
          </span>
          <span style={cell}>
            <PulseButton variant="filled">Confirm</PulseButton>
          </span>
          <span style={cell}>
            <BloomButton variant="filled">Confirm</BloomButton>
          </span>
        </Row>
        <Row label="tonal / outlined">
          <span style={cell}>
            <Button variant="tonal">Draft</Button>
            <Button variant="outlined">More</Button>
          </span>
          <span style={cell}>
            <PulseButton variant="tonal">Draft</PulseButton>
            <PulseButton variant="outlined">More</PulseButton>
          </span>
          <span style={cell}>
            <BloomButton variant="tonal">Draft</BloomButton>
            <BloomButton variant="outlined">More</BloomButton>
          </span>
        </Row>
        <Row label="elevated / text">
          <span style={cell}>
            <Button variant="elevated">Elevated</Button>
            <Button variant="text">Learn more</Button>
          </span>
          <span style={cell}>
            <PulseButton variant="elevated">Elevated</PulseButton>
            <PulseButton variant="text">Learn more</PulseButton>
          </span>
          <span style={cell}>
            <BloomButton variant="elevated">Elevated</BloomButton>
            <BloomButton variant="text">Learn more</BloomButton>
          </span>
        </Row>
        <Row label="square + hold">
          <span style={cell}>
            <Button variant="filled" shape="square">
              Hold me
            </Button>
          </span>
          <span style={cell}>
            <PulseButton variant="filled" shape="square">
              Hold me
            </PulseButton>
          </span>
          <span style={cell}>
            <BloomButton variant="filled" shape="square">
              Hold me
            </BloomButton>
          </span>
        </Row>
        <Row label="toggle selected">
          <span style={cell}>
            <Button variant="filled" toggle defaultPressed>
              Pinned
            </Button>
          </span>
          <span style={cell}>
            <PulseButton variant="filled" toggle defaultPressed>
              Pinned
            </PulseButton>
          </span>
          <span style={cell}>
            <BloomButton variant="filled" toggle defaultPressed>
              Pinned
            </BloomButton>
          </span>
        </Row>
        <Row label="loading">
          <span style={cell}>
            <Button variant="filled" loading loadingValue={0.5}>
              Saving
            </Button>
          </span>
          <span style={cell}>
            <PulseButton variant="filled" loading>
              Saving
            </PulseButton>
          </span>
          <span style={cell}>
            <BloomButton variant="filled" loading loadingValue={0.5}>
              Saving
            </BloomButton>
          </span>
        </Row>
        <Row label="disabled">
          <span style={cell}>
            <Button variant="filled" disabled>
              Off
            </Button>
          </span>
          <span style={cell}>
            <PulseButton variant="filled" disabled>
              Off
            </PulseButton>
          </span>
          <span style={cell}>
            <BloomButton variant="filled" disabled>
              Off
            </BloomButton>
          </span>
        </Row>
        <Row label="sizes">
          <span style={cell}>
            <Button variant="tonal" size="xs">
              xs
            </Button>
            <Button variant="tonal" size="lg">
              lg
            </Button>
          </span>
          <span style={cell}>
            <PulseButton variant="tonal" size="xs">
              xs
            </PulseButton>
            <PulseButton variant="tonal" size="lg">
              lg
            </PulseButton>
          </span>
          <span style={cell}>
            <BloomButton variant="tonal" size="xs">
              xs
            </BloomButton>
            <BloomButton variant="tonal" size="lg">
              lg
            </BloomButton>
          </span>
        </Row>
      </div>
    </main>
  );
}
