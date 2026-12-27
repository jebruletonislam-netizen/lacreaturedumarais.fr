---
name: responsive-art-direction
description: "Utiliser pour adapter la direction artistique aux tailles d'écran : recadrage d'images, sources `picture`, ordre des blocs, taille des cibles tactiles, ornements simplifiés et lisibilité sur tablette et mobile."
---

# Direction artistique adaptative

## Repères vérifiés

- Site public : bascule à 899/900 px ; l'accueil sert `images/entete-creature-v3.webp` sous 900 px et `v4` au-delà (`index.html`).
- `_outils/test_navigation.py` exige des rubriques d'au moins 44 px de haut et aucun défilement horizontal de 320 à 1920 px.

## Procédure

1. Capturer 1440 × 900, 820 × 1180 et 390 × 844 avec `_outils/audit_visuel.py`.
2. Décider par appareil : recadrage (`picture`, `object-position`), ordre de lecture, ornements à retirer.
3. Garder le point focal de chaque image visible dans le cadre mobile.
4. Vérifier les cibles tactiles, le texte de moins de 12 px et le défilement horizontal.
5. Relancer `test_navigation.py` si l'en-tête ou la navigation publique change.

## Qualité et limites

- Ne pas masquer un contenu sur mobile pour gagner de la place sans équivalent accessible.
- Ne pas changer la hiérarchie du contenu d'un appareil à l'autre.
