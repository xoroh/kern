/**
 * Lazy demo/showcase registries — keep the heavy modules out of route chunks.
 *
 * `demos/web/registry` pulls every web demo (the whole `@xoroh/kern`
 * component surface exercised live), `demos/mobile/registry` pulls
 * `@xoroh/kern-native` through react-native-web, and `showcase/registry`
 * pulls every configurator plus example (including the barrel `<Icon>`,
 * i.e. the full shape registry). None of that belongs in the entry or the
 * components route chunks.
 *
 * The pattern mirrors `search-palette`: a `useEffect` dynamic `import()`,
 * state-held modules, and fixed-size skeletons until they arrive — so SSR
 * and prerender emit the same boxes the client fills in, with no layout
 * shift. Types are `typeof import(...)` (erased at compile), so this module
 * itself adds nothing to any chunk.
 */
import { useEffect, useState } from "react";

export type WebDemoRegistry = typeof import("../demos/web/registry");
export type MobileDemoRegistry = typeof import("../demos/mobile/registry");
export type ShowcaseRegistry = typeof import("../showcase/registry");
export type NativeShowcaseRegistry =
  typeof import("../showcase/registry.native");

export type DemoRegistries = {
  web?: WebDemoRegistry;
  mobile?: MobileDemoRegistry;
};

type DemoNeed = "web" | "mobile" | "both";

let cachedWebDemos: WebDemoRegistry | undefined;
let cachedMobileDemos: MobileDemoRegistry | undefined;
let cachedWebShowcase: ShowcaseRegistry | undefined;
let cachedNativeShowcase: NativeShowcaseRegistry | undefined;
let clientHydrated = false;

function loadWebDemos(): Promise<WebDemoRegistry> {
  return import("../demos/web/registry").then((web) => {
    cachedWebDemos = web;
    return web;
  });
}

function loadMobileDemos(): Promise<MobileDemoRegistry> {
  return import("../demos/mobile/registry").then((mobile) => {
    cachedMobileDemos = mobile;
    return mobile;
  });
}

function loadWebShowcase(): Promise<ShowcaseRegistry> {
  return import("../showcase/registry").then((m) => {
    cachedWebShowcase = m;
    return m;
  });
}

function loadNativeShowcase(): Promise<NativeShowcaseRegistry> {
  return import("../showcase/registry.native").then((m) => {
    cachedNativeShowcase = m;
    return m;
  });
}

/**
 * Warm the web demo and showcase registries during idle time so client-side
 * navigations into `/components` or `/components/buttons/$component` render
 * live demos and configurators immediately on the first frame.
 */
export function preloadWebRegistries(): void {
  if (typeof window === "undefined") return;
  if (!cachedWebDemos) void loadWebDemos();
  if (!cachedWebShowcase) void loadWebShowcase();
}

/**
 * The requested demo registries, or `{}` until the async chunks arrive.
 *
 * `need` keeps the other platform out of the fetch set: a web-tab component
 * page never downloads `@xoroh/kern-native` (and through it, the icon
 * registry) just because the mobile tab exists. Unneeded platforms stay
 * unfetched; switchingneed later loads the missing side on demand.
 */
export function useDemoRegistries(need: DemoNeed = "both"): DemoRegistries {
  const [mods, setMods] = useState<DemoRegistries>(() => {
    if (!clientHydrated) return {};
    const initial: DemoRegistries = {};
    if (need !== "mobile" && cachedWebDemos) initial.web = cachedWebDemos;
    if (need !== "web" && cachedMobileDemos) initial.mobile = cachedMobileDemos;
    return initial;
  });
  useEffect(() => {
    clientHydrated = true;
    let live = true;
    const jobs: Promise<void>[] = [];
    if (need !== "mobile") {
      if (cachedWebDemos) {
        const web = cachedWebDemos;
        setMods((prev) => (prev.web ? prev : { ...prev, web }));
      } else {
        jobs.push(
          loadWebDemos().then((web) => {
            if (live) setMods((prev) => (prev.web ? prev : { ...prev, web }));
          }),
        );
      }
    }
    if (need !== "web") {
      if (cachedMobileDemos) {
        const mobile = cachedMobileDemos;
        setMods((prev) => (prev.mobile ? prev : { ...prev, mobile }));
      } else {
        jobs.push(
          loadMobileDemos().then((mobile) => {
            if (live)
              setMods((prev) => (prev.mobile ? prev : { ...prev, mobile }));
          }),
        );
      }
    }
    void Promise.all(jobs);
    return () => {
      live = false;
    };
  }, [need]);
  return mods;
}

/**
 * The showcase registry for the platform the page belongs to, or null until
 * it arrives.
 *
 * The two halves are separate modules on purpose: the web registry carries
 * the configurators and the web examples, the native registry the native
 * examples (which import `@xoroh/kern-native`). One registry would pull the
 * native bundle — and through it the icon registry — into every web page's
 * chunk, which is the boundary `useDemoRegistries` already keeps for the
 * demo registries.
 */
export function useShowcaseRegistry(
  platform: "web" | "mobile" = "web",
): ShowcaseRegistry | NativeShowcaseRegistry | null {
  const [mod, setMod] = useState<
    ShowcaseRegistry | NativeShowcaseRegistry | null
  >(() => {
    if (!clientHydrated) return null;
    return platform === "mobile"
      ? (cachedNativeShowcase ?? null)
      : (cachedWebShowcase ?? null);
  });
  useEffect(() => {
    clientHydrated = true;
    let live = true;
    if (platform === "mobile" && cachedNativeShowcase) {
      setMod(cachedNativeShowcase);
      return;
    }
    if (platform === "web" && cachedWebShowcase) {
      setMod(cachedWebShowcase);
      return;
    }
    const load =
      platform === "mobile" ? loadNativeShowcase() : loadWebShowcase();
    void load.then((m) => {
      if (live) setMod(m);
    });
    return () => {
      live = false;
    };
  }, [platform]);
  return mod;
}
