---
name: audio-experience
description: "Utiliser pour concevoir ou auditer le son du site : lecteur de titres, ambiances, cris, son des Égouts, bouton couper le son, lecture automatique, volume, accessibilité et poids des fichiers."
---

# Expérience audio

## Repères vérifiés

- Lecteur : `lecteur.js` et `titres.js`. Fichiers dans `audio/` (sous-dossiers `cris/`, `gemissements/` et autres).
- Les Égouts mémorisent le choix du son (`lcdm-son` dans `dedale.js`) et affichent « Couper le son ».
- Le mot `autoplay` apparaît dans `index.html`, `lecteur.js`, `titres.js`, `putride.js`, `cachot.js` et `dedale.js` : vérifier chaque usage.

## Procédure

1. Lister les sons de la page, leur déclencheur et leur contrôle.
2. Vérifier qu'aucun son ne démarre sans geste du visiteur, sauf règle explicite du navigateur, et qu'un arrêt est toujours visible.
3. Vérifier l'état mémorisé entre pages et le mouvement réduit.
4. Contrôler poids et format des fichiers ; préférer un chargement à la demande.

## Qualité et limites

- Ne pas ajouter ni remplacer de fichier audio sans provenance et droits.
- Une capture d'écran ne prouve rien sur le son : tester la lecture.
