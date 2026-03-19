# TS2JS

Convert all `code.ts` and `cleanup-code.ts` files under `src/` to JS via tsdown, outputting to `.claude/ts2js/output/` with matching directory structure.

## Steps

1. Find all target files: `find src -name "code.ts" -o -name "cleanup-code.ts"`
2. For each file, derive its directory path relative to `src/` as the output subdirectory
3. Run: `npx tsdown <file> -d .claude/ts2js/output/<relative-dir> --platform browser --clean false`
4. All commands can be run in parallel

## Example

```bash
# For src/mining-auto-switch/step.0/code.ts
npx tsdown src/mining-auto-switch/step.0/code.ts -d .claude/ts2js/output/mining-auto-switch/step.0 --platform browser --clean false

# For src/mining-auto-switch/step.0/cleanup-code.ts
npx tsdown src/mining-auto-switch/step.0/cleanup-code.ts -d .claude/ts2js/output/mining-auto-switch/step.0 --platform browser --clean false
```
