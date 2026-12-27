---
name: backup-and-recovery
description: "Utiliser avant une opération risquée ou après une perte : sauvegarde de l'état local, récupération par Git, fichiers ignorés à protéger, retour arrière sans destruction."
---

# Sauvegarde et récupération

## Points sensibles vérifiés

- Fichiers ignorés par Git, donc absents du dépôt distant : `_ver-worker/coulisses*.json`, `_ver-worker/paroles.json`, `.env*`, `.dev.vars`, `_audits/`.
- Travail local non commité possible : vérifier `git status` avant toute opération.

## Procédure

1. Avant une opération risquée : `git status`, `git stash list`, noter la branche et le commit.
2. Sauvegarder les fichiers ignorés utiles hors du dépôt avant de les toucher. Ne jamais les commiter.
3. Pour récupérer : `git reflog`, `git --no-pager log --all --oneline`, `git restore --source <commit> -- <fichier>` sur un fichier précis.
4. Vérifier le résultat par un diff, puis par les tests ciblés.

## Qualité et limites

- Jamais de `git reset --hard`, `git clean`, `push --force` ou suppression sans accord explicite.
- Ne copier aucun secret dans un rapport ou une sauvegarde partagée.
