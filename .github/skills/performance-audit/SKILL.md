---
name: performance-audit
description: "Use when measuring page speed, Core Web Vitals, resource weight, loading shifts, or runtime performance."
---

# Audit performance

## Procédure

1. Select a representative public page, viewport, and repeatable local or deployed environment.
2. Run Lighthouse with `_outils\lighthouse_audit.ps1 -Url <URL>` for performance, accessibility, and SEO.
3. Compare repeated runs under the same device and network conditions; inspect the failing audits, not only the score.
4. Use browser network and performance traces to identify the responsible resource or work.
5. Change only measured bottlenecks, then repeat the same run.

## Qualité et limites

- Report whether measurements used local preview or deployed site.
- Do not treat a single lab score as field performance or an LCP diagnosis.
- Lighthouse uses local Edge here; report any missing browser or server requirement.
