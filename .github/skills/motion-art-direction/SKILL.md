---
name: motion-art-direction
description: "Utiliser pour créer, revoir ou auditer animations, transitions, effets de slime, gouttes, apparitions et scènes animées. Couvre la fonction de chaque mouvement, le mouvement réduit et le coût de rendu."
---

# Direction du mouvement

## Repères vérifiés

- Le mouvement réduit passe surtout par JavaScript : `window.CALME` et `prefers-reduced-motion` dans `slime.js`, `putride.js`, `cachot.js`, `dedale.js`, `lecteur.js`, `lightbox.js`, `plusbas.js`, `ver.js` et d'autres.
- `putride.css` contient des requêtes `prefers-reduced-motion` ; les feuilles publiques, `dedale.css` et `livre.css` n'en ont pas.
- Détail : `docs/MOTION-GUIDELINES.md`.

## Procédure

1. Nommer la fonction de chaque animation : retour d'action, transition d'état, événement narratif ou ambiance de scène.
2. Supprimer de la proposition toute animation sans fonction. Ne pas en ajouter pour « animer ».
3. Vérifier `window.CALME` et `prefers-reduced-motion` : l'information reste accessible sans mouvement.
4. Mesurer avec `_outils/audit_visuel.py` : animations actives, boucles infinies et nombre restant en mouvement réduit.
5. Tester au clavier et au toucher que l'animation ne bloque ni lecture ni clic.

## Qualité et limites

- Pas de défilement détourné, de clignotement rapide ni de boucle infinie au premier plan sans arrêt.
- Le slime et les gouttes appartiennent au Mode Putride ; ne pas les importer ailleurs.
- Animer `transform` et `opacity` plutôt que la mise en page.
