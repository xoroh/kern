# AGENTS.md — Kern UI (`xoroh/kern`)

Bun monorepo. `bun install` to start. Never commit secrets.

One topic per line — load the skill, specifics live there:

- Design (UI, tokens, theming, audits) → `.agents/skills/kern/SKILL.md`
- Consume Kern as an agent (llms.txt, per-page .md, MCP) → `.agents/skills/kern-agents/SKILL.md`
- Docs & skills upkeep → `.agents/skills/documentation-governance/SKILL.md`
- Releases → `docs/releases.md`
- Token values → `packages/kern-tokens/src/tokens.json` (canonical; DTCG interchange in `packages/kern-tokens/src/dtcg.json`)
- Direction → `docs/VISION.md` (test every decision against it), `docs/decisions/` (ADR per owner decision), `docs/IDEAS.md` (not planned work), roadmap `docs/architecture/kern-axis-migration-and-roadmap.md` (single source for planned work)

## Project guidance

[Docs map](docs/README.md) · [Local governance](GOVERNANCE.md) · [Xoroh public standards](https://github.com/xoroh/xoroh/tree/main/docs/standards)

Use local rules for implementation and releases. Keep work scoped to this project,
preserve unrelated changes, update affected docs and report checks and gaps.
Get explicit approval before publishing, deploying or making destructive changes.

## Follow-up during scoped work

Update affected local docs and checks with behavior changes. For unrelated actionable findings,
return a concise sanitized note to the operator for central triage with repository, path, impact
and a verification step. Stay in this checkout. Never publish a report automatically. Follow
the project's private reporting process for security issues.

[Skill index](.agents/skills/README.md) · [Governance guide](docs/governance-guide.md)

Follow the [documentation rule](docs/governance-guide.md#write-decisions-and-generate-reference-material). Explain decisions and operations. Generate code and API references from their source.
