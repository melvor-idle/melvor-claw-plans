# Generate Manifest

Generate `manifest.json` from the `src/` directory structure. Each first-level directory under `src/` becomes one entry in the JSON array.

## Steps

1. Run the `ts2js` skill to convert all TS files to JS
2. List all first-level directories under `src/` — each one is a plan entry
3. For each directory:
   a. Use the directory name as the `id`
   b. Read all `step.N/code.ts` source files to understand what the code does
   c. Summarize the overall plan into a short `title` and `description` (in Chinese)
   d. List subdirectories `step.0`, `step.1`, ... in order — each becomes a step
   e. For each step:
      - Read the source TS to understand what it does, write a `label` and `description` (in Chinese)
      - Read the compiled JS from `.claude/ts2js/output/<dir>/step.N/code.mjs` and put its content into `code`
      - If `.claude/ts2js/output/<dir>/step.N/cleanup-code.mjs` exists, read it and put its content into `cleanupCode`; otherwise set `cleanupCode` to `""`
4. Assemble the full JSON array and write to `manifest.json`

## Entry Schema

```json
{
  "id": "<directory-name>",
  "title": "<short title summarizing what this plan does>",
  "description": "<one-line description of the overall behavior>",
  "status": "draft",
  "currentStepIndex": -1,
  "createdAt": null,
  "updatedAt": null,
  "deletable": false,
  "steps": [
    {
      "id": "<directory-name>-<step-index>",
      "label": "<short label for this step>",
      "description": "<what this step does>",
      "code": "<content of compiled code.mjs>",
      "cleanupCode": "<content of compiled cleanup-code.mjs or empty string>",
      "durationMs": null,
      "status": "pending",
      "startedAt": null,
      "completedAt": null,
      "elapsedMs": 0,
      "error": null
    }
  ]
}
```

## Notes

- `title`, `description`, `label` should be written in Chinese
- `code` and `cleanupCode` values come from the compiled `.mjs` files, not the TS source
- Steps are ordered by their `step.N` suffix number
- Directories under `src/` with no `step.*` subdirectories should be skipped
