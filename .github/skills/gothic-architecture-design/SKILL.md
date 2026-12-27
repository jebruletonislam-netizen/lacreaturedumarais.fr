---
name: gothic-architecture-design
description: "Utiliser pour traduire l'architecture gothique et médiévale de Rouen en formes d'interface : arcs brisés, remplages, rosaces, vitraux, voûtes, colombages, gargouilles. Sert au Cachot, aux Égouts et aux accents du Mode Putride."
---

# Architecture gothique

## Vocabulaire

Arc brisé, ogive, remplage, rosace, gâble, pinacle, fleuron, crochet, voûte d'ogives, clé de voûte, colombage, gargouille, vitrail et plomb, lancette, trilobe, quadrilobe.

## Sources du projet

- Lieux cités par le site : cathédrale Notre-Dame, église Saint-Maclou, Aître Saint-Maclou, abbatiale Saint-Ouen (`mode-putride/territoire/`).
- Cachot : variables `--croix`, `--cusp-*`, `--fleuron`, `--goth` dans `cachot*.css`.
- Égouts : voûtes, vitraux et lumière verte de la scène 3D (`dedale-3d.js`, `egouts/vendor/`).

## Procédure

1. Partir d'un élément réel cité par le site plutôt que d'un gothique de fantaisie.
2. Réutiliser les formes CSS existantes (`clip-path`, bordures, variables `--cusp-*`) avant d'en ajouter.
3. Garder la structure lisible : un arc encadre un contenu, il ne le remplace pas.
4. Vérifier le rendu sur mobile : les ornements se simplifient, le texte garde sa largeur.

## Qualité et limites

- Pas de police « Halloween », de toile d'araignée ni de clipart gothique.
- Le site public n'emprunte pas l'architecture du Cachot.
- Ne pas présenter une forme comme historique sans source.
