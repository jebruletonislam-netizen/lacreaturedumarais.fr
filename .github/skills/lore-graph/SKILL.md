---
name: lore-graph
description: "Utiliser pour construire, lire ou mettre à jour le graphe relationnel de l'univers : personnages, familles, lieux, albums, chansons, clips, événements, archives, objets, organisations et énigmes, chaque relation étant sourcée."
---

# Graphe du lore

Référence : `docs/LORE-GRAPH.md`.

## Format d'une relation

`sujet — relation — objet | statut | source (chemin:ligne ou page) | couche`

Statuts : **canon** (affirmé par une page de référence), **témoignage** (dit par un personnage ou un document fictif), **incertain** (sources divergentes ou formulation ambiguë).

## Procédure

1. Partir des pages sources (bestiaire, archives, discographie, territoire, Cachot, Égouts), pas des résumés.
2. Ajouter une relation seulement si une phrase précise la porte. Citer le chemin et la ligne.
3. Ne jamais compléter une relation manquante par déduction, symétrie ou vraisemblance.
4. Noter les contradictions dans `docs/audits/LORE-CONTRADICTIONS.md` au lieu de choisir.
5. Pour une énigme, nommer le nœud et sa couche sans réponse, parcours ni code.

## Qualité et limites

- Le dépôt est public : aucun secret, aucune note privée, aucune solution.
- Une redirection (page renommée) n'est pas une source ; suivre la page cible.
