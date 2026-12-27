---
name: arg-testing
description: "Use when testing hidden routes, access boundaries, puzzle state, or interactions in Égouts and Cachot."
---

# Tests ARG

## Procédure

1. Read the existing test and route implementation; do not extract secret values.
2. Run static checks first: `python -X utf8 -m unittest discover -s _outils -p test_egouts.py`.
3. For browser coverage, set `EGOUTS_BASE_URL=local` for an automatic loopback server, or use a trusted local preview URL. Run the same command. In VS Code, use `LCDM: test Égouts navigateur`.
4. Test allowed entry, denied entry, backtracking, reload/reset, keyboard, touch, and narrow viewport.
5. Report pass/fail and environment; redact URLs or values that reveal a solution.

## Qualité et limites

- Never write passwords, hashes, clue answers, or hidden route destinations into tests or logs.
- Do not alter persistent progress or secret state outside a disposable browser context.
- A static test pass does not prove browser behavior; state which layer ran.
