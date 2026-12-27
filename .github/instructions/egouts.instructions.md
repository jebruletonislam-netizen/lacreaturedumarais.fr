---
description: Règles pour le dédale, ses parcours et ses interactions.
applyTo: 'egouts/**/*,dedale.js,dedale-3d.js,dedale.css,egout.css,livre.js,livre.css'
---

# Égouts

- Traite les Égouts comme porte d'exploration distincte, non comme page publique promotionnelle.
- Préserve progression, retour, clavier, tactile, lecteurs d'écran et mouvement réduit.
- Réutilise les coordonnées et états de scène existants; ne crée aucun passage caché sans accord.
- Garde les pages en `noindex`, hors sitemap, et conserve les contrôles de verrou.
- Lance `python -X utf8 -m unittest discover -s _outils -p test_egouts.py`.
- Pour le navigateur, utilise `EGOUTS_BASE_URL=local` (serveur temporaire) ou l’adresse d’une prévisualisation locale.
- Ne consigne aucune réponse, empreinte, mot de passe ou destination secrète dans des sorties.
