import { fireEvent, render, screen } from "@testing-library/react-native";
import { act, createRef, type ElementRef, type Ref } from "react";
import { type Pressable, Text as RNText } from "react-native";
import { defaultScheme } from "../theme";
import {
  IconButton,
  IconButtonTarget,
  iconButtonIconColor,
  iconButtonStyles,
  pressIsCancelled,
} from "./icon-button";

/**
 * Behaviour only. The two things that matter and are easy to get wrong:
 * the toggle state is announced, and the control is never unnamed.
 */
describe("IconButton", () => {
  it("is a named button", async () => {
    await render(<IconButton label="Bold" />);
    const el = screen.getByLabelText("Bold");
    expect(el.props.accessibilityRole).toBe("button");
    expect(el.props.accessibilityLabel).toBe("Bold");
  });

  it("forwards ref to the underlying pressable", async () => {
    const ref = createRef<NonNullable<Ref<ElementRef<typeof Pressable>>>>();
    await render(<IconButton label="Bold" ref={ref} />);
    expect(ref.current).toBeTruthy();
  });

  it("renders its icon as children", async () => {
    await render(
      <IconButton label="Bold">
        <RNText>B</RNText>
      </IconButton>,
    );
    expect(screen.getByText("B")).toBeTruthy();
  });

  /**
   * The state a screen reader cannot see. A toggle icon button with no
   * `selected` is "a plain button wearing a selected colour".
   */
  it("reports the toggle state", async () => {
    await render(<IconButton label="Bold" defaultPressed />);
    expect(
      screen.queryByRole("button", { name: "Bold", selected: true }),
    ).toBeTruthy();
  });

  it("starts unpressed and reports pressing", async () => {
    const onPressedChange = jest.fn();
    await render(<IconButton label="Bold" onPressedChange={onPressedChange} />);
    const el = screen.getByLabelText("Bold");
    expect(
      screen.queryByRole("button", { name: "Bold", selected: true }),
    ).toBeNull();

    await act(async () => {
      fireEvent.press(el);
    });
    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(
      screen.queryByRole("button", { name: "Bold", selected: true }),
    ).toBeTruthy();
  });

  it("unchecks on a second press", async () => {
    const onPressedChange = jest.fn();
    await render(
      <IconButton
        label="Bold"
        defaultPressed
        onPressedChange={onPressedChange}
      />,
    );
    await act(async () => {
      fireEvent.press(screen.getByLabelText("Bold"));
    });
    expect(onPressedChange).toHaveBeenCalledWith(false);
  });

  it("honours a controlled pressed state", async () => {
    const onPressedChange = jest.fn();
    await render(
      <IconButton
        label="Bold"
        pressed={false}
        onPressedChange={onPressedChange}
      />,
    );
    const el = screen.getByLabelText("Bold");
    expect(
      screen.queryByRole("button", { name: "Bold", selected: true }),
    ).toBeNull();
    await act(async () => {
      fireEvent.press(el);
    });
    // The host was told, and did not move: the control stays where it was put.
    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(
      screen.queryByRole("button", { name: "Bold", selected: true }),
    ).toBeNull();
  });

  it("does not toggle when disabled", async () => {
    const onPressedChange = jest.fn();
    await render(
      <IconButton label="Bold" disabled onPressedChange={onPressedChange} />,
    );
    const el = screen.getByLabelText("Bold");
    expect(
      screen.queryByRole("button", { name: "Bold", disabled: true }),
    ).toBeTruthy();
    await act(async () => {
      fireEvent.press(el);
    });
    expect(onPressedChange).not.toHaveBeenCalled();
  });

  /**
   * A button reports `selected`; a checkbox reports `checked`. Using the wrong
   * axis here would be silently ignored by the platform.
   */
  it("uses the selected axis, not checked", async () => {
    await render(<IconButton label="Bold" defaultPressed />);
    expect(
      screen.queryByRole("button", { name: "Bold", checked: true }),
    ).toBeNull();
  });

  /**
   * The press-cancellation guard, tested through the exported predicate.
   *
   * Not driven through `fireEvent.press`: RNTL's synthetic press event exposes
   * both `preventDefault()` and `isDefaultPrevented()`, but the latter is a no-op
   * stub returning `false` even after `preventDefault()` was called. Verified by
   * probe, not assumed. Testing the predicate is the only honest coverage.
   *
   * Worth knowing: the same stub means this guard is unverified in Checkbox,
   * Toggle and the menus, which all inline the same check. The predicate is
   * offered as the version that CAN be tested.
   */
  it("honours a cancelled press", async () => {
    let prevented = false;
    const event = {
      preventDefault: () => {
        prevented = true;
      },
      isDefaultPrevented: () => prevented,
    };
    expect(pressIsCancelled(event)).toBe(false); // nothing cancelled it
    event.preventDefault();
    expect(pressIsCancelled(event)).toBe(true); // now it has
  });

  it("treats an absent event as not cancelled", async () => {
    expect(pressIsCancelled()).toBe(false);
    expect(pressIsCancelled({})).toBe(false);
  });

  /** 40dp visual box, 48dp hit area — an icon has no text to give it size. */
  it("keeps a 48dp touch target around a 40dp box", async () => {
    await render(<IconButton label="Bold" />);
    const el = screen.getByLabelText("Bold");
    expect(el.props.hitSlop).toEqual({ top: 4, bottom: 4, left: 4, right: 4 });
    const tree = JSON.stringify(screen.toJSON());
    expect(tree).toContain('"width":40');
  });
});

describe("IconButtonTarget", () => {
  it("guarantees the 48dp minimum", async () => {
    await render(
      <IconButtonTarget>
        <RNText>x</RNText>
      </IconButtonTarget>,
    );
    const tree = JSON.stringify(screen.toJSON());
    expect(tree).toContain('"minWidth":48');
    expect(tree).toContain('"minHeight":48');
  });
});

describe("iconButtonStyles", () => {
  it("gives filled and tonal a container, standard none", async () => {
    expect(
      iconButtonStyles("filled", false, false).backgroundColor,
    ).toBeTruthy();
    expect(
      iconButtonStyles("tonal", false, false).backgroundColor,
    ).toBeTruthy();
    expect(
      iconButtonStyles("standard", false, false).backgroundColor,
    ).toBeUndefined();
  });

  it("outlines the outlined variant", async () => {
    expect(iconButtonStyles("outlined", false, false).borderWidth).toBe(1);
  });

  it("dims when disabled", async () => {
    expect(iconButtonStyles("filled", false, true).opacity).toBeLessThan(1);
  });

  it("stays square", async () => {
    const s = iconButtonStyles("filled", false, false);
    expect(s.width).toBe(s.height);
  });
});

describe("iconButton M3 sizes + selected treatments", () => {
  it("walks the M3 size ladder XS 32 to XL 136 (web parity)", async () => {
    expect(
      iconButtonStyles("standard", false, false, undefined, "xs").width,
    ).toBe(32);
    expect(
      iconButtonStyles("standard", false, false, undefined, "sm").width,
    ).toBe(40);
    expect(
      iconButtonStyles("standard", false, false, undefined, "md").width,
    ).toBe(56);
    expect(
      iconButtonStyles("standard", false, false, undefined, "lg").width,
    ).toBe(96);
    expect(
      iconButtonStyles("standard", false, false, undefined, "xl").width,
    ).toBe(136);
  });

  it("applies M3 Expressive narrow, default, and wide widths across XS to XL", async () => {
    const expected: Record<
      "xs" | "sm" | "md" | "lg" | "xl",
      { narrow: number; default: number; wide: number; height: number }
    > = {
      xs: { narrow: 28, default: 32, wide: 40, height: 32 },
      sm: { narrow: 32, default: 40, wide: 52, height: 40 },
      md: { narrow: 48, default: 56, wide: 72, height: 56 },
      lg: { narrow: 64, default: 96, wide: 128, height: 96 },
      xl: { narrow: 104, default: 136, wide: 184, height: 136 },
    };
    for (const [size, dims] of Object.entries(expected) as [
      keyof typeof expected,
      (typeof expected)["xs"],
    ][]) {
      for (const width of ["narrow", "default", "wide"] as const) {
        const s = iconButtonStyles("filled", false, false, undefined, size, {
          width,
        });
        expect(s.height).toBe(dims.height);
        expect(s.width).toBe(dims[width]);
      }
    }
  });

  it("lands selected fills per variant (M3 toggle-selected)", async () => {
    const scheme = defaultScheme();
    expect(
      iconButtonStyles("filled", true, false, scheme).backgroundColor,
    ).toBe(scheme.color.primary);
    expect(iconButtonStyles("tonal", true, false, scheme).backgroundColor).toBe(
      scheme.color.secondaryContainer,
    );
    expect(
      iconButtonStyles("outlined", true, false, scheme).backgroundColor,
    ).toBe(scheme.color.inverseSurface);
    expect(
      iconButtonStyles("outlined", true, false, scheme).borderWidth,
    ).toBeUndefined();
    expect(
      iconButtonStyles("standard", true, false, scheme).backgroundColor,
    ).toBeUndefined();
  });

  it("pairs the icon ink with its container", async () => {
    const scheme = defaultScheme();
    expect(iconButtonIconColor("filled", false, scheme)).toBe(
      scheme.color.primary,
    );
    expect(iconButtonIconColor("filled", true, scheme)).toBe(
      scheme.color.onPrimary,
    );
    expect(iconButtonIconColor("tonal", true, scheme)).toBe(
      scheme.color.onSecondaryContainer,
    );
    expect(iconButtonIconColor("standard", true, scheme)).toBe(
      scheme.color.primary,
    );
  });

  it("non-toggle filled IconButton uses primary fill at rest and swaps selectedIcon in toggle mode", async () => {
    const scheme = defaultScheme();
    expect(
      iconButtonStyles("filled", false, false, scheme, "sm", {
        toggle: false,
      }).backgroundColor,
    ).toBe(scheme.color.primary);

    await render(
      <IconButton
        label="Bookmark"
        toggle
        pressed
        icon={<RNText>off</RNText>}
        selectedIcon={<RNText>on</RNText>}
      />,
    );
    expect(screen.getByText("on")).toBeTruthy();
    expect(screen.queryByText("off")).toBeNull();
  });
});
