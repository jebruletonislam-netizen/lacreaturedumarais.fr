---
name: visual-design-audit
description: "Utiliser pour auditer le rendu réel d'une ou plusieurs pages dans un navigateur : captures ordinateur, tablette et mobile, polices, couleurs, images, proportions, espacements, animations, interactions, débordements et chevauchements, avec un rapport classé par priorité."
---

# Audit visuel

## Outil

`_outils/audit_visuel.py` (Playwright Python, Edge) lit `_site` et sert le domaine localement. Il laisse passer seulement les tiers listés dans `TIERS_AUTORISES`.

- Construire d'abord : `python -X utf8 _outils\qualite.py`.
- Contrôle du détecteur : `python -X utf8 _outils\audit_visuel.py --self-test`.
- Passe complète : `python -X utf8 _outils\audit_visuel.py --appareils ordinateur,tablette,mobile`. Les passes peuvent tourner en parallèle, une par appareil.
- Pages ciblées : `--pages /,/presse/`. État premier visiteur : `--porte-fermee`.
- Planches et synthèse : `python -X utf8 _outils\audit_visuel.py --rapport`.

Sorties dans `_audits/visuel/` (ignoré par Git) : captures JPEG, `mesures-<appareil>.json`, `synthese.json`, `planches/`.

## Procédure

1. Lancer la passe et vérifier que chaque page attendue a sa capture et aucune `erreurAudit`.
2. Lire les mesures : défilement horizontal, éléments débordants, textes superposés ou masqués, contrastes, images cassées, agrandies ou déformées, cibles tactiles de moins de 24 px, texte de moins de 12 px, polices chargées, animations infinies, mouvement réduit, focus clavier, erreurs console.
3. Ouvrir les captures signalées. Confirmer chaque alerte à l'œil : le détecteur produit des faux positifs (texte sur image, éléments décoratifs fixes).
4. Classer : P1 bloque la lecture ou l'accès ; P2 gêne nettement un appareil ou un public ; P3 relève du soin ou de la cohérence.
5. Rédiger le rapport avec page, appareil, preuve (capture, mesure), cause probable et correction minimale proposée.

## Qualité et limites

- Les captures des couches cachées restent hors Git. Un rapport public ne montre que des vignettes du site public.
- Une capture ne prouve ni le comportement tactile réel ni les lecteurs tiers bloqués.
- Ne pas modifier une page pendant un audit. Ne revendiquer que les pages réellement capturées.
