---
name: seo-audit
description: "Use when auditing indexing, canonical URLs, metadata, sitemap, robots directives, structured data, or rendered SEO pages. Also covers structured-data audits (structured-data-audit) and indexation control (indexation-control) per site layer."
---

# Audit SEO

## Procédure

1. Preserve the boundary: only normal public pages belong in the sitemap.
2. Run source checks: `python -X utf8 -m unittest discover -s _outils -p "test_*seo.py"`.
3. Check a rendered Jekyll site with `python -X utf8 _outils\controle_seo.py _site`.
4. Verify title, canonical, robots, JSON-LD, image/video metadata, and sitemap membership for changed pages.
5. Keep hidden pages crawlable with `noindex`; keep private registers governed by `robots.txt`.

## Données structurées

- Extraire chaque bloc JSON-LD du rendu et le parser ; un bloc invalide est un défaut P1.
- Vérifier types, `@id` stables, `url` égale à la canonique, dates ISO, images existantes et crédits.
- Aucun JSON-LD sur les pages-relais de redirection ni sur les couches cachées.

## Contrôle de l'indexation

- Public : `index, follow`, canonique, présent dans `sitemap.xml`.
- Mode Putride, Égouts, Cachot : `noindex`, absents du sitemap, de `llms.txt` et de `flux.xml`, mais explorables.
- Redirections : `noindex`, canonique vers la cible, jamais dans le sitemap.

## Qualité et limites

- Do not add noindex pages to the public sitemap or block hidden pages needed for crawler-readable `noindex`.
- Do not claim a Jekyll build or indexing result unless it ran.
- Source checks do not predict search-engine indexing decisions.
