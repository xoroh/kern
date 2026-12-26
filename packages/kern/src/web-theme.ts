import {
  type Contrast,
  type Mode,
  type MotionAlgorithmId,
  motionCssVars,
  type ResolvedTheme,
  resolveThemeDetails,
  shapeVarName,
  type ThemeSelection,
  varName,
} from "@xoroh/kern-tokens";
import { useCallback, useEffect, useMemo, useState } from "react";

export { themeFromSeed } from "@xoroh/kern-m3";
export type {
  ColorRole,
  Contrast,
  CustomTheme,
  Mode,
  MotionAlgorithmId,
  ResolvedTheme,
  RoleTable,
  ShapeRole,
  ShapeTable,
  ThemeId,
  ThemeOverrides,
  ThemeSelection,
} from "@xoroh/kern-tokens";
export {
  defineThemePreset,
  motionCssVars,
  resolveMotionScheme,
  resolveTheme,
  resolveThemeDetails,
  shapeVarName,
  springConfig,
  themeIds,
  varName,
} from "@xoroh/kern-tokens";

export type ColorPreference = Mode | "system";
export type ColorSchemeMode = ColorPreference;

export const COLOR_SCHEME_STORAGE_KEY = "kern-tokens-mode";
const STORAGE_KEY = COLOR_SCHEME_STORAGE_KEY;

/**
 * First-paint theme init script. Inlined into <head> before stylesheets and
 * before React hydrates so stored or OS appearance applies without flash.
 * Mirrors `kern-tokens-mode` -> `.dark` class + `document.documentElement.style.colorScheme`.
 */
export const COLOR_SCHEME_INIT = `(function(){try{var m=localStorage.getItem('${STORAGE_KEY}');var d=m==='dark'||(m!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

/** Apply a resolved role + shape table to an element as CSS variables. */
export function applyKernTheme(
  target: HTMLElement,
  mode: Mode = "light",
  contrast: Contrast = "standard",
  variant: ThemeSelection = "material-3",
  motion: MotionAlgorithmId = "standard",
): ResolvedTheme {
  const resolved = resolveThemeDetails(mode, contrast, variant);
  for (const [role, value] of Object.entries(resolved.color)) {
    target.style.setProperty(varName(role), value);
  }
  for (const [shape, value] of Object.entries(resolved.shape)) {
    target.style.setProperty(shapeVarName(shape), value);
  }
  for (const [prop, value] of Object.entries(motionCssVars(motion))) {
    target.style.setProperty(prop, value);
  }
  target.classList.toggle("dark", mode === "dark");
  target.dataset.kernTheme = typeof variant === "string" ? variant : variant.id;
  target.dataset.kernContrast = contrast;
  target.dataset.kernMotion = motion;
  return resolved;
}

/** Remove inline theme variables and return the target to the stylesheet default. */
export function clearKernTheme(target: HTMLElement): void {
  const kern = resolveThemeDetails("light");
  for (const role of Object.keys(kern.color))
    target.style.removeProperty(varName(role));
  for (const shape of Object.keys(kern.shape)) {
    target.style.removeProperty(shapeVarName(shape));
  }
  for (const prop of Object.keys(motionCssVars("expressive"))) {
    target.style.removeProperty(prop);
  }
  target.classList.remove("dark");
  delete target.dataset.kernTheme;
  delete target.dataset.kernContrast;
  delete target.dataset.kernMotion;
}

export type WebThemeOptions = {
  contrast?: Contrast;
  variant?: ThemeSelection;
  motion?: MotionAlgorithmId;
};

let sharedPreference: ColorPreference = "system";
let sharedSystem: Mode = "light";
let hasInlineThemeVars = false;
const themeListeners = new Set<() => void>();

function notifyThemeListeners(): void {
  for (const listener of themeListeners) {
    listener();
  }
}

function readStoredPreference(): ColorPreference {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage may be unavailable (private browsing).
  }
  return "system";
}

function readSystemMode(): Mode {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return "light";
  }
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

function persistPreference(pref: ColorPreference): void {
  if (typeof window === "undefined") return;
  try {
    if (pref === "system") window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, pref);
  } catch {
    // ignore persistence failures
  }
}

function syncDocumentRootTheme(
  mode: Mode,
  contrast: Contrast,
  variant: ThemeSelection,
  motion: MotionAlgorithmId,
): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const isDefaultPreset =
    variant === "material-3" &&
    contrast === "standard" &&
    motion === "standard";

  if (isDefaultPreset) {
    if (hasInlineThemeVars) {
      clearKernTheme(root);
      hasInlineThemeVars = false;
    }
    root.classList.toggle("dark", mode === "dark");
    root.dataset.kernTheme = "material-3";
    root.dataset.kernContrast = "standard";
    root.dataset.kernMotion = "standard";
    root.style.colorScheme = mode;
    return;
  }

  applyKernTheme(root, mode, contrast, variant, motion);
  root.style.colorScheme = mode;
  hasInlineThemeVars = true;
}

/** Theme state: persisted preference → OS default → resolved CSS variables. */
export function useKernTheme(options: WebThemeOptions = {}) {
  const contrast = options.contrast ?? "standard";
  const variant = options.variant ?? "material-3";
  const motion = options.motion ?? "standard";

  const [state, setState] = useState<{
    preference: ColorPreference;
    system: Mode;
  }>({
    preference: "system",
    system: "light",
  });
  const [hydrated, setHydrated] = useState(false);

  const preference = state.preference;
  const system = state.system;
  const mode: Mode = preference === "system" ? system : preference;

  useEffect(() => {
    const syncState = () => {
      setState((prev) =>
        prev.preference === sharedPreference && prev.system === sharedSystem
          ? prev
          : { preference: sharedPreference, system: sharedSystem },
      );
    };
    themeListeners.add(syncState);

    const nextPreference = readStoredPreference();
    const nextSystem = readSystemMode();
    const changed =
      sharedPreference !== nextPreference || sharedSystem !== nextSystem;
    sharedPreference = nextPreference;
    sharedSystem = nextSystem;
    syncState();
    setHydrated(true);
    if (changed) notifyThemeListeners();

    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return () => {
        themeListeners.delete(syncState);
      };
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = (event: MediaQueryListEvent) => {
      const nextSys: Mode = event.matches ? "dark" : "light";
      if (sharedSystem !== nextSys) {
        sharedSystem = nextSys;
        notifyThemeListeners();
      }
    };
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", update);
      return () => {
        themeListeners.delete(syncState);
        media.removeEventListener("change", update);
      };
    }
    media.addListener(update);
    return () => {
      themeListeners.delete(syncState);
    };
  }, []);

  const scheme = useMemo(
    () => resolveThemeDetails(mode, contrast, variant),
    [mode, contrast, variant],
  );

  useEffect(() => {
    if (!hydrated || typeof document === "undefined") return;
    syncDocumentRootTheme(mode, contrast, variant, motion);
    persistPreference(preference);
  }, [mode, preference, hydrated, contrast, variant, motion]);

  const setPreferenceAndSync = useCallback(
    (next: ColorPreference) => {
      sharedPreference = next;
      const nextMode: Mode = next === "system" ? sharedSystem : next;
      persistPreference(next);
      syncDocumentRootTheme(nextMode, contrast, variant, motion);
      notifyThemeListeners();
    },
    [contrast, variant, motion],
  );

  const setMode = useCallback(
    (next: ColorSchemeMode) => setPreferenceAndSync(next),
    [setPreferenceAndSync],
  );
  const useSystem = useCallback(
    () => setPreferenceAndSync("system"),
    [setPreferenceAndSync],
  );
  const toggle = useCallback(() => {
    const currentMode: Mode =
      sharedPreference === "system" ? sharedSystem : sharedPreference;
    setPreferenceAndSync(currentMode === "dark" ? "light" : "dark");
  }, [setPreferenceAndSync]);

  return {
    mode,
    preference,
    contrast,
    variant,
    motion,
    scheme,
    setMode,
    useSystem,
    toggle,
  };
}

/**
 * App-level light/dark/system color scheme hook.
 *
 * Returns the user preference (`mode`: `"light" | "dark" | "system"`),
 * active appearance (`resolved`: `"light" | "dark"`), `setMode`, and `toggle`.
 */
export function useColorScheme() {
  const { mode: resolved, preference: mode, setMode, toggle } = useKernTheme();
  return { mode, resolved, setMode, toggle };
}
