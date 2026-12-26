---
name: skill-creator
description: "Repérer dans les échanges disponibles une méthode de travail éprouvée et réutilisable. Proposer une Agent Skill lors d'un bilan, d'une répétition ou d'une demande de capitalisation, puis la créer uniquement après accord."
---

# Transformer une méthode en compétence

## Repérer une méthode

1. Examiner les échanges accessibles et les résultats observés. Chercher une suite de gestes répétée avec succès ou une méthode explicitement désignée comme réutilisable.
2. Isoler le déclencheur, les entrées, les étapes décisives, les limites et la preuve de réussite. Écarter les détails propres à une seule exécution.
3. Comparer avec les noms et descriptions des compétences disponibles. Si une compétence couvre déjà le besoin, la citer. Si une étape lui manque, proposer une amélioration plutôt qu'un doublon.
4. Ne pas transformer un incident isolé ou une simple préférence en procédure. Sans méthode suffisamment étayée, ne rien créer.

## Proposer avant d'écrire

Présenter une proposition courte à la fin de la tâche ou pendant un bilan demandé :

```text
Nom proposé :
Quand l'utiliser / quand l'éviter :
Méthode et résultat observé :
Gain attendu par rapport aux compétences existantes :
Fichiers à créer ou à modifier :
Exemple de demande et critère de réussite :
```

Demander un accord explicite sur le périmètre. Une demande de suggestion seule ne vaut pas autorisation. Ne jamais surveiller d'autres sessions ni exporter de conversation.

## Après accord

1. Vérifier que la destination est libre. Pour une nouvelle compétence de projet, créer `.github/skills/<nom>/SKILL.md`. Ne pas écraser une compétence existante.
2. Placer en première ligne `---`, puis les champs YAML `name` et `description`, puis une ligne `---`. Utiliser un nom identique au dossier, de 1 à 64 caractères, en minuscules ASCII, chiffres et tirets simples internes. Décrire l'action et ses déclencheurs en 1 à 1 024 caractères.
3. Rédiger un corps Markdown autonome : prérequis, étapes, cas d'arrêt et vérification. Ne joindre que les ressources nécessaires, par liens relatifs. Retirer tout secret ou détail personnel.
4. Vérifier la syntaxe YAML avec un outil disponible, la correspondance du nom, les liens et les limites. Si un contrôle est impossible, le signaler. Ne pas installer d'outil sans accord.
5. Confronter la description à une demande pertinente et à une demande voisine hors périmètre. Donner un exemple d'utilisation sans promettre de déclenchement automatique.
