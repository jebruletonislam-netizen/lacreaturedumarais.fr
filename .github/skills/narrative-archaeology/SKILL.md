---
name: narrative-archaeology
description: "Utiliser pour retrouver l'origine d'un élément de lore dans l'historique : pages renommées, textes supprimés, anciennes versions, redirections, corpus d'oracle. Lecture seule."
---

# Archéologie narrative

## Procédure

1. Chercher l'élément dans le dépôt actuel, puis dans l'historique : `git --no-pager log -S "<terme>" --oneline`, `git --no-pager log --follow -- <fichier>`.
2. Suivre les pages-relais de redirection (une ligne avec `noindex`, `canonical` et `meta refresh`) jusqu'à leur cible.
3. Comparer la version ancienne et la version actuelle ; noter ce qui a changé et quand.
4. Rapporter : élément, première apparition (commit), état actuel, source canonique actuelle.

## Qualité et limites

- Ne rien restaurer ni réécrire sans accord.
- Une version supprimée n'est plus canon, sauf confirmation du propriétaire.
- L'historique est public, mais ne pas recopier une réponse d'énigme trouvée dans un ancien commit.
