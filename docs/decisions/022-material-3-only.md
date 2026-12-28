# 022. Focus Kern on Material Design 3 only

> Rule: the roadmap is the single source for planned work; VISION is the test every decision is checked against; ideas only move to the roadmap through an ADR.

Status: accepted. Date: 2026-12-28. Supersedes the multi-design-system requirements of [009](009-generated-registry-and-system-flag.md), [010](010-kern-m3-rename-and-no-global-registration.md), and [017](017-per-system-packages.md).

## Context

Earlier pre-release work split Material Design 3 data into a separate `@xoroh/kern-m3` package, required every consuming application and test suite to call `registerM3()` explicitly at entry, and threaded `--system` / `designSystem` multi-system plumbing through the CLI, MCP server, contracts, and documentation site to prepare for 10+ hypothetical future design systems.

In practice, nothing is published yet (`0.0.0`, ADR [020](020-no-backward-compat.md)), Material Design 3 is the only system Kern builds, and carrying multi-design-system ceremony before M3 itself is complete adds package, setup, and maintenance overhead with zero active consumers.

## Decision

Simplify Kern to ship **Material Design 3 exclusively** until a second design system is genuinely needed:

1. **Fold `@xoroh/kern-m3` into `@xoroh/kern-tokens`** — M3 role tables, presets (`material-3`, `sharp`, `brand`, `compact`, `demo`), contrast policy, seed-theme generation, expressive shapes, feedback timing, and resting elevation live directly in `@xoroh/kern-tokens`. Delete `packages/kern-m3`.
2. **Eliminate `registerM3()` setup ceremony** — `@xoroh/kern-tokens` loads Material 3 and its built-in override presets automatically on first resolution. Custom brand themes (`defineThemePreset`, `themeFromSeed`, `registerPreset`) continue working directly on top of Material 3.
3. **Remove `--system` / `designSystem` multi-system plumbing** — remove the CLI `--system` flag, MCP `system` parameter, registry `system` column, and contract `designSystem` discriminator. Keep `--preset` for M3 theme presets.
4. **Upgrade path preserved** — keeping `@xoroh/kern-tokens` cleanly layered (`axis / tokens / icons / contracts → kern / kern-native`) and preserving `registerPreset()` ensures Kern can expand to additional systems later if and when justified, without paying the complexity tax today.

## Rationale

Delivering one exceptional Material 3 system across web and React Native beats carrying multi-system boilerplate for nine systems that do not exist. Removing the extra package and registration step immediately simplifies consumer setup, CI, CLI, MCP, and publishing before 0.1.0 Preview.

## Consequences

- Publishable package count drops from 8 to 7 (`kern-tokens`, `kern-contracts`, `kern`, `kern-native`, `kern-icons`, `kern-cli`, `kern-mcp`).
- Apps only install `@xoroh/kern` + `@xoroh/kern-tokens` (or `@xoroh/kern-native` + `@xoroh/kern-tokens`) and never call `registerM3()`.
- ADRs 009 (`--system` half), 010, and 017 are superseded; ADR 009's single generated registry remains active.
