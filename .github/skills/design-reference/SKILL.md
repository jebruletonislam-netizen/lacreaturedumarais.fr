---
name: design-reference
description: "Concevoir ou revoir une page web, une interface ou un composant responsive. Appliquer la charte du projet à la typographie, aux couleurs, aux espacements et aux états interactifs, puis vérifier l'accessibilité visuelle."
---

# Référence de design web

## Trouver la référence

Identifier la tâche principale du visiteur et la page concernée. Comparer avec une page voisine du même univers : mode normal, mode putride, cachots ou dédale. Respecter leurs différences intentionnelles.

Inspecter les feuilles réellement chargées, leur ordre et les styles calculés si un navigateur est disponible. Relever les polices, couleurs, largeurs, espacements et états déjà utilisés. Réutiliser les composants et variables adaptés avant de créer un style.

## Composer l'interface

- **Hiérarchie** : rendre le titre, l'information centrale et l'action principale identifiables dans cet ordre. Conserver une structure de titres logique et un ordre de lecture cohérent sans CSS.
- **Typographie** : utiliser les polices disponibles et une famille de repli. Réserver les caractères décoratifs aux textes courts. Pour un texte long, viser environ 45 à 75 caractères par ligne sur grand écran et un interligne proche de 1,5.
- **Couleurs** : affecter une fonction à chaque couleur. Vérifier sur le fond réel un contraste d'au moins 4,5:1 pour le texte courant et 3:1 pour le grand texte. Viser au moins 3:1 pour les repères visuels nécessaires aux contrôles. Accompagner les couleurs d'erreur ou de sélection d'un autre indice.
- **Espacements** : reprendre l'échelle et les alignements existants. Rapprocher un libellé de son champ et séparer les groupes. Préférer `gap` et des dimensions souples aux décalages ponctuels.
- **Commandes** : utiliser des liens pour naviguer et des boutons pour agir. Prévoir repos, survol, focus visible, activation et, si nécessaire, indisponibilité, chargement, erreur et succès. Ne pas réserver une information au survol.
- **Mouvement** : ne pas masquer une action derrière une animation. Respecter `prefers-reduced-motion` et conserver l'information quand le mouvement est réduit.

## Contrôler le résultat

1. Comparer avant et après sur la même page. Vérifier au minimum une largeur étroite de 320 pixels CSS et une largeur de bureau, puis le zoom à 200 %.
2. Essayer un titre long, la navigation au clavier et l'interaction tactile si disponible. Rechercher les chevauchements, le texte tronqué, le focus masqué et le défilement horizontal involontaire.
3. Si un style est partagé, examiner une seconde page qui l'utilise. Corriger à la portée la plus étroite possible.
4. Rapporter les dimensions et états réellement contrôlés. Sans navigateur ou mesure de contraste, distinguer la revue du code des vérifications visuelles restantes.
