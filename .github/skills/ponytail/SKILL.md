---
name: ponytail
description: "Use for code changes, reviews, dependency choices, and refactors. Prefer the smallest correct change, preserve behavior, and verify the requested result."
argument-hint: "[lite|full|ultra|off]"
license: MIT
---

# Ponytail

Choose the smallest complete change. Keep all requested behavior, safety, accessibility, validation, and verification.

## Before editing

1. Read the task and every file it touches.
2. Trace callers, tests, fixtures, configuration, exports, and generated-file sources.
3. Check what the change could expose, delete, or break.
4. Search for an existing helper or pattern before adding logic.

## Implement

- Prefer reuse, then a local change, then a focused extraction.
- Do not add abstractions, options, dependencies, or future-proofing without a verified need.
- Preserve error handling, validation, public contracts, and unrelated local edits.
- For bugs, find every caller and fix the shared cause once.
- Keep comments only when they explain a non-obvious reason.
- For a known shortcut, add: `shortcut: <the limit>, <when to upgrade>`.
- For non-trivial new logic, add one focused test that fails without the change.

## Verify and stop

1. Run the smallest existing test or check that proves the requirement.
2. Check one neighboring behavior that must stay stable.
3. Review the diff for unrelated changes.
4. State what was skipped and any remaining risk.

Use `lite` to build the request as written, `full` for this complete workflow, or `ultra` to question unnecessary scope before editing.
