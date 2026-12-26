import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("applies the tonal variant", () => {
    // M3's filled tonal button uses the SECONDARY container roles, not a
    // kern-only `surface-tonal` (m3.material.io/components/buttons/overview).
    render(<Button variant="tonal">Save</Button>);
    expect(screen.getByRole("button")).toHaveClass(
      "bg-(--sys-color-secondary-container)",
    );
  });

  it("offers M3's five colour configurations", () => {
    // M3: elevated, filled, tonal, outlined, text. `destructive` is not one of them.
    const { rerender } = render(<Button variant="elevated">Save</Button>);
    for (const variant of ["filled", "tonal", "outlined", "text"] as const) {
      rerender(<Button variant={variant}>Save</Button>);
      expect(screen.getByRole("button")).toHaveAttribute("data-slot", "button");
    }
  });

  it("forwards disabled and handles clicks", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    const { rerender } = render(<Button onClick={onClick}>Save</Button>);
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
    rerender(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    expect(screen.getByRole("button")).toBeDisabled();
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("uses submit only when requested", () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("forwards a ref to the native button element", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Save</Button>);
    expect(ref.current).toBe(screen.getByRole("button", { name: "Save" }));
  });

  it("forwards an anchor-typed ref to the link element, never a button ref", () => {
    // The discriminated union makes a button ref a type error here; at
    // runtime the anchor node lands in the ref.
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Button href="/next" ref={ref}>
        Next
      </Button>,
    );
    expect(ref.current).toBe(screen.getByRole("link", { name: "Next" }));
    expect(ref.current?.tagName).toBe("A");
  });

  it("renders the xs, md, lg, and xl sizes without changing the sm default", () => {
    const { rerender } = render(<Button>Save</Button>);
    expect(screen.getByRole("button")).toHaveClass("h-10");
    rerender(<Button size="xs">Save</Button>);
    expect(screen.getByRole("button")).toHaveClass("h-8");
    rerender(<Button size="md">Save</Button>);
    expect(screen.getByRole("button")).toHaveClass("h-14");
    rerender(<Button size="lg">Save</Button>);
    expect(screen.getByRole("button")).toHaveClass("h-24");
    rerender(<Button size="xl">Save</Button>);
    expect(screen.getByRole("button")).toHaveClass("h-34");
  });

  it("paints hover as a state layer, never a whole-button dim", () => {
    // M3: an 8% layer of the on-color over the container, label full-strength.
    // Whole-button hover:opacity dims the label too — that was the bug.
    const { rerender } = render(<Button>Save</Button>);
    const filled = screen.getByRole("button");
    expect(filled).toHaveClass(
      "before:bg-(--sys-color-on-primary)",
      "hover:before:opacity-[var(--sys-state-hover)]",
    );
    expect(filled.className).not.toContain("hover:opacity-");
    rerender(<Button variant="tonal">Save</Button>);
    expect(screen.getByRole("button")).toHaveClass(
      "before:bg-(--sys-color-on-secondary-container)",
    );
    rerender(<Button variant="outlined">Save</Button>);
    expect(screen.getByRole("button")).toHaveClass(
      "before:bg-(--sys-color-primary)",
    );
    rerender(<Button variant="text">Save</Button>);
    const textButton = screen.getByRole("button");
    expect(textButton).toHaveClass("before:bg-(--sys-color-primary)");
    expect(textButton.className).not.toContain("surface-tonal");
    rerender(
      <Button variant="text" color="danger">
        Delete
      </Button>,
    );
    expect(screen.getByRole("button")).toHaveClass(
      "before:bg-(--sys-color-error)",
    );
  });

  it("paints the danger treatment per variant without adding a variant", () => {
    const { rerender } = render(<Button color="danger">Delete</Button>);
    expect(screen.getByRole("button")).toHaveClass("bg-(--sys-color-error)");
    rerender(
      <Button variant="text" color="danger">
        Delete
      </Button>,
    );
    expect(screen.getByRole("button")).toHaveClass("text-(--sys-color-error)");
    // Default color adds no classes — existing rendering cannot change.
    rerender(<Button>Save</Button>);
    expect(screen.getByRole("button").className).not.toContain("error");
  });

  it("renders square and pill shapes; pill is the default", () => {
    const { rerender } = render(<Button>Save</Button>);
    expect(screen.getByRole("button").className).not.toContain("rounded-none");
    rerender(<Button shape="square">Save</Button>);
    // M3 Expressive square is per-size radii (12px at sm default), not 0px.
    expect(screen.getByRole("button")).toHaveClass(
      "rounded-(--sys-shape-corner-medium)",
    );
    expect(screen.getByRole("button").className).not.toContain("rounded-none");
  });

  it("stretches full width with block", () => {
    render(<Button block>Save</Button>);
    expect(screen.getByRole("button")).toHaveClass("w-full");
  });

  it("blocks interaction and announces busy while loading", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toHaveAttribute("data-loading", "");
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("places the icon beside the label and flips with iconPosition", () => {
    const { rerender } = render(
      <Button icon={<svg data-testid="i" />}>Save</Button>,
    );
    const button = screen.getByRole("button");
    const first = button.firstElementChild;
    expect(first?.querySelector('[data-testid="i"]')).not.toBeNull();
    rerender(
      <Button icon={<svg data-testid="i" />} iconPosition="end">
        Save
      </Button>,
    );
    const last = screen.getByRole("button").lastElementChild;
    expect(last?.querySelector('[data-testid="i"]')).not.toBeNull();
  });

  it("renders a link wearing the button treatment when href is set", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(
      <Button href="/next" onClick={onClick as never}>
        Next
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Next" });
    expect(link).toHaveAttribute("href", "/next");
    expect(link).toHaveAttribute("data-slot", "button");
    await user.click(link);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("drops href and blocks navigation on a disabled link", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(
      <Button href="/next" disabled onClick={onClick as never}>
        Next
      </Button>,
    );
    // No `href` means no `link` role — query the rendered anchor by text.
    const link = screen.getByText("Next");
    expect(link.tagName).toBe("A");
    expect(link).not.toHaveAttribute("href");
    expect(link).toHaveAttribute("aria-disabled", "true");
    await user.click(link);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("carries the pressed state layer", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button").className).toContain("active:");
  });

  it("wires the container shape to --comp-button-container-shape with a full-corner fallback", () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass(
      "rounded-[var(--comp-button-container-shape,var(--sys-shape-corner-full))]",
    );
    expect(button.className).not.toContain("rounded-(--sys-shape-corner-full)");
  });

  it("keeps shape variants winning over the component token", () => {
    render(<Button shape="square">Save</Button>);
    expect(screen.getByRole("button")).toHaveClass(
      "rounded-(--sys-shape-corner-medium)",
    );
    expect(screen.getByRole("button").className).not.toContain("rounded-none");
  });

  it("toggle morph-to-pill honors the button container token (AUD-003)", () => {
    render(
      <Button toggle defaultPressed shape="square">
        Save
      </Button>,
    );
    expect(screen.getByRole("button")).toHaveClass(
      "rounded-[var(--comp-button-container-shape,var(--sys-shape-corner-full))]",
    );
  });

  it("toggle+href keeps aria-pressed so selection is announced on anchors", async () => {
    // A toggle anchor without aria-pressed leaves selection AT-invisible:
    // same prop, different a11y contract from the button variant. The state
    // is announced identically on both render paths.
    const user = userEvent.setup();
    render(
      <Button toggle href="/next">
        Next
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Next" });
    expect(link).toHaveAttribute("aria-pressed", "false");
    await user.click(link);
    expect(link).toHaveAttribute("aria-pressed", "true");
  });

  it("renders data-testid from testID on both branches, and nothing without it", () => {
    const { unmount } = render(<Button testID="save-btn">Save</Button>);
    expect(screen.getByTestId("save-btn")).toBe(
      screen.getByRole("button", { name: "Save" }),
    );
    unmount();
    render(
      <Button testID="next-link" href="/next">
        Next
      </Button>,
    );
    expect(screen.getByTestId("next-link")).toBe(
      screen.getByRole("link", { name: "Next" }),
    );
    // Opt-in only: no testID means no data-testid attribute at all.
    const { container } = render(<Button>Plain</Button>);
    expect(container.querySelector("[data-testid]")).toBeNull();
  });

  it("applies M3 Expressive lg (96dp) and xl (136dp) size classes, active corner morph, and morph={false}", () => {
    const { rerender } = render(<Button size="lg">Large</Button>);
    expect(screen.getByRole("button").className).toContain("h-24");
    expect(screen.getByRole("button").className).toContain(
      "active:rounded-(--sys-shape-corner-large)",
    );
    rerender(<Button size="xl">Extra Large</Button>);
    expect(screen.getByRole("button").className).toContain("h-34");
    expect(screen.getByRole("button").className).toContain(
      "active:rounded-(--sys-shape-corner-large)",
    );
    rerender(<Button morph={false}>Fixed</Button>);
    expect(screen.getByRole("button").className).not.toContain(
      "active:rounded-",
    );
  });

  it("sets data-selected on uncontrolled toggle clicks and styles outlined toggle unselected ink", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Button toggle>Bookmark</Button>);
    const btn = screen.getByRole("button", { name: "Bookmark" });
    expect(btn).not.toHaveAttribute("data-selected");
    await user.click(btn);
    expect(btn).toHaveAttribute("data-selected", "");
    unmount();

    render(
      <Button variant="outlined" toggle>
        Filter
      </Button>,
    );
    expect(screen.getByRole("button", { name: "Filter" }).className).toContain(
      "text-(--sys-color-on-surface)",
    );
  });

  it("spawns an M3 press ripple wave from the pointer origin on press", () => {
    render(<Button>Ripple</Button>);
    const btn = screen.getByRole("button", { name: "Ripple" });
    expect(btn.querySelector('[data-slot="ripple"]')).toBeNull();
    fireEvent.pointerDown(btn, { button: 0, clientX: 20, clientY: 10 });
    expect(btn).toHaveAttribute("data-rippling", "");
    expect(btn.querySelector('[data-slot="ripple-wave"]')).not.toBeNull();
  });
});
