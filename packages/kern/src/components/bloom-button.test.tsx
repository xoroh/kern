import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BloomButton } from "./bloom-button";

describe("BloomButton", () => {
  it("renders a shape-stable button with radial bloom", () => {
    render(<BloomButton testID="bb">Confirm</BloomButton>);
    const btn = screen.getByTestId("bb");
    expect(btn).toHaveAttribute("data-slot", "bloom-button");
    expect(btn).toHaveAttribute("data-shape-stable", "true");
    expect(btn.querySelector('[data-slot="bloom-bloom"]')).toBeTruthy();
  });

  it("keeps corner radius class invariant across press and toggle states", async () => {
    const user = userEvent.setup();
    render(
      <BloomButton toggle shape="pill" testID="bb-toggle">
        Pin
      </BloomButton>,
    );
    const btn = screen.getByTestId("bb-toggle");
    expect(btn.className).not.toContain("active:rounded-");
    expect(btn).toHaveAttribute("aria-pressed", "false");
    await user.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(btn.className).toContain(
      "rounded-[var(--comp-button-container-shape,var(--sys-shape-corner-full))]",
    );
  });

  it("uses canonical motion + state-layer tokens on icon and bloom nodes", () => {
    render(
      <BloomButton icon={<svg />} testID="bb-tokens">
        Tokens
      </BloomButton>,
    );
    const btn = screen.getByTestId("bb-tokens");
    const icon = btn.querySelector('[data-slot="bloom-icon"]');
    const bloom = btn.querySelector('[data-slot="bloom-bloom"]');
    expect(btn.className).toContain("--sys-motion-spring-spatial-default");
    expect(btn.className).toContain("active:scale-[0.97]");
    expect(btn.className).toContain("motion-reduce:transform-none");
    expect(icon?.className ?? "").toContain("--sys-motion-spring-spatial-fast");
    expect(icon?.className ?? "").not.toContain("spring-fast-spatial");
    expect(bloom?.className ?? "").toContain(
      "--sys-motion-spring-effects-default",
    );
    expect(bloom?.className ?? "").not.toContain("spring-fast-effects");
    expect(bloom?.className ?? "").toContain("var(--sys-state-hover)");
    expect(bloom?.className ?? "").toContain("var(--sys-state-press)");
    expect(bloom?.className ?? "").not.toContain("state-layer-opacity");
  });

  it("supports determinate loading via loadingValue", () => {
    render(
      <BloomButton loading loadingValue={0.5} testID="bb-loading">
        Saving
      </BloomButton>,
    );
    const btn = screen.getByTestId("bb-loading");
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(btn.querySelector('[data-slot="bloom-spinner"]')).toBeTruthy();
  });

  it("fires onHaptic on pointer down and pointer up", async () => {
    const user = userEvent.setup();
    const onHaptic = vi.fn();
    render(<BloomButton onHaptic={onHaptic}>Tap</BloomButton>);
    await user.click(screen.getByRole("button", { name: "Tap" }));
    expect(onHaptic).toHaveBeenCalledWith("pressIn");
    expect(onHaptic).toHaveBeenCalledWith("pressOut");
  });

  it("renders as a link when href is provided and drops href when disabled", () => {
    const { rerender } = render(
      <BloomButton href="/checkout" testID="bb-link">
        Checkout
      </BloomButton>,
    );
    expect(screen.getByTestId("bb-link")).toHaveAttribute("href", "/checkout");
    rerender(
      <BloomButton href="/checkout" disabled testID="bb-link">
        Checkout
      </BloomButton>,
    );
    expect(screen.getByTestId("bb-link")).not.toHaveAttribute("href");
  });
});
