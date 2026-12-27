---
name: browser-visual-regression
description: "Utiliser pour comparer le rendu avant et après une modification : captures de référence, différences de pixels, navigation publique contre Git HEAD, pages touchées sur trois appareils."
---

# Régression visuelle navigateur

## Outils existants

- `_outils/test_navigation.py` compare la navigation publique à `HEAD` (ou `LCDM_REFERENCE`) à 390 × 844 et 1440 × 900.
- `_outils/audit_visuel.py --pages <chemins> --sortie <dossier>` capture une liste de pages sur trois appareils.

## Procédure

1. Avant modification : construire `_site`, capturer les pages touchées dans `_audits/avant/`.
2. Après modification : reconstruire et capturer dans `_audits/apres/`.
3. Comparer image par image (Pillow `ImageChops.difference`) avec une tolérance faible ; examiner chaque zone qui change.
4. Lancer `test_navigation.py` si l'en-tête, la navigation ou les feuilles publiques changent.
5. Rapporter changements voulus, changements involontaires et pages non couvertes.

## Qualité et limites

- Une modification voulue de la navigation échoue au test tant qu'elle n'est pas commitée.
- Les lecteurs tiers bloqués et les animations peuvent créer du bruit ; désactiver les animations dans la comparaison.
