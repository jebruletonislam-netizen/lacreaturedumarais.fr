---
name: texture-and-materials
description: "Utiliser pour choisir ou vérifier matières et textures : pierre, papier, parchemin, métal, fer, or, bois, vitrail, slime. Couvre leur usage par couche, leur poids et la lisibilité du texte posé dessus."
---

# Textures et matières

## Procédure

1. Chercher une texture existante dans `images/`, `SECTIONS/` ou la feuille de la couche (par exemple `--grain`, `--pierre`, `--fer` dans `cachot*.css`).
2. Associer la matière à la fonction : pierre et fer pour l'enfermement, papier pour l'archive, vitrail pour le sacré, slime pour la profanation.
3. Vérifier le contraste du texte sur la matière en rendu ; ajouter un voile uni plutôt que d'éclaircir le texte.
4. Contrôler le poids : WebP, dimensions adaptées, chargement différé hors écran.
5. Capturer les trois appareils : la texture ne doit pas devenir du bruit sur mobile.

## Qualité et limites

- Pas de texture générique de banque d'images ni de faux parchemin sur le site public.
- Une texture ne porte jamais seule une information.
- Ne pas ajouter de fichier image sans accord ni provenance (`media-library`).
