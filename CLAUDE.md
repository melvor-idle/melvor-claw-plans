# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Melvor Idle automation plans written in TypeScript. Each plan is a set of numbered steps that run in-game scripts. The compiled JS is inlined into `manifest.json`, which is consumed by a companion Melvor Idle mod.

## Build Workflow

There is no npm build script. Building is done via two Claude Code skills:

1. **`/ts2js`** — Compile all TS files to JS:
   ```bash
   npx tsdown src/<plan>/step.N/code.ts -d .claude/ts2js/output/<plan>/step.N --platform browser --clean false
   ```
   All files can be compiled in parallel.

2. **`/generate`** — Regenerate `manifest.json` from compiled output. This skill runs `/ts2js` first, then assembles the manifest by reading compiled `.mjs` files and inlining them.

Type-checking only (no emit): `npx tsc --noEmit`

## Code Structure

- `src/<plan-name>/step.N/code.ts` — Script executed when step N runs
- `src/<plan-name>/step.N/cleanup-code.ts` — Script executed when step N is stopped/torn down
- `.claude/ts2js/output/` — Compiled `.mjs` output (intermediate, not committed)
- `manifest.json` — Generated file with compiled JS inlined as strings

## Conventions

- All `title`, `description`, and `label` fields in `manifest.json` must be written in Chinese
- Plans use global variables (prefixed with `__`) for interval handles to support idempotent re-runs
- Cleanup code must clear any intervals/globals set by the main code
- TypeScript strict mode is enforced; game API types come from `melvor-idle-mod-dts`
- Prettier: 256 print width, single quotes, semicolons, no trailing commas, avoid arrow parens
