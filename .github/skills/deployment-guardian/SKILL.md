---
name: deployment-guardian
description: "Utiliser avant tout commit, push, fusion ou publication : vérifie que rien n'est publié par accident, que les contrôles passent et que les branches de sortie restent compatibles."
---

# Gardien du déploiement

## Repères

- Un push sur `main` publie le site par GitHub Pages.
- Contrôle local complet : `python -X utf8 _outils\qualite.py` (build `--future`, exclusion de `docs/`, SEO, liens).
- CI : `.github/workflows/jekyll-docker.yml` ; sorties datées : `.github/workflows/sortie-programmee.yml`.
- Crochet local : `_outils/hooks/` (`git hook run pre-commit`).

## Procédure

1. Lister les fichiers modifiés et leur couche ; vérifier qu'aucun fichier privé n'est suivi.
2. Lancer `qualite.py` et les tests ciblés ; lire les résultats.
3. Vérifier la compatibilité avec chaque branche de sortie (fusion de `main` sans conflit).
4. Présenter le résumé et attendre l'accord explicite avant tout push.

## Qualité et limites

- Ne jamais pousser pendant une mission d'audit ou sans accord.
- Ne jamais contourner un crochet ou un contrôle en échec.
