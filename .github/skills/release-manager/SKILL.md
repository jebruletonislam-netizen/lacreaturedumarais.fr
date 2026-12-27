---
name: release-manager
description: "Utiliser pour préparer ou vérifier une sortie musicale programmée : branche de sortie, workflow de publication datée, embargo des paroles, compte à rebours, pages de clip, sitemap. Ne publie rien sans accord explicite."
---

# Gestion des sorties

## Sources

- `.github/workflows/sortie-programmee.yml` et la section correspondante de `README.md`.
- Embargo : `EMBARGO` dans `_outils/paroles.py` ; le Worker masque les paroles avant la date.
- Gabarits : `_includes/compte-a-rebours.html`, `_includes/clip-sortie.html`.

## Procédure

1. Lister branches de sortie, dates UTC et pages concernées.
2. Vérifier que `main` est fusionnée dans chaque branche de sortie (single, puis clip).
3. Vérifier embargo, compte à rebours, JSON-LD et `sitemap.xml` sur le rendu `--future` de `_outils/qualite.py`.
4. Lancer les tests ciblés (`test_presse.py`, `test_controle_seo.py`, `test_liens.py`).
5. Présenter le plan de publication et attendre l'accord avant tout push.

## Qualité et limites

- Un push sur `main` publie le site : ne jamais pousser sans accord.
- Les déclencheurs planifiés peuvent avoir plusieurs heures de retard ; ne pas promettre l'heure exacte.
