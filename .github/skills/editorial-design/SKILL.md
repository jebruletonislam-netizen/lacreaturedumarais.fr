---
name: editorial-design
description: "Utiliser pour composer ou revoir la mise en page de textes longs : biographie, presse, nouvelles, discographie, archives, fiches du bestiaire. Couvre hiérarchie, colonne de lecture, citations, tableaux, légendes et crédits selon la couche."
---

# Design éditorial

## Procédure

1. Identifier le type de texte avec `docs/EDITORIAL-VOICE-MATRIX.md` et la couche de la page.
2. Lire la feuille réellement chargée : `seo-pages.css` et `style.css` (public), `putride.css`, `cachot*.css`, `livre.css`.
3. Vérifier la hiérarchie : un seul `h1`, des titres qui décrivent, un chapeau distinct du corps.
4. Régler la colonne de lecture : environ 60 à 75 caractères pour le corps, interligne d'au moins 1,4, paragraphes séparés.
5. Traiter citations (`blockquote` avec `cite`), tableaux de faits (`presse/index.html`), légendes et crédits comme des éléments éditoriaux, pas comme des cartes.
6. Capturer ordinateur et mobile avec `_outils/audit_visuel.py` et relire à taille réelle.

## Repères par couche

- Public : sobriété de dossier de presse, information avant ambiance.
- Mode Putride : registre de tract ou d'affiche, capitales permises, lisibilité exigée.
- Cachot et archives : document ancien, cote, en-tête, marge ; voir `fictional-document-design`.
- Égouts : liseuse du livre (`livre.js`, `livre.css`), une page lisible à la fois.

## Qualité et limites

- Ne pas modifier le texte pour le faire tenir : ajuster la mise en page.
- Ne pas encadrer chaque paragraphe ni multiplier les intertitres.
- Garder liens, ancres (`#titre-N`) et crédits intacts.
