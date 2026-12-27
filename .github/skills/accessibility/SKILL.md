---
name: accessibility
description: "Use when changing or auditing semantics, keyboard access, focus, labels, contrast, motion, or responsive readability."
---

# Accessibilité

## Procédure

1. Inspect semantic HTML and the accessibility tree, not visual appearance alone.
2. Check heading order, landmarks, accessible names, image alternatives, and form labels.
3. Test keyboard order, visible focus, dialogs, and touch targets at narrow and desktop widths.
4. Check text contrast against actual surfaces and preserve `prefers-reduced-motion`.
5. Use Lighthouse and browser checks where available; report tool, page, viewport, and failures.

## Qualité et limites

- Meet WCAG AA contrast targets: 4.5:1 normal text, 3:1 large text and essential graphics.
- Do not rely on color, hover, or motion as the only carrier of meaning.
- Automated scores do not replace keyboard or assistive-technology testing.
