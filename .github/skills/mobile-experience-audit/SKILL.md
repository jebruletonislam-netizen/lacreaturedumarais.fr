---
name: mobile-experience-audit
description: "Utiliser pour auditer l'expérience mobile et tablette : lisibilité, cibles tactiles, défilement horizontal, menus, recherche mobile, gestes, scène 3D, performances perçues."
---

# Audit de l'expérience mobile

## Procédure

1. Capturer 390 × 844 et 820 × 1180 avec `_outils/audit_visuel.py` (contexte tactile).
2. Lire : défilement horizontal, textes de moins de 12 px, cibles de moins de 24 px, éléments masqués.
3. Tester les parcours avec Playwright tactile : menu, recherche mobile (`test_navigation.py`), lecteur audio, liseuse des Égouts (`test_egouts.py`).
4. Vérifier les gestes : retour par balayage (protégé dans `livre.js`), zoom, orientation.
5. Rapporter avec appareil, capture et étapes de reproduction.

## Qualité et limites

- Une émulation n'est pas un appareil réel ; le signaler.
- Dans Edge piloté ici, `synthesizeScrollGesture` tactile ne défile pas : tester le défilement en mode souris.
