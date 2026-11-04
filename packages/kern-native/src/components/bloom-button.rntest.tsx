import { fireEvent, render, screen } from "@testing-library/react-native";
import { defaultScheme } from "../theme";
import {
  BloomButton,
  BUTTON_SPRING_TOKENS,
  bloomButtonStyles,
  buttonSpringConfig,
} from "./bloom-button";

describe("BloomButton (native)", () => {
  it("renders and fires onPress", async () => {
    const onPress = jest.fn();
    await render(<BloomButton onPress={onPress}>Confirm</BloomButton>);
    fireEvent.press(screen.getByRole("button", { name: "Confirm" }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("locks borderRadius across resting, pressed, and toggled states", () => {
    const scheme = defaultScheme();
    const rest = bloomButtonStyles("filled", "default", false, scheme, {
      shape: "pill",
    });
    const pressed = bloomButtonStyles("filled", "default", false, scheme, {
      shape: "pill",
      pressed: true,
    });
    const toggled = bloomButtonStyles("filled", "default", false, scheme, {
      shape: "pill",
      toggle: true,
      selected: true,
    });
    expect(pressed.container.borderRadius).toBe(rest.container.borderRadius);
    expect(toggled.container.borderRadius).toBe(rest.container.borderRadius);
  });

  it("reads spring physics from @xoroh/kern-tokens", () => {
    const pressIn = buttonSpringConfig("pressIn");
    const pressOut = buttonSpringConfig("pressOut");
    expect(BUTTON_SPRING_TOKENS.pressIn).toBe("spatial-fast");
    expect(BUTTON_SPRING_TOKENS.pressOut).toBe("spatial-default");
    expect(pressIn.stiffness).toBe(1200);
    expect(pressOut.stiffness).toBeGreaterThan(0);
  });

  it("fires onHaptic on pressIn and pressOut", async () => {
    const onHaptic = jest.fn();
    await render(<BloomButton onHaptic={onHaptic}>Haptic</BloomButton>);
    const btn = screen.getByRole("button", { name: "Haptic" });
    fireEvent(btn, "pressIn");
    fireEvent(btn, "pressOut");
    expect(onHaptic).toHaveBeenCalledWith("pressIn");
    expect(onHaptic).toHaveBeenCalledWith("pressOut");
  });
});
