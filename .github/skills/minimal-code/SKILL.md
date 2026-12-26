---
name: minimal-code
description: "Choisir la solution la plus simple qui satisfait le besoin. À utiliser pour écrire du code, corriger un bug, simplifier une fonction ou départager plusieurs approches sans suringénierie."
---

# Code minimal

## Avant de modifier

1. Formuler le résultat observable et ce qui doit rester inchangé. Si deux interprétations changent le comportement attendu, demander une précision.
2. Suivre le chemin utilisé par le cas concret. Chercher une fonction, un composant ou une convention qui répond déjà au besoin.
3. Identifier la source du comportement. Si un fichier est généré, corriger sa source et utiliser la procédure de génération du projet.

## Choisir la solution

- Préférer, dans cet ordre, la réutilisation directe, une modification locale, puis une extraction ciblée. Ne créer une abstraction que si elle supprime une duplication réelle ou isole une règle difficile à vérifier.
- Garder les noms explicites et le flux de contrôle lisible. Préférer quelques lignes claires à une expression compacte qui masque un cas limite.
- Ne pas ajouter de dépendance, d'option ou de couche pour un besoin futur hypothétique. Si un ajout est nécessaire, préciser quelle contrainte empêche la solution existante.
- Éviter le travail répété dans les chemins fréquents. Pour une demande de performance, mesurer le même scénario avant et après.
- Conserver les validations, les erreurs explicites, l'accessibilité et les contrats publics. Ne pas changer les fichiers voisins pour harmoniser leur style.

## Vérifier et s'arrêter

Rejouer le cas demandé et un cas voisin qui doit rester stable. Utiliser le contrôle existant le plus ciblé. Pour une correction, montrer si possible que ce contrôle échouait avant.

Relire le diff. Retirer les changements sans lien avec le résultat. Arrêter dès que les critères sont remplis et signaler les contrôles impossibles.

**Exemple :** si un bouton perd son alignement sur mobile, vérifier d'abord la règle CSS responsable. Ne pas ajouter un écouteur JavaScript de redimensionnement si la mise en page CSS suffit.
