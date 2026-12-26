# Acceptance and audit

## Acceptance: when is a package actually complete?

Added 2026-10-01 (`P-02-kern-plan.md` §Improvements #9). The old informal bar —
"`check:kern` green, tests, exported" — left *"is anything actually using it?"*
implicit, which is how four of six packages could be complete with zero
external consumers.

**A package is complete when all four hold:**

1. **Its surface is in the generated manifest.** Every export appears in
   `docs/components.md` / `packages/mcp/src/manifest.ts`, produced by
   `bun run generate:components`. Hand-listing a surface is not the same thing.
2. **Every export has a test, or a documented no-counterpart reason.** Not
   "the package has tests" — *every export* is covered, and anything knowingly
   uncovered carries the reason in
   [`docs/platform-parity.md`](../../../../docs/platform-parity.md).
3. **The gates are green.** `lint`, `typecheck`, `test:all`, `test:jest`,
   `check:kern`, `check:contrast`, `check:publish` — on the tree you are handing
   off, not on an earlier one.
4. **Something outside the package consumes it.** Real code, not a string in
   a snippet. This is the clause that catches a finished package nobody uses;
   `apps/site` importing all five packages as code is the standing proof.

Clauses 1-3 are what most people mean by "done". **Clause 4 is the one that is
easy to skip and expensive to skip** — it is the difference between a package
that is complete and a package that is merely finished. When you cannot
satisfy clause 4, say so in your report rather than declaring the package
complete.

## Kern token summary (the MD3 role mapping)

The full mapping lives in [`references/kern-tokens.md`](kern-tokens.md). Highlights:

| MD3 role | Kern (light) | Kern (dark) |
|----------|--------------|-------------|
| `primary` / `on-primary` | `#000000` / `#ffffff` (pure — deliberate M3 deviation, mirrors the design source) | `#FFFFFF` / `#000000` |
| `primary-container` / `on-` | `#e5e5e5` / `#000000` | `#262626` / `#FFFFFF` |
| `secondary` / `on-secondary` | `#2563eb` / `#ffffff` (Kern blue) | `#60a5fa` / `#172554` |
| `secondary-container` / `on-` | `#dbeafe` / `#1e3a8a` | `#1e3a8a` / `#dbeafe` |
| `surface` / `on-surface` | `#ffffff` / `#262626` | `#000000` / `#ffffff` |
| `on-surface-variant` | `#525252` | `#d4d4d4` |
| `surface-container-low → highest` | `#fafafa → #d4d4d4` | `#0a0a0a → #262626` |
| `surface-container` (role) / canvas | `#f5f5f5` / `#F6F6F6` canvas convention | `#171717` |
| `outline` / `outline-variant` | `#d4d4d4` / `#e5e5e5` | `#737373` / `#262626` |
| `error` / `on-error` | `#dc2626` / `#ffffff` (Kern red) | `#f87171` / `#450a0a` |
| `success` / `on-success` | `#16a34a` / `#ffffff` (Kern green) | — |
| `warning` / `on-warning` | `#a16207` / `#ffffff` (Kern yellow) | — |
| `inverse-surface` / `on-` | `#000000` / `#ffffff` | `#ffffff` / `#000000` |

Shape: `full` = 9999px (interactive), `small` = 8px (cards), `medium` = 12px (dropdowns). Type: **Inter** at 400 body / 500 UI / 600 headings.

## Anti-patterns

Kern inherits MD3's anti-patterns and adds its own:

- **Don't hardcode colors** — use `var(--sys-color-*)` roles or the Kern app tokens (`--primary`, `--secondary`, `--muted`). Raw hex breaks dark mode and contrast. Except for specific category icons where distinct, colorful branding is required.
- **Closed set (max colors)** — every shipped color must exist in `packages/kern-tokens/src/tokens.json` (the single source: 220 spectrum swatches — 11 hues × 10 steps × light/dark — from which `tokens.ts` is generated). Roles for chrome/status; spectrum mirrors (gray, red, orange, amber, yellow, lime, green, teal, blue, purple, magenta) for icons/illustrations/charts/badges only. A hue with no palette entry doesn't ship.
- **Don't introduce hue into the chrome background** — the backgrounds, app bars, and structural chrome stay neutral (black / white / gray). Functional color follows M3 roles: `primary` blue for links, focus, and active accents; status roles for error / success / warning / info; plus color for icons, badges, charts, and data elements.
- **Don't break tonal pairing** — only pair a fill with its `on-*` color.
- **Don't use heavy or layered shadows** — shadows are strictly for floating elements (max opacity `0.16`), never for standard cards on the page.
- **Don't nest white card groups on other white card groups** — use the tonal container ladder (`surface-container` `#f6f6f6` canvas → `surface` card groups) for depth. White-on-white layering with borders creates visual noise; the gray canvas provides clean separation.
- **Don't use expressive spring/bounce motion or decorative animation** — utility transitions only.
- **Don't apply MD3's "avoid Roboto" caveat** — Kern uses **Inter** by design, replacing all MD3 typeface roles.

## Compliance audit

When asked to audit/review a screen, score 0–10 across these categories and produce a report (see `references/*` for what each entails), adapted to Kern:

| Category | Kern check |
|----------|-----------|
| Color roles | Uses `--sys-color-*` / Kern tokens; neutral base + correct `on-*` pairing; containers never text/icons; same region→role across breakpoints; hue only via M3 roles (`primary`, status, categorization) |
| Typography | Inter; correct MD3 scale role for the element; emphasized opt-in only; subset with size contrast |
| Shape | `full` on buttons/nav pills, `20–28px` on card group items, `small` cards, `medium` dropdowns — no magic radii; inner = outer − padding |
| Elevation | M3 levels + dp heights (0/1/3/6/8/12); resting max 3, hover +1; surfaces decoupled from levels; scrim 30%; no shadow stacks |
| Components | Matches component-catalog.md specs + kern-tokens.md values; no dead Expressive variants; dialog 2-action law, sheet 50% cap, field error-swap |
| Layout | Topbar/sidebar/content shell = scaffold bars/rails/panes; adaptive breakpoints; RTL mirrored; readable max width on wide screens |
| Navigation | Sidebar nav states enabled/disabled/hover/focus/press/selected (single-select) per navigation-patterns.md; badges anchored upper-trailing in icon |
| Motion | Utility easing only, ≤200ms; spatial vs effects split; no decorative animation |
| Accessibility | 4.5:1 text (3:1 large/UI); 48dp targets; visible focus + focus order + skip/ARIA; disabled exempt; semantic elements first |
| Theming | Roles resolve in light + dark + contrast levels; comp→sys→ref chain, `md.*` naming; no hardcoded hex |
| States | State layers hover 8 / focus 10 / press 10 / drag 16; 40dp layer; inheritance matrix honored |
| Content | Sentence case; scannable headings; alt text ≤140 chars; truncation with fallback; notification caps |
