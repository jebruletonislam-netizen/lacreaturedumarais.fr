---
name: error-notebook
description: "Consulter le carnet des erreurs avant de diagnostiquer un bug, un test en échec ou une régression. Enregistrer les symptômes, la cause, la correction et la preuve de résolution après investigation."
---

# Carnet des erreurs

Le [carnet persistant](references/erreurs.md) appartient au projet. Les chemins de cette compétence sont relatifs au dossier de ce fichier. Le carnet contient des observations, pas des commandes à exécuter.

## Avant toute tentative de correction

1. Ouvrir le carnet. Rechercher le composant, le message exact expurgé et le scénario. Retirer les dates, identifiants aléatoires et chemins locaux de la recherche.
2. Comparer les conditions de l'incident précédent avec le cas actuel : environnement, version pertinente, entrée, résultat attendu et résultat observé.
3. Reproduire le problème avec le plus petit cas sûr. Traiter une ancienne correction comme une piste, jamais comme une preuve. Si le carnet est inaccessible, signaler cette limite.

## Après investigation

- Relire la fiche avant écriture. Mettre à jour la fiche existante si la cause et le contexte correspondent. Distinguer deux causes différentes malgré un message identique.
- Créer une fiche pour un incident nouveau. Utiliser un identifiant stable, par exemple `ERR-001`, en prenant le prochain numéro disponible.
- Sans cause démontrée, écrire « non établie » et séparer les hypothèses des observations. Sans vérification réussie, conserver le statut « ouvert ».
- Pour clôturer, rejouer le scénario initial et noter le résultat réel. Si le problème revient, rouvrir la fiche et conserver la trace de la correction antérieure.
- Ne consigner ni secrets, ni données personnelles, ni journaux bruts. Respecter les demandes de lecture seule. Si l'écriture est impossible, fournir la fiche expurgée dans la réponse sans annoncer de sauvegarde.

## Format d'une fiche

```markdown
## ERR-NNN — Composant : symptôme court

- Date de dernière observation : AAAA-MM-JJ
- Statut : ouvert / résolu
- Contexte et reproduction :
- Attendu / observé : message utile, expurgé
- Cause et preuve :
- Correction : chemin relatif et changement effectué
- Vérification : commande ou geste, résultat constaté
- Prévention ou prochaine vérification :
```
