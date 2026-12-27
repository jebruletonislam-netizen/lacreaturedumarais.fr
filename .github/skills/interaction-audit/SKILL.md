---
name: interaction-audit
description: "Utiliser pour tester les interactions : boutons, menus, recherche, lightbox, glisser, lecteurs, portes, molettes, curseurs, retours visuels et sonores, clavier et toucher."
---

# Audit des interactions

## Repères

Scripts d'interaction : `recherche.js`, `lightbox.js`, `navdrag.js`, `lecteur.js`, `slime.js`, `coins.js`, `fete.js`, `putride.js`, `cachot*.js`, `dedale.js`, `livre.js`.

## Procédure

1. Lister les interactions de la page et leur résultat attendu.
2. Tester souris, clavier (Tab, Entrée, Espace, Échap) et toucher dans Playwright.
3. Vérifier focus visible, `aria-expanded` et états, retour visible, annulation possible.
4. Vérifier le comportement en mouvement réduit (`window.CALME`).
5. Relever erreurs console et requêtes en échec.

## Qualité et limites

- Ne pas résoudre ni contourner une énigme pendant le test ; utiliser les états de test existants.
- Ne jamais écrire une réponse dans le rapport.
