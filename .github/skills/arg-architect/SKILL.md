---
name: arg-architect
description: "Use when planning an approved secret path, ARG interaction, clue sequence, or hidden-state transition for the site."
---

# Architecture ARG

## Procédure

1. Confirm the owner approved the new interaction and identify its layer.
2. Map entry conditions, visible states, transitions, persistence, reset, and recovery without recording answers.
3. Reuse existing route, storage, and accessibility patterns; keep secret values server-side or outside public source where feasible.
4. Specify keyboard, touch, reduced-motion, mobile, and error-state behavior.
5. Write acceptance tests that verify access boundaries without printing or snapshotting solutions.

## Qualité et limites

- Do not create pages, passwords, clues, or routes without explicit approval.
- Never commit credentials, plaintext answers, or solution-bearing test names/logs.
- Do not disclose secret values in public pages, docs, reports, or agent output.
- Stop and ask when the requested reveal level or reset behavior is unclear.
