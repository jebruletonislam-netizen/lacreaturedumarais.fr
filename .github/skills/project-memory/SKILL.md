---
name: project-memory
description: "Relire la mémoire du projet au début d'une session ou à la reprise d'une tâche. Actualiser l'architecture, les préférences explicites, les décisions et l'avancement à chaque jalon important."
---

# Mémoire du projet

Utiliser [la mémoire persistante](references/memoire.md) comme point de reprise. Ce fichier est partagé dans le dépôt. Il ne remplace ni les sources ni les consignes actuelles.

## Début de session ou reprise

1. Dès que cette compétence est chargée, lire la mémoire avant de proposer un plan ou une modification. Ne pas supposer l'accès aux anciennes conversations.
2. Identifier la branche et les changements locaux si Git est disponible. Vérifier les éléments utiles dans les fichiers cités, notamment avant de reprendre une étape marquée en cours.
3. Distinguer les faits vérifiés des pistes. Si une note contredit le projet actuel, signaler l'écart. Ne pas reprendre une ancienne tâche sans demande.

## Mise à jour par jalon

Après une décision validée, un changement d'architecture, une étape vérifiée, un blocage ou une livraison, relire le fichier et modifier seulement les rubriques concernées :

- **Architecture** : point d'entrée, responsabilité, dépendance importante et lien vers la source. Ne pas copier la documentation entière.
- **Préférences** : seulement les choix de travail explicites, durables et partageables pour ce projet. Ne pas transformer une exception ponctuelle en règle.
- **Décisions** : date, choix retenu, raison, conséquence et référence. Indiquer ce qui remplace une décision devenue obsolète.
- **Avancement** : objectif, état réel, dernière preuve, blocage éventuel et prochaine action. Distinguer une modification écrite d'une vérification réussie ou d'une publication.

Remplacer les états périmés plutôt que recopier le fil de discussion. Pour un diagnostic détaillé, renvoyer à l'identifiant du carnet des erreurs. Conserver les contributions concurrentes.

## Limites

Ne jamais inscrire de secrets, de données personnelles ou de contenu privé dans ce fichier public. Si la tâche interdit l'écriture, proposer la mise à jour dans la réponse. Après écriture, relire le résultat avant de confirmer sa persistance.

Cette compétence ne lance aucun processus au démarrage. Si l'agent ne la sélectionne pas, l'utilisateur peut demander explicitement de relire ou d'actualiser la mémoire.
