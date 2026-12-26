/**
 * M3 press ripple (web).
 *
 * Attach via `attachRipple(node)` inside a ref callback on any `position:
 * relative` interactive control. At rest, no extra DOM nodes are mounted inside
 * the control (preserving child order and SSR output). On `pointerdown` (or
 * keyboard activation with `click.detail === 0`), a clipped container and an
 * expanding circular wave are mounted at the exact press coordinates `(x, y)`,
 * held for at least 225ms, faded out over 150ms on release, and removed once
 * complete.
 *
 * While a wave is active, `data-rippling=""` is set on the host so the control's
 * flat `active:before:` state layer can step aside (`data-[rippling]:active:before:opacity-0`)
 * without doubling the 10% `--sys-state-press` opacity. Under
 * `prefers-reduced-motion: reduce`, no spatial wave is spawned and the flat
 * `active:before:opacity-[var(--sys-state-press)]` layer handles press feedback.
 */

const GROW_MS = 450;
const MIN_HOLD_MS = 225;
const FADE_MS = 150;
const INITIAL_SCALE = 0.2;
const EASING = "cubic-bezier(0.2, 0, 0, 1)";

const BOUND_HOSTS = new WeakSet<HTMLElement>();

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function isBlocked(el: Element): boolean {
  return el.matches(
    ':disabled, [aria-disabled="true"], [data-disabled], [data-loading]',
  );
}

export function attachRipple(host: HTMLElement | null): void {
  if (!host || BOUND_HOSTS.has(host)) return;
  BOUND_HOSTS.add(host);

  let surface: HTMLSpanElement | null = null;
  const active = new Set<{ el: HTMLSpanElement; start: number }>();

  const ensureSurface = (): HTMLSpanElement => {
    if (surface && surface.parentElement === host) return surface;
    surface = document.createElement("span");
    surface.setAttribute("data-slot", "ripple");
    surface.setAttribute("role", "presentation");
    surface.className =
      "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]";
    host.appendChild(surface);
    return surface;
  };

  const cleanupSurfaceIfIdle = () => {
    if (surface && active.size === 0 && surface.childElementCount === 0) {
      surface.remove();
      surface = null;
      host.removeAttribute("data-rippling");
    }
  };

  const spawn = (x: number, y: number) => {
    const container = ensureSurface();
    host.setAttribute("data-rippling", "");
    const rect = host.getBoundingClientRect();
    const radius = Math.max(
      24,
      Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y)),
    );
    const el = document.createElement("span");
    el.setAttribute("data-slot", "ripple-wave");
    const size = radius * 2;
    Object.assign(el.style, {
      position: "absolute",
      left: `${x - radius}px`,
      top: `${y - radius}px`,
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: "50%",
      background: "currentColor",
      opacity: "var(--sys-state-press, 10%)",
      pointerEvents: "none",
    } satisfies Partial<CSSStyleDeclaration>);
    container.appendChild(el);
    if (typeof el.animate === "function") {
      el.animate(
        [{ transform: `scale(${INITIAL_SCALE})` }, { transform: "scale(1)" }],
        { duration: GROW_MS, easing: EASING, fill: "forwards" },
      );
    }
    const wave = { el, start: performance.now() };
    active.add(wave);
    return wave;
  };

  const release = (wave: { el: HTMLSpanElement; start: number }) => {
    active.delete(wave);
    const wait = Math.max(0, MIN_HOLD_MS - (performance.now() - wave.start));
    window.setTimeout(() => {
      if (typeof wave.el.animate !== "function") {
        wave.el.remove();
        cleanupSurfaceIfIdle();
        return;
      }
      const from = getComputedStyle(wave.el).opacity || "0.1";
      const fade = wave.el.animate([{ opacity: from }, { opacity: 0 }], {
        duration: FADE_MS,
        easing: "linear",
        fill: "forwards",
      });
      fade.onfinish = () => {
        wave.el.remove();
        cleanupSurfaceIfIdle();
      };
    }, wait);
  };

  const releaseAll = () => {
    for (const wave of [...active]) release(wave);
  };

  host.addEventListener("pointerdown", (event: PointerEvent) => {
    if (isBlocked(host) || prefersReducedMotion()) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const rect = host.getBoundingClientRect();
    spawn(event.clientX - rect.left, event.clientY - rect.top);
  });

  host.addEventListener("pointerup", releaseAll);
  host.addEventListener("pointercancel", releaseAll);
  host.addEventListener("pointerleave", releaseAll);

  host.addEventListener("click", (event: MouseEvent) => {
    if (event.detail !== 0) return;
    if (isBlocked(host) || prefersReducedMotion()) return;
    const rect = host.getBoundingClientRect();
    release(spawn(rect.width / 2, rect.height / 2));
  });
}
