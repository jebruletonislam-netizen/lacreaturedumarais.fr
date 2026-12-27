---
name: chronology-audit
description: "Utiliser pour vérifier dates et ordres d'événements : chronologie fictive, dates de sortie, âges, siècles, dates de clips et d'articles, cohérence entre couches."
---

# Audit chronologique

Référence : `docs/CHRONOLOGY.md`.

## Procédure

1. Séparer trois axes : temps du récit, dates réelles de sortie, dates de publication du site.
2. Relever chaque date avec sa source exacte et son axe.
3. Pour la discographie, comparer texte visible, JSON-LD (`datePublished`), `presse/index.html` et `sitemap.xml`.
4. Signaler les écarts et les dates relatives impossibles ; ne pas les résoudre.
5. Les sorties programmées et embargos se lisent dans `_outils/paroles.py` (`EMBARGO`) et `.github/workflows/sortie-programmee.yml`, sans les divulguer.

## Qualité et limites

- Ne jamais déduire une chronologie de l'ordre des fichiers, des commits ou du menu.
- Une date de commit n'est pas une date de récit.
