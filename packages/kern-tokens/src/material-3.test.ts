import { describe, expect, it } from "vitest";
import { MATERIAL_3_PRESET } from "./material-3";
import { resolveThemeDetails, themeIds } from "./resolve";

describe("material-3 preset", () => {
  it("validates with the full M3 role set", () => {
    expect(MATERIAL_3_PRESET.id).toBe("material-3");
    expect(Object.keys(MATERIAL_3_PRESET.color.light)).toHaveLength(58);
    expect(Object.keys(MATERIAL_3_PRESET.shape)).toHaveLength(10);
  });

  it("is built into the resolver out of the box with no registration step", () => {
    expect(themeIds()).toEqual(
      expect.arrayContaining([
        "material-3",
        "sharp",
        "brand",
        "compact",
        "demo",
      ]),
    );
    const scheme = resolveThemeDetails("light", "standard", "material-3");
    expect(Object.keys(scheme.color)).toHaveLength(58);
  });
});
