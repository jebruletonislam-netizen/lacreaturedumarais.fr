---
name: internal-link-graph
description: "Utiliser pour analyser le maillage interne : liens entre pages, ancres, pages orphelines, impasses, liens d'une couche vers une autre, profondeur de clic depuis l'accueil."
---

# Graphe des liens internes

## Outils existants

- `python -X utf8 _outils\controle_liens.py` (appelé par `_outils/qualite.py`) vérifie les liens internes du rendu.
- `_outils/test_liens.py` couvre ses règles.

## Procédure

1. Construire `_site` puis extraire les liens `href` internes de chaque page, sans les redirections.
2. Calculer pour chaque page : liens entrants, liens sortants, profondeur depuis `/`.
3. Repérer orphelines, impasses et ancres mortes.
4. Vérifier les frontières : aucun lien public vers une page cachée en dehors des entrées prévues (voir `docs/ARG-MECHANICS.md`).
5. Rapporter sans modifier de lien.

## Qualité et limites

- Une page cachée sans lien public peut être voulue.
- Ne pas proposer de lien qui révèle une couche cachée.
