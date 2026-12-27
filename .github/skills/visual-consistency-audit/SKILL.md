---
name: visual-consistency-audit
description: "Utiliser pour comparer la cohérence visuelle entre pages d'une même couche : en-têtes, navigation, pieds, boutons, titres, couleurs, espacements, versions de cache. Vérifie aussi que les quatre couches restent distinctes."
---

# Audit de cohérence visuelle

## Procédure

1. Lancer `_outils/audit_visuel.py` puis `--rapport` pour produire les planches par couche et par appareil.
2. Parcourir les planches : en-tête, navigation, pied et boutons doivent être identiques dans une couche.
3. Comparer les styles calculés relevés (`styles.h1`, `styles.p`, `fondBody`) entre pages d'une même couche.
4. Vérifier les versions `?v=N` d'une même ressource partagée dans toutes les pages.
5. Vérifier l'étanchéité : aucune couleur, police signature ou image d'une couche cachée dans une autre.
6. Pour la navigation publique, `_outils/test_navigation.py` compare déjà le rendu à `HEAD`.

## Qualité et limites

- Une différence voulue entre couches n'est pas une incohérence.
- Signaler l'écart avec la page de référence ; ne pas uniformiser sans accord.
